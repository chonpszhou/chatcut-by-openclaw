# I Built an Open-Source Tutorial: Let AI Edit Videos with OpenClaw + ChatCut

> **TL;DR** — I packaged ChatCut's 53 MCP tools into a 6-tutorial + 8-example open-source project. https://github.com/chonpszhou/chatcut-by-openclaw

---

## One-Sentence Summary

**ChatCut × OpenClaw** = An AI video editor + an AI Agent runtime, connected via MCP protocol, **letting AI edit your videos**.

I open-sourced the **entire process — every pitfall, every tool, every example**.

---

## Why Build This?

This afternoon I spent 4 hours exploring ChatCut's MCP. The experience was fantastic — 53 tools at my fingertips, from AI voiceover to JSX Motion Graphics.

But I also **stepped on a ton of pitfalls**:

- After `target_project`, `read_project` errors with "No project targeted"?
- Is `mcp probe` reporting "Request timed out" a bug or a real failure?
- JSX Motion Graphics can't `import` — how do I do it?
- OAuth token expires in 1 hour — what do I do?

**Each pitfall cost 30 minutes to an hour to diagnose.**

I thought: **These pitfalls shouldn't be repeated by everyone**.

So this project was born.

---

## What's Inside?

| Content | Count |
|---|---|
| 📖 Tutorial docs | **6** (Quickstart / MCP Setup / Tool Catalog / Pitfalls / Recipes / MG Advanced) |
| 🚀 Hands-on examples | **8** (Node.js + Python, covering core scenarios) |
| 🛠️ Utility scripts | **2** (OAuth auto-refresh) |
| 🎨 JSX templates | **5** (Shiny Text / Pulse Radar / Particle Explosion / 3D Logo / Data Viz) |

**Total: 2515 lines of code / 120 KB**.

---

## 5 Killer Scenarios

While writing the tutorial, I found ChatCut's strongest feature isn't editing itself, but **writing animations directly with JSX**:

### Scenario 1: One-sentence Cinematic Title

> "Make me a 5-second cinematic title with black background and flowing gold text"

AI auto: create project → write JSX → generate MG → place on timeline → export.

### Scenario 2: Auto-clean Talking-Head Video

> "Remove all 'um' and 'uh' from this 60-minute interview"

`clean_script` tool handles it in one call.

### Scenario 3: YouTube → Shorts Automation

> "Cut this 10-minute video into 3 vertical 60-second Shorts"

AI auto-finds the most exciting segments + adds vertical format + adds captions + batch exports.

### Scenario 4: 50 SKU Batch Product Videos

> "50 product images, make a 15-second showcase video for each"

Loop 50 times, each with auto AI voiceover + rotation animation.

### Scenario 5: Cinematic Data Visualization

> "Make me a cinematic dashboard for carbon emissions data"

Write a JSX animated chart — 100x more intuitive than Excel.

---

## What Impressed Me Most: JSX Motion Graphic

This is ChatCut's killer feature:

```jsx
export default function ShinyText() {
  return (
    <div style={{background: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <h1 style={{
        fontSize: 96,
        background: 'linear-gradient(90deg, #FFD700, #FFFFFF, #FFD700)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shine 3s linear infinite'
      }}>
        CARBON NEUTRAL 2050
      </h1>
    </div>
  );
}
```

This code generates a **cinematic title animation**.

It can also be converted to **ProRes 4444 transparent video** for embedding in other NLE workflows (Premiere / Final Cut).

---

## Who Is This For?

| If you're a... | You can... |
|---|---|
| 🎬 Video creator | One-click talking-head cleanup, auto captions, batch B-Roll |
| 💻 Programmer | Write JSX animations directly, no need to learn AE |
| 🤖 AI Agent developer | Learn MCP best practices (53-tool catalog + calling patterns) |
| 📚 Self-learner | Follow 6 tutorials, connect to ChatCut MCP in 5 minutes |

---

## One-Line Start

```bash
git clone https://github.com/chonpszhou/chatcut-by-openclaw
cd chatcut-by-openclaw

# List projects
node examples/01-list-projects.mjs

# Run end-to-end pipeline
node examples/08-full-pipeline.mjs
```

**Repo**: https://github.com/chonpszhou/chatcut-by-openclaw

---

## What's Next?

- 📹 Record a 5-minute demo video (using ChatCut itself 😄)
- 🌐 Translate to English (already done: README.en.md)
- 📦 Add more JSX template library
- 🇨🇳 Chinese tutorial video (sync to Bilibili)

---

## Acknowledgments

- [ChatCut](https://chatcut.io) — AI video editor
- [OpenClaw](https://openclaw.ai) — AI Agent runtime
- [Model Context Protocol](https://modelcontextprotocol.io) — MCP standard

---

If you find this useful, **Star ⭐ + Fork + PR** welcome!

🐉 Long Carbon · Longyuan Beijing Carbon Asset Management Technology Co., Ltd.