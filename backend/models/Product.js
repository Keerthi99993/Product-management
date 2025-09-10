const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    description: 'Product name',
  },
  price: {
    type: Number,
    required: true,
    description: 'Product price',
  },
  description: {
    type: String,
    required: true,
    description: 'Product description',
  },
  category: {
    type: String,
    enum: [
      'electronics',
      'clothing',
      'home',
      'books',
      'sports',
      'beauty',
      'toys',
      'food',
      'automotive',
      'other',
    ],
    default: 'other',
    required: true,
    description: 'Product category',
  },
  images: [{
    url: {
      type: String,
      required: true,
      description: 'Product image URL',
    },
    public_id: {
      type: String,
      required: true,
      description: 'Cloudinary public ID for image management',
    },
    alt: {
      type: String,
      description: 'Alt text for accessibility',
    }
  }],
  // Keep image_url for backward compatibility
  image_url: {
    type: String,
    description: 'Primary product image URL (deprecated, use images array)',
  },
  in_stock: {
    type: Boolean,
    default: true,
    description: 'Is the product in stock?',
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
