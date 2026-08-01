import express from "express";
import asyncHandler from "express-async-handler";
import Inquiry from "../models/Inquiry.js";
import Property from "../models/Property.js";
import { protect, ownerOrAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Contact the owner of a property
router.post(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const { propertyId, name, email, phone, message } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) {
      res.status(404);
      throw new Error("Property not found");
    }
    const inquiry = await Inquiry.create({
      property: property._id,
      owner: property.owner,
      sender: req.user._id,
      name,
      email,
      phone,
      message,
    });
    res.status(201).json(inquiry);
  })
);

// Inquiries received by the logged-in owner
router.get(
  "/received",
  protect,
  ownerOrAdmin,
  asyncHandler(async (req, res) => {
    const inquiries = await Inquiry.find({ owner: req.user._id })
      .populate("property", "title city")
      .sort({ createdAt: -1 });
    res.json(inquiries);
  })
);

router.put(
  "/:id/status",
  protect,
  ownerOrAdmin,
  asyncHandler(async (req, res) => {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      res.status(404);
      throw new Error("Inquiry not found");
    }
    if (inquiry.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Not authorized");
    }
    inquiry.status = req.body.status || inquiry.status;
    await inquiry.save();
    res.json(inquiry);
  })
);

export default router;
