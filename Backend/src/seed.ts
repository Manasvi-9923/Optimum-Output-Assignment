import db from "./config/db";

// Clear existing data and insert sample products
db.serialize(() => {
  db.run("DELETE FROM order_items");
  db.run("DELETE FROM orders");
  db.run("DELETE FROM products");

  const insertProduct = db.prepare("INSERT INTO products (name, price, stock) VALUES (?, ?, ?)");

  insertProduct.run("Laptop", 999.99, 10);
  insertProduct.run("Mouse", 29.99, 50);
  insertProduct.run("Keyboard", 79.99, 25);
  insertProduct.run("Monitor", 299.99, 15);
  insertProduct.run("Headphones", 149.99, 30);

  insertProduct.finalize();

  console.log("✅ Database seeded with sample products");

  // Close the database connection
  db.close();
});
