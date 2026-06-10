# 数据仓库模块

> 模块路径：`src/views/page/dataWareHouse/`  
> 涵盖数据中心管理、数据仓库浏览、仓库详情、数据列表、新增/编辑仓库弹框。

---

## 页面地图

```
dataCenter.vue ─── 数据中心管理
  │                 单栏全宽：搜索栏 + 表格 + CRUD 弹框
  │
  └─(点击名称跳转)─→ dataWarehouse.vue ─── 数据仓库浏览
                      双栏：左侧树导航 + 右侧卡片/表格切换 + 新增/编辑弹框
                      │
                      └─(点击卡片或树节点)─→ warehouseInfo.vue ─── 仓库详情容器
                                              Tab按钮切换：仓库概况 / 数据列表
                                              │
                                              ├─[仓库概况]─→ warehouseSurvey.vue
                                              │               双栏详情：左信息 + 右统计
                                              │
                                              └─[数据列表]─→ 按类型分发：
                                                              warehouseData.vue       (通用)
                                                              warehouseDataFtp.vue    (FTP)
                                                              warehouseDataKafka.vue  (Kafka)
                                                              warehouseDataRedis.vue  (Redis)
                                                              warehouseDataRabbitmq.vue(RabbitMQ)
```

**弹框链（dataWarehouse.vue 内嵌）：**
```
新增按钮 → el-dialog
  ├─ warehouseType（步骤1：选择仓库类型）
  └─ warehouseDetail（步骤2：填写连接信息表单）
```

---

## 1. dataCenter — 数据中心管理

**职责：** 数据中心 CRUD 管理列表页。

**布局：** 单栏全宽 — `content-container` 模式

```
┌────────────────────────────────────────────────────┐
│ .content-container (padding:15px, bg:#fff)          │
│ ┌──────────────────────────────────────────────────┐│
│ │ .hand-box 全局工具类                             ││
│ │   .search-groups: [名称输入] [日期范围] [搜索]   ││
│ │   .btn-groups:   [新增]                          ││
│ ├──────────────────────────────────────────────────┤│
│ │ baseTable（frontPagination, columns含名称/位置/说明/仓库数目/时间）││
│ └──────────────────────────────────────────────────┘│
│ el-dialog .small-custom-dialog (500px)              │
│   表单: 数据中心名称 / 位置 / 说明                  │
└────────────────────────────────────────────────────┘
```

**数据流：**
- `getDataCenterList` → 全量返回，前端分页（`frontPagination:true`）
- 表格列过滤项（centerLevel/userName）从数据中 `new Set(...)` 动态生成
- 点击名称 → `router.push` 到 `dataWareHouses`（携带 centerId/centerName）

**权限：** `operateAuth['数据仓库']` → 新增/编辑/删除/查询

---

## 2. dataWarehouse — 数据仓库浏览

**职责：** 左侧树导航 + 右侧卡片/表格双视图，仓库 CRUD 入口。

**布局：** 双栏 — `warehouse-content` 模式

```
┌─────────────────────┬─────────────────────────────────┐
│ .content-left       │ .content-right                   │
│ w:230px, padding:   │ flex:1, padding:15px 15px        │
│   15px 5px          │ ┌───────────────────────────────┐│
│ border-right:       │ │ .hand-box（全局工具类）        ││
│   #E6EAEE           │ │   search-groups: [日期] [输入] ││
│ ┌─────────────────┐ │ │                 [搜索]         ││
│ │ .search-wrap    │ │ │   btn-groups: [新增] [切换视图]││
│ │   el-input 搜索 │ │ ├───────────────────────────────┤│
│ ├─────────────────┤ │ │ 卡片: .warehouse-box           ││
│ │ el-tree         │ │ │   el-row > el-col(span=6)      ││
│ │ 3级: 数据中心   │ │ │   每卡片: 图片 + 名称 + 所属   ││
│ │   → 类型分组    │ │ │ 或 表格: .list-div > baseTable││
│ │   → 仓库节点    │ │ ├───────────────────────────────┤│
│ │ 连通状态icon    │ │ │ .pagination 分页               ││
│ └─────────────────┘ │ └───────────────────────────────┘│
│                     │ 或: WarehouseInfo（点击后切换详情）│
└─────────────────────┴─────────────────────────────────┘
```

**状态管理：**
- `showType`: `'card'` / `'list'` 切换视图
- `infoVisible`: 是否显示仓库详情子页面
- 树节点展开/折叠记忆（`expandedList`）
- 树搜索过滤（`filterNode` 方法 + `inputValSearch` watcher）

**视图切换逻辑：**
- `infoVisible = false` → 显示卡片/表格列表
- `infoVisible = true` → 显示 `<WarehouseInfo>` 组件

**弹框：** `.detail-dialog` (600px)，两步骤：
1. `warehouseType` — 选择数据仓库类型
2. `warehouseDetail` — form-create 动态表单填写连接信息

---

## 3. warehouseInfo — 仓库详情容器

**职责：** Tab 切换外壳，按仓库类型分发数据列表组件。

**布局：** Tab 按钮栏 + 条件渲染

```
┌────────────────────────────────────────────────────┐
│ .warehouse-info                                     │
│ ┌──────────────────────────────────────────────────┐│
│ │ .tab-div                                          ││
│ │ [仓库概况] [数据列表]                       [返回]││
│ └──────────────────────────────────────────────────┘│
│ ┌──────────────────────────────────────────────────┐│
│ │ .info-div                                         ││
│ │   v-if=isSurvey → WarehouseSurvey（仓库概况）    ││
│ │   v-else → 按 classify 分发:                     ││
│ │     文本类 → WarehouseDataFtp                    ││
│ │     队列类 → WarehouseDataKafka / Redis /         ││
│ │              WarehouseDataRabbitmq                ││
│ │     默认   → WarehouseData                       ││
│ └──────────────────────────────────────────────────┘│
└────────────────────────────────────────────────────┘
```

**Props 透传：** 通过 `v-bind="$attrs"` 将 `resourceId/resourceType/version/isLocal/classify` 向下传递。

**事件转发：** `@editDataResource` / `@refreshResourceTree` 转给父组件。

---

## 4. warehouseSurvey — 仓库概况

**职责：** 展示仓库连接信息 + 数据统计 + 容量占用。

**布局：** 顶部操作栏 + 左右双栏

```
┌──────────────────────────────────────────────────────────────┐
│ .warehouse-survey                                             │
│ ┌────────────────────────────────────────────────────────────┐│
│ │ .tab-div (text-align:right)                               ││
│ │                                [编辑] [同步]               ││
│ └────────────────────────────────────────────────────────────┘│
│ ┌────────────────────────────────────────────────────────────┐│
│ │ .info-wrapper (overflow-y:auto)                            ││
│ │ ┌─────────────────────────────────────────────────────────┐││
│ │ │ .info-div (display:flex row)                            │││
│ │ │                                                         │││
│ │ │ ┌────────────────────┬─────────────────────────────────┐│││
│ │ │ │ .info-left (40%)   │ .info-right (60%)               │││
│ │ │ │ border-right:      │ ┌──────────────────────────────┐│││
│ │ │ │   #E6EAEE          │ │ .info-chart (flex, h:240px)  ││││
│ │ │ │ padding:0 36px     │ │ ┌────────────┬──────────────┐││││
│ │ │ │                    │ │ │statistics-  │statistics-   │││││
│ │ │ │ 托管标识            │ │ │content(58%)│chart(205px)  │││││
│ │ │ │ 仓库类型            │ │ │  数据总数   │3×柱状进度条  │││││
│ │ │ │ 仓库名称            │ │ │  探查数据   │ [探查]       │││││
│ │ │ │ 数据中心            │ │ │  对标资源   │ [对标]       │││││
│ │ │ │ 管理单位            │ │ │  注册资源   │ [注册]       │││││
│ │ │ │                    │ │ └────────────┴──────────────┘││││
│ │ │ │ 连通状态 (条件渲染) │ ├──────────────────────────────┤│││
│ │ │ │   ○ 异常 [测试]     │ │ .info-box (flex)             ││││
│ │ │ │                    │ │ ┌────────────┬──────────────┐││││
│ │ │ │ 动态连接信息字段    │ │ │storage-box │water-ball    │││││
│ │ │ │   host / port       │ │ │(58%)       │box(42%)      │││││
│ │ │ │   username / pass   │ │ │容量 X TB   │[水球图]      │││││
│ │ │ │   （formCreateRule  │ │ │存储 X TB   │170×170px    │││││
│ │ │ │    动态渲染）       │ │ │占用率 X%   │              │││││
│ │ │ │                    │ │ └────────────┴──────────────┘││││
│ │ │ │ 仓库描述            │ └──────────────────────────────┘│││
│ │ │ └────────────────────┴─────────────────────────────────┘│││
│ │ └─────────────────────────────────────────────────────────┘││
│ └────────────────────────────────────────────────────────────┘│
└──────────────────────────────────────────────────────────────┘
```

### 关键尺寸

| 元素 | 值 | 说明 |
|------|-----|------|
| `.info-left` | `width:40%` | 连接信息区 |
| `.info-right` | `width:60%` | 统计图+容量区 |
| `.info-label` (左栏) | `width:120px` | 标签固定宽 |
| `.info-label` (右栏) | `width:84px` + `text-align-last:justify` | 两端对齐 |
| `.info-chart` | `height:240px` | 图表区高度 |
| `.chart-item .item-outside` | `35px × 160px` | 柱状进度条轨道 |
| `.water-ball` | `170px × 170px` | 水球图，绝对居中 |
| `.el-row` | `margin-bottom:20px` | 行间距 |

### 连通状态渲染规则

| formInfo.status | 显示 | 图标 |
|-----------------|------|------|
| 0 | 无（默认） | `<el-icon-loading />`（旋转中） |
| 1 | 正常 | `<i class="el-icon-status-normal">`（CSS 背景图：绿色对勾） |
| 2 | 异常 | `<i class="el-icon-status-abnormal">`（CSS 背景图：红色叉号） |

> 当前代码三个图标同时渲染在 DOM 中（未按 status 条件控制），属于遗留问题。

### 数据流

1. `mounted` → `getResourcePluginConfigJson(type)` — 获取仓库类型对应的配置表单 schema
2. 配置回调中调 `getResourceById` + `getResourceOverview` 获取详情和统计
3. `$emit('getProjects', info)` 向父组件传递项目列表（用于数据列表页下拉选项）
4. 编辑/同步/测试 → `$emit` 事件到 `warehouseInfo` → 再向上冒泡

### 已知问题

- [ ] 连通状态三个 icon 同时渲染，应改为 `v-if` 条件显示
- [ ] `<el-icon><el-icon-loading /></el-icon>` 双层嵌套
- [ ] `.handle-btn` CSS 定义无对应模板引用（死代码）
- [ ] `.info-div > div { float: left }` + `.clearfix` 组合，应改为 flex
- [ ] 分割线颜色 `#dcdef3` 与项目边框体系 `#E6EAEE` 不一致

---

## 5. warehouseDetail — 新增/编辑仓库表单

**职责：** form-create 动态表单 + 测试连通性。

**布局：** 弹框内表单

```
el-dialog .detail-dialog (600px × 620px)
├─ el-form（隐藏字段: resId/creater/gmtModified/status）
├─ form-create 动态表单（$refs.createdForm）
└─ 附加 form-create 表单（$refs.additionalForm，条件渲染）
```

**关键规则：**
- 校验前必须守卫：`const api = this.$refs.createdForm?.$f`（遵循项目规则 #3）
- 弹框关闭清理：`$f.clearValidateState()` + `$f.destroy()`
- 测试按钮 icon 动态切换：`null` → `ElIconLoading`

---

## 6. warehouseData / DataFtp / DataKafka / DataRedis / DataRabbitmq

**职责：** 各类型仓库的数据列表页，含多 Tab、数据结构导入、样例数据预览。

**布局：** 内容区全宽，多 Tab + 搜索 + 表格

结构相似，以 `warehouseDataFtp` 最复杂（3 个 Tab + 文件系统树 + 目录浏览），其余各有侧重。

---

## 样式规范（本模块）

| 选择器 | 定义位置 | 用途 |
|--------|---------|------|
| `.content-container` | 页面 scoped | dataCenter 全宽容器 |
| `.warehouse-content` | 页面 scoped | dataWarehouse 双栏容器 |
| `.content-left` / `.content-right` | 页面 scoped + `index.scss` | 双栏布局 |
| `.detail-dialog` | 页面非 scoped | 新增/编辑弹框（复用项目规范） |
| `.warehouse-survey` | 页面 scoped | 仓库概况容器 |
| `.warehouse-info` | 页面 scoped | 详情 Tab 容器 |
| `.customBtn` | 全局 `index.scss` | 自定义按钮样式 |
| `.my-icon` / `.cursor-not-allow` | 全局 `index.scss` | 操作图标状态 |

**icon 规则（本模块已统一）：**
- 静态图标：`<el-icon><Xxx /></el-icon>` 模板内嵌，零 markRaw
- 动态图标（仅 `testIcon`）：`:icon` prop + `ElIconLoading` 赋值

---

## 文件清单

| 文件 | 行数 | 职责 |
|------|------|------|
| `dataCenter.vue` | ~546 | 数据中心 CRUD 管理 |
| `dataWarehouse.vue` | ~1220 | 仓库浏览主页面 |
| `warehouseInfo.vue` | ~170 | 详情容器（Tab 切换 + 类型分发） |
| `warehouseSurvey.vue` | ~870 | 仓库概况（连接信息 + 统计） |
| `warehouseDetail.vue` | ~380 | 新增/编辑仓库表单 |
| `warehouseType.vue` | ~120 | 选择仓库类型 |
| `warehouseData.vue` | ~1600 | 通用数据列表 |
| `warehouseDataFtp.vue` | ~2520 | FTP 数据列表 |
| `warehouseDataKafka.vue` | ~2610 | Kafka 数据列表 |
| `warehouseDataRedis.vue` | ~2080 | Redis 数据列表 |
| `warehouseDataRabbitmq.vue` | ~2440 | RabbitMQ 数据列表 |
| `ResourceRegister.vue` | ~1350 | 资源注册 |

---

## 相关笔记

- [[Frontend Patterns]] — 搜索栏/图标/form-create 等模式
- [[UI Standards]] — 样式规范
- [[Layout Framework]] — 主框架布局
- [[Vue3 Completed Checklist]] — Vue 3 迁移记录
