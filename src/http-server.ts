import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createMcpHandler } from "@modelcontextprotocol/server";
import {
  localhostHostValidation,
  localhostOriginValidation,
  toNodeHandler,
} from "@modelcontextprotocol/node";
import { createMcpServer } from "./mcp-server.js";

const PORT = 3000;

const validateHost = localhostHostValidation();
const validateOrigin = localhostOriginValidation();

const mcpHandler = toNodeHandler(
  createMcpHandler(() => createMcpServer()),
);

const httpServer = createServer((req, res) => {
  if (!validateHost(req, res)) return;
  if (!validateOrigin(req, res)) return;

  if (req.method === "GET" && req.url === "/") {
  void readFile("public/index.html", "utf8")
    .then((html) => {
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
      });
      res.end(html);
    })
    .catch((error: unknown) => {
      console.error("Failed to load page:", error);
      res.writeHead(500).end("Could not load page");
    });

  return;
}

  if (req.url !== "/mcp") {
    res.writeHead(404).end("Not found");
    return;
  }

  const origin = req.headers.origin;

  if (origin) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Accept, Authorization, Mcp-Protocol-Version, Mcp-Session-Id",
  );
  res.setHeader(
    "Access-Control-Expose-Headers",
    "Mcp-Protocol-Version, Mcp-Session-Id",
  );

  if (req.method === "OPTIONS") {
    res.writeHead(204).end();
    return;
  }

  if (!req.method) {
  res.writeHead(400).end("Missing HTTP method");
  return;
}

const requestForMcp = Object.assign(req, {
  method: req.method,
  url: "/mcp",
});
void mcpHandler(requestForMcp, res);
});

httpServer.listen(PORT, "127.0.0.1", () => {
  console.log(`MCP server listening at http://localhost:${PORT}/mcp`);
});