# 领域上下文结构

> 本项目使用多上下文结构管理不同维度的项目知识。当前仅 `frontend` 上下文。
>
> **文档分层**：`docs/agents/` 存放 Agent 运行时配置，`docs/knowledge/` 存放开发者知识文档。详见 Agent Memory「文档分层原则」。

## 上下文列表

| 上下文 | 说明 | 入口文档 |
|--------|------|---------|
| `frontend` | Vue 3 + Element Plus 前端项目 | `CONTEXT.md` |

## 参考文档

| 文档 | 内容 |
|------|------|
| `docs/knowledge/README.md` | 前端知识库总索引 |
| `docs/knowledge/frontend-patterns.md` | 前端开发模式（搜索栏、图标、分页等） |
| `docs/knowledge/style-standards.md` | 前端控件样式规范 + 全局样式速查 |
| `docs/knowledge/frontend-patterns.md` | 前端开发模式 + 组件配方 |
| `docs/knowledge/style-standards.md` | 前端控件样式规范（强约束） |
| `docs/knowledge/vue2-migration-checklist.md` | Vue 2→3 迁移对照清单 |
| `docs/knowledge/vue3-completed-checklist.md` | Vue 2→3 已完成修复清单 |
| `docs/tool/` | Vue 2→3 迁移工具脚本存档（历史参考） |

## 扩展上下文

如需新增上下文（如 `backend` Java 后端），创建对应 `CONTEXT.md` 并在本文件登记。
