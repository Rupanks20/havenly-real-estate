import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

const statusColor = {
  Approved: "bg-sage/15 text-sage",
  Pending: "bg-brass/15 text-brass",
  Rejected: "bg-red-100 text-red-700",
};

export default function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get("/properties/mine").then(({ data }) => { setProperties(data); setLoading(false); });

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!confirm("Delete this listing?")) return;
    await api.delete(`/properties/${id}`);
    load();
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl text-ink">My listings</h1>
          <p className="text-sage text-sm mt-1">Manage the properties you've posted</p>
        </div>
        <Link to="/dashboard/new" className="bg-brass text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-brass/90">
          + Add property
        </Link>
      </div>

      {loading ? (
        <p className="text-sage">Loading...</p>
      ) : properties.length === 0 ? (
        <div className="bg-white border border-line rounded-lg p-10 text-center">
          <p className="font-display text-xl text-ink mb-2">No listings yet</p>
          <p className="text-sage text-sm">Add your first property to get started.</p>
        </div>
      ) : (
        <div className="bg-white border border-line rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-parchment text-left text-ink/60 uppercase text-xs tracking-wide">
              <tr>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">City</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Views</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {properties.map((p) => (
                <tr key={p._id} className="border-t border-line">
                  <td className="px-5 py-3 font-medium text-ink">{p.title}</td>
                  <td className="px-5 py-3 text-ink/70">{p.city}</td>
                  <td className="px-5 py-3 text-ink/70">₹{p.price.toLocaleString("en-IN")}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColor[p.status]}`}>{p.status}</span>
                  </td>
                  <td className="px-5 py-3 text-ink/70">{p.views}</td>
                  <td className="px-5 py-3 text-right space-x-3">
                    <Link to={`/dashboard/edit/${p._id}`} className="text-brass font-medium">Edit</Link>
                    <button onClick={() => remove(p._id)} className="text-red-600 font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
