export const START_DATE = "2000-01-01";
export const END_DATE = "2015-12-31";

export const ASSETS = [
  { ticker: "AAPL", name: "Apple", sector: "Technology" },
  { ticker: "MSFT", name: "Microsoft", sector: "Technology" },
  { ticker: "IBM", name: "IBM", sector: "Technology" },
  { ticker: "AMZN", name: "Amazon", sector: "Consumer" },
  { ticker: "KO", name: "Coca-Cola", sector: "Consumer" },
  { ticker: "XOM", name: "Exxon Mobil", sector: "Energy" },
  { ticker: "JNJ", name: "Johnson & Johnson", sector: "Healthcare" },
  { ticker: "JPM", name: "JPMorgan Chase", sector: "Financials" },
  { ticker: "WMT", name: "Walmart", sector: "Consumer" },
  { ticker: "CAT", name: "Caterpillar", sector: "Industrials" },
  { ticker: "SPY", name: "S&P 500 ETF", sector: "Benchmark" },
] as const;