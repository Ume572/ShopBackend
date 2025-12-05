// // const express = require("express");
// // const upload = require("../middleware/upload");
// // const router = express.Router();
// // const {
// //   createProduct,
// //   getProducts,
// //   getProduct,
// //   updateProduct,
// //   deleteProduct,
// // } = require("../controllers/productController");


// // router.post("/upload-image", upload.single("image"), (req, res) => {
// //   return res.json({
// //     success: true,
// //     url: req.file.path,   // Cloudinary URL
// //   });
// // });

// // router.post("/create", createProduct);
// // router.get("/", getProducts);
// // router.get("/:id", getProduct);
// // router.put("/:id", updateProduct);
// // router.delete("/:id", deleteProduct);

// // module.exports = router;


// const express = require("express");
// const router = express.Router();
// const upload = require("../middleware/uploadMiddleware");

// const {
//   createProduct,
//   getProducts,
//   getProduct,
//   updateProduct,
//   deleteProduct,
// } = require("../controllers/productController");

// // ⭐ MUST BE ABOVE :id ROUTES
// router.post("/upload-image", upload.single("image"), (req, res) => {
//   const imagePath = `/uploads/products/${req.file.filename}`;

//   return res.json({
//     success: true,
//     url: imagePath,
//   });
// });

// router.post("/create", createProduct);
// router.get("/", getProducts);
// router.get("/:id", getProduct);
// router.put("/:id", updateProduct);
// router.delete("/:id", deleteProduct);

// module.exports = router;



const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// ⭐ Upload + Compress Image
router.post("/upload-image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const inputPath = req.file.path; // utils/temp/xyz.jpg
    const outputFilename = `${Date.now()}-compressed.jpg`;
    const outputPath = path.join("utils/upload/products", outputFilename);

    // 🔥 Compress with SHARP
    await sharp(inputPath)
      .resize(800) // width 800
      .jpeg({ quality: 70 })
      .toFile(outputPath);

    // ❗ Remove temp original
    fs.unlinkSync(inputPath);

    // Public URL for frontend
    const imageUrl = `/uploads/products/${outputFilename}`;

    return res.json({
      success: true,
      url: imageUrl,
    });
  } catch (err) {
    console.error("Error in image upload:", err);
    res.status(500).json({ error: "Image upload failed" });
  }
});

router.post("/create", createProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
