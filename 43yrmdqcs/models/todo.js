const mongoose = require('mongoose');

// Define the schema for the Product
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required.'], // Basic validation
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Product price is required.'],
    },
    category: {
      type: String,
      required: [true, 'Product category is required.'],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt fields
  }
);

// Create a model from the schema
const Product = mongoose.model('Product', productSchema);

// Export the model
module.exports = Product;