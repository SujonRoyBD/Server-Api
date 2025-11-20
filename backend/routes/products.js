const express = require("express");
const router = express.Router();

let products = [
  { id: 1, name: "Laptop", price: 1200, quantity: 10 },
  { id: 2, name: "Phone", price: 800, quantity: 20 },
  { id: 3, name: "Tablet", price: 600, quantity: 15 },
   { id: 4, name: "tv", price: 1200, quantity: 10 },
  { id: 5, name: "car", price: 800, quantity: 20 },
  { id: 6, name: "mouse", price: 600, quantity: 15 },
];

// GET /api/products
router.get("/", (req, res) => {
  res.json(products);
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  if (isNaN(productId)) return res.status(400).json({ message: "Invalid product id" });
  const product = products.find(p => p.id === productId);
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
});

// POST /api/products
router.post("/", (req, res) => {
  const { name, price, quantity } = req.body;
  const newProduct = { id: products.length + 1, name, price, quantity };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id
router.put("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  if (isNaN(productId)) return res.status(400).json({ message: "Invalid product id" });
  const productIndex = products.findIndex(p => p.id === productId);
  if (productIndex !== -1) {
    const { name, price, quantity } = req.body;
    products[productIndex] = { id: productId, name, price, quantity };
    res.json(products[productIndex]);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
});

// DELETE /api/products/:id
router.delete("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  if (isNaN(productId)) return res.status(400).json({ message: "Invalid product id" });
  products = products.filter(p => p.id !== productId);
  res.json({ message: "Product deleted successfully" });
});

module.exports = router;
