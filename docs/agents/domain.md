# 领域文档

## 上下文结构

- **类型:** 多上下文 (multi-context)
- **映射文件:** `CONTEXT-MAP.md` (根目录)
- **上下文列表:**
  - `frontend` → `./CONTEXT.md`

## 消费规则

- 所有技能在读取领域信息时，先读 `CONTEXT-MAP.md` 了解上下文分布
- 再根据当前工作范围读对应上下文的 `CONTEXT.md`
- 架构决策记录 (ADR) 放在对应上下文下的 `docs/adr/`
