# 🤝 贡献指南

欢迎贡献！无论是新配方、新坑修复、翻译还是文档改进。

---

## 提交流程

1. **Fork** 本仓库
2. 创建分支：`git checkout -b feat/your-feature`
3. 提交：`git commit -m "feat: 添加 XX 配方"`
4. 推送：`git push origin feat/your-feature`
5. 开 **Pull Request**

---

## 目录约定

```
docs/        # 教程文档（Markdown）
examples/    # 可运行示例代码
scripts/     # 工具脚本（如 OAuth 续期）
```

每个 PR 请明确标注：
- `[docs]` 文档
- `[example]` 新示例
- `[fix]` Bug 修复
- `[recipe]` 新配方

---

## 文档风格

- 中英混合（与 README 一致）
- 章节清晰（用 `##` `###`）
- 代码块标注语言（` ```bash ` ` ```javascript `）
- 表格比段落更友好

---

## 示例代码规范

- 顶部注释说明运行命令
- 用 ESM (`.mjs`) 或 Python 3.10+
- 错误处理：catch + 友好提示
- 引用统一：所有示例共享 `loadToken()` 工具

---

## 发现新坑？

请开 Issue，模板：

```markdown
## 坑描述
[一句话说明]

## 复现步骤
1. ...
2. ...

## 预期行为
...

## 实际行为
...

## 解决方案（如果有）
...
```

---

## 翻译

欢迎翻译 README / docs 到其他语言：

- English: `README.en.md`
- 日本語: `README.ja.md`
- Español: `README.es.md`

---

## 行为准则

- 友好、包容
- 建设性反馈
- 拒绝 spam / 推广

---

感谢你的贡献！🙏