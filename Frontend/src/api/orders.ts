import api from "./axios";
import { Order } from "../types";

export const createOrder = async (payload: { items: { product_id: number; quantity: number }[] }) => {
  const { data } = await api.post("/orders", payload);
  return data;
};

export const fetchOrders = async (): Promise<Order[]> => {
  const { data } = await api.get("/orders");
  return data;
};

export const fetchOrderById = async (id: number): Promise<Order> => {
  const { data } = await api.get(`/orders/${id}`);
  return data;
};
