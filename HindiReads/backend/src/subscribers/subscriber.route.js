const express = require('express');
const { createSubscriber, getAllSubscribers } = require('./subscriber.controller');
const verifyAdminToken = require('../middleware/verifyAdminToken');

const router = express.Router();

// Public route - subscribe
router.post('/', createSubscriber);

// Protected route - get all subscribers (admin only)
router.get('/', verifyAdminToken, getAllSubscribers);

module.exports = router;
