import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchProducts, createProduct } from "../api/products";

export const useProducts = () => {
  const queryClient = useQueryClient();

  const list = useQuery(["products"], fetchProducts, {
    refetchOnWindowFocus: false
  });

  const create = useMutation(createProduct, {
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    }
  });

  return {
    list,
    create
  };
};
