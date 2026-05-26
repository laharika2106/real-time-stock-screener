import { create } from "zustand";
import { generateStocks } from "@/data/mockStocks";
import { Stock } from "@/types/stock";

interface StockStore {
  stocks: Stock[];
  search: string;
  sector: string;
  minPrice: string;
  maxPrice: string;
  selectedStock: Stock | null;
  setSearch: (value: string) => void;
  setSector: (value: string) => void;
  setMinPrice: (value: string) => void;
  setMaxPrice: (value: string) => void;
  setSelectedStock: (stock: Stock) => void;
  updateLivePrices: () => void;
}

export const useStockStore = create<StockStore>((set, get) => ({
  stocks: generateStocks(500),
  search: "",
  sector: "All",
  minPrice: "",
  maxPrice: "",
  selectedStock: null,

  setSearch: (value) => set({ search: value }),
  setSector: (value) => set({ sector: value }),
  setMinPrice: (value) => set({ minPrice: value }),
  setMaxPrice: (value) => set({ maxPrice: value }),
  setSelectedStock: (stock) => set({ selectedStock: stock }),

  updateLivePrices: () => {
    const updated = get().stocks.map((stock) => {
      const movement = Number((Math.random() * 20 - 10).toFixed(2));
      const newPrice = Math.max(1, Number((stock.price + movement).toFixed(2)));
      const changePercent = ((newPrice - stock.previousPrice) / stock.previousPrice) * 100;

      return {
        ...stock,
        price: newPrice,
        changePercent: Number(changePercent.toFixed(2)),
      };
    });

    set({ stocks: updated });
  },
}));
