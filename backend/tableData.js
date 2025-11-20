// const express = require("express");
// const cors = require("cors");

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Sample data: Products table simulation
// let products = [
//   { id: 1, name: "Laptop", price: 1200, quantity: 10 },
//   { id: 2, name: "Phone", price: 800, quantity: 20 },
//   { id: 3, name: "Tablet", price: 600, quantity: 15 },
// ];

// // Get all products
// app.get("/api/products", (req, res) => {
//   res.json(products);
// });

// // Get product by id
// app.get("/api/products/:id", (req, res) => {
//   const productId = parseInt(req.params.id);
//   if (isNaN(productId)) {
//     return res.status(400).json({ message: "Invalid product id" });
//   }
//   const product = products.find(p => p.id === productId);
//   if (product) {
//     res.json(product);
//   } else {
//     res.status(404).json({ message: "Product not found" });
//   }
// });

// // Add new product
// app.post("/api/products", (req, res) => {
//   const { name, price, quantity } = req.body;
//   const newProduct = {
//     id: products.length + 1,
//     name,
//     price,
//     quantity,
//   };
//   products.push(newProduct);
//   res.status(201).json(newProduct);
// });

// // Update product by id
// app.put("/api/products/:id", (req, res) => {
//   const productId = parseInt(req.params.id);
//   if (isNaN(productId)) {
//     return res.status(400).json({ message: "Invalid product id" });
//   }
//   const productIndex = products.findIndex(p => p.id === productId);
//   if (productIndex !== -1) {
//     const { name, price, quantity } = req.body;
//     products[productIndex] = { id: productId, name, price, quantity };
//     res.json(products[productIndex]);
//   } else {
//     res.status(404).json({ message: "Product not found" });
//   }
// });

// // Delete product by id
// app.delete("/api/products/:id", (req, res) => {
//   const productId = parseInt(req.params.id);
//   if (isNaN(productId)) {
//     return res.status(400).json({ message: "Invalid product id" });
//   }
//   products = products.filter(p => p.id !== productId);
//   res.json({ message: "Product deleted successfully" });
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });
