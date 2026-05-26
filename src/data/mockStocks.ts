import { Stock, Sector, Candle } from "@/types/stock";

const sectors: Sector[] = ["IT", "Banking", "Pharma", "Auto", "FMCG", "Energy", "Metal"];
const names = [
  "Alpha Tech", "Bharat Bank", "Care Pharma", "Drive Motors", "Fresh Foods",
  "Green Energy", "Iron Metals", "Nova Systems", "Prime Finance", "Zen Labs"
];

function randomBetween(min: number, max: number) {
  return Number((Math.random() * (max - min) + min).toFixed(2));
}

export function generateStocks(count = 500): Stock[] {
  return Array.from({ length: count }, (_, i) => {
    const price = randomBetween(80, 4000);
    const previousPrice = price - randomBetween(-60, 60);
    const changePercent = ((price - previousPrice) / previousPrice) * 100;

    return {
      symbol: `STK${String(i + 1).padStart(4, "0")}`,
      company: `${names[i % names.length]} ${i + 1}`,
      sector: sectors[i % sectors.length],
      price,
      previousPrice,
      changePercent: Number(changePercent.toFixed(2)),
      volume: Math.floor(randomBetween(50000, 9000000)),
      marketCap: Math.floor(randomBetween(500, 250000)),
      pe: randomBetween(5, 80),
      roe: randomBetween(2, 45),
    };
  });
}

export function generateCandles(startPrice = 1000, days = 80): Candle[] {
  let price = startPrice;
  const candles: Candle[] = [];

  for (let i = days; i > 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const open = price;
    const close = open + randomBetween(-40, 40);
    const high = Math.max(open, close) + randomBetween(5, 50);
    const low = Math.min(open, close) - randomBetween(5, 50);

    candles.push({
      time: date.toISOString().split("T")[0],
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      close: Number(close.toFixed(2)),
    });

    price = close;
  }

  return candles;
}
