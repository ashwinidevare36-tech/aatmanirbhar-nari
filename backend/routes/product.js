
const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const {
  authMiddleware,
  entrepreneurOnly,
  adminOnly
} = require('../middleware/authMiddleware');

const router = express.Router();


// GET MY PRODUCTS - ENTREPRENEUR ONLY
router.get(
  '/my-products',
  authMiddleware,
  entrepreneurOnly,
  async (req, res) => {
    try {
      const products = await Product.find({
        owner: req.user.id
      }).sort({ createdAt: -1 });

      res.json(products);

    } catch (error) {
      console.error('My Products Error:', error.message);

      res.status(500).json({
        message: 'Unable to fetch products'
      });
    }
  }
);


// ADD PRODUCT - ENTREPRENEUR ONLY
router.post(
  '/',
  authMiddleware,
  entrepreneurOnly,
  async (req, res) => {
    try {
      const { name, category, price, description } = req.body;

      if (
        !name ||
        !category ||
        price === undefined ||
        price === null ||
        !description
      ) {
        return res.status(400).json({
          message: 'All fields are required'
        });
      }

      const numericPrice = Number(price);

      if (!Number.isFinite(numericPrice) || numericPrice < 0) {
        return res.status(400).json({
          message: 'Please enter a valid product price'
        });
      }

      const product = await Product.create({
        owner: req.user.id,
        name: name.trim(),
        category,
        price: numericPrice,
        description: description.trim()
      });

      res.status(201).json({
        message: 'Product Added Successfully!',
        product
      });

    } catch (error) {
      console.error('Add Product Error:', error.message);

      res.status(500).json({
        message: 'Unable to add product'
      });
    }
  }
);


// GET ALL PRODUCTS - PUBLIC / CUSTOMER
router.get('/all', async (req, res) => {
  try {
    const products = await Product.find()
      .populate('owner', 'fullName')
      .sort({ createdAt: -1 });

    res.json(products);

  } catch (error) {
    console.error('All Products Error:', error.message);

    res.status(500).json({
      message: 'Unable to fetch products'
    });
  }
});


// ADMIN: GET ALL PRODUCTS
router.get(
  '/admin/all',
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const products = await Product.find()
        .populate('owner', 'fullName email')
        .sort({ createdAt: -1 });

      res.json(products);

    } catch (error) {
      console.error('Admin Products Error:', error.message);

      res.status(500).json({
        message: 'Unable to fetch products'
      });
    }
  }
);


// ADMIN: DELETE ANY PRODUCT
router.delete(
  '/admin/:id',
  authMiddleware,
  adminOnly,
  async (req, res) => {
    try {
      const productId = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return res.status(400).json({
          message: 'Invalid product ID'
        });
      }

      const product = await Product.findByIdAndDelete(productId);

      if (!product) {
        return res.status(404).json({
          message: 'Product not found'
        });
      }

      res.json({
        message: 'Product Deleted Successfully!'
      });

    } catch (error) {
      console.error('Admin Delete Product Error:', error.message);

      res.status(500).json({
        message: 'Unable to delete product'
      });
    }
  }
);


// UPDATE OWN PRODUCT - ENTREPRENEUR ONLY
router.put(
  '/:id',
  authMiddleware,
  entrepreneurOnly,
  async (req, res) => {
    try {
      const productId = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return res.status(400).json({
          message: 'Invalid product ID'
        });
      }

      const { name, category, price, description } = req.body;

      if (
        !name ||
        !category ||
        price === undefined ||
        price === null ||
        !description
      ) {
        return res.status(400).json({
          message: 'All fields are required'
        });
      }

      const numericPrice = Number(price);

      if (!Number.isFinite(numericPrice) || numericPrice < 0) {
        return res.status(400).json({
          message: 'Please enter a valid product price'
        });
      }

      const product = await Product.findOneAndUpdate(
        {
          _id: productId,
          owner: req.user.id
        },
        {
          name: name.trim(),
          category,
          price: numericPrice,
          description: description.trim()
        },
        {
          new: true,
          runValidators: true
        }
      );

      if (!product) {
        return res.status(404).json({
          message: 'Product not found'
        });
      }

      res.json({
        message: 'Product Updated Successfully!',
        product
      });

    } catch (error) {
      console.error('Update Product Error:', error.message);

      res.status(500).json({
        message: 'Unable to update product'
      });
    }
  }
);


// DELETE OWN PRODUCT - ENTREPRENEUR ONLY
router.delete(
  '/:id',
  authMiddleware,
  entrepreneurOnly,
  async (req, res) => {
    try {
      const productId = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(productId)) {
        return res.status(400).json({
          message: 'Invalid product ID'
        });
      }

      const product = await Product.findOneAndDelete({
        _id: productId,
        owner: req.user.id
      });

      if (!product) {
        return res.status(404).json({
          message: 'Product not found'
        });
      }

      res.json({
        message: 'Product Deleted Successfully!'
      });

    } catch (error) {
      console.error('Delete Product Error:', error.message);

      res.status(500).json({
        message: 'Unable to delete product'
      });
    }
  }
);

console.log('PRODUCT ROUTES LOADED');

module.exports = router;
