"use client";

import { useEffect } from "react";
import { useStockStore } from "@/store/stockStore";

export default function LiveUpdater() {
  const updateLivePrices = useStockStore((s) => s.updateLivePrices);

  useEffect(() => {
    const timer = setInterval(() => {
      updateLivePrices();
    }, 2000);

    return () => clearInterval(timer);
  }, [updateLivePrices]);

  return null;
}
