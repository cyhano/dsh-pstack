## 概要

DSH 要求提高到 `0.4.0-alpha.1`，升级插件前请先将 DSH 升级到 `0.4.0-alpha.1` 或更高版本。推荐插件页移除已退役的 **桌面验证** 与 **Ralph 循环** 两项，随包的 `domain-modeling` 技能新增「Qualify generic nouns」小节。

## 新增能力

- **`domain-modeling` 技能新增「Qualify generic nouns」小节**：同一上下文中，通用名词可能指两件事时，用所属概念限定它，例如 **Message Action** 而不是 **Action**；跨上下文保持原词。

## 行为变更

- **推荐插件列表**：此前推荐插件页列出 **桌面验证** 和 **Ralph 循环**，DSH `0.4.0-alpha.1` 已退役这两项插件，推荐页和文案中的条目已移除。CUA 改由 DSH 内置设置提供。

## 破坏性变更与迁移

- **DSH 运行要求**：需要 DSH `0.4.0-alpha.1` 或更高版本，请先升级 DSH，再升级插件。
  - 原因：Client 的 Cordis 关联服务键改用 `remote:<namespace>`，`0.3.0-alpha.1` 不识别该键名。

## 修复

- **native 生成器（维护者）**：修复 Windows 的 CRLF 检出下技能 frontmatter 解析与适配指引注入失败的问题，并保留原文件的换行符。

## 兼容基线

- DSH：`>=0.3.0-alpha.1` → `>=0.4.0-alpha.1`，请先升级 DSH。

## 其他（内部）

- 依赖 catalog、lockfile、装配审查、适配证据、缺口记录与 Playground 夹具同步到 DSH `0.4.0-alpha.1`，依赖 catalog 与 lockfile 随后对齐到 `0.4.0-rc.1` 并补充装配审查与适配证据；界面截图与基线文档更新。
- **维护脚本**：`upstream-watch` 在来源不可读或 tree 截断时记录警告并继续扫描，扫描不完整时以非零状态退出；`release.sh` 在清理 `RELEASE.md` 的提交失败时恢复文件。

## 鸣谢

- @AhJindeg（#141）
- @cyhano（#142、#143）
