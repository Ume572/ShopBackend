const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const cartCtrl = require("../controllers/cartController");

router.get("/", auth, cartCtrl.getCart);
router.post("/add", auth, cartCtrl.addToCart);
router.put("/update", auth, cartCtrl.updateQty);
router.delete("/remove/:itemId", auth, cartCtrl.removeItem);
router.delete("/clear", auth, cartCtrl.clearCart);

module.exports = router;
