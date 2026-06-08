# 组件配方

> 常见组件写法和修复模式，可直接复制使用。

## 1. 弹框样式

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

SCSS 写法：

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

---

## 2. 树组件

```html
<el-tree class="custom-tree" :data="treeData" :props="defaultProps" @node-click="handleNodeClick" />
```

定义在 `src/styles/items/el-tree.scss`，包含节点高度、选中/悬停背景色等统一样式。

---

## 3. 表格操作图标替换

Vue 2 → 3 迁移后，表格中的操作图标必须用 `<el-icon>` 包裹：

```diff
- <i class="el-icon-edit"></i>
+ <el-icon><Edit /></el-icon>
```

常见操作图标：

| 功能 | Vue 2 | Vue 3 |
|------|-------|-------|
| 编辑 | `el-icon-edit` | `<el-icon><Edit /></el-icon>` |
| 删除 | `el-icon-delete` | `<el-icon><Delete /></el-icon>` |
| 搜索 | `el-icon-search` | `<el-icon><Search /></el-icon>` |
| 新增 | `el-icon-plus` | `<el-icon><CirclePlus /></el-icon>` |
| 下载 | `el-icon-download` | `<el-icon><Download /></el-icon>` |
| 刷新 | `el-icon-refresh` | `<el-icon><Refresh /></el-icon>` |

---

## 4. form-create 接入模式

项目使用 `form-create`（现已成为 `@form-create/element-ui` 等）生成复杂表单。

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

```javascript
const api = this.$refs.createdForm?.$f
if (!api) { /* 跳过 */ }
api.validate((valid) => { ... })
```

---

## 5. 必填校验提示被遮挡

当 el-form 放在 `overflow: hidden` 的容器中时，校验气泡被裁剪。

### 修复

```scss
.detail-dialog .el-dialog__body {
  overflow: visible;
  padding-bottom: 40px;    // 补偿底部溢出
}
```
