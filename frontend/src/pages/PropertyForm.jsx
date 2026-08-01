import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios.js";

const empty = {
  title: "", description: "", type: "Apartment", listingType: "Sale",
  price: "", area: "", bedrooms: "", bathrooms: "",
  address: "", city: "", state: "", zip: "",
  amenities: "", images: "",
};

export default function PropertyForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      api.get(`/properties/${id}`).then(({ data }) => {
        setForm({
          ...data,
          amenities: (data.amenities || []).join(", "),
          images: (data.images || []).join(", "),
        });
      });
    }
  }, [id, isEdit]);

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      ...form,
      price: Number(form.price),
      area: Number(form.area),
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      amenities: form.amenities.split(",").map((s) => s.trim()).filter(Boolean),
      images: form.images.split(",").map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (isEdit) await api.put(`/properties/${id}`, payload);
      else await api.post("/properties", payload);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl text-ink mb-1">{isEdit ? "Edit property" : "Add a property"}</h1>
      <p className="text-sage text-sm mb-8">
        {isEdit ? "Changes will be re-reviewed before going live." : "New listings are reviewed before appearing publicly."}
      </p>

      <form onSubmit={submit} className="space-y-4 bg-white border border-line rounded-lg p-6">
        <input required placeholder="Title" value={form.title} onChange={(e) => update("title", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm" />
        <textarea required placeholder="Description" rows={4} value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm" />

        <div className="grid grid-cols-2 gap-3">
          <select value={form.type} onChange={(e) => update("type", e.target.value)} className="border border-line rounded-md px-3 py-2 text-sm">
            {["Apartment", "House", "Villa", "Plot", "Commercial", "Studio"].map((t) => <option key={t}>{t}</option>)}
          </select>
          <select value={form.listingType} onChange={(e) => update("listingType", e.target.value)} className="border border-line rounded-md px-3 py-2 text-sm">
            <option>Sale</option>
            <option>Rent</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input required type="number" placeholder="Price (₹)" value={form.price} onChange={(e) => update("price", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
          <input required type="number" placeholder="Area (sq ft)" value={form.area} onChange={(e) => update("area", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <input type="number" placeholder="Bedrooms" value={form.bedrooms} onChange={(e) => update("bedrooms", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
          <input type="number" placeholder="Bathrooms" value={form.bathrooms} onChange={(e) => update("bathrooms", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
        </div>

        <input required placeholder="Street address" value={form.address} onChange={(e) => update("address", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm" />

        <div className="grid grid-cols-3 gap-3">
          <input required placeholder="City" value={form.city} onChange={(e) => update("city", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
          <input required placeholder="State" value={form.state} onChange={(e) => update("state", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
          <input placeholder="ZIP" value={form.zip} onChange={(e) => update("zip", e.target.value)}
            className="border border-line rounded-md px-3 py-2 text-sm" />
        </div>

        <input placeholder="Amenities, comma separated (Parking, Lift, Garden)" value={form.amenities}
          onChange={(e) => update("amenities", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm" />
        <input placeholder="Image URLs, comma separated" value={form.images}
          onChange={(e) => update("images", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm" />

        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button disabled={loading} className="w-full bg-navy text-parchment py-3 rounded-md font-medium hover:bg-navy/90 disabled:opacity-60">
          {loading ? "Saving..." : isEdit ? "Save changes" : "Submit for review"}
        </button>
      </form>
    </div>
  );
}
