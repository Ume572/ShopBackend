const mongoose = require('mongoose');

const skuSchema = new mongoose.Schema({
  sku: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  mrp: Number,
  stock: { type: Number, default: 0 },
  attributes: { type: Map, of: String } // e.g. size: "M", color: "red"
});

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  slug: { type: String, index: true },
  description: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
  images: [String],
  skus: [skuSchema],
  tags: [String],
  isActive: { type: Boolean, default: true },
  status: { 
  type: String, 
  enum: ["active", "inactive", "out-of-stock"], 
  default: "active" 
}

}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
