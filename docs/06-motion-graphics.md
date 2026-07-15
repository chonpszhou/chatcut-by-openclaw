# 06 · Motion Graphic 进阶：JSX 写电影级动效

> **杀手级场景** —— 用 JSX 直接生成专业动效，无需 After Effects

---

## 什么是 Motion Graphic？

ChatCut 的 Motion Graphic (MG) 是**用 React/JSX 写的动态图形**，可以放到视频时间线上。

**类比**：
- AE 模板 → **JSX 模板**（更轻量、版本控制友好）
- Lottie 动画 → **JSX 动画**（更灵活）
- PowerPoint 动画 → **JSX 动画**（更专业）

---

## 基础模板

```jsx
export default function MyGraphic() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'black',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h1 style={{ color: 'white', fontSize: 64 }}>
        Hello World
      </h1>
    </div>
  );
}
```

**3 个关键点**：
1. **必须 `export default`** —— 不然没法渲染
2. **100% × 100% 容器** —— 铺满整个视频帧
3. **inline style** —— 不能用 className（没有 CSS 文件）

---

## 5 个杀手级模板

### 模板 1：流光文字

```jsx
export default function ShinyText() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'sans-serif'
    }}>
      <h1 style={{
        fontSize: 120,
        fontWeight: 900,
        background: 'linear-gradient(90deg, #FFD700 0%, #FFFFFF 50%, #FFD700 100%)',
        backgroundSize: '200% 100%',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shine 3s linear infinite'
      }}>
        CARBON NEUTRAL
      </h1>
      <style>{`
        @keyframes shine {
          from { background-position: -200% 0; }
          to   { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
}
```

---

### 模板 2：脉冲雷达

```jsx
export default function PulseRadar() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'radial-gradient(circle, #001a33 0%, #000 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          position: 'absolute',
          width: 100 + i * 200,
          height: 100 + i * 200,
          borderRadius: '50%',
          border: '3px solid #00ff88',
          opacity: 0,
          animation: `pulse 2s ease-out infinite ${i * 0.5}s`
        }} />
      ))}
      <style>{`
        @keyframes pulse {
          0%   { transform: scale(0.3); opacity: 1; }
          100% { transform: scale(2);   opacity: 0; }
        }
      `}</style>
    </div>
  );
}
```

---

### 模板 3：粒子爆炸

```jsx
export default function Particles() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    angle: (i / 30) * Math.PI * 2,
    distance: 300 + Math.random() * 200,
    delay: Math.random() * 0.5,
    size: 4 + Math.random() * 8
  }));

  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#000',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: 60,
        height: 60,
        background: '#FFD700',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        boxShadow: '0 0 60px #FFD700'
      }} />
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: p.size,
          height: p.size,
          background: '#FFD700',
          borderRadius: '50%',
          transform: `translate(-50%, -50%) rotate(${p.angle}rad) translateX(${p.distance}px)`,
          opacity: 0,
          animation: `explode 2s ease-out ${p.delay}s forwards`
        }} />
      ))}
      <style>{`
        @keyframes explode {
          0%   { opacity: 0; }
          20%  { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}
```

---

### 模板 4：3D 旋转 Logo

```jsx
export default function Rotate3DLogo() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      perspective: 1000
    }}>
      <div style={{
        width: 300,
        height: 300,
        background: 'rgba(255,255,255,0.95)',
        borderRadius: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 96,
        fontWeight: 900,
        color: '#667eea',
        animation: 'rotate3d 4s ease-in-out infinite',
        transformStyle: 'preserve-3d'
      }}>
        CN
        <style>{`
          @keyframes rotate3d {
            0%, 100% { transform: rotateY(0deg)  rotateX(0deg); }
            25%      { transform: rotateY(180deg) rotateX(15deg); }
            50%      { transform: rotateY(360deg) rotateX(0deg); }
            75%      { transform: rotateY(180deg) rotateX(-15deg); }
          }
        `}</style>
      </div>
    </div>
  );
}
```

---

### 模板 5：数据可视化仪表盘

```jsx
export default function Dashboard() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#0a0e27',
      padding: 60,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-around',
      fontFamily: 'sans-serif',
      color: 'white'
    }}>
      <h1 style={{ fontSize: 72, margin: 0 }}>2025 碳排放</h1>
      <div style={{ display: 'flex', gap: 40, alignItems: 'flex-end' }}>
        {[
          { name: '电力', value: 45, color: '#FF6B6B' },
          { name: '交通', value: 30, color: '#4ECDC4' },
          { name: '工业', value: 25, color: '#FFE66D' }
        ].map(item => (
          <div key={item.name} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{
              height: `${item.value * 8}px`,
              background: item.color,
              borderRadius: '8px 8px 0 0',
              marginBottom: 16,
              animation: 'grow 1s ease-out'
            }} />
            <div style={{ fontSize: 36, fontWeight: 700 }}>{item.value}%</div>
            <div style={{ fontSize: 24, opacity: 0.7 }}>{item.name}</div>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes grow {
          from { height: 0; }
        }
      `}</style>
    </div>
  );
}
```

---

## 高级：MG → 透明视频 → 嵌入其他时间线

完整工作流：

```
1. create_motion_graphic_from_code  (生成 MG)
   ↓
2. convert_motion_graphic_to_video  (透明 WebM)
   ↓
3. register_converted_video  (注册到媒体池)
   ↓
4. edit_track  (嵌入其他时间线)
   ↓
5. export_motion_graphic_prores  (导出 ProRes 4444)
```

→ 完整代码示例：[`examples/03-create-motion-graphic.mjs`](../examples/03-create-motion-graphic.mjs)

---

## 约束清单

| 不能做 | 替代方案 |
|---|---|
| `import` 外部库 | 用内联 JSX |
| `require` 模块 | 用全局 React |
| 引用外部 CSS | 用 `<style>` 标签或 inline style |
| 使用网络字体 | 用系统字体或 web safe 字体 |
| 文件 I/O | 不能读外部文件 |
| `setTimeout` / `setInterval` | 用 CSS `@keyframes` |

| 能做 | 示例 |
|---|---|
| CSS 动画 | `@keyframes`, `animation`, `transition` |
| 渐变 | `linear-gradient`, `radial-gradient` |
| 3D 变换 | `transform: rotate3d`, `perspective` |
| 滤镜 | `filter: blur()`, `drop-shadow()` |
| 数学计算 | 内联 `Math.sin` / `Math.cos` |
| 随机数 | `Math.random()` |

---

## 调试技巧

### 1. 用 `view_timeline_frames` 看效果
```javascript
// 在 MG 放到时间线后
await view_timeline_frames({
  projectId: "...",
  frame: 30  // 第 1 秒
});
```

### 2. 改 durationInFrames
- 30fps 下 5 秒 = 150 帧
- 默认 90 帧（3 秒）

### 3. 多次微调
JSX 改完 → 重新 `create_motion_graphic_from_code` → 替换 timeline item。

---

## 灵感来源

- [CodePen](https://codepen.io) - 搜 "React animation"
- [CSS Animations](https://animate.css/)
- [LottieFiles](https://lottiefiles.com/) - 看动效结构

---

## 下一步

- 想跑可执行示例？ → [`examples/`](../examples/)
- 踩了坑？ → [04-pitfalls.md](./04-pitfalls.md)