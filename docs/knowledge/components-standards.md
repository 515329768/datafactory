# 组件标准

> 路径：`src/components/`
>
> 本文档定义项目公共组件的命名、引用、维护边界和常用组件说明。页面级组件放在 `src/views/**`，公共复用组件放在 `src/components/**`。

## 命名规则

- 公共组件目录统一使用 `df-` 前缀，例如 `df-base-table`、`df-base-dialog`。
- 目录型组件保留 `index.vue` 作为入口，目录名就是组件语义名。
- 单文件公共组件也使用 `df-` 前缀，例如 `df-common-chart.vue`。
- 页面模板中可使用 kebab-case 标签，例如导入 `baseTable` 后模板里使用 `<df-base-table />` 是 Vue 组件命名解析允许的写法。
- 新增公共组件前先确认是否能复用现有组件，不为单页面场景创建公共组件。

## 目录边界

| 位置 | 作用 | 是否公共 |
|------|------|----------|
| `src/components/**` | 跨模块复用组件 | 是 |
| `src/views/layout/components/**` | 框架布局组件，如 Sidebar、Topbar、AppMain | 否 |
| `src/views/page/**/components/**` | 页面或模块私有组件 | 否 |

`src/components` 和 `src/views/layout/components` 同时存在是合理的：前者是业务公共组件库，后者是布局框架内部组件，不应混放。

## 引用规范

```js
import baseTable from '@/components/df-base-table/index'
```

模板中使用：

```html
<df-base-table />
```

要点：

- 保持现有导入方式，不为了统一标签名而批量重写业务逻辑。
- 目录组件优先导入目录入口，不直接跨层引用内部实现。
- 公共组件 props/events 发生变化时，同步更新本知识库。

## 常用组件

| 组件 | 路径 | 用途 |
|------|------|------|
| `df-base-table` | `src/components/df-base-table` | 项目基础表格封装 |
| `df-base-dialog` | `src/components/df-base-dialog` | 项目基础弹框封装 |
| `df-commons/df-search.vue` | `src/components/df-commons/df-search.vue` | 通用搜索区域 |
| `df-commons/df-button.vue` | `src/components/df-commons/df-button.vue` | 通用按钮 |
| `df-tree-select` | `src/components/df-tree-select` | 树选择 |
| `df-casder-tree-select` | `src/components/df-casder-tree-select` | 级联树选择 |
| `df-common-chart` | `src/components/df-common-chart` | 图表封装 |
| `df-common-table` | `src/components/df-common-table` | 通用表格 |
| `df-table-dialog` | `src/components/df-table-dialog` | 表格列配置弹框 |
| `df-water-mark` | `src/components/df-water-mark` | 水印 |

## df-search 标准

- 查询按钮统一使用 `type="primary"`。
- `isSingleBtn` 为 `true` 时也必须保证主按钮样式生效，避免被 `plain` 或局部样式覆盖成白底。
- 搜索区域背景默认透明，由页面容器提供白底；需要特殊背景时应通过组件显式 props 或页面容器控制，不在组件内部硬编码页面背景。
- 不再使用 `simple-search-button` 作为业务页面标准样式名；若历史样式仍存在，应逐步收敛到组件内部语义类。

## 表格组件边界

- 已使用 `el-table` 的页面继续使用 `el-table`，走全局表格样式，不强制迁移为 `df-base-table`。
- 已使用 `df-base-table` 的页面继续保留封装，不为了统一外壳改回 `el-table`。
- 表格标准样式见 [[Style Standards]]。

## 维护清单

1. 新增公共组件时确认是否跨模块复用。
2. 组件目录和标签命名保持 `df-` 前缀。
3. 组件样式优先使用全局变量和全局标准，不在组件内写页面级布局。
4. 修改公共组件行为后，同步补充 props、events、样式约束和示例。
