# 前端控件样式规范

> **布局/骨架参考**：[[Layout Framework]] — 页面组件树、路由数据流、布局模式 A/B。
> **项目级强制规范**：以下所有控件样式已通过 `src/styles/items/` 全局锁定，
> **页面局部不应重复定义或覆盖**，必须引用全局样式。

---

## 1. 主色变量

所有控件统一引用 CSS 变量，**页面样式不得硬编码色值**：

```scss
// src/styles/element-variables.scss
:root {
  --el-color-primary: #00c2de;     // 全局主色（青蓝）
}

// src/styles/variables.scss
$mainColor: #00c2de;                // SCSS 变量别名
```

| 变量 | 值 | 用途 |
|------|----|------|
| `--el-color-primary` | `#00c2de` | 主色，所有控件引用 |
| `$mainColor` | `#00c2de` | SCSS 别名，侧边栏/自定义图标等 |
| `--el-table-text-color` | `#484848` | 表格数据文字 |
| `--el-table-header-bg-color` | `#edf4f7` | 表格表头背景 |

### 完整色彩体系（设计规范 p4 来源）

| Spec 色值 | CSS/SCSS 变量 | 定义文件 |
|-----------|--------------|---------|
| `#00c2de` | `--el-color-primary` / `$mainColor` | `element-variables.scss` / `variables.scss` |
| `#32cde4` | `--el-color-primary-light-3` | `element-variables.scss` |
| `#00b8d3` | `--el-color-primary-dark-2` | `element-variables.scss` |
| `#c3c8d3` | `--el-border-color`（el-plus 默认） | — |
| `#FF5959` | `--el-color-danger`（el-plus 默认） | — |
| `#00de7d` | `--el-color-success`（el-plus 默认） | — |
| `#f2ab46` | `--el-color-warning`（el-plus 默认） | — |

**文字色系**

| Spec | 用途 | CSS/SCSS |
|------|------|----------|
| `#333` | 列表表头/按钮重要文字 | `--el-table-header-text-color` |
| `#484848` | 表格数据文字 | `--el-table-text-color` |
| `#595959` | 表单 label 等正文 | `items/el-form.scss` |
| `#818590` | 辅助提示 | — |
| `#c0c4cc` | 占位符/禁用文字 | 默认 |

**背景色系**

| Spec | 用途 | 代码位置 |
|------|------|---------|
| `#f3f5f7` | 弹框 header | `items/el-dialog.scss` |
| `#edf4f7` | 表头背景 | `element-variables.scss` |
| `#ebeef7` | 主内容区 | — |
| `#efeff3` | 斑马线底色 | — |
| `#f0f0f0` | 搜索栏背景 | 页面 scoped 定义 |

---

## 2. 按钮（`src/styles/items/el-button.scss`）

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| small 按钮高度 | `padding: 8px 10px; font-size: 14px; min-width: 84px` | 不可覆盖 |
| primary 主色 | `background-color: #00c2de; border-color: #00c2de` | 不可覆盖 |
| plain 按钮 | `background: #fff; border-color: #ccc; hover → #06c3df` | 不可覆盖 |
| primary hover | `#32cde4` | 不可覆盖 |
| danger | `#FF5959` | 不可覆盖 |
| success | `#00de7d` | 不可覆盖 |
| warning | `#f2ab46` | 不可覆盖 |
| 自定义按钮 `.customBtn` | 透明底 + `#00C2DE` 边框和字色 | 用于特殊场景 |

```html
<el-button size="small" type="primary">保存</el-button>
<el-button size="small" plain>取消</el-button>
```

### 按钮状态色一览（设计规范 p4/p8-9）

| 状态 | Primary | Danger | Success | Warning |
|------|---------|--------|---------|---------|
| 可用 | `#00c2de` | `#FF5959` | `#00de7d` | `#f2ab46` |
| Hover | `#32cde4` | `#f58989` | `#32e496` | `#f2b55e` |
| Press | `#00b8d3` | `#fa6b6b` | `#00cc73` | `#d9993f` |
| 禁用 | 可用态 → 30% opacity | 同左 | 同左 | 同左 |

禁用态已全局覆盖：`opacity: 0.3`（操作栏图标）→ 见 `items/el-button.scss`。

### 按钮选型决策表（按场景）

| 场景 | type | size | 图标方式 | 示例 |
|------|------|------|---------|------|
| 弹框主操作（保存/确定/提交） | `primary` | `small` | 无 | `<el-button type="primary" size="small">保 存</el-button>` |
| 弹框次操作（取消/上一步/关闭） | 无 | `small` | 无 | `<el-button size="small">取 消</el-button>` |
| 弹框辅助操作（测试连接/验证） | `plain` | `small` | `:icon` prop | `<el-button plain size="small" :icon="iconVar">测试</el-button>` |
| 搜索栏查询按钮 | `primary` | `small` | `<el-icon>` 内嵌 | `<el-button type="primary" size="small"><el-icon><Search /></el-icon>搜索</el-button>` |
| 搜索栏重置按钮 | 无 | `small` | 无 | `<el-button size="small">重置</el-button>` |
| 模块操作栏（新增/导出/批量） | `plain` | `small` | `<el-icon>` 内嵌 | `<el-button plain size="small"><el-icon><CirclePlus /></el-icon>新增</el-button>` |
| 表格行操作（编辑/删除/查看） | — | — | `<el-icon class="icon-op">` | `<el-icon class="icon-op"><Edit /></el-icon>` |
| 表格内文字按钮（详情/跳转） | `text` | `small` | `<el-icon>` 内嵌 | `<el-button text size="small"><el-icon><View /></el-icon>详情</el-button>` |
| 危险操作（删除确认） | `danger` | `small` | 无 | `<el-button type="danger" size="small">删除</el-button>` |

### 按钮视觉特征速查

| 属性 | `primary` | `plain` | 默认（无 type） | `text` | `danger` |
|------|-----------|---------|----------------|--------|----------|
| 背景色 | `#00c2de` | `#fff` | `#fff` | 透明 | `#FF5959` |
| 边框色 | `#00c2de` | `#ccc` | `#dcdfe6` | 无 | `#FF5959` |
| 字色 | `#fff` | `#606266` | `#606266` | `#606266` | `#fff` |
| Hover | 背景→`#32cde4` | 边框/字→`#06c3df` | 边框/字→`#06c3df` | 字→`#00c2de` | 背景→`#f58989` |
| 尺寸 | 高32px / 最小宽84px | 同左 | 同左 | 无最小宽 | 同左 |

### 图标使用规范

| 方式 | 场景 | 语法 |
|------|------|------|
| `<el-icon>` 内嵌 | **静态图标**（99% 场景） | `<el-button type="primary" size="small"><el-icon><Search /></el-icon>搜索</el-button>` |
| `:icon` prop + `markRaw` | **运行时切换**（如 loading 态） | `<el-button :icon="iconVar">测试</el-button>` + `data() { iconVar: null }` |
| `<el-icon class="icon-op">` | 表格操作列（纯图标无文字） | `<el-icon class="icon-op"><Edit /></el-icon>` |

### 核心约束

- **每个弹框 footer 最多一个 `type="primary"` 按钮**（主操作），其余用 `plain` 或无 type
- 取消/上一步/测试/重置 都不是主操作，禁止使用 `primary`
- 搜索栏查询按钮统一用 `primary`
- 搜索栏查询按钮的规则同时适用于公共组件和页面内手写按钮；即使未使用 `df-search`，只要语义是“查询/搜索”，也不能写成 `plain`
- `size="small"` 是项目中所有按钮的默认规格，不使用 large/default 尺寸
- 禁止页面 scoped 覆盖按钮的背景色/边框色/字色（依赖全局 `items/el-button.scss`）

---

## 3. 弹框（`src/styles/items/el-dialog.scss`）

### 全局弹框

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 最小宽度 | `min-width: 500px` | 不可覆盖 |
| header 背景 | `background-color: #f3f5f7` | 不可覆盖 |
| header 下边框 | `1px solid #e9e9ee` | 不可覆盖 |
| header 圆角 | `border-radius: 4px 4px 0 0` | 不可覆盖 |
| 标题字号 | `14px` | 不可覆盖 |
| 标题前竖条 | `::before { height: 16px }` | 不可覆盖 |
| 关闭按钮高度 | `40px`（全局）/ `50px`（small-custom-dialog） | 不可覆盖 |
| body 背景 | `#ffffff` | 不可覆盖 |
| body 内边距 | `padding: 20px` | 不可覆盖 |
| body 圆角 | `border-radius: 0 0 4px 4px` | 不可覆盖 |

### small-custom-dialog

```html
<el-dialog v-model="visible" title="标题" class="small-custom-dialog" width="700px">
  ...
  <template #footer>
    <el-button @click="cancel">取 消</el-button>
    <el-button type="primary" @click="save">保 存</el-button>
  </template>
</el-dialog>
```

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| header 高度 | `50px; line-height: 50px` | 不可覆盖 |
| header 内边距 | `padding: 0 20px` | 不可覆盖 |
| body 内边距 | `padding: 24px 24px 50px` | 不可覆盖 |
| footer 内边距 | `padding: 16px 24px; border-top: 1px solid #f0f0f0` | 不可覆盖 |

### dialog-footer 按钮组

```html
<template #footer><span class="dialog-footer">
  <el-button>取 消</el-button>
  <el-button type="primary">保 存</el-button>
</span></template>
```

| 属性     | 全局值       |
| ------ | --------- |
| 按钮宽度   | `80px`    |
| 按钮高度   | `32px`    |
| 默认按钮字色 | `#00c2de` |
| 默认按钮边框 | `#00c2de` |

### 二次确认 / 提示弹框（设计规范 p27-28）

```html
<el-dialog title="提示" class="sure-dialog" width="700px">
  <p>删除成功后数据不可恢复，确定要继续操作吗？</p>
  <template #footer>
    <el-button @click="cancel">取 消</el-button>
    <el-button type="primary" @click="confirm">确 定</el-button>
  </template>
</el-dialog>
```

---


### detail-dialog 大弹框

用于数据仓库新增/编辑等需要完整表单的弹框（来源：`dataWarehouse.vue` 全局非 scoped 样式）：

```html
<el-dialog v-model="dialogVisible" title="标题" class="detail-dialog" width="600px" :close-on-click-modal="false" />
```

**样式特征：**
- `padding: 0` — 消除默认内边距，header 背景从边缘到边缘全覆盖
- `display: flex; flex-direction: column` — header / body / footer 竖向排列
- `.el-dialog__header` — `padding: 0 20px; height: 50px; line-height: 50px`
- `.el-dialog__headerbtn` — `height: 50px`（关闭按钮垂直居中）
- `.el-dialog__body` — `flex: 1; overflow-y: auto; padding: 20px`
- `.el-dialog__footer` — `padding: 16px 24px; border-top: 1px solid #F0F2F5`

**尺寸覆盖：**
```scss
.dialog-common .detail-dialog { width: 520px; min-width: 520px; height: auto; }
.detail-dialog { width: 600px; min-width: 600px; height: 620px; }
```

**注意事项：**
- footer 按钮统一 `size="small"`
- 弹框内表单用 `label-width="auto"` 自适应标签宽度
- 无需包裹 `el-row > el-col`，直接写 `el-form-item`

---
## 4. 表格（`src/styles/items/customTable.scss`）

### 标准表格 `.el-table--border`

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 表头行高 | `36px` | 不可覆盖 |
| 表头背景 | `#edf4f7` | 不可覆盖 |
| 表头字色 | `#333`（bold） | 不可覆盖 |
| 数据行高 | `36px` | 不可覆盖 |
| 数据字色 | `#484848` | 不可覆盖 |
| 边框色 | `#c3c8d3` | 不可覆盖 |

### 项目标准表样式

```vue
<el-table class="table-lined" border />
```

```scss
.el-table--border {
  border: 1px solid #c3c8d3;
  background-color: #fff;
  border-radius: 0;
}

.el-table--border th,
.el-table--border th.el-table__cell,
.el-table--border th.el-table__cell .cell {
  height: 36px;
  color: #333;
  font-weight: bold;
  background-color: #edf4f7 !important;
  border-top: 1px solid #c3c8d3;
  border-right: 1px solid #c3c8d3;
}

.el-table--border td {
  height: 36px;
  color: #484848;
  border-top: 1px solid #c3c8d3;
  border-right: 1px solid #c3c8d3;
}
```

### 适用范围

- 默认列表页
- 详情页中的标准数据表
- 只要语义是普通线框表格，都优先使用 `table-lined`
- 小尺寸表格可使用 `customTableClass`，但表头/边框色仍沿用同一标准
- 表四个角不需要弧度
- 表格四边必须有完整 border，不能省略右边或底边

### 表格操作列图标

```html
<!-- 使用 icon-op 类（原 my-icon） -->
<el-icon class="icon-op"><Edit /></el-icon>
<el-icon class="icon-op"><Delete /></el-icon>
```

| 属性 | 全局值 |
|------|--------|
| 图标颜色 | `#333` |
| 图标间距 | `.icon-op + .icon-op { margin-left: 10px }` |
| 悬停色 | `#00c2de` |
| 光标 | `pointer` |

### 其他表格类

| 类名 | 用途 |
|------
### 数据表格行号

```html
<el-table-column type="index" label="序号" width="70" align="center" />
```

`baseTable` 组件中通过 `(pager.pageNo - 1) * pager.limit + scope.$index + 1` 计算跨页连续序号。

---

### 必填校验提示被遮挡

当 el-form 放在 `overflow: hidden` 的容器中时，校验气泡被裁剪。修复方案：

```scss
.detail-dialog .el-dialog__body {
  overflow: visible;
  padding-bottom: 40px;    // 补偿底部溢出
}
```
|------|
| `.table-lined`（原 `.my-table`） | 设计规范线框式表格（36px 高，14px 字） |
| `.customTableClass` | 小表格（28px 行高，12px 字） |
| `.multiple-table` | 多级表头表格（无边线风格） |
| `.cursor-not-allow` | 表格操作禁用光标样式 |

### 斑马纹表格（设计规范 p13）

| Spec | 代码 |
|------|------|
| 斑马纹底色 `#efeff3` | `var(--el-table-row-hover-bg-color)` + `stripe` |
| 条纹行背景 `#f5f5f7` | 未单独覆盖，使用 el-plus stripe 默认 |
| 行高 36px | 同线框式 |

> **Spec 偏差**：设计图里表头标注为 `#efeff3`，项目代码标准已统一为 `#edf4f7`。表格数据文字标准以 `#484848` 为准。

---

## 5. 表单（`src/styles/items/el-form.scss`）

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 表单项间距 | `margin-bottom: 18px !important` | 不可覆盖 |
| label 字色（弹框内） | `color: #595959` | 不可覆盖 |
| label 宽度（弹框内） | `width: 140px` | 不可覆盖 |

```html
<el-form label-width="auto">
  <el-form-item label="名称：" prop="name">
    <el-input v-model="form.name" />
  </el-form-item>
</el-form>
```

### 多级下拉级联（设计规范 p16）

支持作业名称模糊检索 + 三级级联选择，使用 Element Plus `el-cascader` 组件，
样式在 `items/el-cascader.scss` 中定义。

> **Spec 偏差**：设计规范表单上下间距 12px，代码为 `margin-bottom: 18px`（更宽松）。

---

## 6. 树（`src/styles/items/el-tree.scss`）

### 基本树 `.el-tree`

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 背景 | `transparent` | 不可覆盖 |

### 自定义树 `.custom-tree`

```html
<el-tree class="custom-tree" :data="treeData" @node-click="handleClick" />
```

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 节点高度 | `36px` | 不可覆盖 |
| 展开图标 | `position: absolute; right: 15px` | 不可覆盖 |
| 选中背景 | `#f1f1fb` | 不可覆盖 |
| 选中字色 | `#818590` | 不可覆盖 |
| 滚动 | `overflow: scroll` | 不可覆盖 |
| 节点内容缩进 | `padding-left: 20px`（`.tree-content`） | 不可覆盖 |

### 树 + 搜索组合（设计规范 p24）

```html
<div class="search-wrap">
  <el-input v-model="filterText" placeholder="搜索" size="small" :prefix-icon="ElIconSearch" />
</div>
<el-tree class="custom-tree" :data="treeData" @node-click="handleClick" />
```

参考 `src/views/page/dataWareHouse/dataWarehouse.vue`。

---

## 7. 分页（`src/styles/items/el-pagination.scss`）

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 总数文字 | `color: #333333; font-weight: bold` | 不可覆盖 |

右对齐使用 `justify-content: flex-end`（在 `baseTable` 组件中定义），分页文字已通过 Element Plus locale 配置为中文。

### 简洁分页器（设计规范 p25）

空间受限时使用简洁分页：

```html
<el-pagination :total="totalCount" layout="prev, pager, next" small />
```

---

## 8. 常用工具类（`src/styles/index.scss`）

### 间距

| 类名 | 用途 |
|------|------|
| `.mb-s` | margin-bottom: 5px |
| `.mb-m` | margin-bottom: 10px |
| `.mb-b` | margin-bottom: 15px |
| `.mb-l` | margin-bottom: 30px |
| `.ml-s` | margin-left: 5px |
| `.mr-s` | margin-right: 5px |
| `.mr-m` | margin-right: 10px |

### 布局

全局布局类（`.hand-box`、`.search-groups`、`.btn-groups`）的详细用法和模板见 [[Layout Framework]] §「布局模式 B — 搜索栏 + 表格列表页」。

### 背景/颜色

| 类名 | 值 |
|------|----|
| `.bgWhite` | background-color: #fff |
| `.bge7effe` | background-color: #e7effe |
| `.color1` ~ `.color4` | 预置色值（见 index.scss） |

### 其他

| 类名 | 用途 |
|------|------|
| `.icon-op`（原 `.my-icon`） | 表格操作图标（见上节） |
| `.cursor-not-allow` | 禁用光标 |
| `.modelTitle` | 弹框/区块标题 |
| `.header-title` | 页面标题 |
| `.SJXTitleClass` | 树节点标题 |
| `.SJXCellClass` | 树节点单元格 |
| `.headerCellStyle` | 表头单元格 |
| `.row-item-primary/info/warn/success` | 行状态色彩 |

---

## 9. 页面局部自定义原则

当页面确实需要偏离全局样式时：

1. **优先使用全局类名组合** — 如 `dialog-common`（原 `my-dialog`）、`custom-tree`、`table-lined`（原 `my-table`）
2. **其次 `:deep()` 穿透** — 仅修改非规范属性（如业务专属 width/height）
3. **禁止**在局部 scoped 中重新定义全局已锁定的关键属性（color/background/border/height/padding）

### SCSS 规范

1. **全局 vs scoped**：通用工具类放 `index.scss`，页面专有样式放 scoped `<style lang="scss">`
2. **非 scoped**：覆盖 Element Plus 内部类时使用非 scoped `<style lang="scss">` 块，优先用 `:deep()` 而非非 scoped
3. **花括号平衡**：修改后验证：`grep -o '{' file | wc -l && grep -o '}' file | wc -l`
4. **变量覆盖**：Element Plus 主色等变量在 `element-variables.scss` 中配置

### 常见错误

| ❌ 错误 | ✅ 正确 |
|---------|--------|
| 局部 `background-color: #fff` 覆盖表头灰 | 不写，依赖全局 `.el-table--border` |
| 局部 `margin-bottom: 50px` 覆盖表单间距 | 不写，全局已是 `18px` |
| 局部 `height: 40px` 覆盖按钮高度 | 不写，全局已是 `32px`（small 按钮） |
| 硬编码 `color: #00c2de` | 用 SCSS 变量 `$mainColor` |
| 表格操作列用 `<i class="el-icon-xxx">` | 用 `<el-icon><el-icon-xxx /></el-icon>` |
| 自定义弹框样式 | 用 `.small-custom-dialog` 或 `.detail-dialog` |
| 自定义分页文本 | 已全局 `zhCn` 中文化 |
| 搜索栏自定义 flex 容器 | 用 `.hand-box` + `.search-groups` |

### Spec 与代码差异记录

| # | Spec 值 | 代码值 | 说明 |
|---|---------|--------|------|
| 1 | 表头背景 `#efeff3` | `#edf4f7` | 同色系 |
| 2 | 表格数据文字 `#595959` | `#484848`（CSS var） | 略亮于 spec |
| 3 | 表单上下间距 12px | `margin-bottom: 18px` | 更宽松 |
| 4 | 搜索栏背景 `#f0f0f0` | 未全局锁定 | 页面 scoped 自行定义 |
| 5 | 树三级字号 12px | 未显式区分 | 后续可按 spec 对齐 |
| 6 | Large 按钮 34px | 使用 el-plus 默认 | 未特殊覆盖 |
| 7 | 数字字体 DIN Pro | 未引入 | 随中文使用微软雅黑 |

---

## 10. 目录结构

```
src/styles/
├── index.scss              # 全局入口，工具类 + import
├── element-variables.scss  # Element Plus 变量覆盖（主色等）
├── topbar.scss             # 顶部导航栏
├── element-ui.scss         # Element UI 迁移兼容
├── echarts-map.scss        # ECharts 地图样式
├── items/                  # 按组件拆分的样式模块
│   ├── el-button.scss
│   ├── el-cascader.scss
│   ├── el-checkbox.scss
│   ├── el-dialog.scss      # small-custom-dialog 等弹框样式
│   ├── el-form.scss
│   ├── el-message-box.scss
│   ├── el-message.scss
│   ├── el-pagination.scss
│   ├── el-tabs.scss
│   ├── el-tooltip.scss
│   ├── el-tree.scss        # custom-tree 树组件样式
│   ├── el-upload.scss
│   ├── customTable.scss
│   └── page.scss
```

## 11. 参考文件

| 文件 | 内容 |
|------|------|
| `src/styles/element-variables.scss` | Element Plus CSS 变量覆盖 |
| `src/styles/variables.scss` | SCSS 变量定义 |
| `src/styles/items/el-button.scss` | 按钮样式 |
| `src/styles/items/el-dialog.scss` | 弹框样式 |
| `src/styles/items/el-form.scss` | 表单样式 |
| `src/styles/items/customTable.scss` | 表格样式 |
| `src/styles/items/el-tree.scss` | 树组件样式 |
| `src/styles/items/el-pagination.scss` | 分页样式 |
| `src/styles/items/el-cascader.scss` | 级联选择器样式 |
| `src/styles/items/el-tabs.scss` | 标签页样式 |
| `src/styles/items/el-upload.scss` | 上传组件样式 |
| `src/views/page/dataWareHouse/dataCenter.vue` | 搜索栏布局参考 |
| `src/views/page/dataWareHouse/dataWarehouse.vue` | 树+列表布局 + 弹框参考 |
| `src/views/page/dataWareHouse/warehouseDetail.vue` | 弹框 + form-create 表单参考 |
| `src/styles/sidebar.scss` | 侧边导航样式 |
| `src/styles/topbar.scss` | 顶部导航栏样式 |
| `src/styles/variables.scss` | SCSS 变量定义（侧边栏/导航高度） |

---

## 12. 文字字号（设计规范 p3）

### Spec 定义

| 字号 | 字体 | 行高 | 使用场景 |
|------|------|------|---------|
| 32px | 微软雅黑 / DIN Pro | 34px | 突出显示的数字 |
| 20px | 微软雅黑 / DIN Pro | 32px | 文章标题 |
| 16px | 微软雅黑 | 24px | 一级标题 |
| 14px | 微软雅黑 | 22px | 正文/表单字段/二级标题 |
| 12px | 微软雅黑 | 20px | 表格内文字/文字按钮/辅助提示 |

### 代码映射

| 场景 | font-size | 定义位置 |
|------|-----------|---------|
| 页面标题 `.header-title` | 16px | `index.scss` |
| 弹框/区块标题 `.modelTitle` | 14px、bold | `index.scss` |
| 弹框标题 `.el-dialog__title` | 14px | `items/el-dialog.scss` |
| 表格表头/数据 | 14px | `items/customTable.scss` |
| 表格小号 `.customTableClass` | 12px | `items/customTable.scss` |
| 按钮 | 14px | `--el-button-font-size-small` |
| 树节点（一级） | 14px | `items/el-tree.scss` |
| 树节点（三级） | 12px | `items/el-tree.scss` |

> 项目未引入 DIN Pro 数字字体，数字随中文使用微软雅黑。

---

## 13. 栅格与间距（设计规范 p5-6）

### Spec

- 设计尺寸：**1440×900**
- 安全边距：**20px**（两侧）
- 最小原子：**4px**
- 常用间距：**8px / 12px / 20px / 32px**

### 代码映射

| 概念 | 代码实现 | 位置 |
|------|----------|------|
| 4px 原子 | 所有间距基于 4 的倍数 | 全局约定 |
| 8px spacing | `padding: 8px`（工具类） | `index.scss` |
| 12px spacing | 表单上下间距 `18px` | `items/el-form.scss` |
| 20px safe margin | 页面 `padding: 0 20px` | 常见模式 |
| 10px gutter | `ml-s`/`mr-s` 5px / `.icon-op + .icon-op { margin-left: 10px }` | `index.scss` |

---

## 14. 导航（设计规范 p7/p24）

### 顶部导航

| Spec | 代码 |
|------|------|
| 高度 60px | `$topBarHeight: 60px`，`src/styles/topbar.scss` |
| 文字 14px | 默认继承 |
| 退出二次确认 | `el-message-box` confirm |

### 侧边导航

| Spec | 代码 |
|------|------|
| 宽度 170-220px | `$sideBarWidth: 220px`，`src/styles/sidebar.scss` |
| 选中背景 `#41485b` | `$leftmenuBg: #41485b` |
| 二级选中 `#157c8f` | `--el-menu-hover-bg-color: #157c8f` |
| 滚动条宽 8px，色 `#c8cddd` | `sidebar.scss` |

---

## 相关笔记

- [[Frontend Patterns]] — 编码模式
- [[Layout Framework]] — 主框架布局
- [[Datawarehouse Module]] — 数据仓库模块

## AppMain / 页面底色

- `AppMain` 是应用外层背景层，不是业务页面本体。
- `AppMain` 使用偏深的暗灰背景并保留内边距，让各业务页面四周露出暗色空间。
- 业务页面的根容器保持白色，避免把页面底色铺满到外层。
- 当前项目标准：`AppMain` 背景色 `#e7e7f1`，`padding: 8px`；页面内容区域背景色 `#fff`。
