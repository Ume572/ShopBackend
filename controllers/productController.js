const Product = require('../models/product');

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
  try {
    const body = req.body;

    if (!body.title) {
      return res.status(400).json({ message: 'Title required' });
    }

    body.slug = body.title.toLowerCase().split(" ").join("-");

    const product = await Product.create(body);

    res.status(201).json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL PRODUCTS
// exports.getProducts = async (req, res) => {
//   try {
//     const products = await Product.find().sort({ createdAt: -1 });
//     res.json({ success: true, data: products });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


    // GET ALL PRODUCTS (Search + Filter + Sort + Pagination)
exports.getProducts = async (req, res) => {
  try {
    // -----------------------------------
    // 1) PAGINATION
    // -----------------------------------
    let page = Number(req.query.page) || 1;      // user ne ?page=2 diya to use hoga
    let limit = Number(req.query.limit) || 10;   // ?limit=20, default = 10
    let skip = (page - 1) * limit;               // skip formula

    // -----------------------------------
    // 2) SEARCH 
    // -----------------------------------
    let search = req.query.search || "";
    let searchQuery = search
      ? {
          $or: [
            { title: { $regex: search, $options: "i" } },      // title search
            { description: { $regex: search, $options: "i" } } // description search
          ]
        }
      : {};

    // -----------------------------------
    // 3) FILTERING
    // -----------------------------------
    let filter = {};

    // Filter by category
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Filter by min/max price
    if (req.query.minPrice || req.query.maxPrice) {
      filter["skus.price"] = {};
      if (req.query.minPrice) filter["skus.price"].$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filter["skus.price"].$lte = Number(req.query.maxPrice);
    }

    // Only active products
    if (req.query.active === "true") {
      filter.isActive = true;
    }

    // -----------------------------------
    // 4) SORTING
    // -----------------------------------
    let sort = {};

    if (req.query.sortBy) {
      const order = req.query.order === "asc" ? 1 : -1;

      if (req.query.sortBy === "price") {
        sort["skus.price"] = order; // sort by SKU price
      } else {
        sort[req.query.sortBy] = order;
      }
    } else {
      sort.createdAt = -1; // default newest first
    }

    // -----------------------------------
    // 5) FINAL QUERY (MONGO)
    // -----------------------------------
    const products = await Product.find({
      ...searchQuery,
      ...filter,
    })
      .sort(sort)
      .skip(skip)
      .limit(limit);

    // Count total products
    const total = await Product.countDocuments({
      ...searchQuery,
      ...filter
    });

    // -----------------------------------
    // 6) RESPONSE
    // -----------------------------------
    res.json({
      success: true,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      data: products
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// GET SINGLE PRODUCT
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product)
      return res.status(404).json({ message: 'Product not found' });

    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
