# 04 · 踩坑总结（10+ 真实坑）

> **最有价值的一篇** —— 我们踩过的坑你别再踩

---

## 🔴 坑 1：mcporter Session State 丢失

**症状**：
```bash
mcporter call chatcut.target_project --args '{"projectId":"d9a8..."}'
# ✓ Success

mcporter call chatcut.read_project
# ❌ Error: No project targeted
```

**根因**：
`mcporter call` 每次调用都是**新进程、新 MCP session**。服务器端的 session state 不会跨进程保持。

**解决**：
**绝大多数 ChatCut 工具都接受 `projectId` 参数**，直接传即可：

```bash
# ✅ 正确：每次都传 projectId
mcporter call chatcut.read_project --args '{"projectId":"d9a8c7c2-27cc-4bf1-abaa-48efdafc91b3"}'

# ❌ 错误：依赖 target_project 状态
mcporter call chatcut.target_project --args '{"projectId":"d9a8c7c2-27cc-4bf1-abaa-48efdafc91b3"}'
mcporter call chatcut.read_project  # 报错！
```

**适用工具**（从 schema 看到 `projectId` 可选参数）：
- `read_project`, `edit_item`, `edit_track`, `edit_captions`
- `manage_markers`, `manage_timelines`, `manage_template` 等

**不适用**（仍需 target 状态）：
- `target_project`, `list_projects`, `ask_followup_questions`, `show_preview`

---

## 🔴 坑 2：OpenClaw `mcp probe` 报"Request timed out"

**症状**：
```bash
openclaw mcp probe chatcut
# ❌ Error: Request timed out
```

**真相**：
**这是 OpenClaw probe 自己的 bug，不代表连接失败！**

**验证**：
直接在 OpenClaw 对话框里说 "用 chatcut 列出项目"，**完全正常**。

**何时真正有问题**：
- `mcp probe` 报 `requires OAuth` → **真问题**，token 没注入
- `mcp probe` 报 `Request timed out` → **probe bug**，忽略

---

## 🔴 坑 3：OAuth 浏览器授权 502

**症状**：
访问 `https://api.chatcut.io/auth/mcp/authorize?...` 返 502。

**真相**：
用 curl 测是 302 redirect 到 `app.chatcut.io`（200），**ChatCut server 临时不稳**。

**解决**：
1. 多试几次
2. 用 `--oauth-timeout 120000` 加长超时：
   ```bash
   mcporter auth chatcut --oauth-timeout 120000
   ```
3. 实在不行，手动注入 token → [02-mcp-setup.md § 4](./02-mcp-setup.md#方式-4注入-token-给-openclaw绕过浏览器-oauth)

---

## 🟠 坑 4：手动注入的 Token 不自动续期

**症状**：
注入 token 后能用，但 1 小时后失效。

**解决**：
加 crontab 自动续期：

```bash
# 每 30 分钟检查一次
*/30 * * * * /usr/local/bin/node /path/to/chatcut-by-openclaw/scripts/oauth-refresh.mjs
```

→ 续期脚本：[`scripts/oauth-refresh.mjs`](../scripts/oauth-refresh.mjs)

---

## 🟠 坑 5：JSX 写 Motion Graphic 的边界

**错误示范**：
```jsx
// ❌ 用 require 导入依赖
const React = require('react');
```

**正确写法**：
```jsx
// ✅ 直接使用全局 React
export default function MyGraphic() {
  return (
    <div style={{ background: 'black', color: 'gold' }}>
      <h1>Hello World</h1>
    </div>
  );
}
```

**关键约束**：
- 必须 `export default`
- 不能 `require` / `import` 外部依赖
- 只用 React + 内联样式
- durationInFrames 是 active-timeline 的帧数

→ 详细教程：[06-motion-graphics.md](./06-motion-graphics.md)

---

## 🟠 坑 6：read_project 输出被截断

**症状**：
`read_project` 返回的项目很大时输出被截断，看不全。

**解决**：
用窄化参数：

```javascript
{
  projectId: "...",
  view: "timeline",      // 只看时间线
  trackId: "V2-uuid",    // 只看一条轨道
  fromFrame: 0,
  toFrame: 1000,         // 只看前 1000 帧
  code: false            // 不包含源代码
}
```

---

## 🟡 坑 7：target_project 后立刻 read_project 报"No project targeted"

**症状**：
同坑 1，是同一个根因的不同表现。

**解决**：见坑 1。

---

## 🟡 坑 8：show_preview 每次都会开新 widget

**症状**：
多次调 `show_preview` 后页面卡。

**真相**：
**chatcut.show_preview 每次开新 widget，不复用！**

**正确节奏**：
```javascript
// ❌ 错：每个工具调用都 preview
await editItem(...);
await showPreview();
await editItem(...);
await showPreview();

// ✅ 对：每次"完整变更"后 preview 一次
await editItem(...);
await editItem(...);
await editItem(...);
await showPreview();  // 一次 preview 让用户看完整变更
```

---

## 🟡 坑 9：ask_followup_questions 超过 12 字段

**症状**：
```javascript
{ fields: [...14 fields...] }
// ❌ Error: maxItems: 12
```

**解决**：
**合并相关问题**，最多 12 字段。

---

## 🟡 坑 10：AI 生成任务是异步的

**症状**：
```javascript
const { jobId } = await submit_voice(...);
// ❌ 立刻 read_project 找不到新资源
```

**解决**：
用 `track_progress` 等回调：

```javascript
// 等待最多 60 秒
await track_progress({ action: "wait", jobIds: jobId, timeoutSeconds: 60 });
// 现在 read_project 能找到新资源了
```

---

## ⚠️ 坑 11：配置文件路径引用陷阱

**症状**：
`mcporter list chatcut --schema` 输出的 schema 里包含**真实文件路径**：
```
"path": "/Users/zhoupeng/.openclaw/workspace/config/mcporter.json"
```

**风险**：
如果把 schema 输出贴到 issue / 博客，会泄露你的**用户名和工作目录**。

**建议**：分享时手动脱敏路径。

---

## ⚠️ 坑 12：项目删除是软删除

**真相**：
`delete_project` 是软删除，项目从 dashboard 消失但**数据保留**。可用 `restore_project` 恢复，或用 `list_projects --includeDeleted` 列出。

---

## 📋 踩坑速查表

| 坑 | 关键词 | 速解 |
|---|---|---|
| 1 | `No project targeted` | 直接传 `projectId` |
| 2 | `Request timed out` (probe) | 忽略，是 bug |
| 3 | 浏览器 OAuth 502 | 多试 / 手动注入 |
| 4 | Token 1h 过期 | crontab 自动续期 |
| 5 | JSX require 报错 | 用全局 React，不 import |
| 6 | read_project 输出截断 | 用 `view` / `trackId` / `fromFrame` 窄化 |
| 7 | target 后 read 失败 | 同坑 1 |
| 8 | preview 越用越卡 | 每完整变更后 preview 一次 |
| 9 | fields > 12 | 合并问题，最多 12 |
| 10 | AI 资源找不到 | 用 `track_progress wait` |
| 11 | schema 暴露路径 | 分享前手动脱敏 |
| 12 | 删除项目数据还在 | 软删除，可用 restore |

---

## 还有更多坑？

发现新坑？**欢迎开 Issue 或 PR！**

→ [CONTRIBUTING.md](../CONTRIBUTING.md)