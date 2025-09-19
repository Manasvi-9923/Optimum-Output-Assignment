export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export interface OrderItem {
  product_id: number;
  quantity: number;
  price_at_purchase?: number;
  name?: string;
}

export interface Order {
  id: number;
  created_at: string;
  items?: OrderItem[];
}
