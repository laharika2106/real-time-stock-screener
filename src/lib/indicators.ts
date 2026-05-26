import { Candle } from "@/types/stock";

export function calculateSMA(candles: Candle[], period = 20) {
  return candles
    .map((_, index) => {
      if (index < period - 1) return null;
      const slice = candles.slice(index - period + 1, index + 1);
      const sum = slice.reduce((acc, candle) => acc + candle.close, 0);
      return {
        time: candles[index].time,
        value: Number((sum / period).toFixed(2)),
      };
    })
    .filter(Boolean) as { time: string; value: number }[];
}

export function calculateRSI(candles: Candle[], period = 14) {
  const values: { time: string; value: number }[] = [];

  for (let i = period; i < candles.length; i++) {
    let gains = 0;
    let losses = 0;

    for (let j = i - period + 1; j <= i; j++) {
      const diff = candles[j].close - candles[j - 1].close;
      if (diff >= 0) gains += diff;
      else losses += Math.abs(diff);
    }

    const averageGain = gains / period;
    const averageLoss = losses / period || 1;
    const rs = averageGain / averageLoss;
    const rsi = 100 - 100 / (1 + rs);

    values.push({
      time: candles[i].time,
      value: Number(rsi.toFixed(2)),
    });
  }

  return values;
}
