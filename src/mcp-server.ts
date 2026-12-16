import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { analyzeAsset, compareAssets } from "./asset-analysis.js";
import { ASSETS } from "./universe.js";

export function createMcpServer() {
  const server = new McpServer({
    name: "quant-research",
    version: "0.1.0",
  });

  server.registerTool(
    "analyze_asset",
    {
      description:
        "Get historical return and volatility metrics for a supported stock ticker.",
      inputSchema: z.object({
        ticker: z.string().describe("Stock ticker, for example AAPL or MSFT"),
      }),
    },
    async ({ ticker }) => {
      const asset = ASSETS.find(
        (item) => item.ticker === ticker.toUpperCase(),
      );

      if (!asset) {
        return {
          isError: true,
          content: [{ type: "text", text: `Unsupported ticker: ${ticker}` }],
        };
      }

      const analysis = await analyzeAsset(asset.ticker);

      return {
        content: [
          { type: "text", text: JSON.stringify(analysis, null, 2) },
        ],
      };
    },
  );

  server.registerTool(
  "compare_assets",
  {
    description:
      "Compare the historical metrics of two to five supported stocks or ETFs.",
    inputSchema: z.object({
      tickers: z
        .array(z.string())
        .min(2)
        .max(5)
        .describe("Two to five supported ticker symbols, such as AAPL and MSFT"),
    }),
  },
  async ({ tickers }) => {
    const unsupported = tickers.filter(
      (ticker) =>
        !ASSETS.some((asset) => asset.ticker === ticker.toUpperCase()),
    );

    if (unsupported.length > 0) {
      return {
        isError: true,
        content: [
          {
            type: "text",
            text: `Unsupported ticker(s): ${unsupported.join(", ")}`,
          },
        ],
      };
    }

    const supportedTickers = tickers.flatMap((ticker) => {
      const asset = ASSETS.find(
        (item) => item.ticker === ticker.toUpperCase(),
      );
      return asset ? [asset.ticker] : [];
    });

    const uniqueTickers = [...new Set(supportedTickers)];

    if (uniqueTickers.length < 2) {
      return {
        isError: true,
        content: [
          { type: "text", text: "Choose at least two different tickers." },
        ],
      };
    }

    const results = await compareAssets(uniqueTickers);

    return {
      content: [{ type: "text", text: JSON.stringify(results, null, 2) }],
    };
  },
);

  server.registerTool(
  "list_assets",
  {
    description: "List the stocks and benchmark ETF supported by this demo.",
    inputSchema: z.object({}),
  },
  async () => ({
    content: [
      { type: "text", text: JSON.stringify(ASSETS, null, 2) },
    ],
  }),
);

  return server;
}