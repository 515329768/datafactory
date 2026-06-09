# 主框架布局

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

### 内容区双栏布局（content-left-inner + content-right-inner）

```
┌──────────────┬──────────────────────────────────────────────────┐
│  content-left│  content-right                                    │
│  （padding:6）│  （padding:6）                                     │
│  ┌───────────┐│  ┌──────────────────────────────────────────────┐│
│  │ left-inner││  │ right-inner（#fff 白底，border-radius:6）      ││
│  │ #fff      ││  │  ┌──────────────────────────────────────────┐││
│  │ border-r:6││  │  │  hand-box                                │││
│  │ padding-t ││  │  │  search-groups + btn-groups              │││
│  │ :15       ││  │  ├──────────────────────────────────────────┤││
│  │           ││  │  │  卡片列表 / 表格 / 详情                    │││
│  │ <el-tree> ││  │  │  padding: 15px 20px                      │││
│  │           ││  │  └──────────────────────────────────────────┘││
│  └───────────┘│  └──────────────────────────────────────────────┘│
│  border-right │                                                    │
│  1px #ece9f0  │                                                    │
└──────────────┴──────────────────────────────────────────────────┘
           ↑ AppMain 底色 #F5F5F5 透出在 6px padding 间隙中 ↑
```

| 区域 | 宽度 | 背景 | 内距/辅助 | 定义位置 |
|------|------|------|-----------|----------|
| `AppMain` | 100% | `#F5F5F5` | — | `AppMain.vue` |
| `.content-left` | 230px | 透明（继承 AppMain） | `padding: 6px`，`border-right: 1px #ece9f0` | 页面 scoped |
| `.content-left-inner` | 100% | `#fff` | `border-radius: 6px`，`padding-top: 15px` | 页面 scoped |
| `.content-right` | `calc(100% - 230px)` | 透明（继承 AppMain） | `padding: 6px`，全局 `index.scss` 锁 width/overflow | `index.scss` + 页面 scoped |
| `.content-right-inner` | 100% | `#fff` | `border-radius: 6px`，`padding: 15px 20px`，`box-sizing: border-box` | 页面 scoped |

**适用场景：** 左侧树导航 + 右侧列表/详情的页面。

**设计原则：** 三层背景形成视觉层次—— `AppMain #F5F5F5` → `content-left/right` 透明的 6px 间隙透出底色 → `-inner` 白色圆角卡片 `#fff`。`.content-right` 的 `width`、`overflow` 由全局样式（`index.scss`）锁定，页面 scoped 仅追加 `padding`、`box-sizing`；`background-color` 不应在三层中重复定义。

**标准页面模板：**
```html
<div class="warehouse-content">
  <div class="content-left">
    <div class="content-left-inner">
      <div class="search-wrap">…</div>
      <el-tree … />
    </div>
  </div>
  <div class="content-right">
    <div class="content-right-inner">
      <div class="hand-box">…</div>
      <div class="card-div">…</div>
    </div>
  </div>
</div>
```

**使用页面：**
- `dataWareHouse/datawarehouse.vue` — 数据仓库树 + 卡片/表格视图
- `dataWareHouse/warehouseData*.vue` — 数据列表详情
- `dataStandardManager/synlteElementManage/index.vue` — 同步元素管理
- `dataStandardManager/resourceTagManage/index.vue` — 资源标签管理
- `dataGovernance/` 下多个监控页面
