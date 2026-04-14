import express from "express";
import User from "../models/User.js";

const router = express.Router();

// REGISTER
router.post("/register", async (req, res) => {
  const { email, name } = req.body;

  try {
    const existing = await User.findOne({ email });

    if (existing)
      return res.json({ success: false, msg: "Email already exists" });

    const user = await User.create({ email, name });

    res.json({
      success: true,
      email: user.email,
      name: user.name
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user)
      return res.json({ success: false, msg: "User not found" });

    res.json({
      success: true,
      email: user.email,
      name: user.name
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, msg: "Server error" });
  }
});

export default router;
