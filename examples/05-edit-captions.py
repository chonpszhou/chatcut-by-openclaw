# 05-edit-captions.py
# 编辑字幕（读、改、写）
# 运行：PROJECT_ID=xxx python examples/05-edit-captions.py

import os
import sys
import subprocess
import json

def call_mcporter(tool_name, args):
    result = subprocess.run(
        ["mcporter", "call", f"chatcut.{tool_name}", "--args", json.dumps(args)],
        capture_output=True, text=True
    )
    if result.returncode != 0:
        raise RuntimeError(f"mcporter call failed: {result.stderr}")
    return result.stdout


def main():
    project_id = os.environ.get("PROJECT_ID") or (sys.argv[1] if len(sys.argv) > 1 else None)
    if not project_id:
        print("用法：PROJECT_ID=<uuid> python examples/05-edit-captions.py")
        sys.exit(1)

    # 1. 读现有字幕
    print("📖 读字幕...")
    captions = call_mcporter("read_captions", {"projectId": project_id})
    print(captions[:1000])  # 截断显示

    # 2. 编辑字幕（批量改字号/颜色/位置）
    print("\n✏️  改字幕样式...")
    result = call_mcporter("edit_captions", {
        "projectId": project_id,
        "style": {
            "fontSize": 48,
            "fontColor": "#FFD700",
            "backgroundColor": "rgba(0,0,0,0.6)",
            "position": "bottom"
        }
    })
    print(result)

    print("\n✅ 字幕样式已更新")


if __name__ == "__main__":
    main()