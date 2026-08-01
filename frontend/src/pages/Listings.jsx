import React, { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios.js";
import PropertyCard from "../components/PropertyCard.jsx";
import FilterSidebar from "../components/FilterSidebar.jsx";

const emptyFilters = { keyword: "", listingType: "", type: "", minPrice: "", maxPrice: "", bedrooms: "" };

export default function Listings() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({ ...emptyFilters, keyword: searchParams.get("keyword") || "" });
  const [appliedFilters, setAppliedFilters] = useState(filters);
  const [properties, setProperties] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("newest");

  const fetchProperties = useCallback(async (page = 1) => {
    setLoading(true);
    const params = new URLSearchParams();
    Object.entries(appliedFilters).forEach(([k, v]) => v && params.append(k, v));
    params.append("sort", sort);
    params.append("page", page);
    try {
      const { data } = await api.get(`/properties?${params.toString()}`);
      setProperties(data.properties);
      setMeta({ page: data.page, pages: data.pages, total: data.total });
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, sort]);

  useEffect(() => { fetchProperties(1); }, [fetchProperties]);

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-ink">Listings</h1>
          <p className="text-sage text-sm mt-1">{meta.total} propert{meta.total === 1 ? "y" : "ies"} found</p>
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-line rounded-md px-3 py-2 text-sm"
        >
          <option value="newest">Newest first</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
          onApply={() => setAppliedFilters(filters)}
          onReset={() => { setFilters(emptyFilters); setAppliedFilters(emptyFilters); }}
        />

        <div>
          {loading ? (
            <p className="text-sage">Loading listings...</p>
          ) : properties.length === 0 ? (
            <div className="bg-white border border-line rounded-lg p-10 text-center">
              <p className="font-display text-xl text-ink mb-1">No matches</p>
              <p className="text-sage text-sm">Try widening your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {properties.map((p) => <PropertyCard key={p._id} property={p} />)}
              </div>
              {meta.pages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: meta.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => fetchProperties(p)}
                      className={`w-9 h-9 rounded-full border text-sm ${
                        p === meta.page ? "bg-navy text-parchment border-navy" : "border-line text-ink/70"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
