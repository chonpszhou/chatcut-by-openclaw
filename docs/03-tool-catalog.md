# 03 · ChatCut MCP 工具目录（53 个）

> **目标**：一图掌握 ChatCut 所有能力

---

## 总览

| 类别 | 工具数 |
|---|---|
| 📁 项目管理 | 8 |
| 🎬 时间线编辑 | 7 |
| 📝 字幕转录 | 7 |
| 📥 素材导入 | 5 |
| 🤖 AI 生成 | 5 |
| 🎨 Motion Graphic | 4 |
| 🛒 素材检索 | 2 |
| 📤 导出 | 2 |
| ⚙️ 任务跟踪 | 2 |
| 👁️ 预览分析 | 3 |
| 💬 交互 | 2 |
| 🌐 Web | 1 |
| 🖼️ 资源 | 4 |
| ⚙️ 其他 | 1 |
| **总计** | **53** |

---

## 📁 项目管理（8）

| 工具 | 作用 |
|---|---|
| `list_projects` | 列账户下所有项目（含已删除） |
| `create_project` | 创建新项目（指定宽/高/fps/名字） |
| `delete_project` | 软删除项目（可恢复） |
| `restore_project` | 恢复已删项目 |
| `duplicate_project` | 复制项目（深拷贝所有 timeline/track/captions） |
| `target_project` | 绑定 session 到项目（**现代写法不推荐**，直接传 projectId 更好） |
| `get_editor_url` | 获取编辑器 URL（可带 pricing 跳转） |
| `edit_project` | 改项目元数据 / 管理 speakers |

---

## 🎬 时间线编辑（7）

| 工具 | 作用 |
|---|---|
| `read_project` | 读项目全貌（tracks/items/markers/media pool/library） |
| `manage_timelines` | 多 timeline 管理（一个 active） |
| `edit_track` | 编辑轨道属性 |
| `edit_item` | 编辑 timeline item（位移/裁剪/效果） |
| `split_item` | 切割 timeline item |
| `manage_markers` | 时间线标记 |
| `manage_media_pool` | 媒体池文件夹管理（Finder 风格） |

**read_project 关键参数**：
```javascript
{
  projectId: "uuid",
  view: "timeline" | "library" | "all",  // 默认 all
  trackId: "uuid-prefix",
  itemId: "uuid-prefix",
  assetId: "uuid-prefix",
  fromFrame: 0,
  toFrame: 1000,
  code: true  // 包含源代码（MG/effect/transition）
}
```

---

## 📝 字幕转录（7）

| 工具 | 作用 |
|---|---|
| `read_captions` | 读时间线字幕 pages（带分页） |
| `edit_captions` | 编辑字幕 |
| `find_transcript` | 全文搜索转录 |
| `manage_transcript` | 管理转录（删除/编辑/对齐） |
| `read_script` | 读脚本 |
| `apply_script` | 应用脚本到时间线 |
| `clean_script` | **口播清理**：去填充词 + 压缩静音 |

**clean_script 是杀手级工具** —— 60 分钟访谈一键清理 `嗯``啊` 之类的口癖。

---

## 📥 素材导入（5）

| 工具 | 适用场景 |
|---|---|
| `import_media` | 字节级本地导入（create_session + PUT） |
| `request_asset_upload_url` | 获取 S3 预签名上传 URL |
| `finalize_uploaded_asset` | 完成 S3 上传并注册资源 |
| `download_media` | 从公开 URL 直接下载到媒体池 |
| `push_asset` | 注册公开 URL 为资源（不下载） |
| `request_asset_download` | 创建下载目标（用户下载素材） |

**选择策略**：
- 用户上传文件 → `import_media`（自带 ingest helper）
- 已有 URL → `download_media`（直接 fetch + S3 + 入库）
- 只展示不下载 → `push_asset`（CDN 直链）

---

## 🤖 AI 生成（5）

| 工具 | 引擎 | 用途 |
|---|---|---|
| `submit_video` | 多模型 | 视频生成（1-15s） |
| `submit_music` | Mureka 等 | 音乐生成 |
| `submit_voice` | ElevenLabs / Doubao | TTS 配音 |
| `submit_sound` | ElevenLabs | 音效生成（0.5-22s） |
| `submit_shader` | GLSL | 着色器特效 |

**所有 AI 生成都是异步**，需要 `track_progress` 跟踪：

```javascript
// 1. 提交任务
const { jobId } = await client.callTool({
  name: "submit_voice",
  arguments: { text: "Hello world", engine: "elevenlabs" }
});

// 2. 等待完成
const result = await client.callTool({
  name: "track_progress",
  arguments: { action: "wait", jobIds: jobId, timeoutSeconds: 60 }
});

// 3. 获取 assetId，放到时间线
const { assetId } = result;
```

---

## 🎨 Motion Graphic（4）

| 工具 | 作用 |
|---|---|
| `create_motion_graphic_from_code` | **内联 JSX 直接生成 MG** ⭐ |
| `convert_motion_graphic_to_video` | MG → 透明视频（vp8/WebM alpha） |
| `export_motion_graphic_prores` | MG → ProRes 4444 .mov |
| `register_converted_video` | 注册 MG→video 渲染结果 |

**完整流程**：
```
JSX 代码 → MG 资源 → 时间线 → 导出透明视频 → 嵌入其他时间线
```

→ 详细教程：[06-motion-graphics.md](./06-motion-graphics.md)

---

## 🛒 素材检索（2）

| 工具 | 用途 |
|---|---|
| `search_stock_media` | 搜 Pexels/Pixabay/Pixnio 等公共素材 |
| `search_fonts` | 搜索可用字体（Google Fonts + 项目字体） |

**示例**：
```javascript
{
  query: "sunset beach",  // 搜索关键词
  kind: "video",          // video | audio | music | image | any
  orientation: "landscape",
  platforms: "pexels,pixabay",
  limitPerPlatform: 3
}
```

---

## 📤 导出（2）

| 工具 | 作用 |
|---|---|
| `submit_export` | 导出视频/音频/字幕/NLE XML |
| `track_export` | 跟踪导出任务状态 |

**导出选项**：
```javascript
{
  format: "video",        // video | audio | subtitles | xml
  codec: "h264",          // h264 (MP4) | vp8 (WebM)
  fps: 30,                // 24 | 30 | 60
  resolution: "1080p",    // 720p | 1080p | 4K
  nleFormat: "fcp_xml",   // fcp_xml (Premiere) | final_cut
  name: "my-export.mp4"
}
```

---

## ⚙️ 任务跟踪（2）

| 工具 | 作用 |
|---|---|
| `track_progress` | 跟踪 generation/transcription/visual-analysis |
| `report_user_friction` | 静默上报用户摩擦 |

---

## 👁️ 预览分析（3）

| 工具 | 作用 |
|---|---|
| `show_preview` | 打开嵌入式预览（每次变更后调） |
| `view_timeline_frames` | 渲染时间线某帧为图 |
| `view_asset_frames` | 渲染资源某帧为图 |
| `isolate_voice` | 提取人声 |

---

## 💬 交互（2）

| 工具 | 作用 |
|---|---|
| `ask_followup_questions` | 交互式卡片问问题（最多 12 字段） |
| `show_preview` | 嵌入式预览 |

---

## 🌐 Web（1）

| 工具 | 作用 |
|---|---|
| `web_browser` | Firecrawl 抓取网页（markdown/html/screenshots） |

---

## 🖼️ 资源（4）

| 工具 | 作用 |
|---|---|
| `edit_asset` | 更新/删除资源 |
| `browse_library` | 浏览 ChatCut Library（MG/LUT/zoom/fx/audio-fx） |
| `manage_template` | 模板管理 |
| `manage_design_style` | 设计风格 preset（24 个） |

---

## ⚙️ 其他（1）

| 工具 | 作用 |
|---|---|
| `chatcut` | 特殊工具（系统级） |

---

## 调用模式速查

### 模式 A：传 projectId（**推荐**）
```javascript
await client.callTool({
  name: "read_project",
  arguments: { projectId: "d9a8c7c2-27cc-4bf1-abaa-48efdafc91b3" }
});
```

### 模式 B：target_project 绑定（**不推荐**）
```javascript
// 1. 先 target
await client.callTool({ name: "target_project", arguments: { projectId: "..." } });
// 2. 再调其他工具（session 状态可能丢！）
await client.callTool({ name: "read_project", arguments: {} });
```

⚠️ 模式 B 的坑 → [04-pitfalls.md](./04-pitfalls.md#坑-1mcporter-session-state-丢失)