import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "", role: "user" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await register(form);
    setLoading(false);
    if (res.success) navigate("/");
    else setError(res.message);
  };

  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <h1 className="font-display text-3xl text-ink mb-1">Create your account</h1>
      <p className="text-sage text-sm mb-8">Save favorites, contact owners, and list properties.</p>
      <form onSubmit={submit} className="space-y-4">
        <input required placeholder="Full name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border border-line rounded-md px-3 py-2.5 text-sm" />
        <input required type="email" placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-line rounded-md px-3 py-2.5 text-sm" />
        <input required type="password" minLength={6} placeholder="Password (min 6 characters)" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-line rounded-md px-3 py-2.5 text-sm" />
        <input placeholder="Phone (optional)" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full border border-line rounded-md px-3 py-2.5 text-sm" />

        <div>
          <p className="text-sm text-ink/70 mb-2">I want to:</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => setForm({ ...form, role: "user" })}
              className={`flex-1 py-2 rounded-md border text-sm ${form.role === "user" ? "bg-navy text-parchment border-navy" : "border-line text-ink/70"}`}>
              Browse & save properties
            </button>
            <button type="button" onClick={() => setForm({ ...form, role: "owner" })}
              className={`flex-1 py-2 rounded-md border text-sm ${form.role === "owner" ? "bg-navy text-parchment border-navy" : "border-line text-ink/70"}`}>
              List my properties
            </button>
          </div>
        </div>

        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button disabled={loading} className="w-full bg-brass text-white py-3 rounded-md font-medium hover:bg-brass/90 disabled:opacity-60">
          {loading ? "Creating account..." : "Sign up"}
        </button>
      </form>
      <p className="text-sm text-sage mt-6">
        Already have an account? <Link to="/login" className="text-brass font-medium">Log in</Link>
      </p>
    </div>
  );
}
