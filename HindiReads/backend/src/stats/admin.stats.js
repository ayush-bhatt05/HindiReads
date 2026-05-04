const mongoose = require('mongoose');
const express = require('express');
const Order = require('../orders/order.model');
const Book = require('../books/book.model');
const User = require('../users/user.model');
const verifyAdminToken = require('../middleware/verifyAdminToken');
const Subscriber = require('../subscribers/subscriber.model');

const router = express.Router();


// Protected stats endpoint
router.get("/", verifyAdminToken, async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const totalSales = await Order.aggregate([{$group:{_id:null, totalSales:{$sum:"$totalPrice"}}}]);
        const trendingBooksCount = await Book.aggregate([{ $match: { trending: true } }, { $count: "trendingBooksCount" }]);
        const trendingBooks = trendingBooksCount.length > 0 ? trendingBooksCount[0].trendingBooksCount : 0;
const totalBooks = await Book.countDocuments();
        const totalUsers = await User.countDocuments({role: 'user'});
        const totalSubscribers = await Subscriber.countDocuments();
        const monthlySales = await Order.aggregate([
            {$group: {
                _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
                totalSales: { $sum: "$totalPrice" },
                totalOrders: { $sum: 1 }
            }},
            { $sort: { _id: 1 } }
        ]);

res.status(200).json({ totalOrders, totalSales: totalSales[0]?.totalSales || 0, trendingBooks, totalBooks, totalUsers, totalSubscribers, monthlySales });
    } catch (error) {
        console.error("Error fetching admin stats:", error);
        res.status(500).json({ message: "Failed to fetch admin stats" });
    }
});

// Get all users for admin
router.get("/users", verifyAdminToken, async (req, res) => {
    try {
        const users = await User.find({role: 'user'}).select('-password');
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Failed to fetch users" });
    }
});

// Get all orders for admin - using a different path to avoid conflicts with user orders endpoint
router.get("/all-orders", verifyAdminToken, async (req, res) => {
    try {
        const orders = await Order.find().sort({createdAt: -1}).populate('productIds');
        res.status(200).json(orders);
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({ message: "Failed to fetch orders" });
    }
});

// Get unique customers from orders (people who have ordered books)
router.get("/order-customers", verifyAdminToken, async (req, res) => {
    try {
        const orders = await Order.find().sort({createdAt: -1}).populate('productIds');
        
        // Group orders by email to get unique customers with their order details
        const customerMap = new Map();
        
        orders.forEach(order => {
            if (!customerMap.has(order.email)) {
                customerMap.set(order.email, {
                    _id: order._id,
                    name: order.name,
                    email: order.email,
                    phone: order.phone,
                    address: order.address,
                    totalOrders: 1,
                    totalSpent: order.totalPrice,
                    createdAt: order.createdAt,
                    lastOrderDate: order.createdAt,
                    books: order.productIds || []
                });
            } else {
                const existing = customerMap.get(order.email);
                existing.totalOrders += 1;
                existing.totalSpent += order.totalPrice;
                if (new Date(order.createdAt) > new Date(existing.lastOrderDate)) {
                    existing.lastOrderDate = order.createdAt;
                }
            }
        });
        
const customers = Array.from(customerMap.values());
        res.status(200).json(customers);
    } catch (error) {
        console.error("Error fetching order customers:", error);
        res.status(500).json({ message: "Failed to fetch order customers" });
    }
});

// Get subscriber count for dashboard
router.get("/subscribers", verifyAdminToken, async (req, res) => {
    try {
        const totalSubscribers = await Subscriber.countDocuments();
        const subscribers = await Subscriber.find().sort({ createdAt: -1 }).limit(10);
        res.status(200).json({ totalSubscribers, subscribers });
    } catch (error) {
        console.error("Error fetching subscribers:", error);
        res.status(500).json({ message: "Failed to fetch subscribers" });
    }
});

module.exports = router;
