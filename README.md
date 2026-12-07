# dayan-mcp

[![dayan-mcp MCP server](https://glama.ai/mcp/servers/riverbii/dayan-mcp/badges/score.svg)](https://glama.ai/mcp/servers/riverbii/dayan-mcp)

Zero-dependency **Model Context Protocol (MCP) Server & CLI** for Traditional East Asian Calendar calculations:

## Glama MCP Server Listing

Browse tool schemas, check quality scores, or try this server online using [MCP Inspector](https://glama.ai/mcp/inspector) at [dayan-mcp on Glama](https://glama.ai/mcp/servers/riverbii/dayan-mcp).

- **Chinese Lunar Calendar conversion** (`1901–2100`, including leap months)
- **Sexagenary Year & Day GanZhi (干支)** + Chinese Zodiac + **28-Mansion Daily Almanac (值日星宿 / 七曜)**
- **27-Mansion Sukuyo Astrology (`宿曜占星術` / `二十七宿三九秘法` / `숙요점성술`)** natal mansion lookup & full 27×27 directional compatibility (`命 / 業胎 / 栄親 / 友衰 / 安壊 / 危成` + Near/Mid/Far distance tiers)
- **Multilingual output**: Simplified Chinese, Traditional Chinese, Japanese (Kanji + Kana), Korean (Hangul), and English.

Powered by the deterministic astronomical & classical calendar engine behind **[Dayan (大衍)](https://dayan.bixialab.com/)** — an offline East Asian calendar & classical texts reference app for iOS.

> For cultural research, traditional calendar reference, and entertainment only.

## Quick Start (MCP Server)

Add to Claude Desktop (`claude_desktop_config.json`), Cursor (`.cursor/mcp.json`), or any stdio MCP client:

```json
{
  "mcpServers": {
    "dayan": {
      "command": "npx",
      "args": ["-y", "github:riverbii/dayan-mcp", "--mcp"]
    }
  }
}
```

## Exposed MCP Tools

| Tool | Description |
|---|---|
| `sukuyo_mansion` | Compute 27-mansion Sukuyo natal star (`本命宿`) and lunar birth date from a Gregorian date (`YYYY-MM-DD`). |
| `sukuyo_compatibility` | Compute directional 27×27 Sukuyo compatibility (`安壊 / 栄親 / 危成 / 友衰 / 業胎 / 命` + distance) from two birth dates or mansion names. |
| `daily_east_asian_almanac` | Compute lunar date, Year/Day GanZhi (`干支`), 28-mansion value star (`值日星宿`), and optional personal daily Sukuyo transit. |

## Quick Start (CLI)

```bash
# Today's lunar date, GanZhi, and 28-mansion almanac
npx github:riverbii/dayan-mcp almanac 2026-12-07

# 27-mansion Sukuyo natal star
npx github:riverbii/dayan-mcp sukuyo 1995-08-18

# Two-person Sukuyo compatibility
npx github:riverbii/dayan-mcp compat 1995-08-18 1996-03-21
```

## Interactive Web Tools & Offline iOS App

- **Sukuyo 27×27 Web Reference**: [Chinese](https://dayan.bixialab.com/sukuyo/) · [日本語 (宿曜占星術)](https://dayan.bixialab.com/ja/sukuyo/) · [한국어 (숙요점성술)](https://dayan.bixialab.com/ko/sukuyo/)
- **21,308-Character Kangxi Dictionary Strokes & Five Elements**: https://dayan.bixialab.com/kangxi/
- **Daily Traditional Almanac**: https://dayan.bixialab.com/almanac/
- **Dayan iOS / iPadOS App** (100% offline, 160 public-domain classics): https://apps.apple.com/app/id6839524486

## License

MIT — see [LICENSE](LICENSE).
