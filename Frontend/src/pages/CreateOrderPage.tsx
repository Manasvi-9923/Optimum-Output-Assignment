import React from "react";
import { OrderForm } from "../components/OrderForm";
import { ProductList } from "../components/ProductList";

export const CreateOrderPage: React.FC = () => {
  return (
    <div style={{ padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
      <div>
        <OrderForm />
      </div>
      <div>
        <ProductList />
      </div>
    </div>
  );
};
