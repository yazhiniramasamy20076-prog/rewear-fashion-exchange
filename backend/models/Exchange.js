
const mongoose = require('mongoose');

const exchangeSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },
        requester: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        offeredProduct: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            default: null
        },
        message: {
            type: String,
            default: ''
        },
        status: {
            type: String,
            enum: ['Pending', 'Accepted', 'Rejected', 'Completed', 'Cancelled'],
            default: 'Pending'
        }
    },
    { timestamps: true }
);

const Exchange = mongoose.model('Exchange', exchangeSchema);

module.exports = Exchange;
