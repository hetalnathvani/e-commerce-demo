const express = require('express');

const app = express();

// Middleware to read JSON body
app.use(express.json());

// Routes
const orderRoutes = require('./routes/order.routes');
app.use('/order', orderRoutes);

// Start server
const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Order service running on port ${PORT}`);
});
