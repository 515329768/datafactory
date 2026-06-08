# 全局样式速查

> `src/styles/` 目录结构及常用工具类速查。

## 目录结构

```
src/styles/
├── index.scss              # 全局入口，工具类 + import
├── element-variables.scss  # Element Plus 变量覆盖（主色等）
├── topbar.scss             # 顶部导航栏
├── element-ui.scss         # Element UI 迁移兼容
├── echarts-map.scss        # ECharts 地图样式
├── items/                  # 按组件拆分的样式模块
│   ├── el-button.scss
│   ├── el-cascader.scss
│   ├── el-checkbox.scss
│   ├── el-dialog.scss      # small-custom-dialog 等弹框样式
│   ├── el-form.scss
│   ├── el-message-box.scss
│   ├── el-message.scss
│   ├── el-pagination.scss
│   ├── el-tabs.scss
│   ├── el-tooltip.scss
│   ├── el-tree.scss        # custom-tree 树组件样式
│   ├── el-upload.scss
│   ├── customDialog.scss
│   ├── customTable.scss
│   └── page.scss
```

## 常用工具类（`src/styles/index.scss`）

### 间距

| 类名 | 用途 |
|------|------|
| `.mb-s` | margin-bottom: 5px |
| `.mb-m` | margin-bottom: 10px |
| `.mb-b` | margin-bottom: 15px |
| `.mb-l` | margin-bottom: 30px |
| `.ml-s` | margin-left: 5px |
| `.mr-s` | margin-right: 5px |
| `.mr-m` | margin-right: 10px |

### 布局

| 类名 | 用途 |
|------|------|
| `.search-div-con` | flex 行内对齐容器（旧，推荐用 `search-groups`） |
| `.search-groups` | 搜索控件组 flex 容器 |
| `.hand-box` | 搜索栏 flex 容器（左右分栏） |
| `.clearfix` | 清除浮动 |
| `.full-width` | width: 100% |

### 背景/颜色

| 类名 | 值 |
|------|----|
| `.bgWhite` | background-color: #fff |
| `.bge7effe` | background-color: #e7effe |
| `.color1` ~ `.color4` | 预置色值（见 index.scss） |

### 其他

| 类名 | 用途 |
|------|------|
| `.modelTitle` | 弹框/区块标题 |
| `.header-title` | 页面标题 |
| `.SJXTitleClass` | 树节点标题 |
| `.SJXCellClass` | 树节点单元格 |
| `.headerCellStyle` | 表头单元格 |
| `.row-item-primary/info/warn/success` | 行状态色彩 |

## SCSS 规范

1. **全局 vs scoped**：通用工具类放 `index.scss`，页面专有样式放 scoped `<style lang="scss">`
2. **非 scoped**：覆盖 Element Plus 内部类时使用非 scoped `<style lang="scss">` 块，优先用 `:deep()` 而非非 scoped
3. **花括号平衡**：修改后验证：`grep -o '{' file | wc -l && grep -o '}' file | wc -l`
4. **变量覆盖**：Element Plus 主色等变量在 `element-variables.scss` 中配置

## 参考页面

- `src/views/page/dataWareHouse/dataCenter.vue` — 搜索栏布局参考
- `src/views/page/dataWareHouse/dataWarehouse.vue` — 树+列表布局 + 弹框参考
- `src/views/page/dataWareHouse/warehouseDetail.vue` — 弹框 + form-create 表单参考
