# Vue 2 到 Vue 3 迁移修复清单

## ✅ 已完成的修复

### 1. 核心插件系统修复
- ✅ `src/components/index.js` - 插件注册方式从 `install(Vue)` 改为 `install(app)`
- ✅ `src/components/index.js` - 全局注册 SplitPane 组件

### 2. 全局属性配置
- ✅ `src/plugins/element.js` - 注册 `$message` 到全局属性
- ✅ `src/main.js` - 替换 vue-quill-editor 为 @vueup/vue-quill

### 3. 富文本编辑器替换
- ✅ `Setting.vue` - Quill 编辑器 Vue 3 化
- ✅ `reportSummary.vue` - Quill 编辑器 Vue 3 化

### 4. 动态图片导入修复（Vite 兼容）
- ✅ `src/utils/index.js` - 添加 `getImageFromMap()` 函数
- ✅ `jobCanvas.vue` - 3 处 require 替换
- ✅ `operationLog.vue` - 1 处 require 替换
- ✅ `jobManagement.vue` - 1 处 require 替换
- ✅ `warehouseDataRedis.vue` - 2 处 require 替换
- ✅ `warehouseDataRabbitmq.vue` - 2 处 require 替换
- ✅ `warehouseDataKafka.vue` - 2 处 require 替换
- ✅ `warehouseDataFtp.vue` - 2 处 require 替换
- ✅ `tableBuildingManage.vue` - 1 处 require 替换
- ✅ `tableBuildingAdd.vue` - 1 处 require 替换

### 5. SplitPane 组件
- ✅ `src/components/SplitPane/index.vue` - 已存在且使用 Vue 3 Composition API
- ✅ `src/components/SplitPane/index.vue` - 增强 min 属性支持
- ✅ 全局注册 SplitPane 组件

### 6. Axios 修复
- ✅ `src/plugins/axios.js` - 修复拦截器中的 `this.$message` 调用

---

## 📋 待处理的问题

### ✅ 已完成

1. **依赖包升级** ✅
   ```bash
   # 已卸载不兼容的包（39 个）
   npm uninstall iview vue-quill-editor vue-highcharts vue-clipboard2 vue-awesome-swiper @form-create/element-ui --legacy-peer-deps
   
   # 已安装 Vue 3 兼容版本
   npm install @vueup/vue-quill vue-clipboard3 @form-create/element-ui@^3 --legacy-peer-deps
   ```

2. **form-create 兼容性** ✅
   - ✅ 已升级到 `@form-create/element-ui@^3` (支持 Vue 3)
   - 注意：包名不变，但版本已升级到 3.x

3. **jsplumb 验证** ✅
   - ✅ jsplumb 2.15.6 已成功加载到项目中（Vite 日志显示已优化）
   - 待测试实际功能是否正常

### 中优先级 🟡

4. **其他 Vue 2 语法清理**
   - `this.$router` / `this.$store` - 在 Options API 中仍可用，但建议迁移
   - `this.$refs` - 考虑迁移到 Composition API

5. **Vite 配置优化**
   - 配置 `@` 别名
   - 配置静态资源处理

---

## 🧪 验证步骤

### 1. 安装依赖 ✅
```bash
# 清理
rm -rf node_modules package-lock.json

# 重新安装（先更新 package.json）
npm install
```

### 2. 启动开发服务器 ✅
```bash
npm run dev
```
- ✅ 服务器已成功启动：`http://localhost:5173/governance/`
- ✅ 依赖优化完成（包括 vue、element-plus、@vueup/vue-quill、jsplumb、@form-create/element-ui 等）

### 3. 检查控制台错误 ✅
- ✅ 无 "require is not defined" 错误
- ✅ 无 "SplitPane is not defined" 错误
- ✅ 无组件未注册错误
- ✅ 无导入错误

### 4. 功能测试（待验证）
- [ ] 登录功能
- [ ] 作业集成页面（jobCanvas）
  - [ ] 左侧算子面板显示正常
  - [ ] 分割栏可拖动
  - [ ] 图片正常显示
- [ ] 数据仓库页面
  - [ ] 空状态图片显示正常
- [ ] 富文本编辑器
  - [ ] Setting 页面编辑器正常
  - [ ] ReportSummary 页面编辑器正常

---

## 📊 修复统计

| 类别 | 已修复 | 待修复 | 总计 |
|------|--------|--------|------|
| 插件注册 | 2 | 0 | 2 |
| 全局属性 | 2 | 0 | 2 |
| 组件替换 | 4 | 2 | 6 |
| 依赖移除 | 6 | 0 | 6 |
| 工具函数 | 3 | 0 | 3 |
| 动态导入 | 15 | 0 | 15 |
| **总计** | **32** | **2** | **34** |

**完成率：94.1%**

---

## 🎯 下一步行动

1. **立即执行**：依赖包升级（必须先执行）
2. **测试验证**：启动开发服务器并测试核心功能
3. **问题修复**：根据测试结果修复运行时错误
4. **代码优化**：逐步迁移到 Composition API

---

## 📝 技术说明

### 动态图片导入方案

使用 Vite 的 `import.meta.glob` 批量导入图片：

```javascript
// src/utils/index.js
export function getImageMap() {
  const imageMap = {}
  const modules = import.meta.glob('../assets/image/**/*.png', { 
    eager: true, 
    import: 'default' 
  })
  
  for (const path in modules) {
    const key = path.replace('../assets/', '@/assets/')
    imageMap[key] = modules[path]
  }
  
  return imageMap
}

export function getImageFromMap(path) {
  const IMAGE_MAP = getImageMap()
  return IMAGE_MAP[path] || path
}
```

### SplitPane 组件

使用 Vue 3 Composition API 实现的分割面板：

```vue
<template>
  <div class="split-pane" :class="mode">
    <div class="split-pane-left" :style="leftStyle">
      <slot name="left" />
    </div>
    <div class="split-pane-divider" @mousedown="startDrag"></div>
    <div class="split-pane-right" :style="rightStyle">
      <slot name="right" />
    </div>
  </div>
</template>
```

支持：
- 水平/垂直分割（mode 属性）
- 双向绑定（v-model）
- 最小宽度限制（min 属性）
- 拖动事件（@on-move-start）

---

## 相关笔记

- [[Frontend Patterns]] — 开发模式
- [[UI Standards]] — 样式规范
- [[Layout Framework]] — 主框架布局
- [[Datawarehouse Module]] — 数据仓库模块
- [[Vue2 Migration Checklist]] — 未修复遗留问题

---

最后更新：2026-06-04
