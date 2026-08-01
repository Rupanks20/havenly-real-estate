import React from "react";

const PROPERTY_TYPES = ["Apartment", "House", "Villa", "Plot", "Commercial", "Studio"];

export default function FilterSidebar({ filters, setFilters, onApply, onReset }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <aside className="bg-white border border-line rounded-lg p-5 space-y-6 h-fit">
      <div>
        <h3 className="font-display text-lg text-ink mb-3">Search</h3>
        <input
          type="text"
          placeholder="City, address, keyword..."
          value={filters.keyword}
          onChange={(e) => update("keyword", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm focus:border-brass outline-none"
        />
      </div>

      <div>
        <h4 className="text-sm font-medium text-ink mb-2 uppercase tracking-wide">Listing type</h4>
        <div className="flex gap-2">
          {["", "Sale", "Rent"].map((lt) => (
            <button
              key={lt || "any"}
              onClick={() => update("listingType", lt)}
              className={`text-sm px-3 py-1.5 rounded-full border ${
                filters.listingType === lt ? "bg-navy text-parchment border-navy" : "border-line text-ink/70"
              }`}
            >
              {lt || "Any"}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-ink mb-2 uppercase tracking-wide">Property type</h4>
        <select
          value={filters.type}
          onChange={(e) => update("type", e.target.value)}
          className="w-full border border-line rounded-md px-3 py-2 text-sm"
        >
          <option value="">Any type</option>
          {PROPERTY_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <h4 className="text-sm font-medium text-ink mb-2 uppercase tracking-wide">Price range</h4>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice}
            onChange={(e) => update("minPrice", e.target.value)}
            className="w-1/2 border border-line rounded-md px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice}
            onChange={(e) => update("maxPrice", e.target.value)}
            className="w-1/2 border border-line rounded-md px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-ink mb-2 uppercase tracking-wide">Bedrooms (min)</h4>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((b) => (
            <button
              key={b}
              onClick={() => update("bedrooms", b === 0 ? "" : b)}
              className={`w-9 h-9 rounded-full border text-sm ${
                (filters.bedrooms === b || (b === 0 && !filters.bedrooms))
                  ? "bg-navy text-parchment border-navy"
                  : "border-line text-ink/70"
              }`}
            >
              {b === 0 ? "Any" : `${b}+`}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-2">
        <button onClick={onApply} className="flex-1 bg-brass text-white py-2 rounded-md text-sm font-medium hover:bg-brass/90">
          Apply filters
        </button>
        <button onClick={onReset} className="px-4 py-2 border border-line rounded-md text-sm text-ink/70 hover:bg-parchment">
          Reset
        </button>
      </div>
    </aside>
  );
}
