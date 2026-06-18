# Vue 2 → Vue 3 迁移总结

> 项目：`governance-3.8.0-vue3`
>
> **所有已知迁移问题已全部修复，无遗留问题。**

---

## 修复统计

| 类别 | 数量 |
|------|------|
| 插件/全局属性 | 4 |
| 组件替换/依赖 | 10 |
| 动态导入修复 | 15 |
| `.sync` 清除 | 19 |
| `$children`/`$parent`/`$listeners`/`$el` 清除 | 27+ |
| 生命周期修复（`beforeDestroy`/`destroy`） | 6+ |
| `filters` 选项修复 | 2 |
| props 数组→对象声明 | 69 |
| **总计** | **152+** |

---

## 修复详情

### 1. 核心插件 & 全局属性
- ✅ `src/components/index.js` — 插件注册 `install(Vue)` → `install(app)`
- ✅ `src/plugins/element.js` — 全局注册 `$message`
- ✅ `src/main.js` — 替换 vue-quill-editor 为 @vueup/vue-quill
- ✅ `src/plugins/axios.js` — 修复拦截器 `this.$message` 调用

### 2. 动态图片导入（Vite 兼容）
- ✅ `src/utils/index.js` — 添加 `getImageFromMap()` + `import.meta.glob`
- ✅ 10+ 组件中的 `require` 替换

### 3. 语法迁移
- ✅ **`.sync` 修饰符**（19 处）→ `v-model:xxx`
- ✅ **`$children` 链式调用**（8 处）→ 重构为 $refs 或 provide/inject
- ✅ **`$listeners`**（2 处）→ 移除或由 $attrs 继承
- ✅ **`$refs.xxx.$el`**（2 处）→ 直接操作 ref
- ✅ **`$parent` 链式调用**（15+ 处）→ 重构为 provide/inject

### 4. 生命周期修复
- ✅ **`beforeDestroy` → `beforeUnmount`**（5+ 处，含 ResizeHandler.js mixin）
- ✅ **`WaterMark destroy()` → `beforeUnmount()`**

### 5. `filters` 选项修复
- ✅ **`OperatorData.vue`** — `NumberFormat` 过滤器移入 `methods`，模板 `|` → 方法调用
- ✅ **`addDialog.vue`** — 移除未使用的 `filterA` 过滤器

### 6. Props 声明提升
- ✅ **69 个组件**从 `props: ['a', 'b']` 转换为 `props: { a: { type: null }, b: { type: null } }`
- 涉及数据集成、数据加工、大屏、多模型等模块

### 7. 组件升级
- ✅ **SplitPane** — 使用 Vue 3 Composition API，全局注册
- ✅ **富文本编辑器** — vue-quill-editor → @vueup/vue-quill

---

## 已排除的误报项

原始批量扫描标记了以下问题，经人工核实为 **非 Vue 3 迁移问题**：

| 文件 | 原标记 | 实际情况 |
|------|--------|---------|
| `DataStorageMonitoring.vue` | `filters:` 选项 | 在 `data()` 内部，是数据属性名 |
| `TableAdvancedTermSetting.vue` | `filters:` 选项 | 在 `data()` 内部，是数据属性名 |
| `reconciliatioAnalysis.vue` | `filters:` 选项 | 在 `data()` 内部，是数据属性名 |

---

## 相关笔记

- [[Frontend Patterns]] — 开发模式
- [[Style Standards]] — 样式规范
- [[Layout Standards]] — 主框架布局
- [[Datawarehouse Module]] — 数据仓库模块
- [[Components Standards]] — 组件目录说明

---

*最后更新：2026-06-12*
*状态：✅ 全部完成*
