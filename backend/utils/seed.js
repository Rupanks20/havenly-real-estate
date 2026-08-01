import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Property from "../models/Property.js";

dotenv.config();
await connectDB();

const run = async () => {
  await User.deleteMany();
  await Property.deleteMany();

  const admin = await User.create({
    name: "Admin",
    email: "admin@example.com",
    password: "admin123",
    role: "admin",
  });

  const owner = await User.create({
    name: "Sample Owner",
    email: "owner@example.com",
    password: "owner123",
    role: "owner",
    phone: "9999999999",
  });

  await Property.create([
    {
      title: "Sunny 3BHK Apartment",
      description: "Bright and spacious apartment close to the city center, with parking.",
      type: "Apartment",
      listingType: "Rent",
      price: 25000,
      area: 1200,
      bedrooms: 3,
      bathrooms: 2,
      address: "MG Road",
      city: "Raipur",
      state: "Chhattisgarh",
      amenities: ["Parking", "Lift", "Power Backup"],
      images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"],
      owner: owner._id,
      status: "Approved",
      featured: true,
    },
    {
      title: "Modern Villa with Garden",
      description: "A beautiful 4BHK villa with a private garden and covered parking.",
      type: "Villa",
      listingType: "Sale",
      price: 9500000,
      area: 3000,
      bedrooms: 4,
      bathrooms: 4,
      address: "Shankar Nagar",
      city: "Raipur",
      state: "Chhattisgarh",
      amenities: ["Garden", "Parking", "Security"],
      images: ["https://images.unsplash.com/photo-1613977257363-707ba9348227"],
      owner: owner._id,
      status: "Approved",
    },
  ]);

  console.log("Seed complete. Admin login: admin@example.com / admin123");
  process.exit();
};

run();
