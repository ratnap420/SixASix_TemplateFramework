// Backend/index.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const productsRouter = require("./api/products");
const ordersRouter = require("./api/orders");
const cartRouter = require("./api/cart");
const checkoutRouter = require("./api/checkout");
const setupRouter = require("./api/setup");

const app = express();

// ===== MIDDLEWARE =====
app.use(cors());           // izinkan FE akses BE
app.use(express.json());   // agar BE bisa baca JSON body

// ===== ROUTES =====
app.get("/", (req, res) => {
  res.json({ message: "SixASix Anime Merch API Running" });
});

// Produk
app.use("/products", productsRouter);

// Cart
app.use("/cart", cartRouter);

// Checkout (buat order dari cart)
app.use("/checkout", checkoutRouter);

// Orders (lihat riwayat order)
app.use("/orders", ordersRouter);

// Setup admin (opsional, hanya sekali jalan)
app.use("/setup", setupRouter);

// ===== START SERVER =====
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`✅ API running on http://localhost:${PORT}`);
});
