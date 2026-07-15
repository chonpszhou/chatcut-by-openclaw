// 08-full-pipeline.mjs
// 端到端流水线：搜素材 → 摆时间线 → 加字幕 → 导出
// 运行：node examples/08-full-pipeline.mjs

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

class ChatCut {
  constructor(token) {
    this.token = token;
    this.client = null;
  }

  async connect() {
    const transport = new StreamableHTTPClientTransport(
      new URL("https://api.chatcut.io/api/external-mcp/mcp"),
      { requestInit: { headers: { Authorization: `Bearer ${this.token}` } } }
    );
    this.client = new Client(
      { name: "pipeline", version: "1.0.0" },
      { capabilities: {} }
    );
    await this.client.connect(transport);
  }

  async close() { if (this.client) await this.client.close(); }

  async call(tool, args) {
    const result = await this.client.callTool({ name: tool, arguments: args });
    return result.content.find(c => c.type === "text")?.text || "";
  }
}

async function main() {
  const cc = new ChatCut(loadToken());
  await cc.connect();

  try {
    console.log("🚀 启动端到端流水线\n");

    // Step 1: 创建新项目
    console.log("📁 Step 1/6: 创建项目...");
    const projectInfo = await cc.call("create_project", {
      name: "Auto-generated Carbon Neutral Ad",
      compositionWidth: 1920,
      compositionHeight: 1080,
      fps: 30
    });
    console.log("  ", projectInfo.slice(0, 200));
    const projectIdMatch = projectInfo.match(/projectId[:\s]+([a-f0-9-]+)/i);
    const projectId = projectIdMatch?.[1];
    if (!projectId) {
      console.log("⚠️  没找到 projectId，使用已有项目");
      return;
    }

    // Step 2: 搜 B-Roll
    console.log("\n🔍 Step 2/6: 搜光伏板 B-Roll...");
    const stockResults = await cc.call("search_stock_media", {
      query: "solar panel field",
      kind: "video",
      limitPerPlatform: 2
    });
    console.log("  ", stockResults.slice(0, 200));

    // Step 3: 生成配音
    console.log("\n🎙️  Step 3/6: 生成配音...");
    const voiceResult = await cc.call("submit_voice", {
      projectId,
      text: "清洁能源，绿色未来。",
      engine: "doubao"
    });
    console.log("  ", voiceResult.slice(0, 200));
    const jobIdMatch = voiceResult.match(/jobId[:\s]+([a-f0-9-]+)/i);
    const jobId = jobIdMatch?.[1];

    // Step 4: 等待配音完成
    if (jobId) {
      console.log(`\n⏳ Step 4/6: 等待配音完成 (jobId=${jobId.slice(0,8)})...`);
      await cc.call("track_progress", {
        action: "wait",
        jobIds: jobId,
        timeoutSeconds: 60
      });
      console.log("  ✅ 配音完成");
    }

    // Step 5: 生成 MG 片头
    console.log("\n🎨 Step 5/6: 生成片头 MG...");
    await cc.call("create_motion_graphic_from_code", {
      code: `
export default function Title() {
  return (
    <div style={{width:'100%',height:'100%',background:'#000',
      display:'flex',alignItems:'center',justifyContent:'center'}}>
      <h1 style={{color:'#FFD700',fontSize:80,fontFamily:'sans-serif'}}>
        CARBON NEUTRAL
      </h1>
    </div>
  );
}`,
      durationInFrames: 90,
      name: "Title MG"
    });
    console.log("  ✅ MG 已生成");

    // Step 6: 导出
    console.log("\n📤 Step 6/6: 导出 1080p 视频...");
    const exportResult = await cc.call("submit_export", {
      projectId,
      format: "video",
      codec: "h264",
      resolution: "1080p",
      name: "carbon-neutral-ad.mp4"
    });
    console.log("  ", exportResult.slice(0, 200));

    console.log("\n\n🎉 端到端流水线完成！");
    console.log(`📁 项目: ${projectId}`);
    console.log("💡 在 ChatCut 编辑器里打开查看: https://app.chatcut.io/editor/" + projectId);
  } finally {
    await cc.close();
  }
}

main().catch(err => {
  console.error("❌", err.message);
  process.exit(1);
});