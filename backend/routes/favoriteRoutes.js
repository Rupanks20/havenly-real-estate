import express from "express";
import asyncHandler from "express-async-handler";
import Favorite from "../models/Favorite.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/",
  protect,
  asyncHandler(async (req, res) => {
    const favorites = await Favorite.find({ user: req.user._id }).populate({
      path: "property",
      populate: { path: "owner", select: "name email phone" },
    });
    res.json(favorites);
  })
);

router.post(
  "/:propertyId",
  protect,
  asyncHandler(async (req, res) => {
    const existing = await Favorite.findOne({
      user: req.user._id,
      property: req.params.propertyId,
    });
    if (existing) {
      res.status(400);
      throw new Error("Already in favorites");
    }
    const favorite = await Favorite.create({
      user: req.user._id,
      property: req.params.propertyId,
    });
    res.status(201).json(favorite);
  })
);

router.delete(
  "/:propertyId",
  protect,
  asyncHandler(async (req, res) => {
    await Favorite.findOneAndDelete({ user: req.user._id, property: req.params.propertyId });
    res.json({ message: "Removed from favorites" });
  })
);

export default router;
