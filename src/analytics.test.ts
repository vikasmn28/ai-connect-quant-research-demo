import { strict as assert } from "node:assert";
import { test } from "node:test";
import type { PriceBar } from "./market-data.js";
import {
  annualizedVolatility,
  calculateDailyReturns,
  calculateMaxDrawdown,
  calculateTotalReturn,
} from "./analytics.js";

const samplePrices: PriceBar[] = [
  {
    date: "2000-01-03",
    open: 100,
    high: 100,
    low: 100,
    close: 100,
    volume: 1_000,
  },
  {
    date: "2000-01-04",
    open: 150,
    high: 150,
    low: 150,
    close: 150,
    volume: 1_000,
  },
  {
    date: "2000-01-05",
    open: 75,
    high: 75,
    low: 75,
    close: 75,
    volume: 1_000,
  },
];

test("calculates returns between consecutive closing prices", () => {
  const returns = calculateDailyReturns(samplePrices);

  assert.equal(returns.length, 2);
  assert.equal(returns[0]?.value, 0.5);
  assert.equal(returns[1]?.value, -0.5);
});

test("calculates total price return", () => {
  assert.equal(calculateTotalReturn(samplePrices), -0.25);
});

test("calculates maximum drawdown from a peak", () => {
  assert.equal(calculateMaxDrawdown(samplePrices), -0.5);
});

test("annualizes the sample volatility", () => {
  const returns = calculateDailyReturns(samplePrices);
  const result = annualizedVolatility(returns);

  assert.ok(result !== null);
  assert.ok(Math.abs(result - Math.sqrt(126)) < 1e-10);
});