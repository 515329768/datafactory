# 组件目录文档

> 路径：`src/components/`
>
> 生成日期：2026-06-12
>
> 说明：本文档详细记录了 `src/components/` 下所有组件的名称、功能、Props、Events 及使用方式，供前端开发与维护参考。

---

## 目录结构

```
src/components/
├── index.js                          # 全局注册入口
├── commonChart.vue                   # （遗留）旧版图表组件（根级）
├── BaseDialog/                       # 基础弹窗
├── baseTable/                        # 基础表格
├── Breadcrumb/                       # 面包屑导航
├── CasderTreeSelect/                 # 级联树选择器
├── commonChart/                      # 图表组件（新版）
├── commonHeader/                     # 通用标题栏
├── commons/                          # 通用工具组件集
│   ├── simplebutton.vue              # 通用按钮
│   ├── simplesearch.vue              # 简单搜索框
│   ├── tooltip.vue                   # 问号提示
│   └── updateSec.vue                 # 更新时效配置
├── commonTable/                      # 通用表格（两个版本）
│   ├── index.vue                     # 基础版
│   └── index2.vue                    # 增强版
├── DetailList/                       # 详情列表
├── fieldRule/                        # 字段规则配置集
│   ├── dateformatRule.vue            # 日期格式规则
│   ├── defaultRule.vue               # 默认值规则
│   ├── filterRule.vue                # 过滤规则
│   └── translateRule.vue             # 翻译规则
├── Hamburger/                        # 侧栏折叠按钮
├── SearchInp/                        # 搜索输入框
├── SearchInpDataquality/             # 数据质量远程搜索
├── searchLog/                        # 日志高亮搜索
├── SplitPane/                        # 分割面板
├── SubTitle/                         # 子标题
├── SvgIcon/                          # SVG 图标
├── TableColumnsDialog/               # 表格列配置弹窗
├── TableMain/                        # 综合表格
├── ToolTip/                          # 问号提示（新版）
├── TreeSelect/                       # 树选择器
└── WaterMark/                        # 水印
```

---

## 1. BaseDialog — 基础弹窗

**路径：** `src/components/BaseDialog/index.vue`

基于 `el-dialog` 封装的标准弹窗组件，内置标题、内容区、底部确认/取消按钮。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `visible` | Boolean | false | 是否显示 |
| `title` | String | '' | 标题 |
| `width` | String | '400px' | 宽度 |
| `top` | String | '15vh' | 顶部距离 |
| `hideFoot` | Boolean | false | 是否隐藏底部按钮 |
| `submitName` | String | '确 定' | 确认按钮文字 |
| `closeName` | String | '取 消' | 取消按钮文字 |
| `fullscreen` | Boolean | false | 是否全屏 |
| `loading` | Boolean | false | 提交加载状态 |
| `closeOnClickModal` | Boolean | false | 点击遮罩是否关闭 |
| `currentRows` | Array | [] | 选中行数据 |
| `multiple` | Boolean | false | 是否多选 |

**Events：** `close`（关闭）、`submit`（提交）

**使用方式：**

```html
<BaseDialog :visible.sync="dialogVisible" title="编辑" @submit="handleSubmit">
  <p>弹窗内容</p>
</BaseDialog>
```

---

## 2. baseTable — 基础表格

**路径：** `src/components/baseTable/index.vue`

基于 `el-table` 的增强表格组件，支持序号、多选、操作列、前端分页、行内编辑。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `data` | Array | [] | 表格数据 |
| `columns` | Array | [] | 列配置 |
| `pager` | Object | — | 分页对象 (pageNo / limit / total / sizes) |
| `loading` | Boolean | false | 加载中 |
| `height` | [String, Number] | — | 表格高度 |
| `maxHeight` | [String, Number] | 850 | 最大高度 |
| `showSelection` | Boolean | false | 是否显示多选列 |
| `isIndex` | Boolean | true | 是否显示序号列 |
| `showOperate` | Boolean | true | 是否显示操作列 |
| `frontPagination` | Boolean | false | 是否前端分页 |
| `size` | String | 'mini' | 尺寸 |
| `isMultipleSelect` | Boolean | false | 是否多选 |
| `allSelectionHand` | Boolean | false | 是否显示全选 |

**columns 配置项：** `prop`、`label`、`align`、`width`、`slot`、`type`（select/input/checkbox/icon/click）、`formatter`、`sortable`、`filters`、`fixed`、`disabled` 等。

**Events：** `handleSelectionChange`、`handleSizeChange`、`handleCurrentChange`、`rowClick`、`cellClick`、`sortChangeTable`、`textClickHandle`、`handleOneRowEdit`、`handleOneRowView`、`handleOneRowDelete` 等。

---

## 3. Breadcrumb — 面包屑导航

**路径：** `src/components/Breadcrumb/index.vue`

基于 `el-breadcrumb`，根据 `$route.matched` 自动生成面包屑。

- 强制首位显示「当前位置：数据工厂 >」
- 末级高亮（`.isCurrent`，青色 `#00c2de`）
- 使用 `path-to-regexp` 编译动态路由路径

**依赖：** `path-to-regexp`

---

## 4. CasderTreeSelect — 级联树选择器

**路径：** `src/components/CasderTreeSelect/index.vue`

在 `el-select` 下拉框中嵌入 `el-tree` 的树形选择器，支持级联路径显示、关键字过滤。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `value` | Array / String | [] | 当前选中值 |
| `data` | Array | [] | 树形数据 |
| `filterable` | Boolean | false | 是否支持过滤 |
| `showAllLevels` | Boolean | false | 是否显示全路径 |
| `checkStrictly` | Boolean | false | true=父/子均可选，false=仅子节点可选 |
| `splitStr` | String | ',' | 路径分隔符 |

**Events：** `change(value, label, node)`

**内部逻辑：** `deepLeafFn` 递归构建 `bakLabel` / `bakValue` 级联路径。`formatData` 构建扁平选项列表作为 el-option（隐藏）。

---

## 5. commonChart — ECharts 图表

### 旧版：`src/components/commonChart.vue`

简单 ECharts 容器，监听 `option` 变化自动更新。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `id` | String | uuidv1() | DOM id |
| `option` | Object | {} | ECharts 配置 |

### 新版：`src/components/commonChart/index.vue`

扩展版本，增加 loading、height、unit 和 resize 事件监听。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `id` | String | uuidv1() | DOM id |
| `option` | Object | {} | ECharts 配置 |
| `loading` | Boolean | false | 是否加载中 |
| `height` | String | '' | 图表高度 |
| `unit` | String | 'px' | 高度单位 |

**Events：** `handleClick`（图表点击）

**依赖：** ECharts（`@/plugins/echarts`）、`lodash/isEqual`、`uuid/v1`

---

## 6. commonHeader — 通用标题栏

**路径：** `src/components/commonHeader/header.vue`

蓝色竖条 + 标题文本的结构化头部。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | String | '标题'（必填） | 标题文字 |
| `noBorder` | Boolean | false | 是否去掉底部边框 |

---

## 7. commons — 通用工具组件集

### 7.1 simplebutton — 通用按钮

**路径：** `src/components/commons/simplebutton.vue`

多类型按钮集成，支持删除（含确认弹窗）、默认、蓝色文字、导入（Excel）、导入（Word）、自定义 HTTP 上传。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `buttonValue` | String | '空的字符串'（必填） | 按钮文字 |
| `buttonType` | String | 'default'（必填） | 类型：deleteBut / exportBut / importBut / importDocBut / httpImportBut / defaultBut / blueBut |
| `disabled` | Boolean | false | 是否禁用 |
| `iconClass` | String | '' | 图标类名 |
| `uploadUrl` | String | '' | 上传 URL（importBut） |
| `uploadDocUrl` | String | '' | 上传 Word URL（importDocBut） |
| `noticeTitle` | String | '是否删除当前选中的记录?' | 删除确认提示 |

**Events：** `handleDelete`、`handleClick`、`fileUploadSuccess`、`fileUploadFailed`、`fileDocUploadSuccess`、`fileDocUploadFailed`、`httpUpload`、`beforeDelete`、`getFileName`

### 7.2 simplesearch — 简单搜索框

**路径：** `src/components/commons/simplesearch.vue`

带搜索图标的输入框，支持独立按钮模式（`detached`）和组合按钮模式。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `disabled` | Boolean | false | 是否禁用 |
| `detached` | Boolean | false | 按钮是否独立于输入框 |
| `placehodlerContent` | String | '请输入内容' | placeholder |
| `inputWidth` | String | '220px' | 输入框宽度 |
| `loading` | Boolean | false | 加载中 |

**Events：** `search(inputVal)`、`input(val)`、`handleEnterKey`、`suggestions`、`handleSelect`

### 7.3 tooltip — 问号提示

**路径：** `src/components/commons/tooltip.vue`

鼠标悬浮显示问号图标的简单提示。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `message` | String | '空的字符串' | 提示文本 |

### 7.4 updateSec — 更新时效配置

**路径：** `src/components/commons/updateSec.vue`

数据质量更新时效配置表单，支持动态增删行、选择业务/变更时间字段及格式、权重。

**依赖：** `uuid/v1`、`@/api/dataQuality/qualityManage`

---

## 8. commonTable — 通用表格

### 8.1 index.vue（基础版）

**路径：** `src/components/commonTable/index.vue`

基础表格 + 底部分页，列支持自定义 formatter、filters。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `columns` | Array | [] | 列配置 |
| `data` | Array | [] | 数据 |
| `pager` | Object | {} | 分页配置 |
| `maxHeight` | Number | 2000 | 最大高度 |
| `size` | String | 'medium' | 尺寸 |

**Events：** `handleSelectionChange`、`filterChange`、`handleSizeChange`、`handleCurrentChange`、`rowClick`

### 8.2 index2.vue（增强版）

**路径：** `src/components/commonTable/index2.vue`

增加多选列、排序、操作列（编辑/删除图标）、前端分页。

| Prop（额外） | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `showSelection` | Boolean | true | 多选列 |
| `rowEditable` | Boolean | true | 操作列-编辑 |
| `rowDeletable` | Boolean | true | 操作列-删除 |
| `frontPagination` | Boolean | false | 前端分页 |

**Events（额外）：** `sortChangeTable`

---

## 9. DetailList — 详情列表

**路径：** `src/components/DetailList/index.vue`

斑马纹键值对列表，用于展示详情数据。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `listData` | Array | [] | 列表项，每项含 `label`、`value`、`title` |

---

## 10. fieldRule — 字段规则配置集

### 10.1 dateformatRule — 日期格式规则

**路径：** `src/components/fieldRule/dateformatRule.vue`

日期格式转换配置表单：输入格式（多选）、输出格式、转换时区。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `ruleData` | Object | {} | 规则数据 |

**提供方法：** `validate()`（返回 Promise）

### 10.2 defaultRule — 默认值规则

**路径：** `src/components/fieldRule/defaultRule.vue`

默认值配置表单：默认值（带 autocomplete 建议「系统当前时间」）、回填方式（无数据时/覆盖原数据）。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `ruleData` | Object | {} | 规则数据 |

### 10.3 filterRule — 过滤规则

**路径：** `src/components/fieldRule/filterRule.vue`

数据过滤规则配置：逻辑关系（或/且）+ 表格内动态增删过滤条件（code、value、relation）。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `ruleData` | Object | {} | 规则数据 |

### 10.4 translateRule — 翻译规则

**路径：** `src/components/fieldRule/translateRule.vue`

数据翻译规则配置：厂商 → 字典名称 → 翻译方式。

**API 依赖：** `@/api/dataAccess/dataAccess`（getFacturerList / getDictionaryNameList / getDictionaryById）

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `ruleData` | Object | {} | 规则数据 |

---

## 11. Hamburger — 侧栏折叠按钮

**路径：** `src/components/Hamburger/index.vue`

SVG 汉堡菜单图标，展开/收缩侧栏。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `isActive` | Boolean | false | 是否展开 |

**Events：** `toggleClick`

---

## 12. SearchInp — 搜索输入框

**路径：** `src/components/SearchInp/index.vue`

带图标的搜索输入框，支持单独搜索按钮或组合按钮两种模式。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `isSingleBtn` | Boolean | false | 独立按钮模式 |
| `placeholder` | String | '请输入内容' | 占位提示 |

**Events：** `inputVal(val)`、`onsubmit(val)`

---

## 13. SearchInpDataquality — 数据质量远程搜索

**路径：** `src/components/SearchInpDataquality/index.vue`

支持远程搜索（`filterable` + `remote`）的选择器，用于数据质量模块。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `loading` | Boolean | false | 加载中 |
| `dataList` | Array | [] | 列表数据 |
| `dataType` | String | 'object' | 数据类型（object/array） |

**Events：** `searchRemote(val)`、`search(val)`

---

## 14. searchLog — 日志高亮搜索

**路径：** `src/components/searchLog/searchLog.vue`

基于 `vue-search-highlight` 的内容高亮搜索组件。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `keyword` | String | '' | 搜索关键字 |
| `content` | String | '' | 搜索内容 |

**方法：** `searchNext()`、`searchLast()`

**依赖：** `vue-search-highlight`

---

## 15. SplitPane — 分割面板

**路径：** `src/components/SplitPane/index.vue`

左右/上下可拖拽分割面板，使用 Vue 3 Composition API 编写。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | [String, Number] | '50%' | 左侧/上方面板占比 |
| `min` | String | '0' | 最小占比 |
| `mode` | String | 'horizontal' | 方向：horizontal（左右）/ vertical（上下） |

**Events：** `update:modelValue`、`on-move-start`

**使用方式：**

```html
<SplitPane v-model="splitRatio" mode="vertical">
  <template #left><div>上方面板</div></template>
  <template #right><div>下方面板</div></template>
</SplitPane>
```

---

## 16. SubTitle — 子标题

**路径：** `src/components/SubTitle/index.vue`

带蓝色竖条的标题文字。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | String | '' | 标题内容 |

---

## 17. SvgIcon — SVG 图标

**路径：** `src/components/SvgIcon/index.vue`

支持外部 URL 和内部 SVG symbol 的图标组件。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `iconClass` | String | ''（必填） | 图标类名或外部 URL |
| `className` | String | '' | 额外 CSS 类 |

---

## 18. TableColumnsDialog — 表格列配置弹窗

**路径：** `src/components/TableColumnsDialog/index.vue`

支持拖拽排序的表格列显示配置弹窗。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `visible` | Boolean | false | 是否显示 |
| `tableColumns` | Array | [] | 所有列配置 |
| `tableColumnsKey` | String | 'TableColumnsKeys' | localStorage 存储 key |

**Events：** `update:visible`、`updateValue(filterColumns)`

**依赖：** `vuedraggable`

---

## 19. TableMain — 综合表格

**路径：** `src/components/TableMain/index.vue`

功能最全面的表格组件，支持 selection 列、propMethod 渲染、插槽自定义、空数据占位、分页。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `columns` | Array | [] | 列配置 |
| `data` | Array | [] | 数据 |
| `pageConfig` | Object | {} | 分页配置 |
| `height` | [String, Number] | '100%' | 表格高度 |
| `maxHeight` | [String, Number] | 1000 | 最大高度 |
| `size` | String | 'medium' | 尺寸 |
| `defaultSort` | Object | {} | 默认排序 |
| `clearSort` / `clearFilter` / `clearAll` | Boolean | false | 清除控制 |

**columns 高级配置：** `type: 'selection'`（多选列）、`propMethod`（自定义渲染函数）、`filters`（列过滤）。

**Events：** `selectionChange`、`filterChange`、`sizeChange`、`pageChange`、`rowClick`、`sortChange`、`rowItemClick`

---

## 20. ToolTip — 问号提示（新版）

**路径：** `src/components/ToolTip/index.vue`

新版问号提示组件，带最大宽度设置。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `content` | String | '' | 提示内容 |
| `maxWidth` | String | '200px' | 最大宽度 |

---

## 21. TreeSelect — 树选择器（简化版）

**路径：** `src/components/TreeSelect/index.vue`

与 CasderTreeSelect 类似但更简化，采用 `v-model` 双向绑定，默认全部展开。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `value` | String | '' | 当前选中值（双向绑定） |
| `data` | Array | [] | 树形数据 |
| `filterable` | Boolean | false | 是否支持过滤 |
| `showAllLevels` | Boolean | false | 是否显示全路径 |
| `splitStr` | String | ',' | 路径分隔符 |

**Events：** `update:value(value, label, node)`

---

## 22. WaterMark — 水印

**路径：** `src/components/WaterMark/index.vue`

Canvas 水印组件，默认显示用户信息（机构/用户名/身份证号/时间）。

| Prop | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `inputText` | Object | {} | 自定义水印文本 |
| `inputAllowDele` | Boolean | false | 是否允许 DOM 修改 |
| `inputDestroy` | Boolean | false | 销毁时是否移除 |

**内部逻辑：** 用 `MutationObserver` 监听 body 防止水印被篡改/删除。

---

## 全局注册

**路径：** `src/components/index.js`

目前只注册了两个组件到全局：

```javascript
import commonTable from './commonTable'
import SplitPane from './SplitPane'

export default {
  install(app) {
    app.component('commonTable', commonTable)
    app.component('SplitPane', SplitPane)
  },
}
```

其他组件在各页面中按需引入。

---

## 注意事项

1. **Vue 2 → Vue 3 迁移状态：** 部分组件（如 `baseTable` 使用 Options API）仍需迁移适配。
2. **SplitPane** 已升级为 Vue 3 Composition API + `v-model`。
3. **commonTable/index.vue** 使用了 `el-table-column` 的 `formatter` prop，在 Element Plus 中仍兼容。
4. **fieldRule 系列** 组件通过 `validate()` 返回 Promise，用于 form-create 动态表单校验。
5. **WaterMark** 引用了全局变量 `yjAlarmSpacetimetrackWebWaterMarkText`（定义在 `public/infoConfiguration.js`）。
