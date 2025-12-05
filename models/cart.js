const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      sku: { type: String },
      qty: { type: Number, default: 1 },
      price:{ type :Number} 
    }
  ]
});

module.exports = mongoose.model("Cart", cartSchema);
