const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");

// POST /checkout
router.post("/", async (req, res) => {
  try {
    const { userId, shippingAddress, paymentMethod } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    // ambil cart + items + product
    const cart = await prisma.cart.findUnique({
      where: { userId: Number(userId) },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // hitung total
    const totalAmount = cart.items.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);

    // buat order + order items
    const order = await prisma.order.create({
      data: {
        userId: Number(userId),
        totalAmount,
        shippingAddress: shippingAddress
          ? JSON.stringify(shippingAddress)
          : null,
        paymentMethod: paymentMethod || null,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
          })),
        },
      },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    // kosongkan cart
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id },
    });

    res.status(201).json({
      message: "Checkout success",
      order,
    });
  } catch (err) {
    console.error("Error in checkout:", err);
    res.status(500).json({ error: "Failed to checkout" });
  }
});

module.exports = router;
