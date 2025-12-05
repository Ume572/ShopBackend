

const express = require("express");
const router = express.Router();

const {
      signup,
      login, 
      adminLogin,
      getMyProfile,
      refreshAccessToken,
      logout
 } = require("../controllers/authController");
const auth = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);

// ⭐ ADMIN LOGIN ROUTE
router.post("/admin-login", adminLogin);

// USER PROFILE
router.get("/me", auth, getMyProfile);

// 🔹 Naya: Refresh Access Token
router.post("/refresh-token", refreshAccessToken);

// 🔹 Naya: Logout (invalidate refresh)
router.post("/logout", logout);

module.exports = router;
