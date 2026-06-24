# 样式标准

> **布局/骨架参考**：[[Layout Standards]]。
>
> 本文档定义项目级控件样式标准。全局样式集中在 `src/styles/`，页面局部样式只做布局和必要业务状态，不重复覆盖基础控件。

## 颜色标准

| 用途 | 色值 |
|------|------|
| AppMain 背景 | `#e7e7f1` |
| 页面容器背景 | `#fff` |
| 主色 | `#00c2de` / 项目变量 |
| 表格边框 | 以全局 `customTable.scss` 为准 |
| 分割线 | `#ece9f0` |

页面不应随意新增灰底。需要页面四周留出暗色空间时，由 `.app-main` 背景和 padding 提供。

## 按钮

- 搜索/查询按钮统一使用 `type="primary"`。
- 普通操作按钮使用 `plain`。
- 危险操作使用项目已有的确认弹框和危险语义，不只依赖颜色。
- 图标按钮使用 `el-icon` 包裹图标组件，并使用统一类名 `icon-op`。

标准示例：

```html
<el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
<el-button plain size="small" @click="handleAdd">新增</el-button>
<el-icon class="icon-op"><Edit /></el-icon>
```

## 表格

项目级表格标准：

- 表格四个角不需要弧度。
- 表格四边必须有 `border`。
- 表头必须有统一背景色。
- 行、列单元格边框颜色要一致。
- 列与列之间必须显示边框。
- 避免最后一列右边框和表格外边框叠加导致右边框变粗。

使用方式：

```html
<el-table class="table-lined" border :data="tableData">
  ...
</el-table>
```

说明：

- 使用 `el-table` 的页面继续走全局表格样式。
- 使用 `df-base-table` 的页面保留原组件。
- 不为了统一样式互相迁移表格实现。
- 表格高度不要在模板里直接写 `height="calc(...)"`；优先让外层 `.list-table` flex 填充，确需计算时使用 `computed tableHeight` 统一维护。

## 搜索栏

搜索栏使用 [[Layout Standards]] 中的 `.hand-box + .search-groups + .btn-groups`。

要点：

- `.hand-box` 统一固定高度 `32px`。
- 关键字输入框宽度默认 `180px`。
- 单选筛选 `el-select` 默认 `140px`，字段短且空间紧张时可收敛到 `120px`。
- 日期范围 / 时间范围选择器默认 `340px`。
- 同一页面内同类控件尽量保持统一宽度，不要一处 165、一处 180。
- 如果某个页面需要更宽的日期控件，先在对应模块文档里写明原因，再落到页面。
- 查询按钮为主按钮。
- 右侧批量、新增、导出等按钮按普通按钮处理。

## 分页

分页统一放在列表区域底部最右侧。

推荐：

```html
<el-pagination class="page-right" />
```

要点：

- `.page-right` 统一固定高度 `40px`。
- 页面优先使用全局 `class="page-right"`，不要重复写内联右对齐样式。
- 分页必须位于页面白色内容区内部，不允许落到 `.app-main` 的灰底区域。
- 若分页被挤出白底区，优先检查列表容器是否仍受 legacy `min-height` 影响；标准收口方式是在页面根类下将 `.list-table` 覆盖为 `min-height: 0` 并限制溢出。

## 弹框

- 弹框内容区 padding 按业务需要局部控制。
- 明细类弹框如果要求贴边，`.detail-dialog` body padding 可设为 `0`。
- 弹框内表格仍使用全局表格标准。

## 页面容器

- 页面根容器白底。
- 不在业务页面根容器上设置旧灰底。
- 不在标准表格外层额外套带圆角的卡片。
- 卡片只用于重复项、弹框、工具面板或确实需要框定的内容。
