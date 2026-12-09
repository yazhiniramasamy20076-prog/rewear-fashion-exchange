
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        category: {
            type: String,
            required: true,
            enum: [
                'Men',
                'Women',
                'Kids',
                'Accessories',
                'Tops',
                'Dresses',
                'Bottoms',
                'Jackets',
                'Ethnic Wear'
            ]
        },

        size: {
            type: String,
            required: true
        },

        color: {
            type: String,
            default: ''
        },

        condition: {
            type: String,
            required: true,
            enum: [
                'New',
                'Brand New',
                'Like New',
                'Good',
                'Fair'
            ]
        },

        image: {
            type: String,
            default: ''
        },

        // Actual money price in Indian Rupees
        price: {
            type: Number,
            required: true,
            min: 1
        },

        // ReWear Points required for purchase
        points: {
            type: Number,
            default: 10,
            min: 1
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        status: {
            type: String,
            enum: [
                'Available',
                'Exchange Pending',
                'Exchanged',
                'Sold'
            ],
            default: 'Available'
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
