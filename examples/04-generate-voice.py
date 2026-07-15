# 04-generate-voice.py
# AI 生成配音（ElevenLabs / Doubao）
# 运行：PROJECT_ID=xxx python examples/04-generate-voice.py

import os
import sys
import json
import asyncio
from pathlib import Path

# 用 mcporter CLI 模式（Python 无官方 SDK，用 CLI 调用）
import subprocess

def load_token():
    """从 OpenClaw 或 mcporter 找 token"""
    openclaw_dir = Path.home() / ".openclaw" / "mcp-oauth"
    for f in openclaw_dir.glob("chatcut-*.json"):
        data = json.loads(f.read_text())
        if data.get("tokens", {}).get("access_token"):
            return data["tokens"]["access_token"]
    raise RuntimeError("❌ 没找到 ChatCut token")


def call_mcporter(tool_name, args):
    """用 mcporter CLI 调用 ChatCut 工具"""
    result = subprocess.run(
        ["mcporter", "call", f"chatcut.{tool_name}", "--args", json.dumps(args)],
        capture_output=True, text=True
    )
    if result.returncode != 0:
        raise RuntimeError(f"mcporter call failed: {result.stderr}")
    return result.stdout


async def main():
    project_id = os.environ.get("PROJECT_ID") or (sys.argv[1] if len(sys.argv) > 1 else None)
    if not project_id:
        print("用法：PROJECT_ID=<uuid> python examples/04-generate-voice.py")
        sys.exit(1)

    text = "Carbon neutrality by 2050 is not just a goal, it's our commitment."

    print(f"🎙️  生成配音：{text}\n")

    # 1. 提交配音任务
    print("📤 提交配音任务...")
    output = call_mcporter("submit_voice", {
        "projectId": project_id,
        "text": text,
        "engine": "elevenlabs"  # 中文用 "doubao"
    })
    print(output)

    # 2. 从输出提取 jobId（实际用正则解析）
    import re
    m = re.search(r'jobId[:\s]+([a-f0-9-]+)', output)
    if not m:
        print("⚠️  没找到 jobId，请检查输出")
        return
    job_id = m.group(1)
    print(f"\n⏳ 等待 jobId={job_id[:8]}... 完成...")

    # 3. 跟踪进度
    output = call_mcporter("track_progress", {
        "action": "wait",
        "jobIds": job_id,
        "timeoutSeconds": 60
    })
    print(output)

    print("\n✅ 配音完成！可以用 edit_item 放到时间线")


if __name__ == "__main__":
    asyncio.run(main())