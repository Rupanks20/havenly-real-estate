import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const navLinkClass = ({ isActive }) =>
  `text-sm tracking-wide transition-colors ${
    isActive ? "text-brass" : "text-parchment/80 hover:text-parchment"
  }`;

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-navy sticky top-0 z-30 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl text-parchment tracking-tight">
          Havenly
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/listings" className={navLinkClass}>Listings</NavLink>
          {user && <NavLink to="/favorites" className={navLinkClass}>Favorites</NavLink>}
          {(user?.role === "owner" || user?.role === "admin") && (
            <NavLink to="/dashboard" className={navLinkClass}>My Listings</NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:block text-parchment/70 text-sm">Hi, {user.name.split(" ")[0]}</span>
              <button
                onClick={() => { logout(); navigate("/"); }}
                className="text-sm px-4 py-2 border border-parchment/30 text-parchment rounded-full hover:bg-parchment/10 transition"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-parchment/80 hover:text-parchment">Log in</Link>
              <Link
                to="/register"
                className="text-sm px-4 py-2 bg-brass text-navy font-medium rounded-full hover:bg-brass/90 transition"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
