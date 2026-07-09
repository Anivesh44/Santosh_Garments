const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const authMiddleware = require('../middleware/auth');

// GET /api/products
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

// POST /api/products (admin)
router.post('/', authMiddleware, async (req, res) => {
  const { name, description, price, imageUrl } = req.body;
  if (!name || !price) return res.status(400).json({ message: 'Missing fields' });
  const product = new Product({ name, description, price, imageUrl });
  await product.save();
  res.status(201).json(product);
});

module.exports = router;
