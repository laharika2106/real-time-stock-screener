export type Sector =
  | "IT"
  | "Banking"
  | "Pharma"
  | "Auto"
  | "FMCG"
  | "Energy"
  | "Metal";

export interface Stock {
  symbol: string;
  company: string;
  sector: Sector;
  price: number;
  previousPrice: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  pe: number;
  roe: number;
}

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}
