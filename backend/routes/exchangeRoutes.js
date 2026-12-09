
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');

const {
    createExchangeRequest,
    getReceivedRequests,
    getSentRequests,
    acceptExchangeRequest,
    rejectExchangeRequest
} = require('../controllers/exchangeController');
router.post('/request', protect, createExchangeRequest);


router.get('/received', protect, getReceivedRequests);


router.get('/sent', protect, getSentRequests);


router.put('/accept/:id', protect, acceptExchangeRequest);


router.put('/reject/:id', protect, rejectExchangeRequest);

module.exports = router;
