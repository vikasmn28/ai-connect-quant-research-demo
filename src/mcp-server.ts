import { McpServer } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import { analyzeAsset } from "./asset-analysis.js";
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