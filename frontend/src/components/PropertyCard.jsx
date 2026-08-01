import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";

const formatPrice = (price, listingType) => {
  const val = price >= 100000 ? `₹${(price / 100000).toFixed(1)}L` : `₹${price.toLocaleString("en-IN")}`;
  return listingType === "Rent" ? `${val}/mo` : val;
};

export default function PropertyCard({ property }) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(property._id);

  return (
    <div className="group bg-white border border-line rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        <Link to={`/properties/${property._id}`} className="block w-full h-full">
          {property.images?.[0] ? (
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sage/50 font-display">No image</div>
          )}
        </Link>
        <span className="absolute top-3 left-3 bg-navy text-parchment text-xs px-3 py-1 rounded-full tracking-wide pointer-events-none">
          {property.listingType === "Rent" ? "For Rent" : "For Sale"}
        </span>
        {user && (
          <button
            onClick={() => toggleFavorite(property._id)}
            aria-label={fav ? "Remove from favorites" : "Add to favorites"}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-lg ${
              fav ? "bg-brass text-white" : "bg-white/90 text-navy"
            }`}
          >
            {fav ? "♥" : "♡"}
          </button>
        )}
      </div>

      <div className="p-4">
        <p className="font-display text-xl text-ink">{formatPrice(property.price, property.listingType)}</p>
        <Link to={`/properties/${property._id}`}>
          <h3 className="font-medium text-ink mt-1 line-clamp-1 hover:text-brass transition-colors">
            {property.title}
          </h3>
        </Link>
        <p className="text-sage text-sm mt-1">{property.city}, {property.state}</p>
        <div className="flex items-center gap-4 text-sm text-ink/70 mt-3 pt-3 border-t border-line">
          <span>{property.bedrooms} bd</span>
          <span>{property.bathrooms} ba</span>
          <span>{property.area} sqft</span>
        </div>
      </div>
    </div>
  );
}
