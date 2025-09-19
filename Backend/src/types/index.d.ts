export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export interface OrderItem {
  id?: number;
  order_id?: number;
  product_id: number;
  quantity: number;
  price_at_purchase?: number;
}

export interface Order {
  id?: number;
  created_at?: string;
  items?: Array<OrderItem & { name?: string }>;
}
