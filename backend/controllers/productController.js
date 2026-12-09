
const Product = require('../models/Product');

// 1. Add a new clothing product
const addProduct = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            size,
            color,
            condition,
            price,
            points
        } = req.body;

        const owner = req.user._id;

        // Validate required fields
        if (
            !title ||
            !description ||
            !category ||
            !size ||
            !condition ||
            price === undefined ||
            price === ''
        ) {
            return res.status(400).json({
                message: 'Please fill all required fields'
            });
        }

        // Validate INR price
        const productPrice = Number(price);

        if (!Number.isFinite(productPrice) || productPrice < 1) {
            return res.status(400).json({
                message: 'Please enter a valid price in rupees'
            });
        }

        // Validate ReWear Points
        const productPoints =
            points === undefined || points === ''
                ? 10
                : Number(points);

        if (
            !Number.isInteger(productPoints) ||
            productPoints < 1
        ) {
            return res.status(400).json({
                message: 'Please enter valid ReWear Points'
            });
        }

        // Validate clothing image
        if (!req.file) {
            return res.status(400).json({
                message: 'Please upload a clothing image'
            });
        }

        // Save product in MongoDB
        const product = await Product.create({
            title: title.trim(),
            description,
            category,
            size,
            color,
            condition,
            price: productPrice,
            points: productPoints,
            image: `/uploads/${req.file.filename}`,
            owner
        });

        return res.status(201).json({
            message: 'Product added successfully!',
            product
        });

    } catch (error) {
        console.error('ADD PRODUCT ERROR:', error);

        return res.status(500).json({
            message: 'Failed to add product',
            error: error.message
        });
    }
};


// 2. Get all available products
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({
            status: 'Available'
        }).populate('owner', 'name email');

        return res.status(200).json({
            message: 'Products fetched successfully',
            count: products.length,
            products
        });

    } catch (error) {
        console.error('GET PRODUCTS ERROR:', error);

        return res.status(500).json({
            message: 'Failed to fetch products',
            error: error.message
        });
    }
};


// 3. Get product by ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(
            req.params.id
        ).populate('owner', 'name email');

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product fetched successfully',
            product
        });

    } catch (error) {
        console.error('GET PRODUCT ERROR:', error);

        return res.status(400).json({
            message: 'Invalid product ID or request failed',
            error: error.message
        });
    }
};


// 4. Get products belonging to logged-in user
const getMyProducts = async (req, res) => {
    try {
        const products = await Product.find({
            owner: req.user._id
        });

        return res.status(200).json({
            message: 'Your products fetched successfully',
            count: products.length,
            products
        });

    } catch (error) {
        console.error('MY PRODUCTS ERROR:', error);

        return res.status(500).json({
            message: 'Failed to fetch your products',
            error: error.message
        });
    }
};


// 5. Delete a product
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        if (
            product.owner.toString() !==
            req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'You cannot delete this product'
            });
        }

        if (product.status !== 'Available') {
            return res.status(400).json({
                message: 'Only available products can be deleted'
            });
        }

        await Product.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            message: 'Product deleted successfully!'
        });

    } catch (error) {
        console.error('DELETE PRODUCT ERROR:', error);

        return res.status(500).json({
            message: 'Failed to delete product',
            error: error.message
        });
    }
};


// Export all controllers
module.exports = {
    addProduct,
    getProducts,
    getProductById,
    getMyProducts,
    deleteProduct
};
