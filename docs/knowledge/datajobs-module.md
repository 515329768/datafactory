# 数据作业模块

> 模块路径：`src/views/page/dataJobs/`
>
> 本文档定义数据作业一级菜单下的页面地图、页面壳子、搜索栏控件宽度、表格与分页标准。具体布局骨架以 [[Layout Standards]] 为准，控件细则以 [[Style Standards]] 为准。

---

## 页面地图

### 单栏列表页

统一采用 `content-container + hand-box + list-table + page-right`：

- `dataDefinition/index.vue`
- `dataExploration/index.vue`
- `dataIntegration/jobManagement.vue`
- `dataIntegration/jobRecycleBin.vue`
- `dataIntegration/templateManagement.vue`

### 专用布局页

只统一外层白底、留边和必要高度，不强行改成单栏列表模板：

- `dataDefinition/dataStandardDefinition.vue`
- `dataDefinition/dataTableBuilding.vue`
- `dataExploration/explorationAnalysis.vue`
- `dataIntegration/jobCanvas.vue`
- `dataIntegration/jobMonitoring.vue`
- `dataReconciliation/**`
- `problemBaseManage/**`
- `dataProcessing/dataProcessing/index.vue`

其中这几类页面要按“专用壳”处理，不要硬套列表模板：

- Tabs / 画布 / 多区块详情页：`dataStandardDefinition.vue`、`explorationAnalysis.vue`、`jobCanvas.vue`
- 报表 / 监控页：`jobMonitoring.vue`、`monitorPage/runMonitor.vue`
- 双栏详情或配置页：`dataTableBuilding.vue`、`dataReconciliation/**`
- 数据处理页：`dataProcessing/index.vue` 采用 tabs + 右侧工具栏布局，不保留独立的左上角页面标题；页面级动作按钮按当前业务顺序放在右上工具栏内，位于“公共字段”之后。

落地限制：

- 专用壳页面不要为了“统一”强行包成 `content-container + hand-box + list-table + page-right`。
- 这类页面只收外层白底、AppMain 留边、内部 flex 纵向收口和分页位置。
- 如果页内确实存在分页，也必须保持在白底内容区内部，但不要求和模板 B 的结构完全一致。
- 专用页内部如果存在“局部列表区/局部工具栏”（例如对标 tab、字段探查区），可以在卡片或白底块内部复用 `hand-box + search-groups + btn-groups + page-right`，但不把整页强行改成模板 B。

### 路由包装页

仅承载 `<router-view />`，不额外套壳：

- `dataIntegration/index.vue`
- `dataReconciliation/index.vue`
- `problemBaseManage/index.vue`

### 纯承载页 / 子组件

这些文件由上层页面控制外壳，本身不再重复定义页面壳子：

- `dataDefinition/dataProcess.vue`
- `dataReconciliation/errorData.vue`
- `dataExploration/fieldBenchmarking.vue`
- `components/**`
- `dataDefinition/components/dataItem.vue` 这类嵌入式主体也按父级页面壳收口，不再使用 `100vh` 之类的视口高度。

---

## 页面壳子标准

### 单栏列表页

推荐结构：

```html
<div class="content-container page-name">
  <div class="hand-box mb-m">
    <div class="search-groups">
      ...
    </div>
    <div class="btn-groups">
      ...
    </div>
  </div>
  <div class="list-table">
    <el-table class="table-lined" border :data="tableList" height="100%" />
  </div>
  <el-pagination class="page-right" />
</div>
```

要点：

- 页面根容器白底，不能再套一层灰底卡片。
- `.list-table` 走全局标准：`flex: 1; min-height: 0; display: flex; flex-direction: column; overflow: hidden;`，页面根类建议 `overflow: hidden`。
- `el-table` 优先使用 `height="100%"`，不要继续写 `height="calc(...)"`。
- 已有 `el-table` 页面继续使用 `el-table`，不迁移到 `df-base-table`。
- 分页必须落在白色内容区内部，右对齐显示。

### 专用布局页

要点：

- 保留原有分栏、tabs、画布或详情区内部结构。
- 只统一外层白底、AppMain 留边、分页右对齐和明显冲突的固定高度。
- 不改业务逻辑、接口、弹框内容和路由结构。
- 这类页面如果本身已经是白底独立壳子，不再强行包进 `content-container`。
- 复杂页的高度优先通过外层 `display: flex; flex-direction: column; min-height: 0;` 收口，尽量少用 `calc(100% - ...)`。

---

## 控件标准

### 搜索栏

- `hand-box` 固定高 `32px`。
- 关键字 `el-input` 默认 `180px`。
- 单选 `el-select` 默认 `140px`，短字段可收敛到 `120px`。
- 日期 / 时间范围选择器默认 `340px`。
- 搜索按钮统一使用 `type="primary"`。
- 按钮图标优先用 `<el-icon>` 包裹，不用旧的 `:icon` 写法。

### 操作按钮

- 普通操作按钮默认 `plain`。
- 新增、导入、导出、刷新、回收站之类的辅助操作也默认 `plain`，除非该按钮是页面唯一主操作。
- 批量操作入口保持和搜索栏同一视觉高度，不单独加大。

### 表格

- 使用 `el-table` 的页面继续走全局 `table-lined` 样式。
- 表格四角不需要圆弧，四边必须有边框。
- 表头背景和单元格边框按全局表格样式统一。
- 不在模板中直接堆 `calc(...)` 计算表高。

### 分页

- 统一使用 `class="page-right"`。
- 分页固定高 `40px`，放在白底内容区最右侧。
- 如果分页被挤到灰底区域，优先检查 `.list-table` 是否还被旧的 `min-height` 顶住。

---

## 落地约束

1. 优先做最小调整，只改页面壳子、控件宽度和分页位置。
2. 复杂页保留内部布局，避免把专用页面硬改成列表页。
3. 页面局部样式只做布局和业务状态，不重复定义全局控件标准。
4. 新增或修改控件宽度时，先更新本文件和 [[Style Standards]]，再改页面。
