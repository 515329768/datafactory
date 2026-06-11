# 设计规范 → 代码映射参考

> 来源：`设计规范20221212修改稿.pdf`（32 页）
> 用途：设计规范 → Element Plus + SCSS 代码实现的桥接文档。
> 与 [[UI Standards]] 互补：本文件从**设计侧**出发映射到代码，
> UI Standards 从**控件侧**出发强制用法。

---

## 1. 文字字号（Spec p3）

### Spec

| 字号 | 字体 | 行高 | 使用场景 |
|------|------|------|---------|
| 32px | 微软雅黑 / DIN Pro | 34px | 突出显示的数字 |
| 20px | 微软雅黑 / DIN Pro | 32px | 文章标题 |
| 16px | 微软雅黑 | 24px | 一级标题 |
| 14px | 微软雅黑 | 22px | 正文/表单字段/二级标题 |
| 12px | 微软雅黑 | 20px | 表格内文字/文字按钮/辅助提示 |

### 代码映射

| 场景 | font-size | font-family | 定义位置 |
|------|-----------|-------------|---------|
| 页面标题 `.header-title` | 16px | — | `index.scss` |
| 弹框/区块标题 `.modelTitle` | 14px、bold | — | `index.scss` |
| 弹框标题 `.el-dialog__title` | 14px | — | `items/el-dialog.scss` |
| 表格表头/数据 | 14px | — | `items/customTable.scss` |
| 表格小号 `.customTableClass` | 12px | — | `items/customTable.scss` |
| 按钮 | 14px | — | `element-variables.scss` `--el-button-font-size-small: 14px` |
| 树节点（一级） | 14px | — | `items/el-tree.scss` |
| 树节点（三级） | 12px | — | `items/el-tree.scss`（参考 Spec p24） |

> **注意**：项目不使用 DIN Pro 数字字体，数字随中文使用微软雅黑。

---

## 2. 色彩体系（Spec p4）

### Spec 定义

```
品牌色     #00c2de   主色调/链接色/表单选中色
Hover      #32cde4   鼠标悬浮
Press      #00b8d3   按钮按下
线框色     #c3c8d3   线条分割/表单线框/按钮线框

成功色     #00de7d
成功 Hover #32e496
成功 Press #00cc73

警告色     #f2ab46
警告 Hover #f2b55e
警告 Press #d9993f

错误色     #FF5959   错误提示/必填选项
错误 Hover #f58989
错误 Press #fa6b6b

文字色系
标题/强调  #141736   一级标题/强调文字
重要文字   #333333   列表表头/按钮
正文       #595959   正文内容
二级信息   #818590   辅助提示
占位符     #c0c4cc   表单占位/文字按钮不可用

背景色系
主内容区   #ebeef7
线框底色   #efeff3   斑马线/模块背景
弹框 header #f3f5f7
弹框 body  #ffffff
搜索栏 bg  #f0f0f0
```

### 代码映射

| Spec 色值 | CSS/SCSS 变量 | 定义文件 |
|-----------|--------------|---------|
| `#00c2de` | `--el-color-primary` / `$mainColor` | `element-variables.scss` / `variables.scss` |
| `#32cde4` | `--el-color-primary-light-3` | `element-variables.scss` |
| `#00b8d3` | `--el-color-primary-dark-2` | `element-variables.scss` |
| `#c3c8d3` | `--el-border-color`（el-plus 默认覆盖） | — |
| `#FF5959` | `--el-color-danger`（el-plus 默认） | — |
| `#00de7d` | `--el-color-success`（el-plus 默认） | — |
| `#f2ab46` | `--el-color-warning`（el-plus 默认） | — |
| `#333` | `--el-table-header-text-color` | `element-variables.scss` |
| `#484848` | `--el-table-text-color` | `element-variables.scss` |
| `#edf4f7` | `--el-table-header-bg-color` | `element-variables.scss` |
| `#595959` | 表单 label `.el-form-item__label` | `items/el-form.scss` |
| `#1f2d3d` | `--el-menu-bg-color`（侧边栏） | `element-variables.scss` |

> **色值偏离记录**：Spec 表格文字色 `#595959`，代码中 border 表格沿用此值；
> CSS 变量 `--el-table-text-color` 为 `#484848`（略亮），用于带斑马纹表格。
> 表头背景 Spec 未明确指定，代码实为 `#edf4f7`（非 `#efeff3`）。

---

## 3. 栅格与间距（Spec p5-6）

### Spec

- 设计尺寸：**1440×900**
- 网格：**4 列网格布局**
- 安全边距：**20px**（两侧）
- 卡片间距：**10px**
- 最小原子：**4px**
- 常用间距：**8px / 12px / 20px / 32px**

### 代码映射

| 概念 | 代码实现 | 位置 |
|------|----------|------|
| 4px 原子 | 所有间距基于 4 的倍数 | 全局约定 |
| 8px spacing | `padding: 8px`（工具类） | `index.scss` |
| 12px spacing | 表单上下间距 `18px`（≈ 4.5×4） | `items/el-form.scss` |
| 20px safe margin | 页面 `padding: 0 20px` | 常见模式 |
| 10px gutter | `ml-s`/`mr-s` 5px / `.my-icon + .my-icon { margin-left: 10px }` | `index.scss` / `items/customTable.scss` |
| 4 列网格 | CSS Grid 具体实现视页面定，spec 只作比例参考 | — |

### 布局速查

| 区域 | 宽度 | 文件 |
|------|------|------|
| 侧边导航（展开） | 220px | `variables.scss` `$sideBarWidth` |
| 侧边导航（收起） | 50px | spec p5 左侧导航宽度 |
| 顶部导航栏 | 100% × 60px | `variables.scss` `$topBarHeight` |
| 内容区 | `calc(100vh - 60px)` | `variables.scss` `$contentHeight` |

---

## 4. 导航（Spec p7 / p24）

### 顶部导航（p7）

| Spec | 代码 |
|------|------|
| 高度 60px | `$topBarHeight: 60px`，`src/styles/topbar.scss` |
| 文字 14px | 默认继承 |
| 右侧消息/用户信息 | 在用户头像处展开操作 |
| 退出二次确认 | `el-message-box` confirm |

### 侧边导航（p24）

| Spec | 代码 |
|------|------|
| 宽度 170-220px | `$sideBarWidth: 220px`，`src/styles/sidebar.scss` |
| 菜单项高度 40px | `el-menu-item` 默认高度 56px → 侧边栏内部覆盖 |
| 一级选中：`#41485b` | `$menuBg: #333743`，选中 `$leftmenuBg: #41485b` |
| 二级选中：`#157c8f` | `--el-menu-hover-bg-color: #157c8f` |
| 三级字号 12px | 通过 el-menu submenu 层级 CSS 控制 |
| 滚动条 8px width，`#c8cddd` | `sidebar.scss` |

> **注意**：Spec p24 标注二级字号 14px、三级字号 12px，代码通过 el-menu 层级继承未显式区分，后续可按 spec 对齐。

---

## 5. 按钮（Spec p8-9）

### Spec 尺寸

| 规格 | 高度 | 宽度 | 字号/圆角 | 使用场景 |
|------|------|------|-----------|---------|
| Large | 34px | 84px（起） | 14px / 4px | 页面级/弹窗按钮 |
| Default | 32px | 80px（起） | 14px / 4px | 模块级按钮 |
| Small | 28px | — | 14px / 4px | 表格内/模块内部按钮 |

### 代码映射

| 按钮规格 | Element Plus | 自定义覆盖 |
|----------|-------------|-----------|
| Large | `size="large"` | — |
| Default | 无 size | `padding: 8px 10px; min-width: 84px`（`items/el-button.scss`） |
| Small | `size="small"` | `height: 32px`（对应 spec Default 高度） |

> **注意**：代码中 `size="small"` 按钮高度实际为 32px（spec Default 规格），
> 此为设计意图（模块级按钮在表格内最常见，选 32px 为平衡）。

### 按钮状态色（Spec p4 / p8-9）

| 状态 | Primary | Danger | Success | Warning |
|------|---------|--------|---------|---------|
| 可用 | `#00c2de` | `#FF5959` | `#00de7d` | `#f2ab46` |
| Hover | `#32cde4` | `#f58989` | `#32e496` | `#f2b55e` |
| Press | `#00b8d3` | `#fa6b6b` | `#00cc73` | `#d9993f` |
| 禁用 | 可用态 → 30% opacity | 同左 | 同左 | 同左 |

禁用态已全局覆盖：`opacity: 0.3`（操作栏图标）→ 见 `items/el-button.scss`。

### 文字/图标按钮（p8）

```html
<el-button text>查看</el-button>
<el-button :icon="Delete" circle />
```

组合使用场景：表格内操作列，图标过多时保留 3 个，其余放"更多"（p10）。

---

## 6. 标签页 Tabs（Spec p11）

### 一级 Tab

| Spec | 代码 |
|------|------|
| 高度 30px | `items/el-tabs.scss` |
| 默认宽度 120px | 未锁定，自适应 |
| 字号 14px | 默认 |
| 线框色 `#cccccc` | `--el-border-color` |
| 选中下划线 2px `#06c3df` | 接近 `$mainColor #00c2de` |

### 二级 Tab（含下划线）

| Spec | 代码 |
|------|------|
| 下划线 2px `#06c3df`（≈ `#00c2de`） | `items/el-tabs.scss` `.el-tabs__active-bar` |
| 字号 14px | 默认 |
| 选中色 `#06c3df` | `--el-color-primary` |

---

## 7. 表格（Spec p12-14）

### 线框式表格（推荐，p12）

| Spec | 代码 |
|------|------|
| 行高 36px | `items/customTable.scss` `.my-table` |
| 表头字 14px `#333` bold | `--el-table-header-text-color: #333` |
| 数据字 14px `#595959` | `--el-table-text-color: #484848`（已对齐） |
| 边框色 `#c3c8d3` | `--el-border-color`（近 `#dcdfe6`） |
| 表头背景 `#efeff3` | `--el-table-header-bg-color: #edf4f7` |
| 文本左对齐 / 数值右对齐 | Element Plus 默认 |
| 选择列（勾选框） | 内置 `type="selection"` |

### 斑马纹表格（p13）

| Spec | 代码 |
|------|------|
| 斑马纹底色 `#efeff3` | `--el-table-row-hover-bg-color` + `stripe` |
| 条纹行背景 `#f5f5f7` | 未单独覆盖，使用 el-plus stripe 默认 |
| 行高 36px | 同上 |

### 特殊表格类

| 类名 | 行高 | 字号 | 定义文件 |
|------|------|------|---------|
| `.my-table` | 36px | 14px | `items/customTable.scss` |
| `.customTableClass` | 28px | 12px | `items/customTable.scss` |
| `.multiple-table` | — | — | `items/customTable.scss` |

---

## 8. 表单（Spec p15-16）

### 输入框

| Spec | 代码 |
|------|------|
| 高度 32px | Element Plus default `--el-input-height: 32px` |
| 圆角 4px | `--el-input-border-radius` |
| 文字 14px | 默认 |
| 输入框距标签文字 10px | `el-form-item` label padding |
| 上下框间距 12px | **代码为 `18px`**（`items/el-form.scss` `margin-bottom: 18px`） |
| 文字右对齐 | `label-position="right"` 或 `label-width` 控制 |

### label 宽度

| 场景 | Spec | 代码 |
|------|------|------|
| 普通表单 | 文字右对齐，节省垂直空间 | `label-width: auto`（推荐） |
| 弹框内表单 | 按最长字段 | `label-width: 140px`（全局 `items/el-form.scss`） |

### 多级下拉（p16）

支持作业名称模糊检索 + 三级级联选择，使用 Element Plus `el-cascader` 组件，
样式在 `items/el-cascader.scss` 中定义。

---

## 9. 搜索栏（Spec p23）

| Spec | 代码 |
|------|------|
| 背景 `#f0f0f0` | `index.scss` `.hand-box` 或内联样式 |
| 字体 `#818590` | 工具类 `.color2` 或 scoped 样式 |
| 字号 14px | 默认 |
| 边框 `#c3c8d3` | `--el-border-color` |
| 高度 32px | `el-input--small` 32px |

**推荐布局模板**：

```html
<div class="hand-box">
  <div class="search-groups">
    <el-input size="small" placeholder="搜索..." clearable />
    <el-button size="small" type="primary"><el-icon><Search /></el-icon></el-button>
  </div>
  <div class="btn-groups">
    <el-button size="small" type="primary">新增</el-button>
  </div>
</div>
```

---

## 10. 弹框 / 对话框（Spec p26-28）

### 标准弹框

| Spec | 代码 |
|------|------|
| header 高度 40px | `items/el-dialog.scss` `.el-dialog__header { height: 40px }` |
| header 背景 `#f3f5f7` | `items/el-dialog.scss` |
| header 下边框 `#e9e9ee` | `items/el-dialog.scss` |
| 标题字号 14px | `items/el-dialog.scss` |
| 关闭按钮高度对位 header | `items/el-dialog.scss` |
| body 背景 `#ffffff` | 默认 |
| 按钮区域 | footer 模板 |

### 弹框变体

| class | header 高度 | 适用场景 | 定义文件 |
|-------|-------------|---------|---------|
| 默认（无 class） | 40px | 简单弹框 | `items/el-dialog.scss` |
| `.small-custom-dialog` | 50px | 表单弹框（700px 宽） | `items/el-dialog.scss` |
| `.detail-dialog` | 50px | 详情/编辑弹框 | 页面非 scoped 定义 |

### 二次确认 / 提示弹框（p27-28）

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

## 11. 树形控件（Spec p24）

| Spec | 代码 |
|------|------|
| 节点高度 36px | `items/el-tree.scss` `.custom-tree .el-tree-node__content { height: 36px }` |
| 选中背景 `#f1f1fb` | `items/el-tree.scss` |
| 选中字号色 `#818590` | `items/el-tree.scss` |
| 展开图标右侧 15px | `items/el-tree.scss` |
| 滚动 overflow: scroll | `items/el-tree.scss` |
| 搜索框 + 树组合 | 参考 `dataWarehouse.vue` |

---

## 12. 分页（Spec p25）

| Spec | 代码 |
|------|------|
| 总数左侧、页码右侧 | `items/el-pagination.scss` + 页面 `justify-content: flex-end` |
| 完整分页器 | `layout="total, sizes, prev, pager, next, jumper"` |
| 简洁分页器 | 空间受限时使用 |
| 颜色交互 | Element Plus 默认（--el-color-primary） |

---

## 13. 其他控件

### 面包屑（p20）

| Spec | 代码 |
|------|------|
| 分隔符色 `#595959` | Element Plus 默认 |
| 选中项色 `#06c3df`（≈ `#00c2de`） | `--el-color-primary` |

### 通知提醒（p19）

| Spec | 代码 |
|------|------|
| 右上角悬浮 | `$notify({ position: 'top-right' })` |
| 气泡确认 | `el-popconfirm` |

### 图标操作栏（p10）

图标操作栏使用 `.my-icon` 类，全局定义 `items/customTable.scss`：

| 状态 | 规格 |
|------|------|
| 可用 | `color: #333; cursor: pointer; hover → #00c2de` |
| 禁用 | `opacity: 0.3; cursor: not-allowed` |

---

## 14. Spec 与代码差异记录

| # | Spec 值 | 代码值 | 文件 | 备注 |
|---|---------|--------|------|------|
| 1 | 表头背景 `#efeff3` | `#edf4f7` | `element-variables.scss` | 不同但同色系 |
| 2 | 表格数据文字 `#595959` | `#484848`（CSS var） | `element-variables.scss` | 略亮于 spec |
| 3 | 表单上下间距 12px | `margin-bottom: 18px` | `items/el-form.scss` | 更宽松 |
| 4 | 搜索栏背景 `#f0f0f0` | 未全局锁定 | — | 页面 scoped 自行定义 |
| 5 | 树三级字号 12px | 未显式区分 | — | 后续按 spec 对齐 |
| 6 | Large 按钮 34px | 代码 `size="large"` 使用 el-plus 默认 | — | 未特殊覆盖 |
| 7 | 数字字体 DIN Pro | 未引入 | — | 随中文使用微软雅黑 |

---

## 15. 参考文件

| 文件 | 覆盖内容 |
|------|---------|
| `src/styles/element-variables.scss` | Element Plus CSS 变量（主色/按钮/表格） |
| `src/styles/variables.scss` | SCSS 变量（侧边栏/导航高度） |
| `src/styles/index.scss` | 全局入口 + 工具类 + 布局容器 |
| `src/styles/items/el-button.scss` | 按钮样式覆盖 |
| `src/styles/items/el-dialog.scss` | 弹框样式覆盖 |
| `src/styles/items/el-form.scss` | 表单样式覆盖 |
| `src/styles/items/customTable.scss` | 表格样式覆盖 |
| `src/styles/items/el-tree.scss` | 树组件样式覆盖 |
| `src/styles/items/el-tabs.scss` | 标签页样式覆盖 |
| `src/styles/items/el-pagination.scss` | 分页样式覆盖 |
| `src/styles/items/el-cascader.scss` | 级联选择器样式覆盖 |
| `src/styles/sidebar.scss` | 侧边导航样式 |
| `src/styles/topbar.scss` | 顶部导航样式 |

---

## 相关笔记

- [[UI Standards]] — 控件级强制规范（本文的互补文档）
- [[Frontend Patterns]] — 开发模式
- [[Layout Framework]] — 主框架布局
