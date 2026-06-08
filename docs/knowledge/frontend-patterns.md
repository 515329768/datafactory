# 前端开发模式

> 从 Vue 2 → Vue 3 迁移及后续修复中总结的规范模式。

## 1. 搜索栏布局（hand-box 三件套）

使用全局工具类 `hand-box` + `search-groups` + `btn-groups` 实现左右分栏、控件统一对齐的搜索栏。

```html
<div class="hand-box mb-m">
  <div class="search-groups">
    <el-input v-model="searchForm.name" placeholder="名称" size="small" style="width: 180px" />
    <el-date-picker style="width: 356px" v-model="searchForm.dataTime" type="datetimerange" size="small" />
    <el-button plain :icon="ElIconSearch" size="small" @click="handleSearch">搜索</el-button>
  </div>
  <div class="btn-groups">
    <el-button plain size="small" @click="openAdd">
      <el-icon><CirclePlus /></el-icon> 新增
    </el-button>
  </div>
</div>
```

### 全局定义（`src/styles/index.scss`）

- **`.hand-box`** — `display: flex; flex-direction: row; justify-content: space-between; align-items: center;`
- **`.search-groups`** — `display: flex; & > div { margin-right: 10px; }`
- **`.btn-groups`** — 在页面 scoped 中定义按钮组样式

### 要点

- 输入框用 `style="width: 180px"` 内联控制，不写死到全局
- 搜索按钮用 `plain` 而非 `type="primary"`
- 日期范围选择器固定 `width: 356px`
- 搜索按钮的图标通过 `:icon="ElIconSearch"` 传入，需在 `data()` 中 `markRaw(ElIconSearch)`

---

## 2. 图标使用（兼容层）

Vue 3 中 Element UI 图标改用 `<el-icon>` 组件包裹，项目内置了兼容层。

### 方式一：模板内直接使用

```html
<el-icon><CirclePlus /></el-icon>
<el-icon><Menu /></el-icon>
```

全局注册的图标见 `src/plugins/icon-compat.js`，无需在每个页面 import。

### 方式二：动态图标（搜索按钮等）

```javascript
import { Search as ElIconSearch, Loading as ElIconLoading } from '@element-plus/icons'
import { markRaw } from 'vue'

export default {
  data() {
    return { ElIconSearch: markRaw(ElIconSearch), ElIconLoading: markRaw(ElIconLoading) }
  }
}
```

```html
<el-button :icon="ElIconSearch" plain>搜索</el-button>
```

### 方式三：旧 i 标签替换

```diff
-<i class="el-icon-search"></i>
+<el-icon><Search /></el-icon>
```

---

## 3. form-create 守卫

某些场景下 `this.$refs.createdForm?.$f`（form-create API）可能未初始化。

### 安全调用

```javascript
const api = this.$refs.createdForm?.$f
if (!api) {
  // 跳过二次校验，直接保存
  this.handleSaveDataResource()
  return
}
api.validate((valid) => {
  if (valid) this.handleSaveDataResource()
})
```

---

## 4. 分页组件

### 右对齐

```html
<el-pagination style="justify-content: flex-end; margin: 10px 0" layout="total, sizes, prev, pager, next, jumper" ... />
```

**注意**：Element Plus 的 `el-pagination` 是 flex 容器，`text-align: right` 无效，必须用 `justify-content: flex-end`。

### 中文化

在 `src/plugins/element.js` 中设置：

```javascript
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
app.use(ElementPlus, { locale: zhCn })
```

| English → 中文 | Total → 共 x 条 | Go to → 前往 | page → 页 |

---

## 5. 数据仓库树结构（content-left + content-right）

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

---

## 6. 数据表格行号

```html
<el-table-column type="index" label="序号" width="70" align="center" />
```

`baseTable` 组件中通过 `(pager.pageNo - 1) * pager.limit + scope.$index + 1` 计算跨页连续序号。

---

## 参考资料

- [Element Plus 中文文档](https://element-plus.org/zh-CN/)
- [Vue 3 迁移指南](https://v3-migration.vuejs.org/zh/)
- [form-create 文档](http://www.form-create.com/)
