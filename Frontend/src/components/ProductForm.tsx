import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";

export const ProductForm: React.FC = () => {
  const { create } = useProducts();
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: ""
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const price = parseFloat(formData.price);
    const stock = parseInt(formData.stock);

    if (!formData.name.trim()) {
      setError("Product name is required");
      return;
    }

    if (isNaN(price) || price <= 0) {
      setError("Price must be a positive number");
      return;
    }

    if (isNaN(stock) || stock < 0) {
      setError("Stock must be a non-negative number");
      return;
    }

    try {
      await create.mutateAsync({
        name: formData.name.trim(),
        price,
        stock
      });
      setSuccess("Product created successfully");
      setFormData({ name: "", price: "", stock: "" });
    } catch (err: any) {
      setError(err?.response?.data?.error || err.message || "Failed to create product");
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
      <h3>Add New Product</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 4 }}>Product Name:</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
            placeholder="Enter product name"
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 4 }}>Price:</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => handleChange("price", e.target.value)}
            style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
            placeholder="0.00"
          />
        </div>

        <div style={{ marginBottom: 12 }}>
          <label style={{ display: "block", marginBottom: 4 }}>Stock:</label>
          <input
            type="number"
            min="0"
            value={formData.stock}
            onChange={(e) => handleChange("stock", e.target.value)}
            style={{ width: "100%", padding: 8, border: "1px solid #ccc", borderRadius: 4 }}
            placeholder="0"
          />
        </div>

        <button
          type="submit"
          disabled={create.isLoading}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: 4,
            cursor: create.isLoading ? "not-allowed" : "pointer"
          }}
        >
          {create.isLoading ? "Creating..." : "Create Product"}
        </button>

        {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
        {success && <div style={{ color: "green", marginTop: 8 }}>{success}</div>}
      </form>
    </div>
  );
};

