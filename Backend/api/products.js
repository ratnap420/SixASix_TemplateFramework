const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// GET /products → semua produk
router.get("/", async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (err) {
    console.error("Error get products:", err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// GET /products/:id → detail produk
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await prisma.product.findUnique({ where: { id } });

    if (!product) return res.status(404).json({ error: "Product not found" });

    res.json(product);
  } catch (err) {
    console.error("Error get product:", err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

module.exports = router;
