import React from "react";
import { ProductList } from "../components/ProductList";
import { ProductForm } from "../components/ProductForm";

export const ProductsPage: React.FC = () => {
  return (
    <div style={{ padding: 16 }}>
      <h1>Products</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 16 }}>
        <div>
          <ProductForm />
        </div>
        <div>
          <ProductList />
        </div>
      </div>
    </div>
  );
};
