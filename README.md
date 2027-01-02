# SEC EDGAR Financials, Multi-Exchange Crypto Arbitrage & ECB FX MCP Server

Zero-dependency Node.js 18+ **Model Context Protocol (MCP) Server** & Python/Node quickstart giving Claude Desktop, Cursor, Windsurf, Antigravity & quant pipelines live access to:

1. **US SEC EDGAR Company Filings, CIK & XBRL Financials** (`10-K`, `10-Q`, `8-K`, Revenue, Net Income, Diluted EPS, Assets, Cash, YoY growth)
   - Subscribe (Free tier + `$4.99/mo` PRO): https://rapidapi.com/JackyLiu-boRo32sc0/api/us-sec-edgar-company-filings-cik-xbrl-financials
2. **Real-Time Multi-Exchange Crypto Ticker, Arbitrage Spread & OHLC** (Kraken + Coinbase + Bitstamp live spot comparison & bps spread)
   - Subscribe (Free tier + `$3.99/mo` PRO): https://rapidapi.com/JackyLiu-boRo32sc0/api/real-time-crypto-ticker-arbitrage-spread-ohlc
3. **Live ECB Currency Converter, ISO 13616 IBAN & Global Tax ID Validator** (30+ ECB currencies, 70+ IBAN countries, EU/UK/US/JP/AU Tax IDs)
   - Subscribe (Free tier + `$3.99/mo` PRO): https://rapidapi.com/JackyLiu-boRo32sc0/api/live-ecb-currency-converter-iban-tax-id-validator

Browse all 20 live APIs: https://kai6iu-api-directory.pages.dev/

## Claude Desktop / Cursor / Antigravity MCP Config

```json
{
  "mcpServers": {
    "sec-edgar-crypto-finance": {
      "command": "node",
      "args": ["/path/to/sec-edgar-crypto-finance-mcp/index.mjs"],
      "env": {
        "RAPIDAPI_KEY": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

## Python Quickstart (SEC EDGAR XBRL Financials)

```python
import requests

resp = requests.get(
    "https://us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com/v1/financials",
    params={"ticker": "NVDA"},
    headers={
        "x-rapidapi-host": "us-sec-edgar-company-filings-cik-xbrl-financials.p.rapidapi.com",
        "x-rapidapi-key": "YOUR_RAPIDAPI_KEY",
    },
)
print(resp.json())
```

## License

MIT License.

## Remote Streamable HTTP MCP (Zero Install — Free Trial + `X-RapidAPI-Key` PRO)

- **Free Demo**: **6 free live tool calls/day per IP per server** (catalog `list_all_20_b2b_apis` is always free).
- **Unlimited Production PRO ($3.99–$4.99/mo)**: Subscribe on [RapidAPI Hub](https://rapidapi.com/JackyLiu-boRo32sc0/api/us-sec-edgar-company-filings-cik-xbrl-financials) and pass header `X-RapidAPI-Key: YOUR_KEY` (or `Authorization: Bearer YOUR_KEY`).
- **All 8 Official MCP Servers**: https://kai6iu.github.io/mcp-servers/

```json
{
  "mcpServers": {
    "kai6iu-dir-finance": {
      "url": "https://kai6iu-api-directory.pages.dev/mcp/finance",
      "headers": {
        "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY"
      }
    }
  }
}
```

## Verified on Glama & MCP Inspector

[![sec-edgar-crypto-finance-mcp MCP connector](https://glama.ai/mcp/connectors/io.github.Kai6Iu/sec-edgar-crypto-finance-mcp/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Kai6Iu/sec-edgar-crypto-finance-mcp)

Try this server directly on [Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.Kai6Iu/sec-edgar-crypto-finance-mcp) to:
- browse all available tools and check the live quality score
- test the server online using [MCP Inspector](https://glama.ai/mcp/inspector)
- **Glama Server Listing**: [View on Glama](https://glama.ai/mcp/servers/Kai6Iu/sec-edgar-crypto-finance-mcp)
