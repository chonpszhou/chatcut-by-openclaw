# 🎬 ChatCut by OpenClaw

> **A complete tutorial for operating ChatCut with OpenClaw** — Let AI edit your videos, from MCP setup to Motion Graphic generation

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![ChatCut MCP](https://img.shields.io/badge/ChatCut-MCP-blue)](https://chatcut.io)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-AI%20Agent-green)](https://openclaw.ai)
[![Tools](https://img.shields.io/badge/Tools-53-orange)](./docs/03-tool-catalog.md)
[![English](https://img.shields.io/badge/README-English-blue)](./README.en.md)
[![中文](https://img.shields.io/badge/README-中文-red)](./README.md)

---

## 🤔 What is this?

**ChatCut** is an AI-powered video editor. **OpenClaw** is an AI Agent runtime. They connect via **Model Context Protocol (MCP)**, letting AI edit videos for you.

This is a **complete hands-on tutorial**, teaching you from zero:
- 🛠️ **Configure ChatCut MCP** — Connect OpenClaw ↔ ChatCut in 5 minutes
- 🤖 **AI Agent video editing** — All 53 tools at your fingertips
- 🎨 **JSX Motion Graphics** — Generate cinematic animations directly
- 🚨 **Pitfall guide** — All the traps we fell into, so you don't have to

## ⚡ 5-Minute Quick Start

### 1. Install OpenClaw

```bash
# macOS
brew install openclaw
# Or download from https://openclaw.ai/download
```

### 2. Register ChatCut and configure MCP

```bash
# Add ChatCut MCP server with one command
openclaw mcp add chatcut \
  --url https://api.chatcut.io/api/external-mcp/mcp \
  --auth oauth --transport streamable-http

# Login (opens browser for authorization)
openclaw mcp login chatcut
```

### 3. Let AI list your video projects

In the OpenClaw chat, say:
> "Use chatcut to list my projects"

OpenClaw will automatically call `chatcut.list_projects` and show your project list.

🎉 **That's it — you're connected to ChatCut!**

---

## 🎯 Core Capabilities

| Category | Tools | Typical Use |
|---|---|---|
| 📁 Project Management | 8 | Create/copy/delete/restore projects |
| 🎬 Timeline Editing | 7 | Edit tracks, split, move, mark |
| 📥 Media Import | 5 | Local files / URLs / S3 presigned |
| 🎨 Motion Graphic | 4 | **JSX → cinematic animations directly** |
| 🤖 AI Generation | 5 | Video / music / voice / sound / shader |
| 📝 Captions/Transcripts | 7 | Auto-generate + filler-word removal |
| 🛒 Media Search | 2 | Pexels/Pixabay public assets |
| 📤 Export | 2 | h264/vp8/FCP XML/ProRes |
| 👁️ Preview & Analysis | 3 | Timeline frame rendering |
| ⚙️ Task Tracking | 2 | Async AI job status |

**Full tool catalog** → [`docs/03-tool-catalog.md`](./docs/03-tool-catalog.md)

---

## 📚 Tutorial Docs

| # | Topic | What you'll learn |
|---|---|---|
| 01 | [Quick Start](./docs/01-quickstart.md) | Connect ChatCut MCP in 5 minutes |
| 02 | [MCP Setup](./docs/02-mcp-setup.md) | 4 connection methods + OAuth refresh |
| 03 | [Tool Catalog](./docs/03-tool-catalog.md) | All 53 tools in detail |
| 04 | [Pitfalls](./docs/04-pitfalls.md) | 10+ real bugs + solutions |
| 05 | [Recipes](./docs/05-recipes.md) | 5 end-to-end scenarios |
| 06 | [Motion Graphics](./docs/06-motion-graphics.md) | JSX for cinematic animations |

---

## 🚀 Hands-on Examples

```bash
cd examples

# List your projects
node 01-list-projects.mjs

# Read a timeline
node 02-read-timeline.mjs

# Generate Motion Graphic from JSX (the killer feature!)
node 03-create-motion-graphic.mjs

# AI voice generation
python 04-generate-voice.py

# Search public stock media
node 06-stock-search.mjs "sunset beach"

# Full end-to-end pipeline
node 08-full-pipeline.mjs
```

---

## 🌟 Killer Scenarios

### Scenario 1: One-sentence Cinematic Title

> "Make me a 5-second cinematic title with black background and flowing gold text"

AI will automatically:
1. Create project
2. Write JSX for flowing-gold-text Motion Graphic
3. Place on timeline
4. Export preview

### Scenario 2: Auto-clean Talking-Head Video

> "Auto-remove all 'um' and 'uh' from this 60-minute interview, then compress silences"

AI will automatically:
1. Upload video
2. Call `clean_script` to remove fillers
3. Compress silent gaps
4. Regenerate captions
5. Export

### Scenario 3: One-click B-Roll Insertion

> "Add 5 B-roll clips of solar panels, windmills, and forests to my 'Carbon Neutral Promo'"

AI will automatically:
1. Search stock media for solar/wind/forest
2. Download to media pool
3. Insert between VO segments on timeline
4. Auto-adjust durations
5. Export

---

## 🛡️ Security & Privacy

- **Never commit OAuth tokens** — `.gitignore` already excludes `.openclaw/` and `chatcut-*.json`
- **Least-privilege principle** — OpenClaw only exposes necessary tools via MCP
- **Local-first** — All video processing happens on ChatCut cloud; tokens only for auth

---

## 🤝 Contributing

PRs welcome! Especially:
- New example scenarios
- More pitfall cases
- Translations (English / Japanese / Spanish)
- Bug fixes

Please open an Issue first for big changes.

---

## 📄 License

MIT © 2026 chonpszhou

---

## 🙏 Acknowledgments

- [ChatCut](https://chatcut.io) — AI video editor
- [OpenClaw](https://openclaw.ai) — AI Agent runtime
- [Model Context Protocol](https://modelcontextprotocol.io) — MCP standard

---

## ⭐ Star History

If this project helped you dodge some pitfalls, please Star ⭐ — it fuels future updates!

![Star](https://img.shields.io/github/stars/chonpszhou/chatcut-by-openclaw?style=social)