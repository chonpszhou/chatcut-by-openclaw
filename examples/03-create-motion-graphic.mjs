// 03-create-motion-graphic.mjs
// 用 JSX 直接生成电影级 Motion Graphic
// 运行：PROJECT_ID=xxx node examples/03-create-motion-graphic.mjs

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

// ✨ 杀手级 JSX：流光金色文字
const SHINY_TEXT_JSX = `
export default function ShinyText() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'radial-gradient(ellipse at center, #1a1a2e 0%, #000000 70%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'serif'
    }}>
      <h1 style={{
        fontSize: 96,
        fontWeight: 900,
        letterSpacing: 12,
        background: 'linear-gradient(90deg, #FFD700 0%, #FFFFFF 50%, #FFD700 100%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shine 3s linear infinite'
      }}>
        CARBON NEUTRAL 2050
      </h1>
      <style>{\`
        @keyframes shine {
          from { background-position: -200% 0; }
          to   { background-position: 200% 0; }
        }
      \`}</style>
    </div>
  );
}
`;

async function main() {
  const projectId = process.env.PROJECT_ID || process.argv[2];
  if (!projectId) {
    console.error("用法：PROJECT_ID=<uuid> node examples/03-create-motion-graphic.mjs");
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
    console.log("🎨 生成流光金色文字 MG...\n");

    // 30fps 下 5 秒 = 150 帧
    const result = await client.callTool({
      name: "create_motion_graphic_from_code",
      arguments: {
        code: SHINY_TEXT_JSX,
        durationInFrames: 150,
        name: "Carbon Neutral 2050 Title"
      }
    });

    console.log("✅ MG 已生成！");
    for (const item of result.content) {
      if (item.type === "text") console.log(item.text);
    }

    console.log("\n💡 接下来可以用 edit_item 把它放到时间线");
    console.log("💡 或用 convert_motion_graphic_to_video 转成透明视频嵌入其他项目");
  } finally {
    await client.close();
  }
}

main().catch(err => {
  console.error("❌", err.message);
  process.exit(1);
});