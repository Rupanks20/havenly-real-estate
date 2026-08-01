import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import ContactModal from "../components/ContactModal.jsx";

const formatPrice = (price, listingType) => {
  const val = price >= 100000 ? `₹${(price / 100000).toFixed(1)}L` : `₹${price.toLocaleString("en-IN")}`;
  return listingType === "Rent" ? `${val}/month` : val;
};

export default function PropertyDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    api.get(`/properties/${id}`).then(({ data }) => setProperty(data)).catch(() => setProperty(false));
  }, [id]);

  if (property === null) return <p className="max-w-6xl mx-auto px-5 py-16 text-sage">Loading...</p>;
  if (property === false) return <p className="max-w-6xl mx-auto px-5 py-16 text-sage">Property not found.</p>;

  const fav = isFavorite(property._id);
  const images = property.images?.length ? property.images : [];

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10">
        <div>
          <div className="aspect-[16/10] bg-line rounded-lg overflow-hidden">
            {images.length > 0 ? (
              <img src={images[activeImg]} alt={property.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sage font-display">No image available</div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 mt-3">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-20 h-16 rounded-md overflow-hidden border-2 ${i === activeImg ? "border-brass" : "border-transparent"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-8">
            <span className="text-xs uppercase tracking-wide bg-navy text-parchment px-3 py-1 rounded-full">
              {property.listingType === "Rent" ? "For Rent" : "For Sale"} · {property.type}
            </span>
            <h1 className="font-display text-3xl text-ink mt-4">{property.title}</h1>
            <p className="text-sage mt-1">{property.address}, {property.city}, {property.state} {property.zip}</p>

            <div className="flex gap-8 mt-6 py-5 border-y border-line">
              <div><p className="text-2xl font-display text-ink">{property.bedrooms}</p><p className="text-sage text-xs uppercase tracking-wide">Bedrooms</p></div>
              <div><p className="text-2xl font-display text-ink">{property.bathrooms}</p><p className="text-sage text-xs uppercase tracking-wide">Bathrooms</p></div>
              <div><p className="text-2xl font-display text-ink">{property.area}</p><p className="text-sage text-xs uppercase tracking-wide">Sq. ft.</p></div>
            </div>

            <h3 className="font-display text-xl text-ink mt-6 mb-2">Description</h3>
            <p className="text-ink/80 leading-relaxed">{property.description}</p>

            {property.amenities?.length > 0 && (
              <>
                <h3 className="font-display text-xl text-ink mt-6 mb-2">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((a) => (
                    <span key={a} className="text-sm bg-parchment border border-line px-3 py-1 rounded-full text-ink/70">{a}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <aside className="bg-white border border-line rounded-lg p-6 h-fit sticky top-24">
          <p className="font-display text-3xl text-ink">{formatPrice(property.price, property.listingType)}</p>
          <p className="text-sage text-sm mt-1">Listed by {property.owner?.name}</p>

          <div className="mt-6 space-y-2">
            <button
              onClick={() => (user ? setShowContact(true) : navigate("/login"))}
              className="w-full bg-navy text-parchment py-3 rounded-md font-medium hover:bg-navy/90 transition"
            >
              Contact owner
            </button>
            <button
              onClick={() => (user ? toggleFavorite(property._id) : navigate("/login"))}
              className={`w-full py-3 rounded-md font-medium border transition ${
                fav ? "bg-brass/10 border-brass text-brass" : "border-line text-ink/70 hover:bg-parchment"
              }`}
            >
              {fav ? "♥ Saved to favorites" : "♡ Save to favorites"}
            </button>
          </div>
        </aside>
      </div>

      {showContact && <ContactModal property={property} onClose={() => setShowContact(false)} />}
    </div>
  );
}
