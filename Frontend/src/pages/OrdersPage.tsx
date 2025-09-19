import React from "react";
import { OrdersList } from "../components/OrdersList";
import { useOrders } from "../hooks/useOrders";

export const OrdersPage: React.FC = () => {
  const { list } = useOrders();
  const { data: orders, isLoading, isError, error } = list;

  if (isLoading) return <div style={{ padding: 20 }}>Loading orders...</div>;
  if (isError) return <div style={{ padding: 20 }}>Error loading orders: {error?.message}</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Orders</h1>
      <OrdersList orders={orders || []} />
    </div>
  );
};
