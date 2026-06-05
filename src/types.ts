/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  size: string;
  category: 'Whiskies' | 'Beers' | 'Rum' | 'Vodka' | 'Brandy' | 'Wine' | 'Gin';
  price: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface VisitorRecord {
  id?: string;
  name: string;
  timestamp: string;
}

export interface OrderRecord {
  id?: string;
  customer: string;
  items: string;
  amount: number;
  timestamp: string;
}

export interface AdminLog {
  id: string;
  type: 'VISITOR' | 'ORDER' | 'WEBHOOK_SUCCESS' | 'WEBHOOK_ERROR';
  title: string;
  message: string;
  timestamp: string;
}
