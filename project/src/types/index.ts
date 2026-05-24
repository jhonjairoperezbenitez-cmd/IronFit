export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: 'ropa' | 'accesorios';
  sizes: string[];
  stock: number;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
}

export interface Order {
  id: string;
  email: string;
  total: number;
  status: 'pending' | 'paid' | 'shipped' | 'cancelled';
  stripe_session_id: string;
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  size: string;
  price_at_purchase: number;
  created_at: string;
}
