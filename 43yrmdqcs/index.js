require('dotenv').config(); // Load environment variables from .env file
const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/product.routes');

const app = express();

// --- Middleware ---
// This allows the server to understand JSON data sent in request bodies
app.use(express.json());

// --- Routes ---
// Use the product routes for any request to /products
app.use('/products', productRoutes);

// --- Database Connection & Server Start ---
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Successfully connected to MongoDB!');
    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ Connection to MongoDB failed!', error);
  });