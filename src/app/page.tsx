import Header from "@/components/Header";
import Filters from "@/components/Filters";
import StockTable from "@/components/StockTable";
import StockChart from "@/components/StockChart";
import LiveUpdater from "@/components/LiveUpdater";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <LiveUpdater />

      <div className="mx-auto max-w-7xl space-y-6">
        <Header />

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <Filters />
          <StockTable />
        </div>

        <StockChart />

        <section className="rounded-2xl border bg-white p-5 text-sm text-slate-600">
          <h2 className="mb-2 text-lg font-bold text-slate-900">Project Highlights</h2>
          <p>
            This project demonstrates a real-time stock screener with mock data, live price
            updates, filters, sorting, candlestick charts, SMA, RSI, and a professional responsive UI.
          </p>
        </section>
      </div>
    </main>
  );
}
