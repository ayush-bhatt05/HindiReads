const express = require('express');
const { createAOrder, getOrderByEmail, getAllOrders } = require('./order.controller');

const router =  express.Router();

// get all orders for admin - must come BEFORE the POST to avoid conflicts
router.get("/", getAllOrders);

// get orders by user email 
router.get("/email/:email", getOrderByEmail);

// create order endpoint
router.post("/", createAOrder);

module.exports = router;
