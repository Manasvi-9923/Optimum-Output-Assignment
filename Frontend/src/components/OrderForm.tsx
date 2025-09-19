import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { useOrders } from "../hooks/useOrders";
import { Product } from "../types";

type Line = { product_id: number | null; quantity: number };

export const OrderForm: React.FC = () => {
  const { list } = useProducts();
  const { data: products } = list;
  const { create } = useOrders();

  const [lines, setLines] = useState<Line[]>([{ product_id: null, quantity: 1 }]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const addLine = () => setLines([...lines, { product_id: null, quantity: 1 }]);
  const removeLine = (idx: number) => setLines(lines.filter((_, i) => i !== idx));

  const onChangeProduct = (idx: number, pid: number) => {
    const copy = [...lines];
    copy[idx].product_id = pid;
    setLines(copy);
  };

  const onChangeQty = (idx: number, qty: number) => {
    const copy = [...lines];
    copy[idx].quantity = qty;
    setLines(copy);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const validLines = lines.filter((l) => l.product_id && l.quantity > 0) as Line[];
    if (validLines.length === 0) {
      setError("Add at least one product with quantity.");
      return;
    }

    try {
      await create.mutateAsync({
        items: validLines.map((l) => ({ product_id: l.product_id as number, quantity: l.quantity }))
      });
      setSuccess("Order created successfully");
      setLines([{ product_id: null, quantity: 1 }]);
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message || "Failed to create order");
    }
  };

  const productOptions = ((): Product[] => products || [])();

  return (
    <div style={{ backgroundColor: "white", borderRadius: 8, border: "1px solid #dee2e6", padding: 20 }}>
      <h2 style={{ margin: "0 0 20px 0", color: "#495057" }}>Create Order</h2>
      <form onSubmit={submit}>
        {lines.map((ln, idx) => (
          <div key={idx} style={{ 
            marginBottom: 16, 
            padding: 16, 
            border: "1px solid #e9ecef", 
            borderRadius: 6,
            backgroundColor: "#f8f9fa"
          }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <label style={{ display: "block", marginBottom: 4, fontSize: "14px", color: "#495057" }}>
                  Product:
                </label>
                <select
                  value={ln.product_id ?? ""}
                  onChange={(e) => onChangeProduct(idx, Number(e.target.value))}
                  required
                  style={{
                    width: "100%",
                    padding: 8,
                    border: "1px solid #ced4da",
                    borderRadius: 4,
                    fontSize: "14px"
                  }}
                >
                  <option value="">-- select product --</option>
                  {productOptions.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (stock: {p.stock})
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ minWidth: 100 }}>
                <label style={{ display: "block", marginBottom: 4, fontSize: "14px", color: "#495057" }}>
                  Quantity:
                </label>
                <input
                  type="number"
                  min={1}
                  value={ln.quantity}
                  onChange={(e) => onChangeQty(idx, Number(e.target.value))}
                  style={{
                    width: "100%",
                    padding: 8,
                    border: "1px solid #ced4da",
                    borderRadius: 4,
                    fontSize: "14px"
                  }}
                  required
                />
              </div>
              <div style={{ alignSelf: "flex-end" }}>
                <button 
                  type="button" 
                  onClick={() => removeLine(idx)} 
                  disabled={lines.length === 1}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: lines.length === 1 ? "#6c757d" : "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: 4,
                    cursor: lines.length === 1 ? "not-allowed" : "pointer",
                    fontSize: "14px"
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 16 }}>
          <button 
            type="button" 
            onClick={addLine}
            style={{
              padding: "10px 16px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: "14px"
            }}
          >
            + Add product line
          </button>
        </div>

        <div style={{ marginTop: 20, display: "flex", gap: 12 }}>
          <button 
            type="submit" 
            disabled={create.isLoading}
            style={{
              padding: "12px 24px",
              backgroundColor: create.isLoading ? "#6c757d" : "#007bff",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: create.isLoading ? "not-allowed" : "pointer",
              fontSize: "16px",
              fontWeight: "500"
            }}
          >
            {create.isLoading ? "Creating…" : "Create Order"}
          </button>
        </div>

        {error && (
          <div style={{ 
            color: "#721c24", 
            backgroundColor: "#f8d7da",
            border: "1px solid #f5c6cb",
            padding: 12,
            borderRadius: 4,
            marginTop: 16
          }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{ 
            color: "#155724", 
            backgroundColor: "#d4edda",
            border: "1px solid #c3e6cb",
            padding: 12,
            borderRadius: 4,
            marginTop: 16
          }}>
            {success}
          </div>
        )}
      </form>
    </div>
  );
};
