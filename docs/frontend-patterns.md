# 前端开发模式

> 从 Vue 2 → Vue 3 迁移及后续修复中总结的规范模式，供新页面开发参考。

---

## 1. 搜索栏布局（hand-box 三件套）

使用全局工具类 `hand-box` + `search-groups` + `btn-groups` 实现左右分栏、控件统一对齐的搜索栏。

### 模板结构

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

## 2. 弹框样式（detail-dialog）

### 标准结构

```html
<el-dialog
  v-model="dialogVisible"
  title="标题"
  class="detail-dialog"
  width="600px"
  :close-on-click-modal="false"
>
  ...
</el-dialog>
```

### SCSS

```scss
.detail-dialog {
  padding: 0;
  width: 600px;
  height: 620px;
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  .el-dialog__header {
    padding: 0 20px;
    margin-right: 0;
    height: 50px;
    line-height: 50px;
  }

  .el-dialog__headerbtn {
    height: 50px;
  }

  .el-dialog__body {
    flex: 1;
    overflow-y: auto;
    padding: 20px 40px 20px 20px;
  }

  .el-dialog__footer {
    padding: 16px 24px;
    border-top: 1px solid #f0f0f0;
  }
}
```

### 要点

- `padding: 0` 消除 `el-dialog` 默认内边距，使 header 背景色全覆盖
- header 高度 50px，headerbtn 高度同步 50px 使关闭按钮垂直居中
- 弹框用 `absolute` + `translate` 垂直居中，而非 flex

---

## 3. 图标使用（兼容层）

Vue 3 中 Element UI 图标改用 `<el-icon>` 组件包裹，项目内置了兼容层。

### 方式一：模板内直接使用

```html
<el-icon><CirclePlus /></el-icon>
<el-icon><Menu /></el-icon>
```

全局注册的图标见 `src/plugins/icon-compat.js`，无需在每个页面 import。

### 方式二：动态图标（搜索按钮等）

```javascript
// script
import { Search as ElIconSearch, Loading as ElIconLoading } from '@element-plus/icons'
import { markRaw } from 'vue'

export default {
  data() {
    return {
      ElIconSearch: markRaw(ElIconSearch),
      ElIconLoading: markRaw(ElIconLoading),
    }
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

## 4. form-create 守卫

某些场景下 `$refs.createdForm.$f`（form-create API）可能未初始化，直接调用 `$f.validate()` 会报 `Cannot read properties of undefined`。

### 安全调用模式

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

## 5. 分页组件

### 右对齐

```html
<el-pagination
  style="justify-content: flex-end; margin: 10px 0"
  layout="total, sizes, prev, pager, next, jumper"
  ...
/>
```

**注意**：Element Plus 的 `el-pagination` 是 flex 容器，`text-align: right` 无效，必须用 `justify-content: flex-end`。

### 中文化

在 `src/plugins/element.js` 中设置：

```javascript
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
app.use(ElementPlus, { locale: zhCn })
```

效果：

| English | 中文 |
|---------|------|
| Total x | 共 x 条 |
| Go to | 前往 |
| page / pageSize | 页 / 条 |

---

## 6. 树组件

### 使用全局 `.custom-tree` 类

```html
<el-tree class="custom-tree" :data="treeData" ... />
```

定义在 `src/styles/items/el-tree.scss`，包含节点高度、选中/悬停背景色等统一样式。

---

## 7. 必填提示（el-form）被遮挡

当 el-form 放在高度受限或 `overflow: hidden` 的容器中时，el-form 的必填校验提示气泡可能被裁剪。

### 修复方式

```scss
.detail-dialog .el-dialog__body {
  overflow: hidden;         /* 原样式 → 裁剪气泡 */
  overflow: visible;        /* ✅ 让校验气泡可见 */
  padding-bottom: 40px;     /* 补偿 overflow: visible 后的底部溢出 */
}
```

---

## 8. 数据仓库树结构（content-left + content-right）

数据仓库页面使用左右分栏布局：

| 区域 | 选择器 | 说明 |
|------|--------|------|
| 左侧树 | `.content-left` | 宽度 230px，背景 #fcfbfd，右侧 border |
| 右侧内容 | `.content-right` | 背景 #fff，padding: 15px 20px |

左侧树搜索框：

```html
<div class="search-wrap">
  <el-input
    v-model="filterText"
    placeholder="搜索"
    size="small"
    :prefix-icon="ElIconSearch"
  />
</div>
```

---

## 9. 数据表格行号

```html
<el-table-column type="index" label="序号" width="70" align="center" />
```

`baseTable` 组件中通过 `(pager.pageNo - 1) * pager.limit + scope.$index + 1` 计算跨页连续序号。

---

## 10. SCSS 注意事项

- **全局 vs scoped**：工具类样式（`.hand-box`、`.search-groups`）放 `src/styles/index.scss`，页面专有样式放 scoped
- **非 scoped 块**：覆盖 Element Plus 内部类时使用非 scoped `<style lang="scss">`，优先用 `:deep()` 而非非 scoped
- **花括号平衡**：修改后务必 `grep -o '{' file | wc -l` 和 `grep -o '}' file | wc -l` 比对数量

---

## 参考资料

- [Element Plus 中文文档](https://element-plus.org/zh-CN/)
- [Vue 3 迁移指南](https://v3-migration.vuejs.org/zh/)
- [form-create 文档](http://www.form-create.com/)
