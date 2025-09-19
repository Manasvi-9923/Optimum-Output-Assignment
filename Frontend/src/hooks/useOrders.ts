import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createOrder, fetchOrders, fetchOrderById } from "../api/orders";

export const useOrders = () => {
  const qc = useQueryClient();

  const list = useQuery(["orders"], fetchOrders, { refetchOnWindowFocus: false });

  const create = useMutation(createOrder, {
    onSuccess: () => {
      // refresh orders and products (stock changed)
      qc.invalidateQueries(["orders"]);
      qc.invalidateQueries(["products"]);
    }
  });

  return {
    list,
    create,
    getById: (id: number) => useQuery(["orders", id], () => fetchOrderById(id))
  };
};
