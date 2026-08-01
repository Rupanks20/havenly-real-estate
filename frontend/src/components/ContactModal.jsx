import React, { useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function ContactModal({ property, onClose }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: "", message: "" });
  const [status, setStatus] = useState({ loading: false, error: "", success: false });

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: "", success: false });
    try {
      await api.post("/inquiries", { propertyId: property._id, ...form });
      setStatus({ loading: false, error: "", success: true });
    } catch (err) {
      setStatus({ loading: false, error: err.response?.data?.message || "Failed to send", success: false });
    }
  };

  return (
    <div className="fixed inset-0 bg-ink/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-ink/50 hover:text-ink" aria-label="Close">✕</button>
        <h3 className="font-display text-2xl text-ink mb-1">Contact owner</h3>
        <p className="text-sage text-sm mb-4">About: {property.title}</p>

        {status.success ? (
          <div className="bg-sage/10 border border-sage/30 text-sage rounded-md p-4 text-sm">
            Your message has been sent. The owner will reach out to you directly.
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <input
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border border-line rounded-md px-3 py-2 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full border border-line rounded-md px-3 py-2 text-sm"
            />
            <input
              placeholder="Phone (optional)"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border border-line rounded-md px-3 py-2 text-sm"
            />
            <textarea
              required
              rows={4}
              placeholder="I'm interested in this property..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border border-line rounded-md px-3 py-2 text-sm"
            />
            {status.error && <p className="text-red-600 text-sm">{status.error}</p>}
            <button
              disabled={status.loading}
              className="w-full bg-navy text-parchment py-2.5 rounded-md text-sm font-medium hover:bg-navy/90 disabled:opacity-60"
            >
              {status.loading ? "Sending..." : "Send message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
