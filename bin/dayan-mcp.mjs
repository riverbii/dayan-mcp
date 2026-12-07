#!/usr/bin/env node
/**
 * dayan-mcp — Zero-Dependency East Asian Calendar, GanZhi & 27-Mansion Sukuyo MCP Server + CLI
 *
 * Usage:
 *   dayan-mcp --mcp
 *   dayan-mcp almanac [YYYY-MM-DD]
 *   dayan-mcp sukuyo <YYYY-MM-DD>
 *   dayan-mcp compat <YYYY-MM-DD|MansionA> <YYYY-MM-DD|MansionB>
 */

import { sukuyoMansionOfDate, sukuyoCompatibility, dailyAlmanac } from "../src/calendar.mjs";

const VERSION = "1.0.0";

const TOOLS = [
  {
    name: "sukuyo_mansion",
    description:
      "Calculate the 27-Mansion Sukuyo Astrology natal star (本命宿 / 宿曜占星術 / 숙요점성술) and Chinese Lunar birth date from a Gregorian date (1901-2100). Returns simplified/traditional Chinese, Japanese (Kanji + Kana), Korean, and English mansion names.",
    inputSchema: {
      type: "object",
      properties: {
        date: {
          type: "string",
          description: "Gregorian birth date in YYYY-MM-DD format (e.g., 1995-08-18).",
        },
      },
      required: ["date"],
    },
  },
  {
    name: "sukuyo_compatibility",
    description:
      "Calculate the directional 27x27 Sukuyo Astrology compatibility (三九秘法: 命/業胎/栄親/友衰/安壊/危成 + Near/Mid/Far distance) between two people given their Gregorian birth dates (YYYY-MM-DD) or 27-mansion names (e.g., 角宿 / 畢宿).",
    inputSchema: {
      type: "object",
      properties: {
        person_a: {
          type: "string",
          description: "Person A's Gregorian birth date (YYYY-MM-DD) or 27-mansion name.",
        },
        person_b: {
          type: "string",
          description: "Person B's Gregorian birth date (YYYY-MM-DD) or 27-mansion name.",
        },
      },
      required: ["person_a", "person_b"],
    },
  },
  {
    name: "daily_east_asian_almanac",
    description:
      "Get the Chinese Lunar date, Sexagenary Year & Day GanZhi (干支), Chinese Zodiac, 28-Mansion Value Star (值日星宿 + 七曜), and optional personal Sukuyo daily transit for any Gregorian date (1901-2100).",
    inputSchema: {
      type: "object",
      properties: {
        date: {
          type: "string",
          description: "Target Gregorian date in YYYY-MM-DD format (defaults to today in UTC+8).",
        },
        birth_date: {
          type: "string",
          description: "Optional Gregorian birth date (YYYY-MM-DD) to also compute personal Sukuyo daily transit.",
        },
      },
    },
  },
];

function todayShanghaiIso() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Shanghai" }).format(new Date());
}

function handleMcpRequest(msg) {
  const { id, method, params } = msg;
  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }
  if (method === "initialize") {
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: params?.protocolVersion || "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "dayan-mcp", version: VERSION },
      },
    };
  }
  if (method === "ping") {
    return { jsonrpc: "2.0", id, result: {} };
  }
  if (method === "tools/list") {
    return { jsonrpc: "2.0", id, result: { tools: TOOLS } };
  }
  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};
    try {
      let data;
      if (name === "sukuyo_mansion") {
        data = sukuyoMansionOfDate(args.date);
      } else if (name === "sukuyo_compatibility") {
        data = sukuyoCompatibility(args.person_a, args.person_b);
      } else if (name === "daily_east_asian_almanac") {
        data = dailyAlmanac(args.date || todayShanghaiIso(), args.birth_date || null);
      } else {
        return { jsonrpc: "2.0", id, error: { code: -32601, message: `Unknown tool: ${name}` } };
      }
      return {
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
          structuredContent: data,
        },
      };
    } catch (err) {
      return {
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: `Error: ${err.message}` }],
        },
      };
    }
  }
  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}

function startMcpServer() {
  let buffer = Buffer.alloc(0);
  let framing = "ndjson";

  function send(obj) {
    const json = JSON.stringify(obj);
    if (framing === "lsp") {
      const len = Buffer.byteLength(json, "utf8");
      process.stdout.write(`Content-Length: ${len}\r\n\r\n${json}`);
    } else {
      process.stdout.write(`${json}\n`);
    }
  }

  function dispatchRaw(raw) {
    let msg;
    try {
      msg = JSON.parse(raw);
    } catch {
      return;
    }
    const resp = handleMcpRequest(msg);
    if (resp && msg.id !== undefined) send(resp);
  }

  process.stdin.on("data", (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    while (buffer.length > 0) {
      const head = buffer.subarray(0, Math.min(buffer.length, 32)).toString("utf8");
      if (/^Content-Length:/i.test(head)) {
        framing = "lsp";
        const sep = buffer.indexOf("\r\n\r\n");
        if (sep < 0) return;
        const m = buffer.subarray(0, sep).toString("utf8").match(/Content-Length:\s*(\d+)/i);
        if (!m) {
          buffer = buffer.subarray(sep + 4);
          continue;
        }
        const len = Number(m[1]);
        if (buffer.length < sep + 4 + len) return;
        const body = buffer.subarray(sep + 4, sep + 4 + len).toString("utf8");
        buffer = buffer.subarray(sep + 4 + len);
        dispatchRaw(body);
      } else {
        const nl = buffer.indexOf(0x0a);
        if (nl < 0) return;
        const line = buffer.subarray(0, nl).toString("utf8").trim();
        buffer = buffer.subarray(nl + 1);
        if (line) dispatchRaw(line);
      }
    }
  });
}

const argv = process.argv.slice(2);
if (argv.includes("--mcp") || argv.length === 0) {
  startMcpServer();
} else if (argv.includes("-h") || argv.includes("--help")) {
  console.log(`dayan-mcp v${VERSION} — Traditional East Asian Calendar & 27-Mansion Sukuyo MCP Server

Usage:
  dayan-mcp --mcp                                Start stdio MCP server
  dayan-mcp almanac [YYYY-MM-DD] [birthDate]     Daily Lunar + GanZhi + 28-Mansion almanac
  dayan-mcp sukuyo <YYYY-MM-DD>                  27-Mansion Sukuyo natal star
  dayan-mcp compat <A> <B>                       27x27 Sukuyo compatibility (dates or mansions)

Web tools: https://dayan.bixialab.com/`);
  process.exit(0);
} else {
  const [cmd, a, b] = argv;
  try {
    if (cmd === "almanac") {
      console.log(JSON.stringify(dailyAlmanac(a || todayShanghaiIso(), b || null), null, 2));
    } else if (cmd === "sukuyo") {
      console.log(JSON.stringify(sukuyoMansionOfDate(a), null, 2));
    } else if (cmd === "compat") {
      console.log(JSON.stringify(sukuyoCompatibility(a, b), null, 2));
    } else {
      console.error(`Unknown subcommand: ${cmd}. Run with --help.`);
      process.exit(1);
    }
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}
