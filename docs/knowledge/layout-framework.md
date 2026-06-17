# 主框架布局

> **控件样式参考**：[[UI Standards]] — 按钮/弹框/表格/表单/树等全局样式锁定值。
> 本文档专注页面**骨架与布局**（组件树、路由、Vuex 状态），不覆盖具体控件样式。

## 页面结构

```
┌─────────────────────────────────────────────────────┐
│  Topbar（全局顶栏：Logo + 一级导航 + 用户信息）        │
├────────────┬────────────────────────────────────────┤
│            │  TagsView（多标签页）                    │
│  Sidebar   ├────────────────────────────────────────┤
│  （左侧    │                                         │
│   二级菜单 │  AppMain（<router-view> 页面出口）       │
│   +Logo）  │                                         │
│            │                                         │
│            │                                         │
├────────────┴────────────────────────────────────────┤
│  底部折叠按钮（Sidebar 收起/展开）                    │
└─────────────────────────────────────────────────────┘
```

## 组件树

```
Layout/index.vue                           ← 顶层容器
├── Topbar                                 ← 全局顶栏（一级菜单 + 用户操作）
│   ├── ScrollView                         ← 水平滚动容器
│   ├── el-menu (horizontal)               ← 一级导航（路由一级节点）
│   ├── AppLink                            ← 路由/外部链接适配
│   └── el-dropdown                        ← 用户头像 → 用户手册/系统版本/退出
├── Sidebar                                ← 左侧二级菜单
│   ├── Logo                               ← 侧边栏 Logo
│   ├── el-scrollbar                       ← 滚动容器
│   │   ├── el-menu (vertical)             ← 二级导航
│   │   │   └── SidebarItem（递归）         ← 递归渲染子菜单
│   │   └── fold-btn                       ← 折叠按钮（底部）
├── TagsView                               ← 多标签页
│   ├── el-tabs                            ← Tab 容器
│   │   └── el-tab-pane（循环 visitedViews）
│   └── contextmenu（右键菜单）              ← 关闭/关闭其他/关闭所有
├── AppMain                                ← 页面内容区
│   └── <router-view>                      ← 路由出口
│       ├── <keep-alive>                   ← 页面缓存（按 tagsView.cachedViews）
│       └── <transition>                   ← 切换动画（fade-transform）
└── SetDialog                              ← 系统设置弹窗
```

## 数据流

### 1. 路由生成

```
登录成功
  → getNewNavBarData() API 获取菜单树
  → store.commit('permission/SET_ROUTES', data)
  → 递归遍历路由树：
      a. 一级节点 → Topbar 一级导航
      b. 二级+节点 → Sidebar 二级菜单
  → router.addRoute() 动态注册
```

### 2. 一级菜单切换（Topbar → Sidebar）

```
用户点击 Topbar 一级菜单
  → handleSelect(key)
  → store.commit('permission/SET_CURRENT_ROUTES', route)
    → Sidebar 读取 currentRoutes.children 刷新二级菜单
  → setSidebarHide(route)
    → 只有一个子项 → 隐藏侧边栏
    → 多个子项 → 显示侧边栏
```

### 3. 页面切换（Sidebar → AppMain）

```
用户点击 Sidebar 菜单项
  → SidebarItem → router.push(path)
    → AppMain 的 <router-view> 更新
    → <keep-alive> 按 cachedViews 决定缓存
    → <transition> 播放 fade-transform 动画
    → TagsView 的 $route watcher 触发 addTags()
```

### 4. TagsView 标签管理

```
页面首次进入
  → initTags() — 加载 meta.affix 固定的标签
  → addTags() — 当前路由添加至 visitedViews（store）
  → moveToCurrentTag() — 高亮当前标签

右键菜单
  → 关闭 / 关闭其他 / 关闭所有
  → 清除对应 keep-alive 缓存
  → 导航至最后剩余的标签
```

## 关键状态（Vuex Store）

| Store 模块 | 状态 | 用途 |
|------------|------|------|
| `app` | `sidebar.opened` | 侧边栏展开/折叠 |
| `app` | `sidebar.hide` | 侧边栏显示/隐藏（单子项时自动隐藏） |
| `app` | `sidebar.withoutAnimation` | 折叠是否带动画 |
| `app` | `device` | 当前设备类型（desktop / mobile） |
| `permission` | `routes` | 完整路由树（从后端获取） |
| `permission` | `currentRoutes` | 当前一级菜单下的路由（级联当前二级菜单） |
| `tagsView` | `visitedViews` | 已访问页面列表 |
| `tagsView` | `cachedViews` | 需要 keep-alive 缓存的页面列表 |
| `settings` | `topBar` | 是否显示顶栏 |
| `settings` | `tagsView` | 是否启用多标签 |
| `settings` | `fixedHeader` | 头部是否固定 |
| `settings` | `sidebarLogo` | 侧边栏是否显示 Logo |

## 核心文件索引

| 文件 | 路径 | 职责 |
|------|------|------|
| Layout 容器 | `src/views/layout/index.vue` | 组装 Topbar + Sidebar + AppMain + TagsView |
| 全局顶栏 | `src/views/layout/components/Topbar.vue` | 一级导航、用户信息、登出 |
| 侧边栏 | `src/views/layout/components/Sidebar/index.vue` | el-menu 二级导航 |
| 递归菜单项 | `src/views/layout/components/Sidebar/SidebarItem.vue` | 多级菜单递归渲染 |
| Logo | `src/views/layout/components/Sidebar/Logo.vue` | 侧边栏 Logo 和标题 |
| 标签页 | `src/views/layout/components/TagsView/index.vue` | 多标签页管理 |
| 页面出口 | `src/views/layout/components/AppMain.vue` | router-view + keep-alive + 过渡动画 |
| 路由守卫 | `src/permission.js` | 登录验证、NProgress 进度条 |
| 路由定义 | `src/router/index.js` | 动态路由生成、组件映射 |
| 路由配置 | `src/router/config.js` | 静态路由基础配置 |
| 响应式 | `src/views/layout/mixin/ResizeHandler.js` | 窗口大小变化 → 侧边栏自适应 |
| 组件入口 | `src/views/layout/components/index.js` | 集中导出布局组件 |

## 布局模式

### 正常模式（多子项）
```
当一级菜单下有多个子菜单时：
  Sidebar 显示
  Topbar 正常显示 57px 高度
  AppMain 高度: calc(100% - 90px)  ← 57px (topbar) + 30px (tagsView) + 3px (border)
```

### 单子项模式
```
当一级菜单下只有一个子菜单时：
  Sidebar 隐藏（sidebar.hide = true）
  页面直接全宽显示
  Topbar 仍然显示
```

### 移动端模式
```
当窗口宽度 < 768px 时：
  Sidebar 变为抽屉式（drawer-bg 遮罩层）
  点击遮罩层关闭侧边栏
  Topbar 调整布局
```

## 内容区布局模板

AppMain 背景色 `#F5F5F5`，内容区本身为白色容器，在其上方渲染。项目有两套内容区布局模板。

---

### 模板 A：双栏布局（左侧树 + 右侧内容）— dataWarehouse 模式

```
┌──────────────────┬──────────────────────────────────────────┐
│ .content-left    │ .content-right                            │
│ w:230px          │ w:calc(100%-230px) [global index.scss]   │
│ padding:15px 5px │ padding:15px 15px [scoped overrides]     │
│ border-right:    │ ┌──────────────────────────────────────┐ │
│   1px #ece9f0    │ │ .search-div (flex, space-between)    │ │
│ ┌──────────────┐ │ │   search-groups + btn-groups        │ │
│ │ .search-wrap │ │ ├──────────────────────────────────────┤ │
│ ├──────────────┤ │ │ .card-div / .list-div / <Warehouse> │ │
│ │ <el-tree>    │ │ │   height:calc(100% - 32px)          │ │
│ │              │ │ └──────────────────────────────────────┘ │
│ └──────────────┘ │ .content-right > div {                   │
└──────────────────┤   height:100%; overflow-y:auto }         │
                   └──────────────────────────────────────────┘
       ↑ .warehouse-content (display:flex, flex-direction:row, bg:#fff) ↑
```

| 区域 | 宽度 | 背景 | 关键样式 | 定义位置 |
|------|------|------|----------|----------|
| `.warehouse-content` | 100% | `#fff` | `display: flex; flex-direction: row` | 页面 scoped |
| `.content-left` | 230px | `#fff`（继承父容器） | `padding: 15px 5px; border-right: 1px solid #ece9f0` | 页面 scoped |
| `.search-wrap` | 100% | 透明 | `text-align: center; input { width: 90% }` | 页面 scoped |
| `.content-right` | `calc(100% - 230px)` | 继承父容器 | `padding: 15px 15px; box-sizing: border-box` | 页面 scoped + `index.scss` 全局宽度 |
| `.search-div` | 100% | 透明 | `display: flex; justify-content: space-between; height: 32px` | 页面 scoped |
| `.card-div` / `.list-div` | 100% | 透明 | `height: calc(100% - 32px); overflow-y: auto` | 页面 scoped |
| `.pagination` | — | 透明 | `height: 32px; margin-top: 6px` | 页面 scoped |

**注意事项：**
- 全局 `src/styles/index.scss` 定义 `.content-right { width: calc(100% - 230px); overflow: auto; padding: 0 10px; background-color: #fff }`，页面 scoped 中的 `padding: 15px 15px` 会覆盖（Vue 3 scoped 优先级更高）。
- 搜索栏使用 `.search-div`（flex 自定），而非全局 `.hand-box` 工具类。
- `.content-right > div` 锁定 `height: 100%; overflow-y: auto` 确保滚动容器。

**标准页面模板：**
```html
<div class="warehouse-content">
  <div class="content-left">
    <div class="search-wrap">
      <el-input v-model="filterText" placeholder="搜索" size="small" class="search-input" />
    </div>
    <el-tree class="filter-tree" :data="treeData" :props="defaultProps" @node-click="handleNodeClick" />
  </div>
  <div class="content-right">
    <div class="search-div">
      <div class="search-groups">
        <el-input v-model="queryKey" placeholder="名称" size="small" />…
        <el-button plain size="small" @click="handleSearch">搜索</el-button>
      </div>
      <div class="btn-groups">
        <el-button plain size="small" @click="handleAdd">新增</el-button>
      </div>
    </div>
    <div class="card-div">
      <el-card v-for="item in listData">…</el-card>
    </div>
  </div>
</div>
```

**使用页面：**
- `dataWareHouse/dataWarehouse.vue` — 数据仓库树 + 卡片/表格视图
- `dataWareHouse/warehouseData.vue` — 数据列表
- `dataWareHouse/warehouseDataFtp.vue` — FTP 数据列表
- `dataWareHouse/warehouseDataKafka.vue` — Kafka 数据列表
- `dataWareHouse/warehouseDataRabbitmq.vue` — RabbitMQ 数据列表
- `dataWareHouse/warehouseDataRedis.vue` — Redis 数据列表

---

### 模板 B：单栏全宽布局（搜索栏 + 表格）— dataCenter 模式

```
┌──────────────────────────────────────────────────────────┐
│ .content-container (padding:15px, bg:#fff, w/h:100%)      │
│ ┌──────────────────────────────────────────────────────┐ │
│ │ .hand-box (global: flex, space-between, align-center) │ │
│ │   .search-groups (global: flex row)                  │ │
│ │   .btn-groups                                        │ │
│ ├──────────────────────────────────────────────────────┤ │
│ │ .table-list (或 .my-table、baseTable)                  │ │
│ └──────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
```

| 区域 | 背景 | 关键样式 | 定义位置 |
|------|------|----------|----------|
| `.content-container` | `#fff` | `padding: 15px; width: 100%; height: 100%` | 页面 scoped |
| `.hand-box` | 透明 | 全局：`display: flex; justify-content: space-between; align-items: center` | `src/styles/index.scss` |
| `.search-groups` | 透明 | 全局：`display: flex; & > div { margin-right: 10px }` | `src/styles/index.scss` |
| `.btn-groups` | 透明 | 页面 scoped 中自定义按钮样式 | 页面 scoped |

**注意事项：**
- `.hand-box` 和 `.search-groups` 是全局工具类（`src/styles/index.scss`），页面**不应重定义**它们的 display/flex 属性。
- 按钮图标用 `<el-icon><Xxx /></el-icon>` 内嵌，无需 `markRaw`。仅动态切换图标时用 `:icon` prop。
- 这是 CRUD 管理列表页的标准模式，没有左侧导航。

**标准页面模板：**
```html
<div class="content-container">
  <div class="hand-box mb-m">
    <div class="search-groups">
      <el-input v-model="searchForm.name" placeholder="名称" size="small" style="width: 180px" />
      <el-date-picker style="width: 356px" v-model="searchForm.time" type="datetimerange" size="small" />
      <el-button plain size="small" @click="handleSearch"><el-icon><Search /></el-icon>搜索</el-button>
    </div>
    <div class="btn-groups">
      <el-button plain size="small" @click="handleAdd">新增</el-button>
    </div>
  </div>
  <div class="table-list">
    <df-base-table :columns="columns" :data="tableList" />
  </div>
</div>
```

**使用页面：**
- `dataWareHouse/dataCenter.vue` — 数据中心管理（搜索 + 表格 + 弹框）
- 后续同类 CRUD 管理页面推荐采用此模式

---


### 搜索栏布局规范

使用全局工具类 `hand-box` + `search-groups` + `btn-groups` 三件套实现左右分栏：

```html
<div class="hand-box mb-m">
  <div class="search-groups">
    <el-input v-model="searchForm.name" placeholder="名称" size="small" style="width: 180px" />
    <el-date-picker style="width: 356px" v-model="searchForm.dataTime" type="datetimerange" size="small" />
    <el-button plain size="small" @click="handleSearch"><el-icon><Search /></el-icon>搜索</el-button>
  </div>
  <div class="btn-groups">
    <el-button plain size="small" @click="openAdd">
      <el-icon><CirclePlus /></el-icon> 新增
    </el-button>
  </div>
</div>
```

**全局定义（`src/styles/index.scss`）：**
- `.hand-box` — `display: flex; flex-direction: row; justify-content: space-between; align-items: center`
- `.search-groups` — `display: flex; & > div { margin-right: 10px }`
- `.btn-groups` — 页面 scoped 中自定义按钮样式

**要点：**
- 输入框用 `style="width: 180px"` 内联控制
- 搜索按钮用 `plain` 而非 `type="primary"`
- 日期范围选择器固定 `width: 356px`

---

### 数据仓库树结构（content-left + content-right）

| 区域 | 选择器 | 说明 |
|------|--------|------|
| 左侧树 | `.content-left` | 宽度 230px，背景 #fcfbfd，右侧 border |
| 右侧内容 | `.content-right` | 背景 #fff，padding: 15px 20px |

左侧树搜索框：

```html
<div class="search-wrap">
  <el-input v-model="filterText" placeholder="搜索" size="small" :prefix-icon="ElIconSearch" />
</div>
```

树组件：

```html
<el-tree class="custom-tree" :data="treeData" :props="defaultProps" @node-click="handleNodeClick" />
```

定义在 `src/styles/items/el-tree.scss`，包含节点高度、选中/悬停背景色等统一样式。

---

## 相关笔记

- [[Frontend Patterns]] — 编码模式
- [[UI Standards]] — 样式规范
- [[Datawarehouse Module]] — 数据仓库模块详解

## AppMain 规范

`AppMain` 是业务页面之外的外层底色和留白层，不是页面本体。

- 背景色使用偏深的暗灰色。
- 保留内边距，让业务页面四周露出暗色空间。
- 业务页面根容器保持白色，页面内容不要把外层背景铺满。

当前项目标准：

- `AppMain` 背景色：`#e7e7f1`
- `AppMain` 内边距：`8px`
- 页面级内容容器背景色：`#fff`
