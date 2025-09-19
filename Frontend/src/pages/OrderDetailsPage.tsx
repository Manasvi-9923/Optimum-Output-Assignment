import React from "react";
import { useParams } from "react-router-dom";
import { useOrders } from "../hooks/useOrders";

export const OrderDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const numericId = Number(id);
  const query = useOrders().getById(numericId);

  if (query.isLoading) return (
    <div style={{ 
      padding: 20, 
      textAlign: "center", 
      color: "#6c757d",
      backgroundColor: "white",
      borderRadius: 8,
      border: "1px solid #dee2e6",
      margin: 16
    }}>
      Loading order…
    </div>
  );
  
  if (query.isError) return (
    <div style={{ 
      padding: 20, 
      textAlign: "center", 
      color: "#dc3545",
      backgroundColor: "#f8d7da",
      borderRadius: 8,
      border: "1px solid #f5c6cb",
      margin: 16
    }}>
      Error loading order
    </div>
  );
  
  if (!query.data) return (
    <div style={{ 
      padding: 20, 
      textAlign: "center", 
      color: "#6c757d",
      backgroundColor: "white",
      borderRadius: 8,
      border: "1px solid #dee2e6",
      margin: 16
    }}>
      Order not found
    </div>
  );

  const order = query.data;
  const totalAmount = order.items?.reduce((sum, item) => sum + (item.price_at_purchase || 0) * item.quantity, 0) || 0;

  return (
    <div style={{ padding: 16 }}>
      <div style={{ backgroundColor: "white", borderRadius: 8, border: "1px solid #dee2e6", padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h1 style={{ margin: 0, color: "#495057" }}>Order #{order.id}</h1>
          <div style={{ color: "#6c757d", fontSize: "14px" }}>
            Created: {new Date(order.created_at).toLocaleString()}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 16px 0", color: "#495057" }}>Order Items</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#f8f9fa" }}>
                  <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Product</th>
                  <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Quantity</th>
                  <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Unit Price</th>
                  <th style={{ padding: 12, textAlign: "left", borderBottom: "1px solid #dee2e6", color: "#495057" }}>Line Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items?.map((it) => (
                  <tr key={`${it.product_id}-${it.quantity}`} style={{ borderBottom: "1px solid #f0f0f0" }}>
                    <td style={{ padding: 12, color: "#495057" }}>{it.name}</td>
                    <td style={{ padding: 12, color: "#495057" }}>{it.quantity}</td>
                    <td style={{ padding: 12, color: "#495057" }}>${(it.price_at_purchase || 0).toFixed(2)}</td>
                    <td style={{ padding: 12, color: "#495057", fontWeight: "500" }}>
                      ${((it.price_at_purchase || 0) * it.quantity).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ 
          borderTop: "2px solid #dee2e6", 
          paddingTop: 16, 
          display: "flex", 
          justifyContent: "flex-end" 
        }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "18px", fontWeight: "600", color: "#495057" }}>
              Total: ${totalAmount.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
