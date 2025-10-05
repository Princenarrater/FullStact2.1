const express = require('express');
const Product = require('../models/product.model.js'); // Import the Product model
const router = express.Router();

// --- CRUD OPERATIONS ---

// 1. CREATE a new product (POST /products)
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product); // 201 Created
  } catch (error) {
    res.status(400).json({ message: error.message }); // 400 Bad Request
  }
});

// 2. READ all products (GET /products)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products); // 200 OK
  } catch (error) {
    res.status(500).json({ message: error.message }); // 500 Internal Server Error
  }
});

// 3. UPDATE a product by ID (PUT /products/:id)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndUpdate(id, req.body, { new: true });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' }); // 404 Not Found
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// 4. DELETE a product by ID (DELETE /products/:id)
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    // Respond exactly as requested in your expected output
    res.status(200).json({ message: 'Product deleted', product: product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;