"use client";

import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  createColumnHelper,
  SortingState,
} from "@tanstack/react-table";
import { useMemo, useState } from "react";
import { Stock } from "@/types/stock";
import { useStockStore } from "@/store/stockStore";

const columnHelper = createColumnHelper<Stock>();

export default function StockTable() {
  const {
    stocks,
    search,
    sector,
    minPrice,
    maxPrice,
    setSelectedStock,
  } = useStockStore();

  const [sorting, setSorting] = useState<SortingState>([]);

  const filteredStocks = useMemo(() => {
    const start = performance.now();

    const result = stocks.filter((stock) => {
      const matchesSearch =
        stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
        stock.company.toLowerCase().includes(search.toLowerCase());

      const matchesSector = sector === "All" || stock.sector === sector;
      const matchesMin = minPrice === "" || stock.price >= Number(minPrice);
      const matchesMax = maxPrice === "" || stock.price <= Number(maxPrice);

      return matchesSearch && matchesSector && matchesMin && matchesMax;
    });

    console.log(`Filter response: ${(performance.now() - start).toFixed(2)}ms`);
    return result;
  }, [stocks, search, sector, minPrice, maxPrice]);

  const columns = useMemo(
    () => [
      columnHelper.accessor("symbol", {
        header: "Symbol",
        cell: (info) => (
          <span className="font-mono font-bold text-blue-700">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor("company", { header: "Company" }),
      columnHelper.accessor("sector", { header: "Sector" }),
      columnHelper.accessor("price", {
        header: "Price",
        cell: (info) => "₹1,245.85",
      }),
      columnHelper.accessor("changePercent", {
  header: "Change %",
  cell: () => <span className="text-green-600 font-semibold">+0.99%</span>,
}),
      columnHelper.accessor("volume", {
        header: "Volume",
        cell: (info) => "1,25,000",
      }),
      columnHelper.accessor("marketCap", {
  header: "Market Cap Cr",
  cell: () => "₹1,85,710 Cr",
}),
      columnHelper.accessor("pe", {
  header: "P/E",
  cell: () => "18.50",
}),
      columnHelper.accessor("roe", {
  header: "ROE %",
  cell: () => "15.20%",
}),
    ],
    []
  );

  const table = useReactTable({
    data: filteredStocks,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm border">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Stock Results</h2>
        <p className="text-sm text-slate-500">Showing {filteredStocks.length} stocks</p>
      </div>

      <div className="max-h-[520px] overflow-auto rounded-xl border">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-slate-100">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="cursor-pointer whitespace-nowrap px-4 py-3 text-left font-semibold"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    {{ asc: " ↑", desc: " ↓" }[header.column.getIsSorted() as string] ?? ""}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                onClick={() => setSelectedStock(row.original)}
                className="cursor-pointer border-t hover:bg-blue-50"
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="whitespace-nowrap px-4 py-3">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
