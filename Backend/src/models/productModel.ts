import db from "../config/db";
import { Product } from "../types";

export const getAllProducts = (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    db.all("SELECT id, name, price, stock FROM products ORDER BY id DESC", (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Product[]);
    });
  });
};

export const getProductById = (id: number): Promise<Product | undefined> => {
  return new Promise((resolve, reject) => {
    db.get("SELECT id, name, price, stock FROM products WHERE id = ?", [id], (err, row) => {
      if (err) reject(err);
      else resolve(row as Product | undefined);
    });
  });
};

export const createProduct = (p: { name: string; price: number; stock: number }): Promise<number> => {
  return new Promise((resolve, reject) => {
    db.run("INSERT INTO products (name, price, stock) VALUES (?, ?, ?)", [p.name, p.price, p.stock], function(err) {
      if (err) reject(err);
      else resolve(this.lastID);
    });
  });
};

export const updateProductStock = (id: number, newStock: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run("UPDATE products SET stock = ? WHERE id = ?", [newStock, id], (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};

export const adjustProductStockBy = (id: number, diff: number): Promise<void> => {
  return new Promise((resolve, reject) => {
    db.run("UPDATE products SET stock = stock + ? WHERE id = ?", [diff, id], (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};
