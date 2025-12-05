const Category = require('../models/category');

exports.createCategory = async (req, res) => {
  try {
    const body = req.body;
    const cat = await Category.create(body);
    
    console.log(cat,"category")
    res.status(201).json({ success: true, data: cat });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCategory = async (req, res) => {
  try {
    const cat = await Category.findById(req.params.id);

    if (!cat) {
      return res.status(404).json({ message: "Category not found" });
    }

    res.json({ success: true, data: cat });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// admin panel 
exports.getCategories = async (req, res) => {
  try {
    const cats = await Category.find();
    res.json({ success: true, data: cats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.updateCategory = async (req, res) => {
  try {
    const cat = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ success: true, data: cat });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCategory = async (req, res) => {
  try {
    await Category.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
