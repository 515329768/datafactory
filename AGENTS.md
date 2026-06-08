# 项目规则

## 前端开发规则

### 1. 布局优先用全局工具类

页面搜索栏优先使用 `hand-box` + `search-groups` + `btn-groups` 三件套布局，不要自定义 flex 容器。

### 2. 弹框优先用 detail-dialog

- 弹框样式直接复用 `.detail-dialog` 写法（`src/styles/items/el-dialog.scss`）
- header 背景全覆盖：`.detail-dialog { padding: 0 }` + `.el-dialog__header { padding: 0 20px }`
- 关闭按钮垂直居中：`.el-dialog__headerbtn { height: 50px }`

### 3. form-create $f 守卫

所有调用 `$refs.createdForm.$f.validate()` 的地方必须先用 `?.` 检查：

```javascript
const api = this.$refs.createdForm?.$f
if (!api) { /* 跳过校验 */ return }
api.validate(...)
```

### 4. 分页右对齐用 justify-content

```html
<el-pagination style="justify-content: flex-end; margin: 10px 0" ... />
```

不要用 `text-align: right`，它是 flex 容器无效。

### 5. 分页文本中文

Element Plus locale 已在 `src/plugins/element.js` 全局配置 `zhCn`，新增页面无需额外设置。

### 6. 图标使用

- 模板中直接用 `<el-icon><IconName /></el-icon>`，无需 import
- 动态图标（搜索按钮等）需 `markRaw(ElIconXxx)` 后在 data 中注册

### 7. 新增页面模式参考顺序

1. `docs/frontend-patterns.md` — 模式库第一参考源
2. `src/views/page/dataWareHouse/dataCenter.vue` — 搜索栏布局参考
3. `src/views/page/dataWareHouse/dataWarehouse.vue` — 树+列表布局参考
4. `src/views/page/dataWareHouse/warehouseDetail.vue` — 弹框+表单参考

### 8. CSS 完整性检查

修改 CSS 后验证花括号平衡：

```bash
grep -o '{' file | wc -l && grep -o '}' file | wc -l
```

---

## 后端数据说明

菜单/导航数据来源于后端 Java 服务 `datagovernance/navbar/getAllNavBar` 接口，不在本前端项目中。如需修改菜单路径，请在后端项目中搜索 `HistoricalComparisonAnalysis` 等关键字定位。
