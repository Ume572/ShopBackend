const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

dotenv.config();

const app = express();


// ✅ Body parser MUST be here (top par)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());

// ✅ Connect DB
connectDB();

app.use("/api/user", userRoutes);

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/admin", require("./routes/adminRoutes"));

app.use("/uploads", express.static("utils/upload"));

app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

app.use("/api/cart", require("./routes/cartRoutes"));

app.get("/", (req, res) => {
  res.send("✅ Backend is Running");
});

app.listen(3000, "0.0.0.0", () => console.log("✅ Server running on port 3000"));
