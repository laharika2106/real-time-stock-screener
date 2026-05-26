"use client";

import { useEffect, useRef } from "react";
import { createChart, ColorType } from "lightweight-charts";
import { generateCandles } from "@/data/mockStocks";
import { calculateSMA, calculateRSI } from "@/lib/indicators";
import { useStockStore } from "@/store/stockStore";

export default function StockChart() {
  const selectedStock = useStockStore((s) => s.selectedStock);
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const basePrice = selectedStock?.price || 1000;
    const candles = generateCandles(basePrice, 90);
    const sma = calculateSMA(candles, 20);
    const rsi = calculateRSI(candles, 14);

    const chart = createChart(chartRef.current, {
      height: 360,
      layout: {
        background: { type: ColorType.Solid, color: "#ffffff" },
        textColor: "#334155",
      },
      grid: {
        vertLines: { color: "#e2e8f0" },
        horzLines: { color: "#e2e8f0" },
      },
      rightPriceScale: { borderColor: "#cbd5e1" },
      timeScale: { borderColor: "#cbd5e1" },
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#16a34a",
      downColor: "#dc2626",
      borderVisible: false,
      wickUpColor: "#16a34a",
      wickDownColor: "#dc2626",
    });

    candleSeries.setData(candles);

    const smaSeries = chart.addLineSeries({
      color: "#2563eb",
      lineWidth: 2,
    });
    smaSeries.setData(sma);

    const rsiSeries = chart.addLineSeries({
      color: "#9333ea",
      lineWidth: 1,
      priceScaleId: "rsi",
    });
    rsiSeries.setData(rsi);

    chart.timeScale().fitContent();

    const resize = () => {
      if (chartRef.current) {
        chart.applyOptions({ width: chartRef.current.clientWidth });
      }
    };

    resize();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      chart.remove();
    };
  }, [selectedStock]);

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm border">
      <div className="mb-4">
        <h2 className="text-lg font-bold">
          Candlestick Chart: {selectedStock?.symbol || "Select a Stock"}
        </h2>
        <p className="text-sm text-slate-500">Includes SMA and RSI calculation demo</p>
      </div>

      <div ref={chartRef} className="w-full rounded-xl border" />
    </section>
  );
}
