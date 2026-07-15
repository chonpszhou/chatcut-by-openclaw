// 01-list-projects.mjs
// 列出 ChatCut 账户下所有项目
// 运行：node examples/01-list-projects.mjs

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import fs from "fs";
import path from "path";
import os from "os";

// 1. 加载 OAuth token
function loadToken() {
  // 优先从 OpenClaw
  const openclawDir = path.join(os.homedir(), ".openclaw", "mcp-oauth");
  const openclawToken = fs.readdirSync(openclawDir)
    .find(f => f.startsWith("chatcut-") && f.endsWith(".json"));

  if (openclawToken) {
    const data = JSON.parse(fs.readFileSync(path.join(openclawDir, openclawToken), "utf8"));
    // OpenClaw 格式：tokens.access_token
    if (data.tokens?.access_token) return data.tokens.access_token;
  }

  // 回退到 mcporter
  const mcporterToken = path.join(os.homedir(), ".mcporter", "credentials.json");
  if (fs.existsSync(mcporterToken)) {
    const data = JSON.parse(fs.readFileSync(mcporterToken, "utf8"));
    const entry = Object.values(data.entries).find(e =>
      Object.keys(data.entries).some(k => k.startsWith("chatcut|"))
    );
    if (entry?.tokens?.access_token) return entry.tokens.access_token;
  }

  throw new Error("❌ 没找到 ChatCut token，请先运行：openclaw mcp login chatcut");
}

// 2. 连接 ChatCut MCP
async function connect() {
  const token = loadToken();
  const transport = new StreamableHTTPClientTransport(
    new URL("https://api.chatcut.io/api/external-mcp/mcp"),
    {
      requestInit: {
        headers: { Authorization: `Bearer ${token}` }
      }
    }
  );
  const client = new Client(
    { name: "chatcut-tutorial", version: "1.0.0" },
    { capabilities: {} }
  );
  await client.connect(transport);
  return client;
}

// 3. 主流程
async function main() {
  console.log("🔌 连接 ChatCut MCP...\n");
  const client = await connect();

  try {
    console.log("📁 列出项目...\n");
    const result = await client.callTool({
      name: "list_projects",
      arguments: {}
    });

    // result.content 是 MCP Content 数组
    for (const item of result.content) {
      if (item.type === "text") {
        console.log(item.text);
      }
    }
  } finally {
    await client.close();
    console.log("\n✅ 完成");
  }
}

main().catch(err => {
  console.error("❌ 错误:", err.message);
  process.exit(1);
});