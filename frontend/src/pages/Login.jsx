import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await login(form.email, form.password);
    setLoading(false);
    if (res.success) navigate("/");
    else setError(res.message);
  };

  return (
    <div className="max-w-md mx-auto px-5 py-16">
      <h1 className="font-display text-3xl text-ink mb-1">Welcome back</h1>
      <p className="text-sage text-sm mb-8">Log in to manage favorites and listings.</p>
      <form onSubmit={submit} className="space-y-4">
        <input required type="email" placeholder="Email" value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border border-line rounded-md px-3 py-2.5 text-sm" />
        <input required type="password" placeholder="Password" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border border-line rounded-md px-3 py-2.5 text-sm" />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <button disabled={loading} className="w-full bg-navy text-parchment py-3 rounded-md font-medium hover:bg-navy/90 disabled:opacity-60">
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
      <p className="text-sm text-sage mt-6">
        Don't have an account? <Link to="/register" className="text-brass font-medium">Sign up</Link>
      </p>
      <p className="text-xs text-sage/70 mt-8 border-t border-line pt-4">
        Demo admin: admin@example.com / admin123 (after running the seed script)
      </p>
    </div>
  );
}
