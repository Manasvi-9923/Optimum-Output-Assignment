import { Request, Response } from "express";
import * as orderModel from "../models/orderModel";

export const createOrderHandler = async (req: Request, res: Response) => {
  try {
    const items = req.body.items;
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "items array required" });
    }
    // items should be [{product_id, quantity}, ...]
    const orderId = await orderModel.createOrder(items);
    const order = await orderModel.getOrderById(orderId);
    res.status(201).json(order);
  } catch (err: any) {
    return res.status(400).json({ error: err.message || "Failed to create order" });
  }
};

export const listOrders = async (_req: Request, res: Response) => {
  try {
    const orders = await orderModel.getAllOrders();
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid order id" });
    const order = await orderModel.getOrderById(id);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ error: "Failed to fetch order" });
  }
};
