export interface Product {
  id: number;
  name: string;
  price: number;
  category?: string | null;
  images?: string | null;
  description?: string | null;
  colors?: string | null;
  stock?: number | null;
  created_at?: string;
}

export interface SliderProduct {
  id: number;
  name: string;
  price: number;
  oldPrice: number | null;
  image?: string | null;
  discountPercent: number | null;
  description?: string | null;
  colors?: string | null;
}

export interface CategoryItem {
  id: number;
  name: string;
  image: string;
  count: string;
  icon: string;
}

export interface CartItem {
  id: number;
  product_id: number;
  name: string;
  image: string | null;
  price: number;
  color: string | null;
  quantity: number;
}

export interface CartData {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  total: number;
}

export interface RegisterPayload {
  fullname: string;
  phone: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  identifier: string;
  password: string;
}

export interface DiscountValidationResult {
  valid: boolean;
  message?: string;
  percent?: number;
  discountPercent?: number;
}

export interface ShippingAddress {
  fullname: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
}

export interface CheckoutPayload extends ShippingAddress {
  items: CartItem[];
  subtotal: number;
  discountPercent?: number;
  discountAmount: number;
  total: number;
  discountCode?: string | null;
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface UserProfile {
  id: number;
  auth_user_id: string;
  fullname: string;
  phone: string | null;
  email: string;
  created_at?: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price: number;
  total: number;
  selected_color?: string | null;
}

export interface Order {
  id: number;
  user_id: number;
  order_number: string;
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  status: string;
  shipping_address: string | ShippingAddress;
  created_at?: string;
  order_items?: OrderItem[];
}
