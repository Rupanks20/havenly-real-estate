import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import PropertyCard from "../components/PropertyCard.jsx";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/properties?limit=6&sort=newest").then(({ data }) => setFeatured(data.properties));
  }, []);

  const search = (e) => {
    e.preventDefault();
    navigate(`/listings${keyword ? `?keyword=${encodeURIComponent(keyword)}` : ""}`);
  };

  return (
    <div>
      <section className="relative bg-navy overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 py-24 md:py-32 relative z-10">
          <p className="text-brass tracking-[0.2em] text-xs uppercase mb-4">Find your next address</p>
          <h1 className="font-display text-4xl md:text-6xl text-parchment max-w-2xl leading-tight">
            A calmer way to search for a place to live.
          </h1>
          <p className="text-parchment/70 mt-5 max-w-lg">
            Browse verified listings, filter by what matters to you, and message
            owners directly — no middlemen, no clutter.
          </p>
          <form onSubmit={search} className="mt-8 flex max-w-lg bg-parchment rounded-full p-1.5 shadow-lg">
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search by city, address, or keyword"
              className="flex-1 bg-transparent px-4 text-ink text-sm outline-none"
            />
            <button className="bg-brass text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-brass/90 transition">
              Search
            </button>
          </form>
        </div>
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{
          backgroundImage: "radial-gradient(circle, #F7F5F0 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }} />
      </section>

      <section className="max-w-6xl mx-auto px-5 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl text-ink">Newly listed</h2>
          <Link to="/listings" className="text-brass text-sm font-medium hover:underline">
            View all listings →
          </Link>
        </div>
        {featured.length === 0 ? (
          <p className="text-sage">No listings yet — check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => <PropertyCard key={p._id} property={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}
