
const express = require('express');
const router = express.Router();

const upload = require('../middleware/upload');
const protect = require('../middleware/authMiddleware');

const {
    addProduct,
    getProducts,
    getProductById,
    getMyProducts,
    deleteProduct
} = require('../controllers/productController');


// 1. Get all available products
router.get('/', getProducts);


// 2. Get logged-in user's products
router.get('/my-products', protect, getMyProducts);


// 3. Add a new product
router.post(
    '/add',
    protect,
    upload.single('image'),
    addProduct
);


// 4. Get product by ID
router.get('/:id', getProductById);


// 5. Delete product
router.delete('/:id', protect, deleteProduct);


module.exports = router;
