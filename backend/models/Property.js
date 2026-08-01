import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ["Apartment", "House", "Villa", "Plot", "Commercial", "Studio"],
      required: true,
    },
    listingType: { type: String, enum: ["Sale", "Rent"], required: true, default: "Sale" },
    price: { type: Number, required: true },
    area: { type: Number, required: true },
    bedrooms: { type: Number, default: 0 },
    bathrooms: { type: Number, default: 0 },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, default: "" },
    amenities: [{ type: String }],
    images: [{ type: String }],
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
  },
  { timestamps: true }
);

propertySchema.index({ title: "text", description: "text", city: "text", address: "text" });

export default mongoose.model("Property", propertySchema);
