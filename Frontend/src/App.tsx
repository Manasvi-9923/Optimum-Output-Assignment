import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ProductsPage } from "./pages/ProductsPage";
import { CreateOrderPage } from "./pages/CreateOrderPage";
import { OrdersPage } from "./pages/OrdersPage";
import { OrderDetailsPage } from "./pages/OrderDetailsPage";

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>
        <nav style={{ 
          padding: "16px 24px", 
          borderBottom: "1px solid #dee2e6", 
          display: "flex", 
          gap: 24,
          backgroundColor: "white",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>
          <Link 
            to="/" 
            style={{ 
              textDecoration: "none", 
              color: "#495057", 
              fontWeight: "500",
              padding: "8px 16px",
              borderRadius: "4px",
              transition: "background-color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e9ecef"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
          >
            Products
          </Link>
          <Link 
            to="/create-order" 
            style={{ 
              textDecoration: "none", 
              color: "#495057", 
              fontWeight: "500",
              padding: "8px 16px",
              borderRadius: "4px",
              transition: "background-color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e9ecef"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
          >
            Create Order
          </Link>
          <Link 
            to="/orders" 
            style={{ 
              textDecoration: "none", 
              color: "#495057", 
              fontWeight: "500",
              padding: "8px 16px",
              borderRadius: "4px",
              transition: "background-color 0.2s"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e9ecef"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
          >
            Orders
          </Link>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<ProductsPage />} />
            <Route path="/create-order" element={<CreateOrderPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/:id" element={<OrderDetailsPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};
