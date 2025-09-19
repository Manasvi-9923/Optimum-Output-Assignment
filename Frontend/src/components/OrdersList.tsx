import React from "react";
import { Link } from "react-router-dom";
import { Order } from "../types";

interface OrdersListProps {
  orders: Order[];
}

export const OrdersList: React.FC<OrdersListProps> = ({ orders }) => {
  if (orders.length === 0) {
    return <div>No orders found.</div>;
  }

  return (
    <div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", borderBottom: "1px solid #ddd" }}>
            <th>Order ID</th>
            <th>Created At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} style={{ borderBottom: "1px solid #f0f0f0" }}>
              <td>#{order.id}</td>
              <td>{new Date(order.created_at).toLocaleString()}</td>
              <td>
                <Link to={`/orders/${order.id}`} style={{ color: "#007bff", textDecoration: "none" }}>
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
