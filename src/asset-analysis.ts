import {
  annualizedVolatility,
  calculateDailyReturns,
  calculateMaxDrawdown,
  calculateTotalReturn,
} from "./analytics.js";
import { loadPrices } from "./market-data.js";
import { ASSETS } from "./universe.js";

type Ticker = (typeof ASSETS)[number]["ticker"];

export async function analyzeAsset(ticker: Ticker) {
  const prices = await loadPrices(ticker);

  if (prices.length < 2) {
    throw new Error(`Not enough price data for ${ticker}.`);
  }

  const first = prices[0];
  const last = prices[prices.length - 1];

  if (!first || !last) {
    throw new Error(`Could not read the price range for ${ticker}.`);
  }

  const returns = calculateDailyReturns(prices);

  return {
    ticker,
    observations: prices.length,
    startDate: first.date,
    endDate: last.date,
    adjustedTotalReturn: calculateTotalReturn(prices),
    annualizedVolatility: annualizedVolatility(returns),
    maxDrawdown: calculateMaxDrawdown(prices),
  };
}

export async function compareAssets(tickers: Ticker[]) {
  const uniqueTickers = [...new Set(tickers)];

  if (uniqueTickers.length < 2) {
    throw new Error("Choose at least two different assets to compare.");
  }

  return Promise.all(uniqueTickers.map((ticker) => analyzeAsset(ticker)));
}