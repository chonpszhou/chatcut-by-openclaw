// 07-export-video.mjs
// 导出视频（h264 MP4 / vp8 WebM / FCP XML）
// 运行：PROJECT_ID=xxx node examples/07-export-video.mjs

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
    console.error("用法：PROJECT_ID=<uuid> node examples/07-export-video.mjs");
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
    console.log("📤 提交导出任务 (1080p h264)...\n");

    // 1. 提交导出
    const submitResult = await client.callTool({
      name: "submit_export",
      arguments: {
        projectId,
        format: "video",
        codec: "h264",
        resolution: "1080p",
        fps: 30,
        name: "my-export.mp4"
      }
    });

    for (const item of submitResult.content) {
      if (item.type === "text") console.log(item.text);
    }

    // 2. 提取 renderId
    const text = submitResult.content.find(c => c.type === "text")?.text || "";
    const m = text.match(/renderId[:\s]+([a-f0-9-]+)/i);
    if (!m) {
      console.log("\n⚠️  没找到 renderId，请检查输出");
      return;
    }
    const renderId = m[1];

    // 3. 等待完成
    console.log(`\n⏳ 等待 renderId=${renderId.slice(0, 8)}... 完成...`);
    const waitResult = await client.callTool({
      name: "track_export",
      arguments: {
        action: "wait",
        renderIds: renderId,
        timeoutSeconds: 300
      }
    });

    for (const item of waitResult.content) {
      if (item.type === "text") console.log(item.text);
    }

    console.log("\n✅ 导出完成！");
  } finally {
    await client.close();
  }
}

main().catch(err => {
  console.error("❌", err.message);
  process.exit(1);
});