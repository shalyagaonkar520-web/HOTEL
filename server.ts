/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Supabase if variables are configured
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_KEY || '';
const webhookUrl = process.env.WEBHOOK_URL || '';

let supabase: any = null;
if (supabaseUrl && supabaseKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseKey);
    console.log('⚡ [Supabase] Client initialized with URL:', supabaseUrl);
  } catch (error) {
    console.error('❌ [Supabase] Error initializing client:', error);
  }
} else {
  console.log('📦 [Database] Operating in local fallback mode. Define SUPABASE_URL & SUPABASE_ANON_KEY in your secrets to write directly to your database.');
}

// Local persistence storage paths
const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Seed local JSON database if not exists
interface LocalSchema {
  visitors: Array<{ name: string; timestamp: string }>;
  orders: Array<{ customer: string; items: string; amount: number; timestamp: string }>;
  logs: Array<{
    id: string;
    type: string;
    title: string;
    message: string;
    timestamp: string;
  }>;
}

const getLocalDB = (): LocalSchema => {
  if (fs.existsSync(DB_FILE)) {
    try {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    } catch {
      // Return empty if parse fails
    }
  }
  return { visitors: [], orders: [], logs: [] };
};

const saveLocalDB = (data: LocalSchema) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
};

// Helper: Add logging for Admin notifications
const logAdminNotification = (type: 'VISITOR' | 'ORDER' | 'WEBHOOK_SUCCESS' | 'WEBHOOK_ERROR', title: string, message: string) => {
  const timestamp = new Date().toISOString();
  const db = getLocalDB();
  const newLog = {
    id: Math.random().toString(36).substring(2, 9),
    type,
    title,
    message,
    timestamp
  };
  db.logs.unshift(newLog); // Prepend to show latest first
  // Keep last 100 logs
  if (db.logs.length > 100) {
    db.logs = db.logs.slice(0, 100);
  }
  saveLocalDB(db);
};

// --- API ENDPOINTS ---

// Get current state / stats for Admin Panel
app.get('/api/admin/info', (req, res) => {
  const db = getLocalDB();
  res.json({
    supabaseEnabled: !!supabase,
    webhookEnabled: !!webhookUrl,
    visitorCount: db.visitors.length,
    orderCount: db.orders.length,
    localLogs: db.logs,
    localVisitors: db.visitors,
    localOrders: db.orders
  });
});

// Clear local data logs
app.post('/api/admin/clear', (req, res) => {
  const empty = { visitors: [], orders: [], logs: [] };
  saveLocalDB(empty);
  logAdminNotification('VISITOR', 'System Cleared', 'Admin cleared local visitor, order, and log stores.');
  res.json({ success: true });
});

// 1. SAVE VISITOR ENDPOINT
app.post('/api/visitor', async (req, res) => {
  const { name } = req.body;
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' });
  }

  const timestamp = new Date().toISOString();
  const cleanedName = name.trim();

  // Step 1: Save Visitor in Database
  let dbOption = 'Local File storage';
  let dbSuccess = true;
  let errorMsg = '';

  if (supabase) {
    try {
      const { error } = await supabase
        .from('visitors')
        .insert([{ name: cleanedName, timestamp }]);
      
      if (error) {
        dbSuccess = false;
        errorMsg = error.message;
        console.error('❌ [Supabase] Visitor save error:', error);
      } else {
        dbOption = 'Supabase Cloud Database';
      }
    } catch (e: any) {
      dbSuccess = false;
      errorMsg = e.message || 'Unknown network error';
    }
  }

  // Always write to local storage as fallback/redundancy for local admin screen tracking
  try {
    const db = getLocalDB();
    db.visitors.push({ name: cleanedName, timestamp });
    saveLocalDB(db);
  } catch (e) {
    console.error('Local storage write failure:', e);
  }

  // Step 2: Trigger Webhook immediately
  let webhookTriggered = false;
  let webhookStatus = '';

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'visitor_entered',
          name: cleanedName,
          timestamp
        })
      });

      webhookTriggered = response.ok;
      webhookStatus = `HTTP ${response.status}`;
      
      if (response.ok) {
        logAdminNotification(
          'WEBHOOK_SUCCESS',
          'Webhook Triggered Successfully',
          `POST to ${webhookUrl} returned status ${response.status} for visitor: ${cleanedName}`
        );
      } else {
        logAdminNotification(
          'WEBHOOK_ERROR',
          'Webhook Delivery Failed',
          `POST to ${webhookUrl} failed with status ${response.status} for visitor: ${cleanedName}`
        );
      }
    } catch (err: any) {
      webhookStatus = err.message || 'Network error';
      logAdminNotification(
        'WEBHOOK_ERROR',
        'Webhook Request Errored',
        `Failed to reach webhook URL: ${webhookUrl}. Error: ${webhookStatus}`
      );
    }
  } else {
    webhookStatus = 'No WEBHOOK_URL defined in environment';
  }

  // Step 3: Trigger Admin Notification & Logging
  const adminMessage = `NEW VISITOR\n\nName: ${cleanedName}\nTime: ${new Date(timestamp).toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })} IST`;
  logAdminNotification('VISITOR', 'New Visitor Entry Captured', adminMessage);

  res.json({
    success: true,
    dbSaved: dbSuccess,
    dbSavedTo: dbOption,
    dbError: errorMsg ? errorMsg : undefined,
    webhookSent: webhookTriggered,
    webhookStatus,
    visitor: { name: cleanedName, timestamp }
  });
});

// 2. SAVE ORDER ENDPOINT
app.post('/api/order', async (req, res) => {
  const { name, items, amount } = req.body;
  if (!name || !items || amount === undefined) {
    return res.status(400).json({ error: 'Missing customer name, product items, or purchase amount.' });
  }

  const timestamp = new Date().toISOString();
  const cleanedName = name.trim();

  // Step 1: Save Order to Database
  let dbOption = 'Local File storage';
  let dbSuccess = true;
  let errorMsg = '';

  if (supabase) {
    try {
      const { error } = await supabase
        .from('orders')
        .insert([{ customer: cleanedName, items, amount, timestamp }]);

      if (error) {
        dbSuccess = false;
        errorMsg = error.message;
        console.error('❌ [Supabase] Order save error:', error);
      } else {
        dbOption = 'Supabase Cloud Database';
      }
    } catch (e: any) {
      dbSuccess = false;
      errorMsg = e.message || 'Unknown network error';
    }
  }

  // Save to local DB redundant storage
  try {
    const db = getLocalDB();
    db.orders.push({ customer: cleanedName, items, amount, timestamp });
    saveLocalDB(db);
  } catch (e) {
    console.error('Local order save failure:', e);
  }

  // Step 2: Trigger Webhook immediately
  let webhookTriggered = false;
  let webhookStatus = '';

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'order_placed',
          customer: cleanedName,
          items,
          amount,
          timestamp
        })
      });

      webhookTriggered = response.ok;
      webhookStatus = `HTTP ${response.status}`;

      if (response.ok) {
        logAdminNotification(
          'WEBHOOK_SUCCESS',
          'Order Webhook Delivered',
          `POST to ${webhookUrl} succeeded (status ${response.status}) for order by: ${cleanedName}`
        );
      } else {
        logAdminNotification(
          'WEBHOOK_ERROR',
          'Order Webhook Failed',
          `POST to ${webhookUrl} rejected (status ${response.status}) for order by: ${cleanedName}`
        );
      }
    } catch (err: any) {
      webhookStatus = err.message || 'Network connection failed';
      logAdminNotification(
        'WEBHOOK_ERROR',
        'Order Webhook Connection Failure',
        `Failed to POST order payload to ${webhookUrl}. Error: ${webhookStatus}`
      );
    }
  } else {
    webhookStatus = 'No WEBHOOK_URL configured';
  }

  // Step 3: Trigger Admin Notification & Logging
  const adminMessage = `NEW ORDER\n\nCustomer: ${cleanedName}\n\nProducts:\n${items}\n\nTotal:\n₹${amount}`;
  logAdminNotification('ORDER', 'New Order Submitted', adminMessage);

  res.json({
    success: true,
    dbSaved: dbSuccess,
    dbSavedTo: dbOption,
    dbError: errorMsg ? errorMsg : undefined,
    webhookSent: webhookTriggered,
    webhookStatus,
    order: { customer: cleanedName, items, amount, timestamp }
  });
});

// Setup Vite & Frontend router bundling configurations
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Nocturne premium server roaring successfully at http://localhost:${PORT}`);
  });
}

startServer();
