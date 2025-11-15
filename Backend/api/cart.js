const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// helper: find or create cart
async function getOrCreateCart(userId) {
  let cart = await prisma.cart.findUnique({
    where: { userId },
    include: {
      items: {
        include: { product: true },
      },
    },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: {
        userId,
      },
      include: {
        items: {
          include: { product: true },
        },
      },
    });
  }

  return cart;
}

// GET /cart/:userId → detail cart + items
router.get("/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (!userId) return res.status(400).json({ error: "Invalid userId" });

    const cart = await getOrCreateCart(userId);
    res.json(cart);
  } catch (err) {
    console.error("Error get cart:", err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

// POST /cart/:userId → tambah / increment item
router.post("/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const { productId, quantity = 1 } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({ error: "userId and productId required" });
    }

    const cart = await getOrCreateCart(userId);

    const item = await prisma.cartItem.upsert({
      where: {
        cartId_productId: { cartId: cart.id, productId }, // dari @@unique([cartId, productId])
      },
      update: { quantity: { increment: quantity } },
      create: { cartId: cart.id, productId, quantity },
      include: { product: true },
    });

    res.status(201).json(item);
  } catch (err) {
    console.error("Error add cart item:", err);
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

// PUT /cart/item/:itemId → update quantity
router.put("/item/:itemId", async (req, res) => {
  try {
    const itemId = Number(req.params.itemId);
    const { quantity } = req.body;

    if (!itemId || typeof quantity !== "number") {
      return res.status(400).json({ error: "Invalid data" });
    }

    const item = await prisma.cartItem.update({
      where: { id: itemId },
      data: { quantity },
      include: { product: true, cart: true },
    });

    res.json(item);
  } catch (err) {
    console.error("Error update cart item:", err);
    res.status(500).json({ error: "Failed to update cart item" });
  }
});

// DELETE /cart/item/:itemId → hapus item
router.delete("/item/:itemId", async (req, res) => {
  try {
    const itemId = Number(req.params.itemId);

    await prisma.cartItem.delete({
      where: { id: itemId },
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Error delete cart item:", err);
    res.status(500).json({ error: "Failed to delete cart item" });
  }
});

module.exports = router;
