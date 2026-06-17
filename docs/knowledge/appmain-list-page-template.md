# AppMain 列表页布局模板

> 适用场景：AppMain 区域内的「查询条件 + 表格 + 分页」管理页。
> 参考页面：`src/views/page/dataWareHouse/dataCenter.vue`。
> 目标：后续页面转换时统一容器、控件位置、上下间距和表格高度计算。

## 1. 页面层级

AppMain 自身已经提供淡紫灰背景和 8px 外边距感，业务页面只负责白色内容容器。

```
AppMain .app-main
  padding: 8px
  background: #e7e7f1
  overflow: auto
  height: calc(100% - 90px)

└── 页面根容器 .content-container
      width: 100%
      height: 100%
      padding: 15px
      background: #fff

    ├── 查询/操作区 .hand-box.mb-m
    │     display: flex
    │     justify-content: space-between
    │     align-items: center
    │     margin-bottom: 12px
    │
    ├── 表格区 .list-table
    │     width: 100%
    │
    └── 分页区
          由 baseTable 内部 el-pagination 渲染
          justify-content: flex-end
          margin: 10px 0
```

## 2. 标准尺寸

| 区域 | 建议值 | 来源/说明 |
|------|--------|-----------|
| AppMain 内边距 | `8px` | `src/views/layout/components/AppMain.vue` |
| 页面白色容器内边距 | `15px` | `dataCenter.vue` |
| 查询区底部间距 | `12px` | `.mb-m`，见 `src/styles/utilities/_spacing.scss` |
| 查询控件横向间距 | `10px` | `.search-groups > div { margin-right: 10px }` |
| 小按钮高度 | 约 `32px` | `.el-button--small { padding: 8px 10px }` |
| 普通输入框宽度 | `180px` | 数据中心页面基准 |
| 日期时间范围宽度 | `356px` | 数据中心页面基准 |
| 表格行高/表头高 | `36px` | `.table-lined`/全局表格样式 |
| 分页上下面距 | `10px 0` | `baseTable` 内部定义 |

## 3. 控件位置

### 查询/操作区

查询项放左侧 `.search-groups`，页面动作放右侧 `.btn-groups`。

```html
<div class="hand-box mb-m">
  <div class="search-groups">
    <el-input
      v-model="searchForm.name"
      placeholder="名称"
      size="small"
      clearable
      style="width: 180px"
    />
    <el-date-picker
      v-model="searchForm.timeRange"
      type="datetimerange"
      size="small"
      clearable
      unlink-panels
      range-separator="~"
      start-placeholder="开始时间"
      end-placeholder="结束时间"
      value-format="YYYY-MM-DD HH:mm:ss"
      style="width: 356px"
    />
    <el-button plain size="small" @click="handleSearch">
      <el-icon><Search /></el-icon>搜索
    </el-button>
  </div>

  <div class="btn-groups">
    <el-button plain size="small" @click="handleAdd">
      <el-icon><CirclePlus /></el-icon> 新增
    </el-button>
  </div>
</div>
```

布局规则：

| 类型 | 位置 | 规则 |
|------|------|------|
| 查询输入框/下拉框/日期 | 左侧，从左到右排列 | 常规宽度 `180px`，复杂控件按业务固定宽度 |
| 查询按钮 | 左侧查询条件之后 | 使用 `plain size="small"`，图标内嵌 `<el-icon>` |
| 重置按钮 | 搜索按钮之后 | 使用 `size="small"`，不需要主色 |
| 新增/导入/批量操作 | 右侧 `.btn-groups` | 使用 `plain size="small"` |
| 高级筛选 | 查询按钮之前或之后 | 不改变 `.hand-box` 结构 |

### 换行规则

默认一行展示。查询条件很多时，优先拆成更多精准字段，确实超宽再增加页面级类名：

```scss
.content-container {
  .hand-box {
    align-items: flex-start;
  }

  .search-groups {
    flex-wrap: wrap;
    row-gap: 8px;
  }
}
```

## 4. 表格与分页

首选 `baseTable`，因为它已经包含统一表格样式和分页：

```html
<div class="list-table">
  <df-base-table
    :columns="columns"
    :data="tableList"
    :pager="pager"
    :loading="loading"
    :height="tableHeight"
    :isIndex="true"
    @handleSizeChange="handleSizeChange"
    @handleCurrentChange="handleCurrentChange"
  />
</div>
```

分页由 `baseTable` 内部负责：

```html
<el-pagination
  style="justify-content: flex-end; margin: 10px 0"
  layout="total, sizes, prev, pager, next, jumper"
/>
```

不要在业务页面额外包一层分页，除非该页没有使用 `baseTable`。

### 强制限制

- 只有本来就是 `df-base-table` / `baseTable` 体系的列表页，才按本模板使用 `baseTable`。
- 已经使用原生 `el-table` 的页面，不要为了统一而强行改成 `baseTable`。
- `el-table` 页面继续沿用项目全局 `el-table` / `.table-lined` 样式即可，不单独引入新的表格容器。
- 如果页面已经有稳定的 `el-table` + 分页实现，只做容器、背景色、间距和样式对齐，不改技术实现。

## 5. 表格高度计算

数据中心当前写法：

```javascript
tableHeight() {
  return window.innerHeight - 218
}
```

这个值可作为转换期基准。若需要按模板精确推导，可按下面口径估算：

```
表格高度 = 视口高度
  - 顶栏/TagsView/AppMain 外部高度
  - AppMain 上下 padding 16
  - 页面容器上下 padding 30
  - 查询区高度 32
  - 查询区下间距 12
  - 分页区高度约 32
  - 分页上下 margin 20
  - 少量表格边框/滚动补偿
```

推荐转换页面先统一使用：

```javascript
computed: {
  tableHeight() {
    return window.innerHeight - 218
  },
}
```

如果页面额外增加标题、Tabs、二级工具栏，需要把新增区域高度和间距继续从 `218` 中扣除。

## 6. 标准 SFC 骨架

```vue
<template>
  <div class="content-container">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-input
          v-model="searchForm.name"
          placeholder="名称"
          size="small"
          clearable
          style="width: 180px"
        />
        <el-date-picker
          v-model="searchForm.timeRange"
          type="datetimerange"
          size="small"
          clearable
          unlink-panels
          range-separator="~"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="YYYY-MM-DD HH:mm:ss"
          style="width: 356px"
        />
        <el-button plain size="small" @click="handleSearch">
          <el-icon><Search /></el-icon>搜索
        </el-button>
        <el-button size="small" @click="handleReset">重置</el-button>
      </div>

      <div class="btn-groups">
        <el-button plain size="small" @click="handleAdd">
          <el-icon><CirclePlus /></el-icon> 新增
        </el-button>
      </div>
    </div>

    <div class="list-table">
      <df-base-table
        :columns="columns"
        :data="tableList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        :isIndex="true"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script>
import baseTable from '@/components/df-base-table/index'

export default {
  name: 'ListPageTemplate',
  components: {
    baseTable,
  },
  data() {
    return {
      loading: false,
      searchForm: {
        name: '',
        timeRange: [],
      },
      tableList: [],
      columns: [
        { show: true, prop: 'name', label: '名称', minWidth: '140' },
        { show: true, prop: 'gmtCreate', label: '创建时间', minWidth: '160' },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
    }
  },
  computed: {
    tableHeight() {
      return window.innerHeight - 218
    },
  },
  mounted() {
    this.getList()
  },
  methods: {
    handleSearch() {
      this.pager.pageNo = 1
      this.getList()
    },
    handleReset() {
      this.searchForm = {
        name: '',
        timeRange: [],
      }
      this.handleSearch()
    },
    handleSizeChange(val) {
      this.pager.limit = val
      this.getList()
    },
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.getList()
    },
    handleAdd() {
      // 打开新增弹框
    },
    getList() {
      // const params = {
      //   ...this.searchForm,
      //   pageNo: this.pager.pageNo,
      //   limit: this.pager.limit,
      // }
    },
  },
}
</script>

<style lang="scss" scoped>
.content-container {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #fff;
}

.list-table {
  width: 100%;
}
</style>
```

## 7. 转换检查清单

| 检查项 | 标准 |
|--------|------|
| 页面根节点 | 使用 `.content-container` |
| 页面背景 | 不在页面外层再加灰底，灰底由 AppMain 提供 |
| 查询区 | 使用 `.hand-box.mb-m` |
| 查询控件组 | 使用 `.search-groups`，不要重写 display |
| 操作按钮组 | 使用 `.btn-groups` 放右侧 |
| 查询按钮 | `plain size="small"`，图标用 `<el-icon><Search /></el-icon>` |
| 新增按钮 | `plain size="small"`，图标用 `<el-icon><CirclePlus /></el-icon>` |
| 表格 | 优先使用 `baseTable`，传入 `height` 和 `pager` |
| 已有 `el-table` 页面 | 保持原实现，使用全局 `el-table` 样式，不转换为 `baseTable` |
| 分页 | 使用 `baseTable` 内部分页，右对齐 |
| 表格高度 | 默认 `window.innerHeight - 218`，有额外区块时再扣减 |
| 局部样式 | 只写容器尺寸和业务宽度，不覆盖全局表格/按钮/分页关键样式 |

## 8. 和现有文档的关系

- `layout-framework.md`：说明 AppMain 和内容区的大框架。
- `ui-standards.md`：说明按钮、表格、分页等控件样式。
- `frontend-patterns.md`：说明图标、分页、表单等开发模式。
- 本文档：专门约束列表页的模板和调试尺寸。
