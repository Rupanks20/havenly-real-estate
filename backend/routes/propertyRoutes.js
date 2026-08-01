import express from "express";
import asyncHandler from "express-async-handler";
import Property from "../models/Property.js";
import { protect, ownerOrAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route GET /api/properties  (public, with filters)
router.get(
  "/",
  asyncHandler(async (req, res) => {
    const {
      keyword,
      city,
      type,
      listingType,
      minPrice,
      maxPrice,
      bedrooms,
      minArea,
      maxArea,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    const query = { status: "Approved" };

    if (keyword) query.$text = { $search: keyword };
    if (city) query.city = new RegExp(city, "i");
    if (type) query.type = type;
    if (listingType) query.listingType = listingType;
    if (bedrooms) query.bedrooms = { $gte: Number(bedrooms) };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (minArea || maxArea) {
      query.area = {};
      if (minArea) query.area.$gte = Number(minArea);
      if (maxArea) query.area.$lte = Number(maxArea);
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };
    if (sort === "newest") sortOption = { createdAt: -1 };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Number(limit));

    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate("owner", "name email phone")
      .sort(sortOption)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    res.json({
      properties,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      total,
    });
  })
);

// @route GET /api/properties/mine (owner's own listings, any status)
router.get(
  "/mine",
  protect,
  ownerOrAdmin,
  asyncHandler(async (req, res) => {
    const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json(properties);
  })
);

// @route GET /api/properties/:id
router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id).populate(
      "owner",
      "name email phone"
    );
    if (!property) {
      res.status(404);
      throw new Error("Property not found");
    }
    property.views += 1;
    await property.save();
    res.json(property);
  })
);

// @route POST /api/properties (owner/admin)
router.post(
  "/",
  protect,
  ownerOrAdmin,
  asyncHandler(async (req, res) => {
    const body = req.body;
    const property = await Property.create({
      ...body,
      owner: req.user._id,
      status: req.user.role === "admin" ? "Approved" : "Pending",
    });
    res.status(201).json(property);
  })
);

// @route PUT /api/properties/:id (owner of listing or admin)
router.put(
  "/:id",
  protect,
  ownerOrAdmin,
  asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id);
    if (!property) {
      res.status(404);
      throw new Error("Property not found");
    }
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Not authorized to edit this property");
    }
    Object.assign(property, req.body);
    if (req.user.role !== "admin") property.status = "Pending"; // re-review after edit
    await property.save();
    res.json(property);
  })
);

// @route DELETE /api/properties/:id
router.delete(
  "/:id",
  protect,
  ownerOrAdmin,
  asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id);
    if (!property) {
      res.status(404);
      throw new Error("Property not found");
    }
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      res.status(403);
      throw new Error("Not authorized to delete this property");
    }
    await property.deleteOne();
    res.json({ message: "Property removed" });
  })
);

export default router;
