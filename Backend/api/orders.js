const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// GET /orders?userId=1 → order per user
router.get("/", async (req, res) => {
  try {
    const userId = req.query.userId ? Number(req.query.userId) : undefined;

    const orders = await prisma.order.findMany({
      where: userId ? { userId } : {},
      include: {
        items: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json(orders);
  } catch (err) {
    console.error("Error get orders:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

module.exports = router;
