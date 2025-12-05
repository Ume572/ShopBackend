const Cart = require("../models/cart");

exports.getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  res.json({ success: true, data: cart || { items: [] } });
};

exports.addToCart = async (req, res) => {
  const { productId, sku, qty,price } = req.body;

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      items: [{ product: productId, sku, qty ,price}]
    });
  } else {
    const item = cart.items.find(i => i.product.toString() === productId.toString());
    if (item) {
        item.qty += qty;
    item.price = price;
     } else{ cart.items.push({ product: productId, sku, qty ,price});
    }
    await cart.save();
  }

  res.json({ success: true, data: cart });
};

exports.updateQty = async (req, res) => {
  const { itemId, qty } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  const item = cart.items.id(itemId);
  item.qty = qty;
  await cart.save();

  res.json({ success: true, data: cart });
};

exports.removeItem = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.json({ success: true });

    cart.items = cart.items.filter(i => i._id.toString() !== req.params.itemId);

    await cart.save();

    res.json({ success: true, data: cart });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.clearCart = async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.json({ success: true });
};
