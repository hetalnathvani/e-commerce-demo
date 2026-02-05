const express = require('express');
const router = express.Router();
const { publishOrderCreated } = require('../kafka/producer');

// POST /order
router.post('/', async (req, res) => {
  const { orderId, productId, quantity } = req.body;

  // Basic validation
  if (!orderId || !productId || !quantity) {
    return res.status(400).json({
      message: 'Missing required fields'
    });
  }

  const order = {
    orderId,
    productId,
    quantity,
    status: 'CREATED'
  };

  console.log('Order received:', order);

  await publishOrderCreated(order);

  res.status(201).json({
    message: 'Order received successfully',
    order
  });
});

module.exports = router;
