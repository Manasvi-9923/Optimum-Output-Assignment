import db from "../config/db";
import { Order, OrderItem } from "../types";

// Create order transactionally: checks stock, inserts order + order_items, updates stock.
export const createOrder = (items: OrderItem[]): Promise<number> => {
  return new Promise((resolve, reject) => {
    if (!items || items.length === 0) {
      reject(new Error("Order must contain at least one item"));
      return;
    }

    db.serialize(() => {
      db.run("BEGIN TRANSACTION");

      // Validate stock
      let stockValid = true;
      let validationError: string | null = null;

      const validateStock = (index: number) => {
        if (index >= items.length) {
          if (!stockValid) {
            db.run("ROLLBACK");
            reject(new Error(validationError!));
            return;
          }
          // All stock validated, create order
          createOrderRecord();
          return;
        }

        const item = items[index];
        db.get("SELECT stock, name FROM products WHERE id = ?", [item.product_id], (err, row: any) => {
          if (err) {
            db.run("ROLLBACK");
            reject(err);
            return;
          }
          if (!row) {
            stockValid = false;
            validationError = `Product id ${item.product_id} not found`;
            db.run("ROLLBACK");
            reject(new Error(validationError));
            return;
          }
          if (row.stock < item.quantity) {
            stockValid = false;
            validationError = `Insufficient stock for product ${row.name} (id ${item.product_id})`;
            db.run("ROLLBACK");
            reject(new Error(validationError));
            return;
          }
          validateStock(index + 1);
        });
      };

      const createOrderRecord = () => {
        db.run("INSERT INTO orders DEFAULT VALUES", function(err) {
          if (err) {
            db.run("ROLLBACK");
            reject(err);
            return;
          }
          const orderId = this.lastID;
          processOrderItems(orderId, 0);
        });
      };

      const processOrderItems = (orderId: number, index: number) => {
        if (index >= items.length) {
          db.run("COMMIT", (err) => {
            if (err) reject(err);
            else resolve(orderId);
          });
          return;
        }

        const item = items[index];
        db.get("SELECT price FROM products WHERE id = ?", [item.product_id], (err, product: any) => {
          if (err) {
            db.run("ROLLBACK");
            reject(err);
            return;
          }

          const price = product.price;
          
          // Insert order item
          db.run(
            "INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)",
            [orderId, item.product_id, item.quantity, price],
            (err) => {
              if (err) {
                db.run("ROLLBACK");
                reject(err);
                return;
              }

              // Update stock
              db.run("UPDATE products SET stock = stock - ? WHERE id = ?", [item.quantity, item.product_id], (err) => {
                if (err) {
                  db.run("ROLLBACK");
                  reject(err);
                  return;
                }
                processOrderItems(orderId, index + 1);
              });
            }
          );
        });
      };

      validateStock(0);
    });
  });
};

export const getAllOrders = (): Promise<Order[]> => {
  return new Promise((resolve, reject) => {
    db.all("SELECT id, created_at FROM orders ORDER BY id DESC", (err, rows) => {
      if (err) reject(err);
      else resolve(rows as Order[]);
    });
  });
};

export const getOrderById = (orderId: number): Promise<Order | null> => {
  return new Promise((resolve, reject) => {
    db.get("SELECT id, created_at FROM orders WHERE id = ?", [orderId], (err, order: any) => {
      if (err) {
        reject(err);
        return;
      }
      if (!order) {
        resolve(null);
        return;
      }

      db.all(
        `SELECT oi.id, oi.product_id, oi.quantity, oi.price_at_purchase, p.name
         FROM order_items oi
         JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ?`,
        [orderId],
        (err, items: any[]) => {
          if (err) {
            reject(err);
            return;
          }
          resolve({ ...order, items });
        }
      );
    });
  });
};
