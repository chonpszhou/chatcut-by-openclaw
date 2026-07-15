// 06-stock-search.mjs
// 搜索公共素材（Pexels/Pixabay/Pixnio）
// 运行：node examples/06-stock-search.mjs "sunset beach"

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
  const query = process.argv[2] || "sunset";
  const kind = process.argv[3] || "video";  // video | audio | music | image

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
    console.log(`🔍 搜索 "${query}" (${kind})...\n`);

    const result = await client.callTool({
      name: "search_stock_media",
      arguments: {
        query,
        kind,
        limitPerPlatform: 3,
        orientation: kind === "image" || kind === "video" ? "landscape" : undefined
      }
    });

    for (const item of result.content) {
      if (item.type === "text") console.log(item.text);
    }

    console.log("\n💡 找到喜欢的素材后，用 download_media 直接下载到项目");
  } finally {
    await client.close();
  }
}

main().catch(err => {
  console.error("❌", err.message);
  process.exit(1);
});