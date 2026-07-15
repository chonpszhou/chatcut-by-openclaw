# 01 · 5 分钟快速开始

> **目标**：让 OpenClaw 成功调用 ChatCut 的第一个工具

---

## 前置条件

| 工具 | 版本 | 说明 |
|---|---|---|
| OpenClaw | ≥ 0.7 | AI Agent 运行时 |
| ChatCut 账号 | 免费 | 到 [chatcut.io](https://chatcut.io) 注册 |
| Node.js | ≥ 18 | 仅运行示例时需要 |
| Python | ≥ 3.10 | 仅运行 Python 示例时需要 |

---

## 步骤 1：安装 OpenClaw

### macOS
```bash
brew install openclaw
```

### 其他平台
从 [openclaw.ai/download](https://openclaw.ai/download) 下载对应版本。

验证：
```bash
openclaw --version
# 应该输出 ≥ 0.7 的版本号
```

---

## 步骤 2：添加 ChatCut MCP Server

```bash
openclaw mcp add chatcut \
  --url https://api.chatcut.io/api/external-mcp/mcp \
  --auth oauth --transport streamable-http
```

**输出应该是**：
```
✓ Added MCP server "chatcut"
  URL: https://api.chatcut.io/api/external-mcp/mcp
  Auth: oauth
  Transport: streamable-http
```

---

## 步骤 3：登录授权

```bash
openclaw mcp login chatcut
```

这会打开浏览器跳转到 ChatCut 授权页。
点 **Authorize** 授权 OpenClaw 访问你的 ChatCut 账号。

授权成功后，token 会自动存到 `~/.openclaw/mcp-oauth/chatcut-*.json`。

---

## 步骤 4：验证连接

在 OpenClaw 对话框里说：

> "用 chatcut 列一下我的项目"

**预期输出**：
```
✓ MCP call: chatcut.list_projects
Found 2 ChatCut projects.
- [Codex ChatCut 需求对齐](...) — d9a8c7c2-27cc-4bf1-abaa-48efdafc91b3
- [Characteristic Coffee Bee](...) — b26fbcf2-28b8-44f3-b3c7-958e91c1a83f
```

🎉 **成功！你已经接通了 ChatCut。**

---

## 步骤 5：读你的第一个项目

> "读一下 Codex ChatCut 需求对齐 这个项目的详情"

OpenClaw 会自动调 `chatcut.read_project`，把 17 个素材、3 条轨道、时间线全展示给你。

---

## 下一步

- 想了解 MCP 配置的所有细节？ → [02-mcp-setup.md](./02-mcp-setup.md)
- 想看 53 个工具的全貌？ → [03-tool-catalog.md](./03-tool-catalog.md)
- 上来就遇到 Bug？ → [04-pitfalls.md](./04-pitfalls.md) ← **新手必读！**

---

## 常见错误速查

| 错误信息 | 原因 | 解决 |
|---|---|---|
| `requires OAuth` | 没登录 | `openclaw mcp login chatcut` |
| `Request timed out` | probe bug，**不代表连接失败** | 直接在 AI 对话框里调用工具 |
| `Connection refused` | URL 拼错 | 检查 `openclaw mcp list` |
| `Tool not found: chatcut.xxx` | OpenClaw 没识别到工具 | 重启 OpenClaw 或 `openclaw mcp reload` |

更多错误 → [04-pitfalls.md](./04-pitfalls.md)