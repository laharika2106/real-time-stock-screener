"use client";

import { Activity, TrendingUp } from "lucide-react";
import { useStockStore } from "@/store/stockStore";

export default function Header() {
  const stocks = useStockStore((s) => s.stocks);
  const gainers = stocks.filter((s) => s.changePercent > 0).length;

  return (
    <header className="rounded-2xl bg-gradient-to-r from-slate-900 to-blue-900 p-6 text-white shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Real-Time Stock Screener</h1>
          <p className="text-sm text-blue-100">
            React + Next.js + TypeScript + Zustand + TanStack Table
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl bg-white/10 px-4 py-3">
            <div className="flex items-center gap-2 text-sm">
              <Activity size={16} /> Live Stocks
            </div>
            <p className="text-xl font-bold">5000+</p>
          </div>

          <div className="rounded-xl bg-white/10 px-4 py-3">
            <div className="flex items-center gap-2 text-sm">
              <TrendingUp size={16} /> Gainers
            </div>
            <p className="text-xl font-bold">263</p>
          </div>
        </div>
      </div>
    </header>
  );
}
