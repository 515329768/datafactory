# 前端开发模式

> 从 Vue 2 → Vue 3 迁移及后续修复中总结的编码模式与组件配方。
>
> **布局参考**：[[Layout Standards]]
> **样式参考**：[[Style Standards]]

---

## 1. 图标使用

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

### 例外：动态图标切换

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

> 动态图标（搜索按钮等）需 `markRaw(ElIconXxx)` 后在 data 中注册。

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

## 2. form-create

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

所有调用 `$refs.createdForm.$f.validate()` 的地方必须先用 `?.` 检查：

```javascript
const api = this.$refs.createdForm?.$f
if (!api) {
  // $f 未初始化时跳过校验，直接保存
  this.handleSaveDataResource()
  return
}
api.validate((valid) => {
  if (valid) this.handleSaveDataResource()
})
```

---

## 3. 分页组件

### 右对齐

```html
<el-pagination style="justify-content: flex-end; margin: 10px 0" layout="total, sizes, prev, pager, next, jumper" ... />
```

**注意**：Element Plus 的 `el-pagination` 是 flex 容器，`text-align: right` 无效，必须用 `justify-content: flex-end`。

### 中文化

Element Plus locale 已在 `src/plugins/element.js` 全局配置 `zhCn`，新增页面无需额外设置：

```javascript
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
app.use(ElementPlus, { locale: zhCn })
```

---

## 4. 新增页面模式参考顺序

1. `docs/knowledge/frontend-patterns.md` — 模式库第一参考源
2. `src/views/page/dataWareHouse/dataCenter.vue` — 搜索栏布局参考
3. `src/views/page/dataWareHouse/datawarehouse.vue` — 树+列表布局参考
4. `src/views/page/dataWareHouse/warehouseDetail.vue` — 弹框+表单参考

---

## 5. CSS 完整性检查

修改 CSS 后验证花括号平衡：

```powershell
# 在 WSL/Linux 下
grep -o '"'"'{'"'"' file | wc -l
grep -o '"'"'}'"'"' file | wc -l

# 在 Windows PowerShell 下
(Get-Content file | Select-String '"'"'{'"'"' ).Count
(Get-Content file | Select-String '"'"'}'"'"' ).Count
```

---

## 6. 后端数据说明

菜单/导航数据来源于后端 Java 服务 `datagovernance/navbar/getAllNavBar` 接口，不在本前端项目中。如需修改菜单路径，请在后端项目中搜索 `HistoricalComparisonAnalysis` 等关键字定位。

---

## 参考资料

- [Element Plus 中文文档](https://element-plus.org/zh-CN/)
- [Vue 3 迁移指南](https://v3-migration.vuejs.org/zh/)
- [form-create 文档](http://www.form-create.com/)
