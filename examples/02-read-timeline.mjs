// 02-read-timeline.mjs
// 读项目时间线详情
// 运行：PROJECT_ID=xxx node examples/02-read-timeline.mjs

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import fs from "fs";
import path from "path";
import os from "os";

function loadToken() {
  const openclawDir = path.join(os.homedir(), ".openclaw", "mcp-oauth");
  const openclawToken = fs.readdirSync(openclawDir)
    .find(f => f.startsWith("chatcut-") && f.endsWith(".json"));
  if (openclawToken) {
    const data = JSON.parse(fs.readFileSync(path.join(openclawDir, openclawToken), "utf8"));
    if (data.tokens?.access_token) return data.tokens.access_token;
  }
  throw new Error("❌ 没找到 token");
}

async function main() {
  const projectId = process.env.PROJECT_ID || process.argv[2];
  if (!projectId) {
    console.error("用法：PROJECT_ID=<uuid> node examples/02-read-timeline.mjs");
    console.error("或者先用 01-list-projects.mjs 找到项目 ID");
    process.exit(1);
  }

  const token = loadToken();
  const transport = new StreamableHTTPClientTransport(
    new URL("https://api.chatcut.io/api/external-mcp/mcp"),
    { requestInit: { headers: { Authorization: `Bearer ${token}` } } }
  );
  const client = new Client(
    { name: "chatcut-tutorial", version: "1.0.0" },
    { capabilities: {} }
  );
  await client.connect(transport);

  try {
    console.log(`📖 读项目 ${projectId.slice(0, 8)}... 时间线...\n`);

    // 只看时间线，窄化输出
    const result = await client.callTool({
      name: "read_project",
      arguments: {
        projectId,
        view: "timeline",
        code: false
      }
    });

    for (const item of result.content) {
      if (item.type === "text") console.log(item.text);
    }
  } finally {
    await client.close();
  }
}

main().catch(err => {
  console.error("❌", err.message);
  process.exit(1);
});