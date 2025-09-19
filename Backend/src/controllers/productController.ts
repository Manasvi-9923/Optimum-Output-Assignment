import { Request, Response } from "express";
import * as productModel from "../models/productModel";

export const listProducts = async (_req: Request, res: Response) => {
  try {
    const products = await productModel.getAllProducts();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, price, stock } = req.body;
    if (!name || typeof price !== "number" || typeof stock !== "number") {
      return res.status(400).json({ error: "name, price (number) and stock (number) are required" });
    }
    const id = await productModel.createProduct({ name, price, stock });
    const product = await productModel.getProductById(id);
    res.status(201).json(product);
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Failed to create product" });
  }
};
