import api from "./axios";
import { Product } from "../types";

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await api.get("/products");
  return data;
};

export const createProduct = async (payload: { name: string; price: number; stock: number }) => {
  const { data } = await api.post("/products", payload);
  return data;
};
