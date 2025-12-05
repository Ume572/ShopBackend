const User = require("../models/user");
const jwt = require("jsonwebtoken");

const {generateAccess, generateRefresh} = require("../utils/token");


const sendAuthResponse = async(user,res,message = "Login Successful", statusCode = 200) =>{

  const accessToken = generateAccess(user._id);
  const refreshToken = generateRefresh(user._id);

  user.refreshToken = refreshToken;
  await user.save();

  return res.status(statusCode).json(
    {
      success:true,
      message,
      data:{
         _id: user._id,
      name: user.name,
      phone: user.phone,
      role: user.role,
      accessToken,
      refreshToken,
      }
    }
  )
}
// const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

// -------------------------------------------
// USER SIGNUP (MOBILE APP)
// -------------------------------------------
exports.signup = async (req, res) => {
  try {
    const { name, email, phone, city,password } = req.body;
    if (!name || !phone) return res.status(400).json({ message: "Name & Phone required" });

    const exists = await User.findOne({ phone });
    if (exists) return res.status(400).json({ message: "Phone already registered" });

    const user = await User.create({ 
      name, 
      email,
       phone,
       address: city,
       password, 
      });

    // res.status(201).json({
    //   success: true,
    //   message: "Signup successful",
    //   data: {
    //     _id: user._id,
    //     name: user.name,
    //     phone: user.phone,
    //     token: generateToken(user._id)
    //   }
    // });

    return sendAuthResponse(user,res,"Signup Successful",201)
  } catch (err) {
      console.error("Signup error:", err);
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// USER LOGIN (MOBILE APP)
// -------------------------------------------
// exports.login = async (req, res) => {
//   try {
//     const { phone } = req.body;
//     const user = await User.findOne({ phone });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     res.json({
//       success: true,
//       message: "Login successful",
//       data: {
//         _id: user._id,
//         name: user.name,
//         phone: user.phone,
//         token: generateToken(user._id)
//       }
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };
exports.login = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone required" });
    }

    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔹 Yaha agar tum password/OTP add karna chaho to baad me kar sakte ho

    return sendAuthResponse(user, res, "Login successful");
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: err.message });
  }
};
// -------------------------------------------
// ADMIN LOGIN (ADMIN PANEL)
// -------------------------------------------
// exports.adminLogin = async (req, res) => {
//   const { phone } = req.body;

//   const user = await User.findOne({ phone });
//   if (!user) return res.status(404).json({ message: "User not found" });

//   if (user.role !== "admin") {
//     return res.status(403).json({ message: "Not authorized" });
//   }

//   res.json({
//     success: true,
//     message: "Admin Login successful",
//     data: {
//       _id: user._id,
//       name: user.name,
//       role: user.role,
//       token: generateToken(user._id)
//     }
//   });
// };

exports.adminLogin = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone required" });
    }

    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized" });
    }

    return sendAuthResponse(user, res, "Admin login successful");
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ message: err.message });
  }
};


// -------------------------------------------
// REFRESH ACCESS TOKEN
// -------------------------------------------
exports.refreshAccessToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh token missing" });
    }

    // 🔹 Check refresh token in DB
    const user = await User.findOne({ refreshToken });
    if (!user) {
      return res.status(403).json({ message: "Invalid refresh token (no user)" });
    }

    // 🔹 Verify refresh token
    jwt.verify(refreshToken, process.env.REFRESH_SECRET, async (err, decoded) => {
      if (err) {
        return res.status(403).json({ message: "Invalid or expired refresh token" });
      }

      // 🔹 Option 1: Sirf new access token
      const newAccessToken = generateAccess(decoded.id);

      // 🔹 Option 2 (more secure): rotation – new refresh bhi
      const newRefreshToken = generateRefresh(decoded.id);
      user.refreshToken = newRefreshToken;
      await user.save();

      return res.json({
        success: true,
        message: "Token refreshed",
        data: {
          accessToken: newAccessToken,
          refreshToken: newRefreshToken,
        },
      });
    });
  } catch (err) {
    console.error("Refresh token error:", err);
    res.status(500).json({ message: err.message });
  }
};



// -------------------------------------------
// LOGOUT – refreshToken invalidate
// -------------------------------------------
exports.logout = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: "Refresh token required" });
    }

    const user = await User.findOne({ refreshToken });
    if (user) {
      user.refreshToken = null;
      await user.save();
    }

    return res.json({ success: true, message: "Logged out successfully" });
  } catch (err) {
    console.error("Logout error:", err);
    res.status(500).json({ message: err.message });
  }
};

// -------------------------------------------
// GET PROFILE
// -------------------------------------------
exports.getMyProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ success: true, data: user });
};
