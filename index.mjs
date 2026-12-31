#!/usr/bin/env node
/**
 * SEC EDGAR Financials, Multi-Exchange Crypto Arbitrage & ECB FX/IBAN MCP Server
 * Zero external dependencies (Node.js 18+). Connects Claude Desktop, Cursor, Windsurf & Antigravity
 * directly to live RapidAPI Hub finance endpoints.
 */
import readline from "node:readline";
const API_KEY = process.env.RAPIDAPI_KEY || "";

const TOOLS = [
  {
    name: "sec_edgar_company_filings",
    description: "Resolve US stock ticker to CIK and fetch latest official SEC EDGAR 10-K, 10-Q & 8-K filings with direct SEC document URLs.",
    host: "us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com",
    path: "/v1/company",
    inputSchema: { type: "object", required: ["ticker"], properties: { ticker: { type: "string" }, forms: { type: "string" }, limit: { type: "integer" } } }
  },
  {
    name: "sec_edgar_xbrl_financials",
    description: "Fetch official US SEC EDGAR annual & quarterly Revenue, Net Income, Diluted EPS, Total Assets & Cash with YoY growth.",
    host: "us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com",
    path: "/v1/financials",
    inputSchema: { type: "object", required: ["ticker"], properties: { ticker: { type: "string" } } }
  },
  {
    name: "crypto_multi_exchange_arbitrage",
    description: "Compare real-time crypto spot bid/ask across Kraken, Coinbase & Bitstamp and calculate live gross arbitrage spread in USD & bps.",
    host: "real-time-crypto-ticker-arbitrage-spread-ohlc.p.rapidapi.com",
    path: "/v1/ticker",
    inputSchema: { type: "object", required: ["symbol"], properties: { symbol: { type: "string" }, quote: { type: "string" } } }
  },
  {
    name: "crypto_ohlc_candles",
    description: "Fetch live OHLCV candlestick history for BTC, ETH, SOL, XRP, ADA, DOGE & more.",
    host: "real-time-crypto-ticker-arbitrage-spread-ohlc.p.rapidapi.com",
    path: "/v1/ohlc",
    inputSchema: { type: "object", required: ["symbol"], properties: { symbol: { type: "string" }, quote: { type: "string" }, interval: { type: "integer" }, limit: { type: "integer" } } }
  },
  {
    name: "ecb_currency_convert",
    description: "Convert 30+ global currencies using official live or historical European Central Bank (ECB) FX rates.",
    host: "live-ecb-currency-converter-iban-tax-id-validator.p.rapidapi.com",
    path: "/v1/convert",
    inputSchema: { type: "object", required: ["from", "to", "amount"], properties: { from: { type: "string" }, to: { type: "string" }, amount: { type: "number" } } }
  },
  {
    name: "validate_iban_and_tax_id",
    description: "Validate ISO 13616 MOD-97 IBAN numbers across 70+ countries.",
    host: "live-ecb-currency-converter-iban-tax-id-validator.p.rapidapi.com",
    path: "/v1/iban",
    inputSchema: { type: "object", required: ["iban"], properties: { iban: { type: "string" } } }
  }
];

const send = (m) => process.stdout.write(JSON.stringify(m) + "\n");
async function handle(req) {
  const { id, method, params } = req;
  if (method === "initialize") return send({ jsonrpc: "2.0", id, result: { protocolVersion: "2025-06-18", capabilities: { tools: {} }, serverInfo: { name: "sec-edgar-crypto-finance-mcp", version: "1.0.0" } } });
  if (method === "notifications/initialized") return;
  if (method === "tools/list") return send({ jsonrpc: "2.0", id, result: { tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) } });
  if (method === "tools/call") {
    const tool = TOOLS.find((t) => t.name === params?.name);
    if (!tool) return send({ jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${params?.name}` } });
    if (!API_KEY) return send({ jsonrpc: "2.0", id, result: { isError: true, content: [{ type: "text", text: "Set RAPIDAPI_KEY. Subscribe free or PRO ($3.99-$4.99/mo): https://kai6iu-api-directory.pages.dev/" }] } });
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params?.arguments || {})) if (v !== undefined && v !== null) qs.set(k, String(v));
    const r = await fetch(`https://${tool.host}${tool.path}${qs.toString() ? "?" + qs.toString() : ""}`, { headers: { "X-RapidAPI-Key": API_KEY, "X-RapidAPI-Host": tool.host } });
    return send({ jsonrpc: "2.0", id, result: { isError: !r.ok, content: [{ type: "text", text: await r.text() }] } });
  }
  if (id !== undefined) send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
}
readline.createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (l) => { if (l.trim()) try { handle(JSON.parse(l)); } catch {} });
