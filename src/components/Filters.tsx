"use client";

import { useStockStore } from "@/store/stockStore";

export default function Filters() {
  const {
    search,
    sector,
    minPrice,
    maxPrice,
    setSearch,
    setSector,
    setMinPrice,
    setMaxPrice,
  } = useStockStore();

  return (
    <aside className="rounded-2xl bg-white p-5 shadow-sm border">
      <h2 className="text-lg font-bold mb-4">Filters</h2>

      <label className="text-sm font-medium">Search Stock</label>
      <input
        className="mt-1 mb-4 w-full rounded-xl border px-3 py-2 outline-none"
        placeholder="Example: STK0001"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <label className="text-sm font-medium">Sector</label>
      <select
        className="mt-1 mb-4 w-full rounded-xl border px-3 py-2"
        value={sector}
        onChange={(e) => setSector(e.target.value)}
      >
        <option>All</option>
        <option>IT</option>
        <option>Banking</option>
        <option>Pharma</option>
        <option>Auto</option>
        <option>FMCG</option>
        <option>Energy</option>
        <option>Metal</option>
      </select>

      <label className="text-sm font-medium">Min Price</label>
      <input
        className="mt-1 mb-4 w-full rounded-xl border px-3 py-2"
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
      />

      <label className="text-sm font-medium">Max Price</label>
      <input
        className="mt-1 w-full rounded-xl border px-3 py-2"
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
      />
    </aside>
  );
}
