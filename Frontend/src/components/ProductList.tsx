import React from "react";
import { useProducts } from "../hooks/useProducts";

export const ProductList: React.FC<{ onSelect?: (id: number) => void }> = ({ onSelect }) => {
  const { list } = useProducts();
  const { data: products, isLoading, isError, error } = list;

  if (isLoading) return (
    <div style={{ 
      padding: 20, 
      textAlign: "center", 
      color: "#6c757d",
      backgroundColor: "white",
      borderRadius: 8,
      border: "1px solid #dee2e6"
    }}>
      Loading products…
    </div>
  );
  
  if (isError) return (
    <div style={{ 
      padding: 20, 
      textAlign: "center", 
      color: "#dc3545",
      backgroundColor: "#f8d7da",
      borderRadius: 8,
      border: "1px solid #f5c6cb"
    }}>
      Error loading products: {error?.message || "Unknown error"}
    </div>
  );

  if (!products || products.length === 0) {
    return (
      <div style={{ 
        padding: 20, 
        textAlign: "center", 
        color: "#6c757d",
        backgroundColor: "white",
        borderRadius: 8,
        border: "1px solid #dee2e6"
      }}>
        No products found.
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "white", borderRadius: 8, border: "1px solid #dee2e6", overflow: "hidden" }}>
      <div style={{ padding: 16, borderBottom: "1px solid #dee2e6", backgroundColor: "#f8f9fa" }}>
        <h2 style={{ margin: 0, color: "#495057" }}>Products</h2>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#f8f9fa" }}>
              <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Name</th>
              <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Price</th>
              <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Stock</th>
              {onSelect && <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Action</th>}
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
                <td style={{ padding: 12, color: "#495057" }}>{p.name}</td>
                <td style={{ padding: 12, color: "#495057" }}>${p.price.toFixed(2)}</td>
                <td style={{ padding: 12, color: p.stock > 0 ? "#28a745" : "#dc3545", fontWeight: "500" }}>
                  {p.stock}
                </td>
                {onSelect && (
                  <td style={{ padding: 12 }}>
                    <button
                      disabled={p.stock <= 0}
                      onClick={() => onSelect(p.id)}
                      style={{ 
                        padding: "6px 12px",
                        backgroundColor: p.stock > 0 ? "#007bff" : "#6c757d",
                        color: "white",
                        border: "none",
                        borderRadius: 4,
                        cursor: p.stock > 0 ? "pointer" : "not-allowed",
                        fontSize: "14px"
                      }}
                    >
                      {p.stock > 0 ? "Add" : "Out of stock"}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
