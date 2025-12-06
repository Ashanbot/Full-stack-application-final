const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Cloudinary storage configuration
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'products',
    allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  },
});

const upload = multer({ storage: storage });

// Get products with pagination logic
const getProductsWithPagination = async (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  
  const [products, total] = await Promise.all([
    Product.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 }),
    Product.countDocuments(),
  ]);
  
  const totalPages = Math.ceil(total / limit);

  return {
    total,
    page,
    pageSize: limit,
    totalPages,
    products,
  };
};

// Create product logic
const createProduct = async (productData, file) => {
  const newProductData = { ...productData };
  
  if (file) {
    newProductData.image = file.path;
    newProductData.imagePublicId = file.filename;
  }
  
  const product = new Product(newProductData);
  const savedProduct = await product.save();
  
  return savedProduct;
};

// Update product logic
const updateProduct = async (productId, productData, file) => {
  const updateData = { ...productData };
  
  if (file) {
    updateData.image = file.path;
    updateData.imagePublicId = file.filename;
  }
  
  const product = await Product.findByIdAndUpdate(productId, updateData, { new: true });
  if (!product) {
    throw new Error('Product not found');
  }
  
  return product;
};

// Delete product logic
const deleteProduct = async (productId) => {
  const product = await Product.findByIdAndDelete(productId);
  if (!product) {
    throw new Error('Product not found');
  }
  return { message: 'Product deleted successfully' };
};

// Get product by ID logic
const getProductById = async (productId) => {
  const product = await Product.findById(productId);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

module.exports = {
  upload,
  getProductsWithPagination,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductById
};