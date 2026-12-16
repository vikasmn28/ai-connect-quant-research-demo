import type { PriceBar } from "./market-data.js";

export type DailyReturn = {
  date: string;
  value: number;
};

export function calculateDailyReturns(prices: PriceBar[]): DailyReturn[] {
  const returns: DailyReturn[] = [];

  for (let i = 1; i < prices.length; i++) {
  const previous = prices[i - 1];
  const current = prices[i];

  if (previous === undefined || current === undefined) continue;

  if (previous.close <= 0) continue;

  returns.push({
    date: current.date,
    value: current.close / previous.close - 1,
  });
}

  return returns;
}

export function annualizedVolatility(
  returns: DailyReturn[],
): number | null {
  if (returns.length < 2) return null;

  const mean =
    returns.reduce((sum, item) => sum + item.value, 0) / returns.length;

  const squaredDifferences = returns.map((item) =>
    (item.value - mean) ** 2
  );

  const variance =
    squaredDifferences.reduce((sum, value) => sum + value, 0) /
    (returns.length - 1);

  return Math.sqrt(variance) * Math.sqrt(252);
}

export function calculateTotalReturn(prices: PriceBar[]): number | null {
  if (prices.length < 2) return null;

  const first = prices[0];
  const last = prices[prices.length - 1];

  if (!first || !last || first.close <= 0) return null;

  return last.close / first.close - 1;
}

export function calculateMaxDrawdown(prices: PriceBar[]): number | null {
  if (prices.length < 2) return null;

  const first = prices[0];
  if (!first || first.close <= 0) return null;

  let peak = first.close;
  let maxDrawdown = 0;

  for (const price of prices) {
    if (price.close > peak) {
      peak = price.close;
    }

    const drawdown = price.close / peak - 1;

    if (drawdown < maxDrawdown) {
      maxDrawdown = drawdown;
    }
  }

  return maxDrawdown;
}
