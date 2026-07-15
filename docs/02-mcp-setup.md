# 02 · MCP 配置详解

> **目标**：彻底搞懂 OpenClaw ↔ ChatCut 的连接方式

---

## MCP 是什么？

**Model Context Protocol (MCP)** 是 Anthropic 提出的标准协议，让 AI Agent 调用外部工具。

ChatCut 提供了一个 **MCP Server**，暴露了 53 个视频编辑工具。

```
┌──────────┐     MCP over HTTPS     ┌──────────────────┐
│ OpenClaw │ ◄────────────────────► │ api.chatcut.io   │
│ (Agent)  │   streamable-http +    │ /external-mcp/   │
│          │   OAuth 2.0            │      mcp         │
└──────────┘                        └──────────────────┘
```

---

## 4 种连接方式

### 方式 1：OpenClaw 原生 MCP（**推荐**）

最简单，适合 95% 的用户。

```bash
# 添加
openclaw mcp add chatcut \
  --url https://api.chatcut.io/api/external-mcp/mcp \
  --auth oauth --transport streamable-http

# 登录
openclaw mcp login chatcut
```

**配置文件**：`~/.openclaw/openclaw.json`
```json
{
  "mcp": {
    "servers": {
      "chatcut": {
        "url": "https://api.chatcut.io/api/external-mcp/mcp",
        "auth": "oauth",
        "transport": "streamable-http"
      }
    }
  }
}
```

---

### 方式 2：mcporter 中介（高级用户）

适合想要脚本化、自动化 token 管理的用户。

```bash
# 安装
npm install -g mcporter

# 配置
mcporter config add chatcut \
  --url https://api.chatcut.io/api/external-mcp/mcp \
  --auth oauth --transport streamable-http

# 登录
mcporter auth chatcut
```

**Token 存储**：`~/.mcporter/credentials.json`

**调用工具**：
```bash
# 调用任意工具
mcporter call chatcut.list_projects

# 传参数
mcporter call chatcut.read_project \
  --args '{"projectId":"d9a8c7c2-27cc-4bf1-abaa-48efdafc91b3"}'
```

---

### 方式 3：直接 SDK 调用（程序员）

适合写脚本、构建工具链。

```javascript
// 安装 SDK
npm install @modelcontextprotocol/sdk

// 调用
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import fs from "fs";

const token = fs.readFileSync(
  "/Users/你的用户名/.mcporter/credentials.json",
  "utf8"
);
const accessToken = JSON.parse(token).entries["chatcut|<hash>"].tokens.access_token;

const transport = new StreamableHTTPClientTransport(
  new URL("https://api.chatcut.io/api/external-mcp/mcp"),
  { requestInit: { headers: { Authorization: `Bearer ${accessToken}` } } }
);

const client = new Client(
  { name: "my-script", version: "1.0.0" },
  { capabilities: {} }
);

await client.connect(transport);
const tools = await client.listTools();
console.log(`Got ${tools.tools.length} tools`);

const result = await client.callTool({
  name: "list_projects",
  arguments: {}
});
console.log(result.content);

await client.close();
```

完整示例 → [`examples/01-list-projects.mjs`](../examples/01-list-projects.mjs)

---

### 方式 4：注入 Token 给 OpenClaw（绕过浏览器 OAuth）

如果 OAuth 浏览器授权有问题（502/超时），可以手动注入 token。

```bash
# 1. 用 mcporter 完成 OAuth（获取 token）
mcporter auth chatcut

# 2. 提取 token
cat ~/.mcporter/credentials.json | jq '.entries["chatcut|<hash>"].tokens'

# 3. 包装成 OpenClaw 格式
# 写入 ~/.openclaw/mcp-oauth/chatcut-<hash>.json
{
  "tokens": {
    "access_token": "...",
    "token_type": "Bearer",
    "expires_in": 3600,
    "scope": "openid profile email offline_access",
    "refresh_token": "..."
  }
}
```

⚠️ **手动注入的 token 不会自动续期**，需要定期刷新。

---

## OAuth Token 生命周期

```
┌─────────────────┐
│  Authorization  │  用户在浏览器授权
│   (Browser)     │
└────────┬────────┘
         ▼
┌─────────────────┐
│  access_token   │  有效期 1 小时
│  refresh_token  │  有效期 ~30 天
└────────┬────────┘
         ▼
┌─────────────────┐
│  Token Expired  │  → 自动用 refresh_token 换新 access_token
└─────────────────┘
```

**自动续期机制**：
- **OpenClaw 原生**：自动续期，无需操心
- **mcporter**：自动续期
- **手动注入**：⚠️ 需要自己跑续期脚本

→ 续期脚本：[`scripts/oauth-refresh.mjs`](../scripts/oauth-refresh.mjs)

---

## 配置文件位置速查

| 文件 | 作用 |
|---|---|
| `~/.openclaw/openclaw.json` | OpenClaw MCP server 配置 |
| `~/.openclaw/mcp-oauth/chatcut-*.json` | OpenClaw OAuth token |
| `~/.mcporter/credentials.json` | mcporter OAuth token |
| `~/.config/gh/hosts.yml` | gh CLI 认证（无关 MCP，仅参考） |

⚠️ **所有 token 文件都包含敏感凭据，绝对不要提交到 Git！**

`.gitignore` 已默认忽略：
```gitignore
.openclaw/
.mcporter/
chatcut-*.json
credentials.json
```

---

## 故障排查命令

```bash
# 查看 OpenClaw 配置的 MCP server
openclaw mcp list

# 测试 ChatCut MCP 连通性（注意：probe 超时是 bug，不代表失败）
openclaw mcp probe chatcut

# 强制重新登录
openclaw mcp logout chatcut
openclaw mcp login chatcut

# 查看 token 状态
cat ~/.openclaw/mcp-oauth/chatcut-*.json | jq '.tokens.expires_in'
```

---

## 下一步

- 工具全貌 → [03-tool-catalog.md](./03-tool-catalog.md)
- 踩坑总结 → [04-pitfalls.md](./04-pitfalls.md)