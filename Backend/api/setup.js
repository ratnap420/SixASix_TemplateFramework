const express = require("express");
const router = express.Router();
const prisma = require("../lib/prisma");
const bcrypt = require("bcryptjs");

router.post("/", async (req, res) => {
  try {
    const adminExists = await prisma.user.findFirst({
      where: { role: "ADMIN" },
    });

    if (adminExists) {
      return res.status(400).json({ error: "Admin already exists" });
    }

    const hashed = await bcrypt.hash("admin123", 10);

    const admin = await prisma.user.create({
      data: {
        email: "admin@sixasix.com",
        name: "Admin",
        password: hashed,
        role: "ADMIN",
      },
    });

    res.status(201).json({ message: "Admin created", admin });
  } catch (err) {
    console.error("Error setup admin:", err);
    res.status(500).json({ error: "Failed to setup admin" });
  }
});

module.exports = router;
