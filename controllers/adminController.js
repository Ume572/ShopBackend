const Product = require("../models/product");
const Order = require("../models/order");
const User = require("../models/user");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();

    const latestOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate("user", "name phone");

    const latestUsers = await User.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
      },
      latest: {
        orders: latestOrders,
        users: latestUsers
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, data: users });
};

exports.getAllOrders = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 }).populate("user");
  res.json({ success: true, data: orders });
};

exports.getOrderDetails = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("user").populate("items.product");
  res.json({ success: true, data: order });
};
