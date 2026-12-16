# Quant Research Assistant

A historical stock research chat demo built with TypeScript, TensorPass AI Connect, and the Model Context Protocol (MCP).

Ask the chat to analyze a supported stock or ETF. The MCP tools read local historical data and calculate the metrics; the connected AI explains the results.

## Features

- Analyze supported stocks and the SPY benchmark ETF.
- Calculate total adjusted-price return, annualized volatility, and maximum drawdown.
- List the assets available in the demo.
- Use historical daily price data from 2000 through 2015.
- Chat through TensorPass AI Connect and your connected AI Wallet account.
- Compare two to five supported stocks or ETFs using the same metrics.

## How it works

1. The chat sends your question to the AI connected through AI Wallet.
2. The AI can call a tool exposed by this project's MCP server.
3. The server reads the local price files and calculates metrics in TypeScript.
4. The AI explains the returned figures.

The AI explains the metrics; the TypeScript functions do the arithmetic.

## Supported assets

AAPL, MSFT, IBM, AMZN, KO, XOM, JNJ, JPM, WMT, CAT, and SPY.

## Metrics

- **Total adjusted-price return:** last close divided by first close, minus one.
- **Annualized volatility:** sample standard deviation of daily returns multiplied by the square root of 252 trading days.
- **Maximum drawdown:** the largest percentage drop from an earlier price peak to a later low.

## Data source

The selected daily stock and ETF files come from Boris Marjanovic's [Huge Stock Market Dataset on Kaggle](https://www.kaggle.com/datasets/borismarjanovic/price-volume-data-for-all-us-stocks-etfs). The dataset page lists the data as CC0 public domain and says prices are adjusted for dividends and splits.

This project uses selected files from that dataset and filters them to 2000-01-01 through 2015-12-31.

## Run locally

You need Node.js and npm installed. From the project root:

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in a browser. AI Wallet must be installed with an AI account connected.

## Development checks

```bash
npm test
npm run typecheck
```

## Limitations

This demo uses a fixed historical dataset. It does not provide live prices, forecasts, or investment recommendations.