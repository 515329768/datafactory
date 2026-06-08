# frontend — 前端上下文

> Vue 3 + Element Plus 前端项目，提供数据治理各功能模块的界面。

## 技术栈

- Vue 3 (Composition API + Options API 混用)
- Vue Router 4
- Vuex 4
- Element Plus (从 Element UI 迁移)
- ECharts / G2Plot / HighCharts 图表
- AntV G6 图分析
- SCSS 样式

## 项目来源

从 Vue 2 + Element UI 通过 gogocode 自动迁移而来，部分代码仍保留 Vue 2 风格（Options API、`this.$xxx` 等）。

## 目录结构

- `src/views/` — 页面视图
- `src/api/` — 接口请求
- `src/components/` — 通用组件
- `src/store/` — Vuex 状态管理
- `src/router/` — 路由配置
- `src/plugins/` — 插件注册
- `src/utils/` — 工具函数
- `src/styles/` — 全局样式
- `docs/knowledge/` — 开发知识库
- `docs/tool/` — Vue 2→3 迁移脚本（历史存档）
- `docs/agents/` — Agent 运行配置

## 参考文档

- [知识库](./docs/knowledge/README.md) — 前端开发模式、组件配方、全局样式速查
- [领域上下文](./docs/agents/domain.md) — 多上下文结构说明
- [Issue 追踪器](./docs/agents/issue-tracker.md) — GitHub Issues 操作说明
- [Triage 标签](./docs/agents/triage-labels.md) — 分类标签规范
