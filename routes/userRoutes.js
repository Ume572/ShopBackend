const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getUser, updateUser } = require("../controllers/userController");

// logged-in user profile
router.get("/profile", auth, getUser);

// update logged-in user
router.put("/profile", auth, updateUser);

module.exports = router;
