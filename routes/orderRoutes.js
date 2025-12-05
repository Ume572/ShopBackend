const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

router.post("/place", auth, createOrder);
router.get("/my-orders", auth, getUserOrders);

router.get("/all", getAllOrders); // admin
router.put("/update/:id",auth, updateOrderStatus)
module.exports = router;
