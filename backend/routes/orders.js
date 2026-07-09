const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const authMiddleware = require('../middleware/auth');

// POST /api/orders
router.post('/', async (req, res) => {
  const { items, customer, total } = req.body;
  if (!items || !customer) return res.status(400).json({ message: 'Missing fields' });
  const order = new Order({ items, customer, total });
  await order.save();
  res.status(201).json(order);
});

// GET /api/orders (for admin)
router.get('/', authMiddleware, async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;
