# Vue 2 → Vue 3 迁移遗留问题对照单

> 项目：`governance-3.8.0-vue3`
>
> 本文档记录批量迁移脚本处理后仍未完成的修复项，按严重程度分级。
>
> 级别定义：
> - 🔴 **严重** — 功能可能异常或静默失败
> - 🟡 **中等** — 控制台警告或偶发异常
> - 🟢 **轻微** — 代码质量/可维护性问题

---

## 🔴 1. `$children` 直接访问（Vue 3 中不推荐）

**原因**：Vue 3 中 `$children` 在组合式 API 下被移除（选项式 API 中虽保留，但依赖组件树索引极易因布局变更崩溃）。

### 1.1 链式 `$parent.$parent.$children[N].$children` 调用

| 文件 | 行号 | 代码 |
|------|------|------|
| `dataJobs/dataDefinition/components/dataItem.vue` | 1088–1121 | `this.$parent.$parent.$children[1].$children[0].dataInfoForm.tableId`（多处） |
| `dataJobs/dataDefinition/components/dataBenchmarking.vue` | 722–729 | `this.$parent.$parent.$children[2].$children[0].objectFieldList` 和 `this.$parent.$parent.$children[1].$children[0].dataInfoForm.tableId` |

### 1.2 `$refs.myTable.$children[0]` 访问表格组件

| 文件 | 行号 | 代码 |
|------|------|------|
| `tableOrganizationIndex/LifeCycleManagement.vue` | 1705 | `this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)` |
| `dataStandardManager/historyVersion/Determiner.vue` | 534 | `this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)` |
| `dataStandardManager/historyVersion/DataSet.vue` | 357 | `this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)` |
| `dataStandardManager/historyVersion/DataElement.vue` | 1102 | `this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)` |

**建议修复方案**：通过 `this.$refs.myTable` 直接暴露方法，或改用 `provide/inject`。

---

## 🔴 2. `:visible.sync` / `.sync` 修饰符残留

**原因**：Vue 3 中 `.sync` 修饰符已移除，由 `v-model:xxx` 替代。`:visible.sync` 在 Element Plus 的 `el-dialog` 中应改为 `v-model`。

### 2.1 `:visible.sync` 残留

| 文件 | 行号 | 代码 |
|------|------|------|
| `dataStandardManager/dataDictionaryManage/unitOrganizationManage.vue` | 198 | `:visible.sync="dialogVisible"` |

### 2.2 自定义 prop 的 `.sync` 修饰符残留

| 文件 | 行号 | 代码 |
|------|------|------|
| `dataJobs/dataIntegration/jobCanvas.vue` | 138 | `:splitHeight.sync="splitHeight"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 189 | `:dialogVisible.sync="importOperator"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 198 | `:dialogVisible.sync="outputOperator"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 207 | `:dialogVisible.sync="associateOperator"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 216 | `:dialogVisible.sync="customAssociate"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 225 | `:dialogVisible.sync="dataCleaning"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 233 | `:dialogVisible.sync="dataTransform"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 241 | `:dialogVisible.sync="dataIdentification"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 249 | `:dialogVisible.sync="dataComparison"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 257 | `:dialogVisible.sync="dataExtract"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 265 | `:dialogVisible.sync="fieldMerge"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 273 | `:dialogVisible.sync="fieldSplit"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 281 | `:dialogVisible.sync="decryptAndEncryption"` |
| `dataJobs/dataIntegration/jobCanvas.vue` | 289 | `:dialogVisible.sync="dataMasking"` |
| `dataJobs/dataExploration/explorationAnalysis.vue` | 1982 | `:dialogVisible.sync="benchmarkingDetail"` |
| `dataProcessing/warehouseManage/warehouseTactics.vue` | 352 | `:dialogVisible.sync="adapteVisible"` |
| `dataProcessing/warehouseManage/warehouseManage.vue` | 105 | `:dialogVisible.sync="infoVisible"` |
| `dataProcessing/warehouseManage/warehouseManage.vue` | 112 | `:dialogVisible.sync="tacticsVisible"` |

### 2.3 `:value.sync` 和其他 prop .sync

| 文件 | 行号 | 代码 |
|------|------|------|
| `ofcomLargeScreen/select.vue` | 6 | `:value.sync="selectedValue"` |
| `dataJobs/dataIntegration/jobOperator/outputOperator.vue` | 55 | `:value.sync="item.value"` |
| `dataJobs/dataIntegration/jobOperator/importOperator.vue` | 64 | `:value.sync="item.value"` |
| `dataJobs/dataIntegration/jobOperator/customAssociate.vue` | 55 | `:value.sync="item.value"` |
| `dataJobs/dataIntegration/jobOperator/associateOperator.vue` | 55 | `:value.sync="item.value"` |
| `dataAccess/dataAccess/writeConfig/fieldMap.vue` | 430 | `:ruleData.sync="item.ruleData"` |

**建议修复方案**：`:xxx.sync="val"` → `v-model:xxx="val"`。`:visible.sync` 对于 `el-dialog` → `v-model`。

---

## 🟡 3. `beforeDestroy` 未更名为 `beforeUnmount`

**原因**：Vue 3 中 `beforeDestroy` 已废弃，应用 `beforeUnmount` 替代。当前版本仍能工作，但产生控制台警告。

受影响文件（41 处）：

| 文件 | 行号 |
|------|------|
| `dataAssetScreen/index.vue` | 103 |
| `dataAssetScreen/components/DataAccessVolume.vue` | 43 |
| `assetsLargeScreen/TotalAssets/components/AssetsMap.vue` | 368 |
| `assetsLargeScreen/index.vue` | 68 |
| `customLargeScreen/index.vue` | 64 |
| `customLargeScreen/AssetsStatus/components/ServicesBloodCustom.vue` | 75 |
| `customLargeScreen/AssetsStatus/components/OrganizationCategoryCustom.vue` | 207 |
| `ofcomLargeScreen/index.vue` | 83 |
| `ofcomLargeScreen/index.1.vue` | 82 |
| `ofcomLargeScreen/AssetsStatus/components/ServicesBloodCustom.vue` | 76 |
| `ofcomLargeScreen/AssetsStatus/components/OrganizationCategoryCustom.vue` | 205 |
| `dataAccess/dataAccess/readConfig/monaco-editor.vue` | 249 |
| `dataLargeScreen/ResourceServices/components/ServicesStandard.vue` | 150 |
| `dataLargeScreen/ResourceServices/components/ServicesBlood.vue` | 65 |
| `dataLargeScreen/ResourceServices/components/components/QualityToday.vue` | 97 |
| `dataLargeScreen/ResourceServices/components/components/QualityResult.vue` | 266 |
| `dataLargeScreen/ResourceServices/components/components/QualityReport.vue` | 220 |
| `dataLargeScreen/DataServices/components/AssetSharing.vue` | 230 |
| `dataLargeScreen/DataServices/components/AssetServices.vue` | 165 |
| `dataLargeScreen/DataServices/components/AssetOverview.vue` | 127 |
| `dataLargeScreen/DataProcessing/components/ProcessWeekIncrease.vue` | 220 |
| `dataLargeScreen/DataProcessing/components/ProcessOptionInfo.vue` | 91 |
| `dataLargeScreen/DataProcessing/components/ProcessNodeInfo.vue` | 128 |
| `dataLargeScreen/DataOrganization/components/OrganizationTopCategory.vue` | 205 |
| `dataLargeScreen/DataOrganization/components/OrganizationThirdCategory.vue` | 61 |
| `dataLargeScreen/DataOrganization/components/OrganizationSecondCategory.vue` | 125 |
| ~~`dataLargeScreen/DataCenter/index.vue`~~ | ~~240~~ | ✅ 已修复 |
| `dataLargeScreen/DataAccess/components/AccessWeekIncrease.vue` | 253 |
| `dataLargeScreen/DataAccess/components/AccessSurvey.vue` | 138 |
| `dataLargeScreen/DataAccess/components/AccessNodeInfo.vue` | 128 |
| `dataWareHouse/warehouseDataRabbitmq.vue` | 1307 |
| `dataWareHouse/warehouseDataKafka.vue` | 1471 |
| `dataWareHouse/warehouseDataFtp.vue` | 1319 |
| ~~`dataWareHouse/dataWarehouse.vue`~~ | ~~662~~ | ✅ 已修复 |
| `detectionRule/knowledgeBase/StandTableRuleAlarm.vue` | 354 |
| `detectionRule/knowledgeBase/knowledgeBaseManagePage.vue` | 932 |
| `detectionRule/knowledgeBase/knowledgeBaseConfig.vue` | 1674 |
| `dataProcessing/dataProcessing/echartIndex.vue` | 223 |
| `reportTaskManage/index.vue` | 362 |
| `layout/components/TagsView/ScrollPane.vue` | 30 |
| `layout/mixin/ResizeHandler.js` | 17 |
| `dataGovernance/dataQuality/dirtyData.vue` | 173 |
| `dataBilling/accessBillStatistics.vue` | 156 |
| `dataJobs/dataIntegration/jobCanvas.vue` | 563 |
| `dataJobs/dataIntegration/jobOperator/components/monaco-editor.vue` | 557 |

**建议修复方案**：全局搜索替换 `beforeDestroy` → `beforeUnmount`，注意确认所有出现位置均为生命周期钩子而非自定义方法名。

---

## 🟡 4. `$listeners` 残留

**原因**：Vue 3 中 `$listeners` 已移除，事件监听器合并到 `$attrs` 中。

| 文件 | 行号 | 代码 |
|------|------|------|
| `components/SvgIcon/index.vue` | 6, 8 | `v-on="$listeners"` |
| `dataProcessing/creatMap/rulesDialog.vue` | 17, 28 | `v-on="$listeners"` |

**建议修复方案**：`v-on="$listeners"` → `v-bind="$attrs"`（需确保父组件通过 `v-on` 传递的事件会被 `$attrs` 继承）。

---

## 🟡 5. `filters` 选项残留

**原因**：Vue 3 已移除 `filters` 选项，模板中 `{{ value | filter }}` 不再工作。

| 文件 | 行号 | 过滤器名 | 用途 |
|------|------|----------|------|
| `dataBilling/reconciliatioAnalysis.vue` | 365 | `linkTypeFormat` | 格式化数据对账的链接类型 |
| `dataProcessing/dataPlatformInfo/addDialog.vue` | 73 | `filterA` | 尝试访问 `this.platformList`（但 `filters` 中不能访问 `this`） |
| `assetsLargeScreen/AssetsStatistics/components/OperatorData.vue` | 66 | `NumberFormat` | 千分位数字格式化 |

**建议修复方案**：将过滤器函数迁移为组件 `methods` 或计算属性，模板中改为方法调用 `{{ methodName(value) }}`。

---

## 🟡 6. `$refs.xxx.$el` 直接访问 DOM

**原因**：Vue 3 中组件 ref 获取的是组件实例而非 DOM 元素，`$el` 在某些情况下可能不存在或不稳定。

| 文件 | 行号 | 代码 |
|------|------|------|
| `layout/components/TagsView/ScrollPane.vue` | 43 | `this.$refs.scrollContainer.$el` |
| `dataAccess/dataAccess/writeConfig/fieldMap.vue` | 932–933 | `this.$refs.sameBtn.$el` 和 `this.$refs.sameBtn.$el.focus()` |

**建议修复方案**：使用 `this.$refs.scrollContainer` 直接操作；或给目标元素加独立的 `ref`。

---

## 🟡 7. `$parent` 链式调用（脆弱组件树耦合）

**原因**：`this.$parent.$parent.$parent.$parent` 依赖精确的组件嵌套层级，任何布局调整都会静默崩溃。

| 文件 | 行号 | 代码 |
|------|------|------|
| `dataJobs/dataIntegration/jobCanvasBox/infoWrap/index.vue` | 143, 151, 154 | `this.$parent.$parent.$parent.splitHeight`（3 层） |
| `dataJobs/dataIntegration/jobCanvasBox/antvg6/toolbar-edit.vue` | 133–205 | `this.$parent.$parent.$parent.$parent`（4 层，约 15 处调用） |

**建议修复方案**：使用 `provide/inject` 从祖先组件注入共享方法，或改用 `mitt` 事件总线通信。`toolbar-edit.vue` 通过计算属性 `parentDom()` 缓存了祖先引用，可先从此入手重构。

---

## 🟢 8. `props` 简写（无类型声明）

**原因**：Vue 3 推荐使用带类型的对象式 `props` 声明以提供校验，当前大量组件使用数组简写形式。

涉及约 80+ 个组件，典型示例：

```js
// 当前形式（无校验）
props: ['dialogVisible', 'nodeID']

// 推荐形式（有校验）
props: {
  dialogVisible: { type: Boolean, default: false },
  nodeID: { type: String, required: true }
}
```

主要分布：
- `dataJobs/dataIntegration/jobOperator/` 下的所有操作器组件（约 15 个）
- `dataLargeScreen/Data*` 系列大屏组件（约 20 个，`DataCenter/index.vue` 已修复 ✅）
- `dataProcessing/creatMap/` 下的弹窗组件（约 8 个）
- `configerManage/generalManage/components/` 下的配置组件（4 个）
- `multi-model/` 下的组件（约 6 个）

**影响**：功能不受影响，但缺少类型校验，开发期不易发现传参错误。

---

## 🟢 9. `beforeDestroy` 在混入（mixin）中未改名

| 文件 | 行号 |
|------|------|
| `layout/mixin/ResizeHandler.js` | 17 |

与第 3 项相同，但单独列出因为这是 mixin，影响多个使用它的组件。

---

## 迁移优先级建议

| 优先级 | 项 | 理由 |
|--------|----|------|
| **P0** | 🔴 `$children` 链式调用（第 1 项） | 静默失败风险最高 |
| **P0** | 🔴 `.sync` 修饰符（第 2 项） | `visible.sync` 导致弹窗无法关闭 |
| **P1** | 🟡 `filters` 选项（第 5 项） | 模板管道过滤器完全不工作 |
| **P1** | 🟡 `$listeners`（第 4 项） | SVG 图标和对话框事件可能丢失 |
| **P2** | 🟡 `beforeDestroy`（第 3 项） | 控制台警告，可等下次改动时顺便修 |
| **P2** | 🟡 `$parent` 链式调用（第 7 项） | 不影响当前功能，但维护负担大 |
| **P3** | 🟡 `$el` 访问（第 6 项） | 仅 2 处，影响有限 |
| **P3** | 🟢 props 简写（第 8 项） | 代码质量改进，功能不受影响 |

---

## 相关笔记

- [[Frontend Patterns]] — 开发模式
- [[UI Standards]] — 样式规范
- [[Layout Framework]] — 主框架布局
- [[Datawarehouse Module]] — 数据仓库模块
- [[Vue3 Completed Checklist]] — Vue 3 已修复清单

---

*生成时间：2024-01-24*
*生成方式：通过 grep 源码精确扫描*
