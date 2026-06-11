# 前端开发模式

> 从 Vue 2 → Vue 3 迁移及后续修复中总结的规范模式，含常用组件配方。

## 1. 搜索栏布局（hand-box 三件套）

使用全局工具类 `hand-box` + `search-groups` + `btn-groups` 实现左右分栏、控件统一对齐的搜索栏。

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

### 全局定义（`src/styles/index.scss`）

- **`.hand-box`** — `display: flex; flex-direction: row; justify-content: space-between; align-items: center;`
- **`.search-groups`** — `display: flex; & > div { margin-right: 10px; }`
- **`.btn-groups`** — 在页面 scoped 中定义按钮组样式

### 要点

- 输入框用 `style="width: 180px"` 内联控制，不写死到全局
- 搜索按钮用 `plain` 而非 `type="primary"`
- 日期范围选择器固定 `width: 356px`
- 按钮图标优先用 `<el-icon><Xxx /></el-icon>` 内嵌，无需 import 和 markRaw

---

## 2. 图标使用

Element Plus 图标优先用 `<el-icon>` 组件包裹，项目内置全局兼容层，常用图标无需 import。

### 首选：`<el-icon>` 内嵌（推荐）

```html
<!-- el-button 内嵌 -->
<el-button plain size="small" @click="handleSearch"><el-icon><Search /></el-icon>搜索</el-button>
<el-button plain size="small" @click="handleAdd"><el-icon><CirclePlus /></el-icon>新增</el-button>

<!-- 独立使用 -->
<el-icon class="icon-op"><Edit /></el-icon>
<el-icon class="icon-op"><Delete /></el-icon>
```

全局注册的图标见 `src/plugins/icon-compat.js`，无需在每个页面 import，也不进 `data()`，**零 markRaw**。

### 例外：动态图标切换（仅 Loading 态等场景）

当按钮图标需要在运行时**动态切换**（如点击测试连接时 icon 变为 loading），才使用 `:icon` prop + `markRaw`：

```javascript
import { Loading as ElIconLoading } from '@element-plus/icons'
import { markRaw } from 'vue'

export default {
  data() {
    return { testIcon: null }
  },
  methods: {
    testConnect() {
      this.testIcon = ElIconLoading
    },
  },
}
```

```html
<el-button :icon="testIcon" @click="testConnect">测试</el-button>
```

> ⚠️ 静态图标一律用 `<el-icon><Xxx /></el-icon>`，不要用 `:icon` prop + `markRaw`。只有运行时切换才是合法例外。

### 旧 i 标签替换

```diff
-<i class="el-icon-search"></i>
+<el-icon><Search /></el-icon>
```

### Vue 2 → 3 图标映射

| 功能 | Vue 2 | Vue 3 |
|------|-------|-------|
| 编辑 | `el-icon-edit` | `<el-icon><Edit /></el-icon>` |
| 删除 | `el-icon-delete` | `<el-icon><Delete /></el-icon>` |
| 搜索 | `el-icon-search` | `<el-icon><Search /></el-icon>` |
| 新增 | `el-icon-plus` | `<el-icon><CirclePlus /></el-icon>` |
| 下载 | `el-icon-download` | `<el-icon><Download /></el-icon>` |
| 刷新 | `el-icon-refresh` | `<el-icon><Refresh /></el-icon>` |

---

## 3. form-create

项目使用 `form-create`（`@form-create/element-ui`）生成复杂表单。

### 模板

```html
<form-create ref="createdForm" :rule="fcRule" :option="fcOption" />
```

### JS

```javascript
data() {
  return {
    fcRule: [],        // form-create 规则数组
    fcOption: {
      submitBtn: false, // 隐藏默认提交按钮
      resetBtn: false,
      form: { labelWidth: '140px' },
    }
  }
},
```

### 校验守卫

某些场景下 `this.$refs.createdForm?.$f` 可能未初始化：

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

## 5. 弹框样式

### 标准弹框（small-custom-dialog）

```html
<el-dialog v-model="dialogVisible" title="标题" class="small-custom-dialog" width="700px">
  <el-form>...</el-form>
  <template #footer>
    <el-button @click="cancel">取 消</el-button>
    <el-button type="primary" @click="save">保 存</el-button>
  </template>
</el-dialog>
```

定义在 `src/styles/items/el-dialog.scss`，带阴影、圆角、按钮组样式。

### 大弹框（detail-dialog）

用于数据仓库新增/编辑等需要完整表单的弹框：

```html
<el-dialog v-model="dialogVisible" title="标题" class="detail-dialog" width="600px" :close-on-click-modal="false" />
```

SCSS 写法（直接放页面 scoped 中）：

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
  .el-dialog__headerbtn { height: 50px; }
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

**要点**：
- `padding: 0` 消除默认内边距，header 背景色全覆盖
- headerbtn 高度同步 50px 使关闭按钮垂直居中
- `absolute` + `translate` 垂直居中

### 项目规范：`.detail-dialog`

项目级弹框模板（来源：`dataWarehouse.vue` 新增/编辑仓库弹框，全局非 scoped 样式）。

**标准结构：**
```html
<el-dialog class="detail-dialog" title="标题" v-model="visible" :close-on-click-modal="false" @close="handleClose">
  <el-form label-width="auto" style="padding-top: 10px">
    <el-form-item label="字段名：" prop="name">
      <el-input v-model="form.name" />
    </el-form-item>
  </el-form>
  <template #footer>
    <div class="dialog-footer">
      <el-button size="small" @click="handleClose">取 消</el-button>
      <el-button size="small" type="primary" @click="handleSubmit">确 定</el-button>
    </div>
  </template>
</el-dialog>
```

**样式特征：**
- `padding: 0` — 消除 el-dialog 默认内边距，header 背景**从边缘到边缘全覆盖**
- `display: flex; flex-direction: column` — header / body / footer 竖向排列
- `.el-dialog__header` — `padding: 0 20px; height: 50px; line-height: 50px`
- `.el-dialog__headerbtn` — `height: 50px`（关闭按钮垂直居中）
- `.el-dialog__body` — `flex: 1; overflow-y: auto; padding: 20px`
- `.el-dialog__footer` — `padding: 16px 24px; border-top: 1px solid #F0F2F5`

**尺寸覆盖：**
各页面按需覆盖 `width`/`height`：

```scss
// 小表单弹框（单字段，如同步设置）
.dialog-common .detail-dialog { width: 520px; min-width: 520px; height: auto; }

// 标准表单弹框（多字段 + 测试按钮）
.detail-dialog { width: 600px; min-width: 600px; height: 620px; }
```

**注意事项：**
- footer 按钮统一 `size="small"`
- 弹框内表单用 `label-width="auto"` 自适应中文标签宽度
- 无需包裹 `el-row > el-col :span="24"`，直接写 `el-form-item`
- 全局 `.detail-dialog` 样式已在 `dataWarehouse.vue` 非 scoped 块中定义

---

## 6. 数据仓库树结构（content-left + content-right）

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

## 7. 数据表格行号

```html
<el-table-column type="index" label="序号" width="70" align="center" />
```

`baseTable` 组件中通过 `(pager.pageNo - 1) * pager.limit + scope.$index + 1` 计算跨页连续序号。

---

## 8. 必填校验提示被遮挡

当 el-form 放在 `overflow: hidden` 的容器中时，校验气泡被裁剪。

### 修复

```scss
.detail-dialog .el-dialog__body {
  overflow: visible;
  padding-bottom: 40px;    // 补偿底部溢出
}
```

---

## 参考资料

- [Element Plus 中文文档](https://element-plus.org/zh-CN/)
- [Vue 3 迁移指南](https://v3-migration.vuejs.org/zh/)
- [form-create 文档](http://www.form-create.com/)

---

## 相关笔记

- [[UI Standards]] — 样式规范
- [[Layout Framework]] — 主框架布局
- [[Datawarehouse Module]] — 数据仓库模块
