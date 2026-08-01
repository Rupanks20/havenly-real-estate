import express from "express";
import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Property from "../models/Property.js";
import Inquiry from "../models/Inquiry.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();
router.use(protect, admin);

// Dashboard stats
router.get(
  "/stats",
  asyncHandler(async (req, res) => {
    const [users, properties, pending, inquiries] = await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      Property.countDocuments({ status: "Pending" }),
      Inquiry.countDocuments(),
    ]);
    res.json({ users, properties, pending, inquiries });
  })
);

// Users management
router.get(
  "/users",
  asyncHandler(async (req, res) => {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  })
);

router.put(
  "/users/:id/block",
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ _id: user._id, isBlocked: user.isBlocked });
  })
);

router.delete(
  "/users/:id",
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("User not found");
    }
    await user.deleteOne();
    res.json({ message: "User removed" });
  })
);

// Properties management (approve/reject/list all)
router.get(
  "/properties",
  asyncHandler(async (req, res) => {
    const { status } = req.query;
    const query = status ? { status } : {};
    const properties = await Property.find(query)
      .populate("owner", "name email")
      .sort({ createdAt: -1 });
    res.json(properties);
  })
);

router.put(
  "/properties/:id/status",
  asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id);
    if (!property) {
      res.status(404);
      throw new Error("Property not found");
    }
    property.status = req.body.status;
    await property.save();
    res.json(property);
  })
);

export default router;
