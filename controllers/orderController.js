const Order = require('../models/order');
const Cart = require('../models/cart');

// PLACE ORDER FROM CART
// exports.createOrder = async (req, res) => {
//   try {
//     const { address } = req.body;

//     // Load user cart
//       let cart = await Cart.findOne({ user: req.user._id })
//       .populate("items.product");  

//     if (!cart || cart.items.length === 0) {
//       return res.status(400).json({ message: "Cart is empty" });
//     }

//     // Calculate total
//     const totalAmount = cart.items.reduce((sum, item) => {
//       return sum + item.price * item.qty;
//     }, 0);

//     // Create order
//     const order = await Order.create({
//       user: req.user._id,
//       items: cart.items,
//       total: totalAmount,
//       address,
//       status: "pending"
//     });

//     // Clear the cart
//     cart.items = [];
//     await cart.save();

//     res.status(201).json({ success: true, data: order });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
exports.createOrder = async (req, res) => {
  try {
    const { address } = req.body;

    // Load user cart with full product details
    let cart = await Cart.findOne({ user: req.user._id })
      .populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalAmount = cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);

    // FIX APPLY HERE
    const formattedItems = cart.items.map((i) => ({
      product: i.product._id,   // required for populate later
      sku: i.sku,
      qty: i.qty,
      price: i.price
    }));

    const order = await Order.create({
      user: req.user._id,
      items: formattedItems,
      total: totalAmount,
      address,
      status: "pending"
    });

    cart.items = [];
    await cart.save();

    res.status(201).json({ success: true, data: order });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET USER ORDERS
exports.getUserOrders = async (req, res) => {
  try {
const orders = await Order.find({ user: req.user._id })
  .populate("items.product")   // <-- ADD THIS
  .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADMIN — GET ALL ORDERS
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user")
        .populate("items.product") 
      .sort({ createdAt: -1 });

    res.json({ success: true, data: orders });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrderStatus = async (req,res)=>{
  try {
    const {status} = req.body;
    const {id} = req.params;


    const allowed = ["pending","confirmed","shipped","delivered","cancelled"];

    if(!allowed.includes(status)){
      return res.status(400).json({message:'Invalid Order Status'});
    }

    const order = await Order.findByIdAndUpdate(
      id,
      {status},
      {new:true}
    )
    .populate('user')
    .populate('items.product');

    if(!order){
            return res.status(404).json({ message: "Order not found" });
    }
    res.json({ success: true, message: "Status updated", data: order });
  } catch (err) {
      res.status(500).json({ message: err.message });
  }
};
