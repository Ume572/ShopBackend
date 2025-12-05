const express = require("express");
const router = express.Router();

const adminAuth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const { 
  getDashboardStats,
  getAllUsers,
  getAllOrders,
  getOrderDetails
} = require("../controllers/adminController");

// ADMIN PROTECTED ROUTES
router.get("/stats", adminAuth, role("admin"), getDashboardStats);
router.get("/users", adminAuth, role("admin"), getAllUsers);
router.get("/orders", adminAuth, role("admin"), getAllOrders);
router.get("/orders/:id", adminAuth, role("admin"), getOrderDetails);

module.exports = router;
