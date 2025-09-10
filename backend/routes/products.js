const express = require('express');
const router = express.Router();
const fs = require('fs');
const Product = require('../models/Product');
const { uploadMultiple, handleUploadError } = require('../middleware/upload');
const { cloudinary } = require('../config/cloudinary');

// GET all products
router.get('/', async (req, res) => {
  try {
    const { search = '', category = 'all', sortBy = 'name', order = 'asc' } = req.query;

    const filter = {};
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'all') {
      filter.category = category;
    }

    const sort = {};
    const dir = order === 'desc' ? -1 : 1;
    if (sortBy === 'price') sort.price = dir;
    else if (sortBy === 'category') sort.category = dir;
    else if (sortBy === 'created_date') sort.createdAt = dir;
    else sort.name = dir;

    const products = await Product.find(filter).sort(sort);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET a single product by id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST create a new product with image upload
router.post('/', uploadMultiple, handleUploadError, async (req, res) => {
  try {
    const { name, price, description, category, in_stock } = req.body;
    if (!name || !price || !description || !category) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Process uploaded images
    const images = [];
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          // Upload to Cloudinary
          const result = await cloudinary.uploader.upload(file.path, {
            folder: 'paisawapas/products',
            transformation: [
              { width: 800, height: 600, crop: 'limit' },
              { quality: 'auto' }
            ]
          });
          
          images.push({
            url: result.secure_url,
            public_id: result.public_id,
            alt: `${name} product image`
          });
          
          // Delete temporary file
          fs.unlinkSync(file.path);
        } catch (uploadErr) {
          console.error('Error uploading to Cloudinary:', uploadErr);
          // Clean up temporary file
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        }
      }
    }

    // For backward compatibility, set image_url to first image if available
    const image_url = images.length > 0 ? images[0].url : '';

    const product = new Product({ 
      name, 
      price: parseFloat(price), 
      description, 
      category, 
      images,
      image_url,
      in_stock: in_stock === 'true' || in_stock === true 
    });
    
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    // If there's an error, clean up uploaded images
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });
    }
    res.status(400).json({ error: err.message });
  }
});

// PUT update a product with image upload
router.put('/:id', uploadMultiple, handleUploadError, async (req, res) => {
  try {
    const { name, price, description, category, in_stock, existingImages } = req.body;
    
    // Get existing product
    const existingProduct = await Product.findById(req.params.id);
    if (!existingProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let images = existingProduct.images || [];
    
    // Parse existing images if provided
    if (existingImages) {
      try {
        images = JSON.parse(existingImages);
      } catch (e) {
        // If parsing fails, keep existing images
      }
    }

    // Add new uploaded images
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        try {
          // Upload to Cloudinary
          const result = await cloudinary.uploader.upload(file.path, {
            folder: 'paisawapas/products',
            transformation: [
              { width: 800, height: 600, crop: 'limit' },
              { quality: 'auto' }
            ]
          });
          
          images.push({
            url: result.secure_url,
            public_id: result.public_id,
            alt: `${name || existingProduct.name} product image`
          });
          
          // Delete temporary file
          fs.unlinkSync(file.path);
        } catch (uploadErr) {
          console.error('Error uploading to Cloudinary:', uploadErr);
          // Clean up temporary file
          if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
          }
        }
      }
    }

    // For backward compatibility, set image_url to first image if available
    const image_url = images.length > 0 ? images[0].url : '';

    const updateData = {
      name: name || existingProduct.name,
      price: price ? parseFloat(price) : existingProduct.price,
      description: description || existingProduct.description,
      category: category || existingProduct.category,
      images,
      image_url,
      in_stock: in_stock !== undefined ? (in_stock === 'true' || in_stock === true) : existingProduct.in_stock
    };

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    
    res.json(product);
  } catch (err) {
    // If there's an error, clean up uploaded images
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });
    }
    res.status(400).json({ error: err.message });
  }
});

// DELETE a product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    // Delete images from Cloudinary
    if (product.images && product.images.length > 0) {
      const publicIds = product.images.map(img => img.public_id);
      await cloudinary.api.delete_resources(publicIds);
    }
    
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE a specific image from a product
router.delete('/:id/images/:publicId', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Remove image from product
    product.images = product.images.filter(img => img.public_id !== req.params.publicId);
    
    // Update image_url if it was the deleted image
    if (product.image_url && product.images.length > 0) {
      product.image_url = product.images[0].url;
    } else if (product.images.length === 0) {
      product.image_url = '';
    }
    
    // Delete image from Cloudinary
    await cloudinary.uploader.destroy(req.params.publicId);
    
    await product.save();
    res.json(product);
  } catch (err) {
    console.error('Error in DELETE image route:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
