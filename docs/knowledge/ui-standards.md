# 前端控件样式规范

> 项目级强制规范。以下所有控件样式已通过 `src/styles/items/` 全局锁定，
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

| 属性 | 全局值 |
|------|--------|
| 按钮宽度 | `80px` |
| 按钮高度 | `32px` |
| 默认按钮字色 | `#00c2de` |
| 默认按钮边框 | `#00c2de` |

---

## 4. 表格（`src/styles/items/customTable.scss`）

### 标准表格 `.el-table--border`

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 表头行高 | `36px` | 不可覆盖 |
| 表头背景 | `#edf4f7` | 不可覆盖 |
| 表头字色 | `#333`（bold） | 不可覆盖 |
| 数据行高 | `36px` | 不可覆盖 |
| 数据字色 | `#595959`（border 表），`#484848`（CSS 变量） | 不可覆盖 |
| 边框色 | `#c3c8d3` | 不可覆盖 |

### 表格操作列图标

```html
<!-- 使用 my-icon 类 -->
<el-icon class="my-icon"><Edit /></el-icon>
<el-icon class="my-icon"><Delete /></el-icon>
```

| 属性 | 全局值 |
|------|--------|
| 图标颜色 | `#333` |
| 图标间距 | `.my-icon + .my-icon { margin-left: 10px }` |
| 悬停色 | `#00c2de` |
| 光标 | `pointer` |

### 其他表格类

| 类名 | 用途 |
|------|------|
| `.my-table` | 设计规范线框式表格（36px 高，14px 字） |
| `.customTableClass` | 小表格（28px 行高，12px 字） |
| `.multiple-table` | 多级表头表格（无边线风格） |
| `.cursor-not-allow` | 表格操作禁用光标样式 |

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

---

## 7. 分页（`src/styles/items/el-pagination.scss`）

| 属性 | 全局值 | 覆盖关系 |
|------|--------|---------|
| 总数文字 | `color: #333333; font-weight: bold` | 不可覆盖 |

右对齐使用 `justify-content: flex-end`（在 `baseTable` 组件中定义），分页文字已通过 Element Plus locale 配置为中文。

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

| 类名 | 用途 |
|------|------|
| `.search-div-con` | flex 行内对齐容器（旧，推荐用 `search-groups`） |
| `.search-groups` | 搜索控件组 flex 容器 |
| `.hand-box` | 搜索栏 flex 容器（左右分栏） |
| `.btn-groups` | 操作按钮组容器 |
| `.clearfix` | 清除浮动 |
| `.full-width` | width: 100% |

### 背景/颜色

| 类名 | 值 |
|------|----|
| `.bgWhite` | background-color: #fff |
| `.bge7effe` | background-color: #e7effe |
| `.color1` ~ `.color4` | 预置色值（见 index.scss） |

### 其他

| 类名 | 用途 |
|------|------|
| `.my-icon` | 表格操作图标（见上节） |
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

1. **优先使用全局类名组合** — 如 `small-custom-dialog`、`custom-tree`、`my-table`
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
│   ├── customDialog.scss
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

---

## 相关笔记

- [[Frontend Patterns]] — 开发模式
- [[Layout Framework]] — 主框架布局
- [[Datawarehouse Module]] — 数据仓库模块
