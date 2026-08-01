import React, { useEffect, useState } from "react";
import api from "../api/axios.js";

const TABS = ["Overview", "Properties", "Users"];

export default function AdminDashboard() {
  const [tab, setTab] = useState("Overview");
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [users, setUsers] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => { api.get("/admin/stats").then(({ data }) => setStats(data)); }, []);

  const loadProperties = () => {
    const q = statusFilter ? `?status=${statusFilter}` : "";
    api.get(`/admin/properties${q}`).then(({ data }) => setProperties(data));
  };
  const loadUsers = () => api.get("/admin/users").then(({ data }) => setUsers(data));

  useEffect(() => {
    if (tab === "Properties") loadProperties();
    if (tab === "Users") loadUsers();
  }, [tab, statusFilter]);

  const setPropertyStatus = async (id, status) => {
    await api.put(`/admin/properties/${id}/status`, { status });
    loadProperties();
  };

  const toggleBlock = async (id) => {
    await api.put(`/admin/users/${id}/block`);
    loadUsers();
  };

  const removeUser = async (id) => {
    if (!confirm("Remove this user?")) return;
    await api.delete(`/admin/users/${id}`);
    loadUsers();
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl text-ink mb-1">Admin panel</h1>
      <p className="text-sage text-sm mb-8">Review listings and manage users</p>

      <div className="flex gap-2 mb-8 border-b border-line">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px ${
              tab === t ? "border-brass text-ink" : "border-transparent text-ink/50"
            }`}>
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["Total users", stats.users],
            ["Total properties", stats.properties],
            ["Pending review", stats.pending],
            ["Inquiries sent", stats.inquiries],
          ].map(([label, val]) => (
            <div key={label} className="bg-white border border-line rounded-lg p-5">
              <p className="text-3xl font-display text-ink">{val}</p>
              <p className="text-sage text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "Properties" && (
        <div>
          <div className="flex gap-2 mb-4">
            {["", "Pending", "Approved", "Rejected"].map((s) => (
              <button key={s || "all"} onClick={() => setStatusFilter(s)}
                className={`text-sm px-3 py-1.5 rounded-full border ${statusFilter === s ? "bg-navy text-parchment border-navy" : "border-line text-ink/70"}`}>
                {s || "All"}
              </button>
            ))}
          </div>
          <div className="bg-white border border-line rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-parchment text-left text-ink/60 uppercase text-xs tracking-wide">
                <tr>
                  <th className="px-5 py-3">Title</th>
                  <th className="px-5 py-3">Owner</th>
                  <th className="px-5 py-3">City</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {properties.map((p) => (
                  <tr key={p._id} className="border-t border-line">
                    <td className="px-5 py-3 font-medium text-ink">{p.title}</td>
                    <td className="px-5 py-3 text-ink/70">{p.owner?.name}</td>
                    <td className="px-5 py-3 text-ink/70">{p.city}</td>
                    <td className="px-5 py-3 text-ink/70">{p.status}</td>
                    <td className="px-5 py-3 text-right space-x-3">
                      {p.status !== "Approved" && (
                        <button onClick={() => setPropertyStatus(p._id, "Approved")} className="text-sage font-medium">Approve</button>
                      )}
                      {p.status !== "Rejected" && (
                        <button onClick={() => setPropertyStatus(p._id, "Rejected")} className="text-red-600 font-medium">Reject</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "Users" && (
        <div className="bg-white border border-line rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-parchment text-left text-ink/60 uppercase text-xs tracking-wide">
              <tr>
                <th className="px-5 py-3">Name</th>
                <th className="px-5 py-3">Email</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-line">
                  <td className="px-5 py-3 font-medium text-ink">{u.name}</td>
                  <td className="px-5 py-3 text-ink/70">{u.email}</td>
                  <td className="px-5 py-3 text-ink/70">{u.role}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${u.isBlocked ? "bg-red-100 text-red-700" : "bg-sage/15 text-sage"}`}>
                      {u.isBlocked ? "Blocked" : "Active"}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right space-x-3">
                    {u.role !== "admin" && (
                      <>
                        <button onClick={() => toggleBlock(u._id)} className="text-brass font-medium">
                          {u.isBlocked ? "Unblock" : "Block"}
                        </button>
                        <button onClick={() => removeUser(u._id)} className="text-red-600 font-medium">Delete</button>
                      </>
                    )}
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
