/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  GlassWater, 
  MapPin, 
  Search, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ChevronRight, 
  X, 
  Shield, 
  Trash2, 
  Check, 
  ExternalLink,
  Users,
  Receipt,
  LogOut,
  RefreshCw,
  Clock,
  Send,
  Sparkles
} from 'lucide-react';
import { PRODUCTS } from './products.ts';
import { Product, CartItem, AdminLog } from './types.ts';

export default function App() {
  // Read room from URL or fallback to sessionStorage so it persists during navigation
  const [room, setRoom] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRoom = params.get('room');
    if (urlRoom) {
      sessionStorage.setItem('nocturne_room', urlRoom);
      sessionStorage.setItem('nocturne_room_locked', 'true');
      return urlRoom;
    }
    return sessionStorage.getItem('nocturne_room') || '';
  });

  // Track if room was obtained from URL (and thus locked)
  const [isRoomLocked, setIsRoomLocked] = useState<boolean>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('room')) return true;
    return sessionStorage.getItem('nocturne_room_locked') === 'true';
  });

  // Room input state for cases where room is not locked
  const [inputRoom, setInputRoom] = useState<string>(room);

  // Visitor gating state
  const [visitorName, setVisitorName] = useState<string>(() => {
    return localStorage.getItem('visitorName') || '';
  });
  const [tempName, setTempName] = useState('');
  const [checkingIn, setCheckingIn] = useState(false);

  // Active navigation / catalog state
  const [currentCategory, setCurrentCategory] = useState<string>('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);

  // Success order trigger state for modal view
  const [successOrderLink, setSuccessOrderLink] = useState<string>('');
  const [successOrderSummary, setSuccessOrderSummary] = useState<{
    items: string;
    total: number;
  } | null>(null);

  // Admin panel state
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminStats, setAdminStats] = useState<any>({
    supabaseEnabled: false,
    webhookEnabled: false,
    visitorCount: 0,
    orderCount: 0,
    localLogs: [],
    localVisitors: [],
    localOrders: []
  });
  const [refreshingAdmin, setRefreshingAdmin] = useState(false);

  // Button interaction visual feedback tracker
  const [addedFeedback, setAddedFeedback] = useState<Record<string, boolean>>({});

  // Fetch admin logs and stats
  const fetchAdminStats = async () => {
    setRefreshingAdmin(true);
    try {
      const response = await fetch('/api/admin/info');
      if (response.ok) {
        const data = await response.json();
        setAdminStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch admin statistics', err);
    } finally {
      setRefreshingAdmin(false);
    }
  };

  useEffect(() => {
    if (isAdminOpen) {
      fetchAdminStats();
    }
  }, [isAdminOpen]);

  // Load stats once on start so we have telemetry logs available
  useEffect(() => {
    fetchAdminStats();
  }, []);

  // Handle visitor Check-In
  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tempName.trim()) return;

    const targetRoom = isRoomLocked ? room : inputRoom.trim();
    if (!targetRoom) {
      alert('Please enter your Room Number to check in.');
      return;
    }

    setCheckingIn(true);
    try {
      const response = await fetch('/api/visitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: tempName.trim(), room: targetRoom })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('visitorName', data.visitor.name);
        setVisitorName(data.visitor.name);
        if (!isRoomLocked) {
          setRoom(targetRoom);
          sessionStorage.setItem('nocturne_room', targetRoom);
        }
        // Refresh logs immediately in background
        fetchAdminStats();
      } else {
        const errorData = await response.json();
        alert(errorData.error || 'Check-in failed');
      }
    } catch (err) {
      console.error('Check-in error', err);
      // Client absolute offline fallback check-in
      localStorage.setItem('visitorName', tempName.trim());
      setVisitorName(tempName.trim());
      if (!isRoomLocked) {
        setRoom(targetRoom);
        sessionStorage.setItem('nocturne_room', targetRoom);
      }
    } finally {
      setCheckingIn(false);
    }
  };

  // Add Item to Cart
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });

    // Handle temporary button checkmark feedback
    setAddedFeedback(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedFeedback(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // Update Item Cart Quantity
  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  // Reset/Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Handle Order Placement & WhatsApp Redirect
  const handlePlaceOrder = async () => {
    if (cart.length === 0 || !visitorName) return;

    setPlacingOrder(true);

    // 1. Calculate amount summary metrics
    const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const amount = subtotal + 10; // Service Charge ₹10

    // 2. Format items list for system database logger
    const formattedItems = cart.map(item => 
      `• ${item.product.name} (${item.product.size}) x ${item.quantity} - ₹${item.product.price * item.quantity}`
    ).join('\n');

    // 3. Format item lines specifically for WhatsApp messaging schema instructions
    const whatsappOrderItems = cart.map(item => 
      `${item.quantity} x ${item.product.name} (${item.product.size})`
    ).join('\n');

    try {
      // Post Order record to server database proxy immediately
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${visitorName} (Room ${room})`,
          items: formattedItems,
          amount: amount
        })
      });

      if (response.ok) {
        console.log('Order processed by backend server.');
        fetchAdminStats(); // Refresh logs in UI
      }
    } catch (e) {
      console.error('Server order posting failed, placing offline backup orders', e);
    }

    // 4. Complete redirection to WhatsApp API using EXACT instructions matching template spec
    const whatsappText = `🍽️ NEW ORDER\n\n🏠 Room Number: ${room}\n\n👤 Customer Name: ${visitorName}\n\n📋 Order:\n${whatsappOrderItems}\n\n💰 Total: ₹${amount}`;
    const cleanPhone = '7483187572'; // Target number
    const waUrl = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(whatsappText)}`;

    // Set success modal states
    setSuccessOrderSummary({
      items: whatsappOrderItems,
      total: amount
    });
    setSuccessOrderLink(waUrl);

    // Try a direct popup as a convenience fallback first
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      console.warn('Direct popup was blocked by browser frame environment. Success modal shown.');
    }

    // Clear local app cart, close checkout drawer, end load status
    clearCart();
    setIsCartOpen(false);
    setPlacingOrder(false);
  };

  // Clear system admin logs
  const handleClearAdminLogs = async () => {
    if (!confirm('Are you sure you want to flush all telemetry audit logs and metrics?')) return;
    try {
      const resp = await fetch('/api/admin/clear', { method: 'POST' });
      if (resp.ok) {
        fetchAdminStats();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Logout visitor
  const handleLogout = () => {
    if (confirm('Leave premium portal? Your local checkout state will clear.')) {
      localStorage.removeItem('visitorName');
      setVisitorName('');
      setCart([]);
      if (!isRoomLocked) {
        setRoom('');
        setInputRoom('');
        sessionStorage.removeItem('nocturne_room');
        sessionStorage.removeItem('nocturne_room_locked');
      }
    }
  };

  // Catalog categories lists matching visual header chips
  const categories = ['All Items', 'Whiskies', 'Beers', 'Rum', 'Vodka', 'Brandy', 'Wine', 'Gin'];

  // Filter products by searching keys or selecting category filters
  const filteredProducts = PRODUCTS.filter(prod => {
    const matchesCategory = currentCategory === 'All Items' || prod.category === currentCategory;
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  // ---------------- GATING / LOBBY MODULE ----------------
  if (!visitorName) {
    return (
      <main className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-center p-4 relative overflow-hidden select-none">
        
        {/* Underlay glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-gold-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-gold-dark/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Brand Header Display */}
        <div className="text-center z-13 mb-10 max-w-sm">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-gold-primary/25 bg-black/40 mb-5 relative group">
            <GlassWater className="w-7 h-7 text-gold-primary animate-pulse" />
            <div className="absolute inset-0 rounded-full border border-gold-light/10 scale-125 animate-ping opacity-60" />
          </div>
          <p className="font-sans font-semibold text-xs tracking-[0.25em] text-gold-primary uppercase mb-1 flex items-center justify-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-gold-primary flex-shrink-0" />
            The Penthouse Lounge
          </p>
          <h1 className="font-serif text-[42px] leading-tight font-light tracking-[0.16em] uppercase text-white">
            Nocturne
          </h1>
          <p className="text-xs text-[#8f8f8f] mt-3 tracking-wide">
            Enter your details to explore our curated, luxury cellar reserves.
          </p>
        </div>

        {/* Check-In Glass Card */}
        <div className="w-full max-w-md glass-card rounded-2xl p-8 relative z-10 shadow-[0_12px_40px_rgba(0,0,0,0.8)] border-white/[0.04]">
          <form onSubmit={handleCheckIn} className="space-y-6">
            
            {/* Room Number Section */}
            {isRoomLocked ? (
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-gold-primary mb-2">
                  Room Number: <span className="text-white">{room}</span>
                </span>
                <div className="w-full bg-[#121212]/50 border-b border-white/[0.05] rounded-t-lg px-4 py-3 text-white/50 text-sm tracking-wide flex justify-between items-center select-none">
                  <span className="font-serif font-bold text-lg text-white">Room {room}</span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gold-primary/10 border border-gold-primary/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider">
                    <Shield className="w-3 h-3 text-gold-primary" /> LOCKED
                  </span>
                </div>
              </div>
            ) : (
              <div>
                <label htmlFor="room-number-input" className="block text-xs font-semibold uppercase tracking-[0.15em] text-gold-primary mb-2">
                  Your Room Number
                </label>
                <div className="relative">
                  <input
                    id="room-number-input"
                    type="text"
                    required
                    placeholder="Enter Room Number (e.g. 101)"
                    value={inputRoom}
                    onChange={(e) => setInputRoom(e.target.value)}
                    className="w-full bg-[#121212]/90 border-b border-gold-primary/20 focus:border-gold-primary/80 focus:ring-0 text-white rounded-t-lg px-4 py-3 placeholder-white/20 font-sans text-sm tracking-wide transition-all outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="visitor-name-input" className="block text-xs font-semibold uppercase tracking-[0.15em] text-gold-primary mb-2">
                Your Full Name
              </label>
              <div className="relative">
                <input
                  id="visitor-name-input"
                  type="text"
                  required
                  autoFocus
                  placeholder="e.g. Shalya Gaonkar"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full bg-[#121212]/90 border-b border-gold-primary/20 focus:border-gold-primary/80 focus:ring-0 text-white rounded-t-lg px-4 py-3 placeholder-white/20 font-sans text-sm tracking-wide transition-all outline-none"
                />
              </div>
            </div>

            <button
              id="lobby-enter-btn"
              type="submit"
              disabled={checkingIn || !tempName.trim() || (!isRoomLocked && !inputRoom.trim())}
              className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-gold-primary to-gold-light text-[#1c1400] font-bold text-xs uppercase tracking-[0.18em] transition-all duration-300 hover:brightness-110 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
            >
              {checkingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#1c1400]" />
                  Checking In...
                </>
              ) : (
                <>
                  Enter Lounge
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer info/consent details */}
        <p className="text-[10px] text-white/30 tracking-wider uppercase mt-8 z-10 flex items-center gap-1.5">
          <span>● Private Concierge Service</span>
          <span>•</span>
          <span>WhatsApp Secure Ordering</span>
        </p>
      </main>
    );
  }

  // ---------------- COMPREHENSIVE PORTAL APP ----------------
  return (
    <div className="min-h-screen bg-[#070707] text-[#e2e2e2] font-sans relative pb-48 selection:bg-gold-primary/20">
      
      {/* BACKGROUND FLOATING GLOW */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gold-primary/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gold-dark/5 rounded-full blur-[140px] pointer-events-none" />

      {/* TOP HEADER */}
      <header className="fixed top-0 left-0 w-full z-40 bg-black/60 backdrop-blur-xl border-b border-white/[0.05] shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Logo Location */}
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-full bg-gold-primary/10 border border-gold-primary/20">
              <MapPin className="w-4 h-4 text-gold-primary animate-pulse" />
            </span>
            <div className="hidden sm:block">
              <span className="block text-[10px] uppercase tracking-[0.25em] text-gold-primary font-bold">The Penthouse</span>
              <span className="block text-xs text-white/60 font-semibold tracking-wide">Nocturne Lounge</span>
            </div>
          </div>

          {/* Core Branding */}
          <div className="text-center">
            <h1 className="font-serif text-2xl md:text-3xl font-light tracking-[0.2em] uppercase text-white flex items-center justify-center gap-1 md:gap-2">
              Nocturne
            </h1>
          </div>

          {/* User Console Actions */}
          <div className="flex items-center gap-2 md:gap-3">
            
            {/* Auditing panel triggers */}
            <button
              id="admin-console-trigger-btn"
              onClick={() => setIsAdminOpen(true)}
              className="px-3 py-1.5 md:py-2 rounded-full bg-[#1b1b1b] border border-white/[0.08] hover:border-gold-primary/40 text-xs text-gold-primary tracking-wider uppercase font-semibold flex items-center gap-1.5 active:scale-95 transition-all text-[11px]"
              title="Open System Auditing Desk"
            >
              <Shield className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="hidden md:inline">Admin Desk</span>
            </button>

            {/* Logout handle */}
            <button
              id="lobby-exit-trigger-btn"
              onClick={handleLogout}
              className="p-2 rounded-full border border-white/[0.08] hover:bg-white/5 text-white/60 hover:text-white transition-colors"
              title="Check out of lounge"
            >
              <LogOut className="w-4 h-4" />
            </button>

            {/* User Profile */}
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-gold-primary to-gold-light flex items-center justify-center text-[#1c1400] font-bold text-xs ring-2 ring-gold-primary/20 select-none">
              {visitorName.slice(0, 2).toUpperCase()}
            </div>
          </div>

        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto pt-28 px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Banner */}
        <section className="mb-8 pt-4">
          <div className="glass-card rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden relative">
            <div className="absolute right-0 top-0 w-80 h-85 bg-gold-primary/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1 text-[10px] bg-gold-primary/10 border border-gold-primary/20 text-gold-primary px-2 py-0.5 rounded-full uppercase tracking-wider font-bold mb-3">
                <Sparkles className="w-3 h-3" /> Privileged Entry Granted
              </span>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-1">
                <h2 className="font-serif text-2xl lg:text-3xl font-light text-white tracking-widest uppercase">
                  Welcome, {visitorName}
                </h2>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-primary/10 border border-gold-primary/25 text-gold-primary text-[11px] font-bold uppercase tracking-wider">
                  🏠 Room Number: {room}
                </span>
              </div>
              <p className="text-sm text-white/50 tracking-wide mt-2 max-w-xl">
                Browse our bespoke menu collections and formulate premium drink orders securely. Orders auto-route and redirect directly to luxury counter services via WhatsApp.
              </p>
            </div>
            
            <div className="flex-shrink-0 z-10 flex flex-col items-center justify-center p-4 bg-black/40 border border-white/[0.05] rounded-xl text-center min-w-[140px]">
              <span className="text-[10px] uppercase text-white/40 tracking-[0.2em] block mb-1">Your Total Order</span>
              <span className="text-xl font-serif text-gold-primary font-bold">{cartCount > 0 ? `₹${cartSubtotal + 10}` : '₹0'}</span>
              <span className="text-[10px] text-white/50 block mt-1">{cartCount} {cartCount === 1 ? 'spirit' : 'spirits'} added</span>
            </div>
          </div>
        </section>

        {/* SEARCH AND CAPTIONS */}
        <section className="mb-8 select-none">
          <div className="relative flex items-center">
            <span className="absolute left-4 text-gold-primary/50">
              <Search className="w-5 h-5" />
            </span>
            <input
              id="search-bar-input"
              type="text"
              placeholder="Search premium spirits, beers, or whiskies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#131313] border border-white/[0.08] focus:border-gold-primary/60 outline-none text-white py-4 pl-12 pr-4 rounded-xl text-sm tracking-wide transition-all placeholder:text-white/30"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 p-1 hover:text-white text-white/40 transition-colors"
                title="Clear search query"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </section>

        {/* CATEGORY TABS ROW */}
        <section className="mb-10 overflow-x-auto no-scrollbar flex items-center gap-3 pb-2 select-none">
          {categories.map((cat) => {
            const isActive = currentCategory === cat;
            return (
              <button
                id={`category-${cat.toLowerCase().replace(' ', '-')}-btn`}
                key={cat}
                onClick={() => setCurrentCategory(cat)}
                className={`flex-none px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border transition-all duration-300 ${
                  isActive 
                    ? 'bg-gold-primary border-gold-primary text-[#1c1400] shadow-[0_4px_16px_rgba(212,175,55,0.2)]'
                    : 'bg-transparent border-white/[0.08] hover:border-gold-primary/40 text-white/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </section>

        {/* SPIRITS AND DRINKS GRID */}
        <section>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-[#131313] border border-white/[0.04] rounded-2xl p-8">
              <GlassWater className="w-12 h-12 text-gold-primary/30 mx-auto mb-4" />
              <h3 className="font-serif text-lg text-white font-medium tracking-wider uppercase">No spirits found</h3>
              <p className="text-xs text-white/40 mt-1.5 px-4">
                We couldn't find items Matching "{searchQuery}". Try updating filters or search terms.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((prod) => {
                const alreadyInCart = cart.find(item => item.product.id === prod.id);
                const showCheckmark = addedFeedback[prod.id];

                return (
                  <div
                    id={`product-card-${prod.id}`}
                    key={prod.id}
                    className="glass-card rounded-2xl overflow-hidden group gold-glow flex flex-col justify-between"
                  >
                    {/* Bottle/Can Image and Category Accent */}
                    <div className="relative aspect-square overflow-hidden bg-black/45 select-none border-b border-white/[0.03]">
                      <img
                        alt={prod.name}
                        src={prod.image}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          // Handle image loading error nicely
                          const tar = e.target as HTMLImageElement;
                          tar.src = 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400&auto=format&fit=crop';
                        }}
                      />
                      <span className="absolute top-3 left-3 bg-[#131313]/90 text-[9px] uppercase font-bold tracking-widest text-[#d0c5af] px-2.5 py-1 rounded-md border border-gold-primary/20">
                        {prod.category}
                      </span>
                    </div>

                    {/* Meta and pricing summary details */}
                    <div className="p-4 flex flex-col justify-between flex-grow">
                      <div className="mb-3">
                        <span className="text-[10px] text-white/40 block tracking-wide uppercase">
                          {prod.size}
                        </span>
                        <h3 className="font-serif text-[15px] md:text-[17px] text-white group-hover:text-gold-primary transition-colors leading-snug mt-0.5">
                          {prod.name}
                        </h3>
                      </div>

                      <div className="mt-auto pt-3 border-t border-white/[0.04] flex flex-col">
                        <span className="text-gold-primary font-bold text-lg mb-2">
                          ₹{prod.price}
                        </span>

                        {showCheckmark ? (
                          <button
                            id={`add-btn-feedback-${prod.id}`}
                            className="w-full py-2.5 px-3 rounded-lg bg-white text-black text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300"
                          >
                            <Check className="w-3.5 h-3.5 stroke-[3px]" /> Checked
                          </button>
                        ) : (
                          <button
                            id={`add-btn-${prod.id}`}
                            onClick={() => addToCart(prod)}
                            className="w-full py-2.5 px-3 rounded-lg bg-gold-primary/10 border border-gold-primary/30 text-gold-primary hover:bg-gold-primary hover:text-[#1c1400] text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1 outline-none transition-all duration-300 active:scale-95"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add
                          </button>
                        )}
                        
                        {alreadyInCart && (
                          <div className="text-[10px] text-gold-primary/60 text-center mt-1 font-semibold tracking-wide">
                            {alreadyInCart.quantity} in cart
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* FLOAT BAR VIEW CART TEASE */}
      {cartCount > 0 && !isCartOpen && (
        <div
          id="cart-teaser-bar"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-35 bg-gold-primary shadow-[0_12px_40px_rgba(212,175,55,0.35)] hover:shadow-[0_12px_45px_rgba(212,175,55,0.45)] text-[#1c1400] rounded-2xl py-4 px-6 flex justify-between items-center transform transition-all duration-300 cursor-pointer active:scale-98 animate-bounce mb-safe"
        >
          <div className="flex items-center gap-3">
            <span className="bg-[#1c1400] text-gold-primary font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs">
              {cartCount}
            </span>
            <div className="flex flex-col">
              <span className="font-extrabold text-xs uppercase tracking-wider">View Selection</span>
              <span className="text-[10px] text-[#1c1400]/70 font-semibold tracking-wide">+ ₹10 Service Charge</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-serif font-extrabold text-[#1c1400] text-lg">
              ₹{cartSubtotal + 10}
            </span>
            <ChevronRight className="w-5 h-5 text-[#1c1400] stroke-[2.5px]" />
          </div>
        </div>
      )}

      {/* BOTTOM NAV BAR */}
      <nav className="fixed bottom-0 left-0 w-full z-45 flex justify-around items-center px-4 py-3 bg-black/85 backdrop-blur-2xl border-t border-white/[0.04] rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.5)] select-none pb-safe">
        <button
          onClick={() => {
            setCurrentCategory('All Items');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex flex-col items-center justify-center text-gold-primary text-xs font-bold gap-1"
        >
          <GlassWater className="w-5 h-5 text-gold-primary" />
          <span className="text-[10px] uppercase tracking-wider">Cellar</span>
        </button>

        <button
          onClick={() => {
            if (cartCount > 0) {
              setIsCartOpen(true);
            } else {
              alert('Cart is empty. Add spirits to view.');
            }
          }}
          className="flex flex-col items-center justify-center text-white/50 hover:text-white text-xs gap-1 relative"
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] uppercase tracking-wider text-white/40">My Cart</span>
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-gold-primary text-[#1a1100] text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>
      </nav>

      {/* ---------------- SLIDE DRAWER: CART CHECKOUT MODULE ---------------- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden select-none">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-[#0a0a0a] border-l border-white/[0.08]" onClick={(e) => e.stopPropagation()}>
              
              <div className="h-full flex flex-col justify-between">
                
                {/* Header */}
                <div className="px-6 py-5 border-b border-white/[0.05] flex justify-between items-center bg-black/40">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-gold-primary" />
                    <h2 className="text-md uppercase tracking-wider font-semibold text-white">Your Selection</h2>
                  </div>
                  <button onClick={() => setIsCartOpen(false)} className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/5">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* List Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center py-12 text-center">
                      <ShoppingBag className="w-12 h-12 text-white/15 mb-4" />
                      <p className="text-sm text-white/40">Your cellar cart is empty</p>
                      <button 
                        onClick={() => setIsCartOpen(false)}
                        className="mt-4 px-5 py-2 rounded-full border border-gold-primary text-gold-primary text-xs uppercase font-bold tracking-widest"
                      >
                        Keep Browsing
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.product.id} className="flex gap-4 p-3 bg-[#121212] border border-white/[0.04] rounded-xl">
                        
                        <div className="w-16 h-16 rounded-lg bg-black/50 overflow-hidden flex-shrink-0 border border-white/[0.04]">
                          <img 
                            alt={item.product.name} 
                            src={item.product.image} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const tar = e.target as HTMLImageElement;
                              tar.src = 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=400&auto=format&fit=crop';
                            }}
                          />
                        </div>

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start gap-1">
                              <h3 className="text-[13px] text-white font-medium line-clamp-1">{item.product.name}</h3>
                              <span className="text-[12px] font-bold text-gold-primary">₹{item.product.price * item.quantity}</span>
                            </div>
                            <span className="text-[10px] text-white/30 tracking-wider uppercase block">{item.product.size} • {item.product.category}</span>
                          </div>

                          <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/[0.02]">
                            <button
                              onClick={() => addToCart(item.product)}
                              className="text-[10px] font-bold text-gold-primary uppercase tracking-wider flex items-center gap-0.5"
                            >
                              Add more
                            </button>
                            
                            <div className="flex items-center gap-3 bg-black/30 border border-white/[0.05] rounded-md px-2.5 py-1">
                              <button 
                                onClick={() => updateQuantity(item.product.id, -1)} 
                                className="text-white/40 hover:text-white"
                                title="Decrease item quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-[11px] font-bold text-white min-w-[12px] text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.product.id, 1)} 
                                className="text-gold-primary hover:text-gold-light"
                                title="Increase item quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                        </div>

                      </div>
                    ))
                  )}
                </div>

                {/* Cart pricing summations and place order redirect CTA */}
                {cart.length > 0 && (
                  <div className="p-6 bg-black/50 border-t border-white/[0.05] space-y-4">
                    <div className="space-y-1.5 text-xs text-white/50">
                      <div className="flex justify-between pb-2 border-b border-white/[0.04] text-gold-primary mb-2 text-[10px] uppercase font-bold tracking-wider items-center">
                        <span>Room Location</span>
                        <span className="text-white font-serif tracking-widest font-bold flex items-center gap-1.5">
                          Room {room}
                          <span className="text-[8px] bg-gold-primary/10 border border-gold-primary/20 px-1.5 py-0.5 rounded text-gold-primary font-sans font-bold">LOCKED</span>
                        </span>
                      </div>
                      <div className="flex justify-between md:text-sm">
                        <span>Lounge Subtotal</span>
                        <span className="text-white">₹{cartSubtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lounge Service Charge</span>
                        <span className="text-gold-primary font-semibold">₹10</span>
                      </div>
                      <div className="pt-2 border-t border-white/[0.05] flex justify-between text-sm md:text-md text-white font-serif tracking-wider font-extrabold uppercase">
                        <span>Total Due</span>
                        <span className="text-gold-primary text-md font-bold">₹{cartSubtotal + 10}</span>
                      </div>
                    </div>

                    <div className="pt-2 text-center text-[10px] text-white/30 tracking-wider uppercase">
                      Redirecting to order desk Whatsapp +91 74831 87572
                    </div>

                    <button
                      id="place-order-checkout-btn"
                      onClick={handlePlaceOrder}
                      disabled={placingOrder}
                      className="w-full py-4 rounded-xl bg-gold-primary text-[#1c1400] text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 hover:brightness-110 active:scale-[0.98] disabled:opacity-40 select-none shadow-[0_4px_24px_rgba(212,175,55,0.25)] flex items-center justify-center gap-2"
                    >
                      {placingOrder ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-[#1c1400]" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Place WhatsApp Order
                          <ExternalLink className="w-4 h-4 flex-shrink-0" />
                        </>
                      )}
                    </button>
                  </div>
                )}

              </div>

            </div>
          </div>
        </div>
      )}

      {/* ---------------- DRAW SHEET: SYS ADMIN CONTROL PANEL ---------------- */}
      {isAdminOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden select-none">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-sm" onClick={() => setIsAdminOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-xl bg-[#0d0d0d] border-l border-gold-primary/10 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              
              <div className="h-full flex flex-col justify-between font-mono text-[12px]">
                
                {/* Header panel */}
                <div className="px-6 py-5 border-b border-white/[0.05] flex justify-between items-center bg-black/40">
                  <div className="flex items-center gap-2 text-gold-primary font-bold">
                    <Shield className="w-5 h-5 text-gold-primary" />
                    <span className="tracking-widest uppercase text-xs">SYSTEM AUDIT DESK</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={fetchAdminStats}
                      className="p-1.5 rounded-md hover:bg-white/5 text-white/60 hover:text-white"
                      disabled={refreshingAdmin}
                      title="Refresh logging stats"
                    >
                      <RefreshCw className={`w-4 h-4 ${refreshingAdmin ? 'animate-spin' : ''}`} />
                    </button>
                    <button onClick={() => setIsAdminOpen(false)} className="p-1 rounded-full text-white/40 hover:text-white hover:bg-white/5">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Admin Audit telemetry dashboards */}
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 no-scrollbar text-white/80">
                  
                  {/* Status checklist badges */}
                  <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-black border border-white/[0.04]">
                    <div>
                      <span className="text-[10px] text-white/40 uppercase tracking-widest block">SUPABASE DATABASE</span>
                      <span className={`inline-flex items-center gap-1.5 font-bold text-xs mt-1.5 ${adminStats.supabaseEnabled ? 'text-green-400' : 'text-amber-500'}`}>
                        <span className={`w-2 h-2 rounded-full ${adminStats.supabaseEnabled ? 'bg-green-400' : 'bg-amber-500'}`} />
                        {adminStats.supabaseEnabled ? 'CLOUD SYNC READY' : 'LOCAL FALLBACK'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-white/40 uppercase tracking-widest block">WEBHOOK HOSTING</span>
                      <span className={`inline-flex items-center gap-1.5 font-bold text-xs mt-1.5 ${adminStats.webhookEnabled ? 'text-green-400' : 'text-white/30'}`}>
                        <span className={`w-2 h-2 rounded-full ${adminStats.webhookEnabled ? 'bg-green-400' : 'bg-white/30'}`} />
                        {adminStats.webhookEnabled ? 'WEBHOOK ACTIVE' : 'NO WEBHOOK'}
                      </span>
                    </div>
                  </div>

                  {/* Summary metric charts */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-[#151515] rounded-lg border border-white/[0.02]">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest block">Total Visitors</span>
                      <span className="text-xl font-bold font-serif text-gold-primary">{adminStats.visitorCount}</span>
                    </div>
                    <div className="p-3 bg-[#151515] rounded-lg border border-white/[0.02]">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest block">Orders Logged</span>
                      <span className="text-xl font-bold font-serif text-white">{adminStats.orderCount}</span>
                    </div>
                  </div>

                  {/* ADMIN NOTIFICATION STREAM LOGGING */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center bg-black/40 p-2 rounded-lg border border-white/[0.03]">
                      <span className="text-gold-primary text-xs uppercase tracking-widest font-extrabold flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Broadcast Logs
                      </span>
                      <button
                        onClick={handleClearAdminLogs}
                        className="text-[10.5px] font-bold text-red-400 hover:text-red-300 flex items-center gap-0.5 uppercase"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Reset Stores
                      </button>
                    </div>

                    <div className="space-y-4 max-h-96 overflow-y-auto no-scrollbar pt-2">
                      {adminStats.localLogs.length === 0 ? (
                        <div className="text-center py-8 text-white/30 bg-black/25 rounded-xl">
                          No audit telemetry streams yet. Join and place order tests.
                        </div>
                      ) : (
                        adminStats.localLogs.map((log: AdminLog) => {
                          let typeColor = 'bg-gold-primary/15 text-gold-primary';
                          if (log.type === 'ORDER') typeColor = 'bg-blue-500/15 text-blue-400';
                          if (log.type === 'WEBHOOK_SUCCESS') typeColor = 'bg-green-500/15 text-green-400 border border-green-500/20';
                          if (log.type === 'WEBHOOK_ERROR') typeColor = 'bg-red-500/15 text-red-400 border border-red-500/20';

                          return (
                            <div key={log.id} className="p-3.5 rounded-lg border border-white/[0.03] bg-black/30 space-y-2 font-mono">
                              <div className="flex justify-between items-start gap-2">
                                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${typeColor}`}>
                                  {log.type}
                                </span>
                                <span className="text-white/30 text-[10px]">
                                  {new Date(log.timestamp).toLocaleTimeString()}
                                </span>
                              </div>
                              <h4 className="font-bold text-white/90 text-xs tracking-wide">{log.title}</h4>
                              <pre className="text-[11px] font-mono leading-relaxed bg-[#111] p-2.5 rounded border border-white/[0.02] text-white/70 overflow-x-auto whitespace-pre-wrap">
                                {log.message}
                              </pre>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* SUPABASE RAW TABLE PREVIEW */}
                  <div className="space-y-3 pt-4 border-t border-white/[0.04]">
                    <span className="text-gold-primary text-xs uppercase tracking-widest font-extrabold flex items-center gap-1.5 p-1">
                      <Users className="w-3.5 h-3.5" /> Visitor Records ({adminStats.localVisitors.length})
                    </span>
                    <div className="max-h-56 overflow-y-auto border border-white/[0.04] rounded-lg bg-black/60">
                      <table className="w-full text-left font-mono text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-[#121212] py-2 border-b border-white/[0.05] text-white/50 uppercase tracking-widest text-[9px]">
                            <th className="p-2.5">Name</th>
                            <th className="p-2.5">Visitor Timestamp (IST)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {adminStats.localVisitors.length === 0 ? (
                            <tr>
                              <td colSpan={2} className="p-4 text-center text-white/30">No database visitor check-ins.</td>
                            </tr>
                          ) : (
                            adminStats.localVisitors.map((v: any, index: number) => (
                              <tr key={index} className="border-b border-white/[0.02] hover:bg-white/[0.01]">
                                <td className="p-2.5 font-bold text-white">{v.name}</td>
                                <td className="p-2.5 text-white/50">{new Date(v.timestamp).toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/[0.04]">
                    <span className="text-gold-primary text-xs uppercase tracking-widest font-extrabold flex items-center gap-1.5 p-1">
                      <Receipt className="w-3.5 h-3.5" /> Order Records ({adminStats.localOrders.length})
                    </span>
                    <div className="max-h-56 overflow-y-auto border border-white/[0.04] rounded-lg bg-black/60">
                      <table className="w-full text-left font-mono text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-[#121212] py-2 border-b border-b-white/[0.05] text-white/50 uppercase tracking-widest text-[9px]">
                            <th className="p-2.5">Customer</th>
                            <th className="p-2.5">Amount</th>
                            <th className="p-2.5">Timestamp</th>
                          </tr>
                        </thead>
                        <tbody>
                          {adminStats.localOrders.length === 0 ? (
                            <tr>
                              <td colSpan={3} className="p-4 text-center text-white/30">No orders saved in database yet.</td>
                            </tr>
                          ) : (
                            adminStats.localOrders.map((o: any, index: number) => (
                              <tr key={index} className="border-b border-white/[0.02] hover:bg-white/[0.01]">
                                <td className="p-2.5 font-bold text-white">{o.customer}</td>
                                <td className="p-2.5 text-gold-primary font-bold">₹{o.amount}</td>
                                <td className="p-2.5 text-white/50 text-[10px]">{new Date(o.timestamp).toLocaleTimeString()}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>

                {/* Footer panel info */}
                <div className="p-4 bg-black/60 border-t border-white/[0.05] text-center text-[10px] text-white/40 space-y-1 select-none">
                  <p>DEVELOPER CONTROL SHELL PROV • PORT 3000</p>
                  <p className="text-[9px] text-[#888]">Setup target table structures in Supabase with schemas matched to logs to initiate live writes.</p>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}

      {/* ---------------- DRAW SHEET: SUCCESS MODAL FOR WHATSAPP REDIRECTION ---------------- */}
      {successOrderLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => { setSuccessOrderLink(''); setSuccessOrderSummary(null); }} />
          
          <div className="relative w-full max-w-lg glass-card rounded-2xl p-6 md:p-8 shadow-[0_20px_50px_rgba(212,175,55,0.15)] border-gold-primary/30 text-center space-y-6 z-10 animate-fade-in animate-scale-up">
            
            {/* Success Check Icon Header */}
            <div className="mx-auto w-16 h-16 rounded-full bg-gold-primary/10 border border-gold-primary/35 flex items-center justify-center relative">
              <Check className="w-8 h-8 text-gold-light stroke-[2.5px]" />
              <div className="absolute inset-0 rounded-full border border-gold-light/20 scale-110 animate-ping opacity-30" />
            </div>

            {/* Header Text */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-primary block">
                Nocturne Concierge
              </span>
              <h2 className="font-serif text-2xl font-light tracking-wide text-white uppercase">
                Order Summarized!
              </h2>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-primary/10 border border-gold-primary/25 text-gold-primary text-[11px] font-bold uppercase tracking-wider mx-auto mt-2 mb-1">
                🏠 Destination Room: {room}
              </div>
              <p className="text-xs text-white/50 max-w-md mx-auto leading-relaxed">
                Your luxury beverage selection has been formulated. Since you are in the secure preview environment, click below to open your chat and send your pre-formatted order in WhatsApp:
              </p>
            </div>

            {/* Summary Details */}
            {successOrderSummary && (
              <div className="bg-[#121212]/90 border border-white/[0.04] rounded-xl p-4 text-left font-mono text-[11px] space-y-2 max-h-40 overflow-y-auto no-scrollbar">
                <span className="text-[9px] uppercase tracking-widest text-[#777] block">Your Selection Summary:</span>
                <pre className="text-white/80 whitespace-pre-wrap">{successOrderSummary.items}</pre>
                <div className="pt-2 border-t border-white/[0.06] flex justify-between font-bold text-xs text-gold-primary">
                  <span>TOTAL DUE (INC. DELIVERY)</span>
                  <span>₹{successOrderSummary.total}</span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              <a
                href={successOrderLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setSuccessOrderLink('');
                  setSuccessOrderSummary(null);
                }}
                className="w-full inline-flex items-center justify-center py-4 px-6 rounded-xl bg-gradient-to-r from-gold-primary to-gold-light text-[#1c1400] font-bold text-xs uppercase tracking-[0.18em] transition-all duration-300 hover:brightness-110 active:scale-[0.98] shadow-[0_4px_25px_rgba(212,175,55,0.25)] gap-2 border border-gold-light/20"
              >
                Send Order on WhatsApp
                <ExternalLink className="w-4 h-4 stroke-[2.5px]" />
              </a>

              <button
                onClick={() => {
                  setSuccessOrderLink('');
                  setSuccessOrderSummary(null);
                }}
                className="w-full py-3.5 rounded-xl border border-white/[0.08] hover:border-white/20 text-[11px] font-bold uppercase tracking-wider text-white/60 hover:text-white transition-colors"
              >
                Close & Browse Cellar
              </button>
            </div>

            {/* Hint */}
            <p className="text-[9.5px] text-white/30 tracking-wider">
              Recipient Desk: <span className="font-mono text-white/55 font-bold">+91 74831 87572</span>
            </p>

          </div>
        </div>
      )}

    </div>
  );
}
