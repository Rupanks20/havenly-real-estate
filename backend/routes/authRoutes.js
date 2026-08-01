import express from "express";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route POST /api/auth/register
router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { name, email, password, phone, role } = req.body;
    if (!name || !email || !password) {
      res.status(400);
      throw new Error("Please fill all required fields");
    }
    const exists = await User.findOne({ email });
    if (exists) {
      res.status(400);
      throw new Error("User already exists with this email");
    }
    const allowedRole = role === "owner" ? "owner" : "user";
    const user = await User.create({ name, email, password, phone, role: allowedRole });
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  })
);

// @route POST /api/auth/login
router.post(
  "/login",
  asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password");
    }
    if (user.isBlocked) {
      res.status(403);
      throw new Error("Your account has been blocked. Contact support.");
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    });
  })
);

// @route GET /api/auth/me
router.get(
  "/me",
  protect,
  asyncHandler(async (req, res) => {
    res.json(req.user);
  })
);

export default router;
