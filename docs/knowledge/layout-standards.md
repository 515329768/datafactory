# 布局标准

> **控件样式参考**：[[Style Standards]]。
>
> 本文档是项目全局页面模板规范，覆盖 Layout/AppMain 页面骨架、模板 A/B、列表页外壳和分页位置。具体控件样式以 [[Style Standards]] 为准。

## 页面骨架

```
Layout
├── Topbar
├── Sidebar
├── TagsView
└── AppMain
    └── <router-view>
```

`AppMain` 是业务页面之外的外层底色和留白层，不是页面本体。

当前标准：

- `AppMain` 背景色：`#e7e7f1`
- `AppMain` 内边距：`8px`
- 页面根容器背景色：`#fff`
- 页面根容器宽高：`width: 100%; height: 100%`

## 全局模板来源

本文件是页面模板唯一来源。旧的 `appmain-list-page-template.md` 已废弃，不再新增和引用。

## 模板 A：双栏布局

适用场景：左侧树、左侧列表、左侧导航 + 右侧表格/卡片/详情，例如数据仓库类页面。

```
┌────────────────────┬──────────────────────────────────────┐
│ .content-left      │ .content-right                        │
│ width: 230px       │ flex: 1 / calc(100% - 230px)          │
│ border-right       │ ┌──────────────────────────────────┐ │
│                    │ │ .search-div / .hand-box          │ │
│ tree/search        │ ├──────────────────────────────────┤ │
│                    │ │ .list-div / .card-div            │ │
│                    │ ├──────────────────────────────────┤ │
│                    │ │ el-pagination 右对齐              │ │
└────────────────────┴──────────────────────────────────────┘
```

推荐结构：

```html
<div class="warehouse-content">
  <div class="content-left">
    <div class="search-wrap">
      <el-input v-model="filterText" placeholder="搜索" size="small" />
    </div>
    <el-tree :data="treeData" :props="defaultProps" />
  </div>
  <div class="content-right">
    <div class="search-div">
      <div class="search-groups">
        <el-input v-model="query.name" size="small" />
        <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
      </div>
      <div class="btn-groups">
        <el-button plain size="small" @click="handleAdd">新增</el-button>
      </div>
    </div>
    <div class="list-div">
      ...
    </div>
    <el-pagination class="page-right" />
  </div>
</div>
```

要点：

- 左右栏整体背景为 `#fff`。
- 左侧栏可有 `border-right: 1px solid #ece9f0`。
- 右侧内容不再设置灰底，灰底由 `.app-main` 提供。
- 分页组件必须在右侧内容区底部右对齐。

## 模板 B：单栏全宽布局

适用场景：标准 CRUD 列表页、搜索 + 表格 + 分页页面。

```
┌──────────────────────────────────────────────────────┐
│ .content-container                                   │
│ ┌──────────────────────────────────────────────────┐ │
│ │ .hand-box                                        │ │
│ │ .search-groups                      .btn-groups  │ │
│ ├──────────────────────────────────────────────────┤ │
│ │ .list-table                                      │ │
│ ├──────────────────────────────────────────────────┤ │
│ │ el-pagination 右对齐                              │ │
│ └──────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────┘
```

推荐结构：

```html
<div class="content-container">
  <div class="hand-box mb-m">
    <div class="search-groups">
      <el-input v-model="searchForm.name" placeholder="名称" size="small" style="width: 180px" />
      <el-button type="primary" size="small" @click="handleSearch">搜索</el-button>
    </div>
    <div class="btn-groups">
      <el-button plain size="small" @click="handleAdd">新增</el-button>
    </div>
  </div>
  <div class="list-table">
    <el-table class="table-lined" border :data="tableList" />
  </div>
  <el-pagination class="page-right" />
</div>
```

要点：

- `.content-container` 负责页面白底和内边距。
- `.content-container` 的样式统一定义在 `src/styles/utilities/_layout.scss`，页面 scoped 样式不重复定义宽高、白底和 padding。
- `.hand-box`、`.search-groups`、`.btn-groups` 使用全局工具类，页面不重复定义 flex。
- `.hand-box` 统一固定高度 `32px`，用于稳定搜索栏区域高度和表格高度计算。
- 搜索/查询按钮统一 `type="primary"`。
- 右侧功能按钮默认 `plain`，除非是明确主操作。
- `.page-right` 统一固定高度 `40px`，分页组件统一放到最右侧，用于稳定底部分页区域高度和表格高度计算。
- 表格组件不在模板中直接写 `height="calc(...)"`；标准列表页优先用 `.list-table { flex: 1; min-height: 0 }` 承接剩余高度，特殊页确需固定表高时使用计算属性集中维护。
- 既有 `el-table` 页面继续使用 `el-table`，不强制改成 `df-base-table`。
- 分页组件必须保持在白色内容区内部；当页面采用 `content-container + list-table + page-right` 时，页面根容器建议 `overflow: hidden`，并确保 `.list-table` 可收缩。

模板 B 落地经验：

```scss
.page-name {
  overflow: hidden;

  .list-table {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
}
```

说明：

- 老页面如果仍继承 legacy `.list-table { min-height: 450px }`，分页可能被挤出 `.app-main` 白底内容区。
- 出现“分页落到灰底区域”或“分页超出可视白底区”时，优先检查 `.list-table` 是否还被最小高度撑开。
- 在未统一全局实现前，按页面根类局部覆盖 `.list-table` 为 `min-height: 0` 是推荐收口方式。

## 推荐工具类

| 类名 | 语义 |
|------|------|
| `.content-container` | 页面白底内容容器 |
| `.hand-box` | 顶部搜索和按钮左右分栏，固定高 `32px` |
| `.search-groups` | 左侧查询控件组 |
| `.btn-groups` | 右侧操作按钮组 |
| `.list-table` | 表格区域 |
| `.page-right` | 分页右对齐，固定高 `40px` |

## 页面改造原则

1. 只改外壳时，不改接口、路由、表格列、弹框内容、画布逻辑。
2. 专用画布、tabs、流程页只统一外层白底和必要高度，不强行套列表模板。
3. 路由包装页和纯承载页保持原结构。
4. 页面内部不要用 `#ebeef7` 覆盖 `.app-main` 的背景效果。
