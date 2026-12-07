import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { spawn } from "node:child_process";
import { sukuyoMansionOfDate, sukuyoCompatibility, dailyAlmanac } from "../src/calendar.mjs";

test("dailyAlmanac matches verified anchor 2024-01-01 (甲子日 / 毕宿)", () => {
  const r = dailyAlmanac("2024-01-01");
  assert.equal(r.dayGanZhi, "甲子");
  assert.equal(r.valueMansion28.key, "毕");
  assert.equal(r.valueMansion28.luminary, "月");
  assert.equal(r.valueMansion28.traditionalLuck, "吉");
});

test("sukuyoMansionOfDate computes verified lunar month starts (1/1=室宿, 7/1=张宿)", () => {
  // 2024-02-10 is Lunar 2024-01-01 -> 室宿
  const m1 = sukuyoMansionOfDate("2024-02-10");
  assert.equal(m1.lunar.lunarMonth, 1);
  assert.equal(m1.lunar.lunarDay, 1);
  assert.equal(m1.mansion.key, "室");
  assert.equal(m1.mansion.ja, "室宿");

  // 2024-08-04 is Lunar 2024-07-01 -> 张宿 (critical +3 jump verified against Taisho Tripitaka)
  const m7 = sukuyoMansionOfDate("2024-08-04");
  assert.equal(m7.lunar.lunarMonth, 7);
  assert.equal(m7.lunar.lunarDay, 1);
  assert.equal(m7.mansion.key, "张");
});

test("sukuyoCompatibility computes exact directional San-Kyu relations", () => {
  const same = sukuyoCompatibility("角", "角");
  assert.equal(same.group.zh, "命之星");
  assert.equal(same.distance, null);

  // 角(0) -> 亢(1): A views B as 荣, B views A as 亲, Near distance
  const eiShin = sukuyoCompatibility("角宿", "亢宿");
  assert.equal(eiShin.group.zh, "荣亲");
  assert.equal(eiShin.aViewsB, "荣");
  assert.equal(eiShin.bViewsA, "亲");
  assert.equal(eiShin.distance.en, "Near");
});

test("MCP stdio server serves initialize, tools/list, and all 3 tools", async () => {
  const child = spawn(process.execPath, ["bin/dayan-mcp.mjs", "--mcp"], {
    cwd: path.resolve(import.meta.dirname, ".."),
    stdio: ["pipe", "pipe", "pipe"],
  });

  const responses = [];
  let buf = "";
  child.stdout.on("data", (chunk) => {
    buf += chunk.toString("utf8");
    let idx;
    while ((idx = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, idx).trim();
      buf = buf.slice(idx + 1);
      if (line) responses.push(JSON.parse(line));
    }
  });

  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05" } }) + "\n");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }) + "\n");
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "sukuyo_compatibility", arguments: { person_a: "1990-06-15", person_b: "1992-11-03" } } }) + "\n");
  child.stdin.end();

  await new Promise((resolve) => child.on("close", resolve));
  assert.equal(responses.length, 3);
  assert.equal(responses[0].result.serverInfo.name, "dayan-mcp");
  assert.equal(responses[1].result.tools.length, 3);
  assert.ok(responses[2].result.structuredContent.group.zh);
});
