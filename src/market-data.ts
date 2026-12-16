import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { END_DATE, START_DATE, ASSETS } from "./universe.js";

export type PriceBar = {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
};

type Ticker = (typeof ASSETS)[number]["ticker"];

export async function loadPrices(ticker: Ticker): Promise<PriceBar[]> {
  const filePath = join("data", "stocks", `${ticker.toLowerCase()}.us.txt`);
  const file = await readFile(filePath, "utf8");
  const lines = file.trim().split(/\r?\n/);

  return lines.slice(1).flatMap((line) => {
    const [date, open, high, low, close, volume] = line.split(",");

    if (!date || date < START_DATE || date > END_DATE) return [];

    const openValue = Number(open);
const highValue = Number(high);
const lowValue = Number(low);
const closeValue = Number(close);
const volumeValue = Number(volume);

if (
  !Number.isFinite(openValue) ||
  !Number.isFinite(highValue) ||
  !Number.isFinite(lowValue) ||
  !Number.isFinite(closeValue) ||
  !Number.isFinite(volumeValue)
) {
  return [];
}

return [{
  date,
  open: openValue,
  high: highValue,
  low: lowValue,
  close: closeValue,
  volume: volumeValue,
}];
  });
}