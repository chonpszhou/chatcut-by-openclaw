# 05 · 5 个端到端实战配方

> **目标**：复制即用的完整工作流

---

## 配方 1：AI 帮你整理相册视频

**场景**：手机里有 200 个短视频片段，想剪成 1 分钟的回忆录。

### 自然语言指令
> "打开我的'家庭相册'项目，把所有视频按拍摄时间排序，挑出 10 段最好的，配上'时光荏苒'主题的钢琴背景音乐"

### AI 会自动执行
1. `read_project` 列出所有视频片段
2. 用 EXIF/文件名推断拍摄时间
3. `submit_music` 生成钢琴 BGM（30 秒 - 90 秒）
4. `track_progress` 等待音乐生成
5. `edit_track` 把音乐放到 A1 音轨
6. `edit_item` 把视频按时间排序剪到 6 秒/段
7. `submit_export` 导出 1080p MP4
8. `track_export` 确认导出完成
9. `show_preview` 给用户看

---

## 配方 2：口播视频自动清理

**场景**：60 分钟访谈录音，太多 `嗯``啊` 和长段沉默。

### 自然语言指令
> "把我的'访谈.mp4'上传，自动去掉'嗯''啊'，把超过 1.5 秒的静音压缩到 0.3 秒"

### AI 会自动执行
1. `import_media` 上传视频
2. `clean_script` 去除填充词
3. 压缩静音间隔
4. 重新生成字幕
5. `submit_export` 导出

**节省时间**：60 分钟手动剪辑 → 5 分钟自动完成

---

## 配方 3：YouTube Shorts 自动化

**场景**：把 10 分钟 YouTube 长视频切成 9:16 的 60 秒竖屏短视频。

### 自然语言指令
> "把'产品发布会.mp4'剪成 3 个 60 秒的竖屏 Shorts，自动加字幕，导出 9:16"

### AI 会自动执行
1. `import_media` 上传原视频
2. `manage_transcript` 拿到完整转录
3. 用 LLM 找出 3 个最有信息量的 60 秒片段
4. `create_motion_graphic_from_code` 生成竖屏版式（1920x1080 → 1080x1920）
5. `convert_motion_graphic_to_video` MG 转视频
6. `edit_track` 把 3 个片段并行摆
7. `edit_captions` 加字幕
8. `submit_export` 导出 3 个 mp4

---

## 配方 4：商品展示视频批量生成

**场景**：电商有 50 个 SKU，每个做一个 15 秒的商品展示。

### 自然语言指令
> "我有 50 个商品图片，按这个模板给每个生成 15 秒展示视频：白底 + 360° 旋转 + 3 句卖点字幕"

### AI 会自动执行
1. 批量 `import_media` 上传 50 张图片
2. `create_motion_graphic_from_code` 生成旋转动画模板
3. 循环 50 次：
   - `submit_voice` 生成 3 句配音
   - `track_progress` 等
   - 把图片 + 配音 + MG 摆到时间线
4. `submit_export` 批量导出

---

## 配方 5：电影感片头生成

**场景**：给宣传片做一个 5 秒的电影感片头。

### 自然语言指令
> "做一个 5 秒的电影片头，黑色背景配流光金色文字'CARBON NEUTRAL 2050'"

### AI 会自动执行
1. `create_project` 新建项目（1920x1080, 30fps）
2. `create_motion_graphic_from_code` 写流光文字 MG
3. 放到 V1 轨道
4. `submit_music` 生成史诗感背景音乐（5 秒）
5. 放到 A1 轨道
6. `submit_export` 导出

**完整 JSX 代码**（参考）：

```jsx
export default function CinematicTitle() {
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
      <div style={{
        fontSize: 96,
        fontWeight: 900,
        letterSpacing: 12,
        background: 'linear-gradient(90deg, #FFD700 0%, #FFFFFF 50%, #FFD700 100%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shine 3s ease-in-out infinite'
      }}>
        CARBON NEUTRAL 2050
      </div>
      <style>{`
        @keyframes shine {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
    </div>
  );
}
```

→ 更多 JSX 模板：[06-motion-graphics.md](./06-motion-graphics.md)

---

## 通用模式：人机协作

**最优实践**：
1. **AI 做 80%**：批量、模板化、重复工作
2. **人做 20%**：审美判断、关键决策、最终审查

```
[AI] 素材搜索 + 初步剪辑
  ↓
[AI] 自动字幕 + BGM
  ↓
[人] 审查 + 微调关键节点
  ↓
[AI] 导出多版本（横屏/竖屏/方屏）
```

---

## 下一步

- 想看更复杂的 MG 写法？ → [06-motion-graphics.md](./06-motion-graphics.md)
- 想跑可执行示例？ → [`examples/`](../examples/)