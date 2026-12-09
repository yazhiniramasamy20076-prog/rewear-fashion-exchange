
const Exchange = require('../models/Exchange');
const Product = require('../models/Product');

// 1. CREATE EXCHANGE REQUEST
const createExchangeRequest = async (req, res) => {
    try {
        const { productId, offeredProduct, message } = req.body;
        const requester = req.user._id;

        if (!productId) {
            return res.status(400).json({
                message: 'Product ID is required'
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        if (product.status !== 'Available') {
            return res.status(400).json({
                message: 'Product is not available for exchange'
            });
        }

        if (product.owner.toString() === requester.toString()) {
            return res.status(400).json({
                message: 'You cannot request your own product'
            });
        }

        const existingRequest = await Exchange.findOne({
            product: productId,
            requester,
            status: 'Pending'
        });

        if (existingRequest) {
            return res.status(400).json({
                message: 'You already requested this product'
            });
        }

        // Validate optional offered product
        if (offeredProduct) {
            const offered = await Product.findById(offeredProduct);

            if (!offered) {
                return res.status(404).json({
                    message: 'Offered product not found'
                });
            }

            if (offered.owner.toString() !== requester.toString()) {
                return res.status(403).json({
                    message: 'You can only offer your own product'
                });
            }

            if (offered.status !== 'Available') {
                return res.status(400).json({
                    message: 'Your offered product is not available'
                });
            }
        }

        const exchange = await Exchange.create({
            product: productId,
            requester,
            owner: product.owner,
            offeredProduct: offeredProduct || null,
            message: message || ''
        });

        return res.status(201).json({
            message: 'Exchange request sent successfully!',
            exchange
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to create exchange request',
            error: error.message
        });
    }
};


// 2. GET RECEIVED EXCHANGE REQUESTS
const getReceivedRequests = async (req, res) => {
    try {
        const requests = await Exchange.find({
            owner: req.user._id
        })
            .populate('product')
            .populate('requester', 'name email')
            .populate('offeredProduct');

        return res.status(200).json({
            count: requests.length,
            requests
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch received requests',
            error: error.message
        });
    }
};


// 3. GET SENT EXCHANGE REQUESTS
const getSentRequests = async (req, res) => {
    try {
        const requests = await Exchange.find({
            requester: req.user._id
        })
            .populate('product')
            .populate('owner', 'name email')
            .populate('offeredProduct');

        return res.status(200).json({
            count: requests.length,
            requests
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to fetch sent requests',
            error: error.message
        });
    }
};


// 4. ACCEPT EXCHANGE REQUEST
const acceptExchangeRequest = async (req, res) => {
    try {
        const exchange = await Exchange.findById(req.params.id);

        if (!exchange) {
            return res.status(404).json({
                message: 'Exchange request not found'
            });
        }

        if (exchange.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: 'You are not allowed to accept this request'
            });
        }

        if (exchange.status !== 'Pending') {
            return res.status(400).json({
                message: 'This request is no longer pending'
            });
        }

        const product = await Product.findById(exchange.product);

        if (!product || product.status !== 'Available') {
            return res.status(400).json({
                message: 'Product is no longer available'
            });
        }

        if (exchange.offeredProduct) {
            const offered = await Product.findById(exchange.offeredProduct);

            if (!offered || offered.status !== 'Available') {
                return res.status(400).json({
                    message: 'Offered product is no longer available'
                });
            }

            offered.status = 'Exchanged';
            await offered.save();
        }

        exchange.status = 'Accepted';
        await exchange.save();

        product.status = 'Exchange Pending';
        await product.save();

        return res.status(200).json({
            message: 'Exchange request accepted successfully!',
            exchange
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to accept exchange request',
            error: error.message
        });
    }
};


// 5. REJECT EXCHANGE REQUEST
const rejectExchangeRequest = async (req, res) => {
    try {
        const exchange = await Exchange.findById(req.params.id);

        if (!exchange) {
            return res.status(404).json({
                message: 'Exchange request not found'
            });
        }

        if (exchange.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: 'You are not allowed to reject this request'
            });
        }

        if (exchange.status !== 'Pending') {
            return res.status(400).json({
                message: 'This request is no longer pending'
            });
        }

        exchange.status = 'Rejected';
        await exchange.save();

        return res.status(200).json({
            message: 'Exchange request rejected successfully!',
            exchange
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Failed to reject exchange request',
            error: error.message
        });
    }
};


module.exports = {
    createExchangeRequest,
    getReceivedRequests,
    getSentRequests,
    acceptExchangeRequest,
    rejectExchangeRequest
};
