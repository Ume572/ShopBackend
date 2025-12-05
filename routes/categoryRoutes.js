const express = require("express");
const router = express.Router();

const { 
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");

// IMPORTANT ORDER (DO NOT CHANGE)

// 1️⃣ Get all categories
router.get("/", getCategories);

// 2️⃣ Create category
router.post("/create", createCategory);

// 3️⃣ Get single category
router.get("/:id", getCategory);

// 4️⃣ Update category
router.put("/:id", updateCategory);

// 5️⃣ Delete category
router.delete("/:id", deleteCategory);

module.exports = router;
