import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import PropertyCard from "../components/PropertyCard.jsx";

export default function Favorites() {
  const { favorites } = useFavorites();
  const valid = favorites.filter((f) => f.property);

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl text-ink mb-1">Your favorites</h1>
      <p className="text-sage text-sm mb-8">{valid.length} saved propert{valid.length === 1 ? "y" : "ies"}</p>

      {valid.length === 0 ? (
        <div className="bg-white border border-line rounded-lg p-10 text-center">
          <p className="font-display text-xl text-ink mb-2">No favorites yet</p>
          <p className="text-sage text-sm mb-4">Save properties you like to find them here later.</p>
          <Link to="/listings" className="text-brass font-medium text-sm hover:underline">Browse listings →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {valid.map((f) => <PropertyCard key={f._id} property={f.property} />)}
        </div>
      )}
    </div>
  );
}
