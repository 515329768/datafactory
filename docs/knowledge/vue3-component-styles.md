# Vue 3 Script 代码规范

> 项目当前状态：511 个组件使用 Options API，1 个组件（SplitPane）使用 Composition API + `setup()`，0 个使用 `<script setup>`。
>
> 本文档定义渐进式迁移目标和规范，适用于存量 Options API 组件维护和新组件开发。

---

## 1. 三种写法对比

| 特性 | Options API | Composition API (`setup()`) | `<script setup>` |
|------|-------------|---------------------------|-----------------|
| 项目使用量 | 511 组件 | 1 组件 | 0 组件 |
| 学习曲线 | 低 | 中 | 中 |
| 逻辑复用 | Mixins（有命名冲突风险） | Composables（无冲突） | Composables |
| TypeScript 支持 | 一般 | 好 | 最好 |
| 模板自动暴露 | 所有 data/methods | 需 `return` | 自动暴露顶层绑定 |

---

## 2. Options API 规范（当前主力）

因项目 511 个组件均为 Options API，新维护时请遵循以下组织顺序：

```javascript
export default {
  name: 'ComponentName',          // 1. 组件名称
  components: {},                  // 2. 局部注册组件
  props: { ... },                  // 3. Props 声明（已全部转为对象式）
  emits: [],                       // 4. Vue 3 新增：声明事件
  data() { return {} },            // 5. 响应式数据
  computed: { ... },               // 6. 计算属性
  watch: { ... },                  // 7. 侦听器
  created() {},                    // 8. 生命周期（按执行顺序）
  mounted() {},
  beforeUnmount() {},              // 注意：不用 beforeDestroy
  methods: { ... },                // 9. 方法
}
```

**约束：**
- `props` 必须用对象式声明（已完成 69 个组件迁移）
- 生命周期用 `beforeUnmount` 而非 `beforeDestroy`
- `filters` 选项不可用，用 methods 代替

---

## 3. Composition API + `setup()` 规范（适用新组件）

参考 `SplitPane/index.vue` 的写法模式：

```javascript
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

export default {
  name: 'ComponentName',
  props: {
    // 对象式声明
  },
  emits: ['event-name'],
  setup(props, { emit, slots, attrs }) {
    // ── 响应式状态 ──
    const count = ref(0)
    const user = reactive({ name: '', age: 0 })


    // ── 计算属性 ──
    const double = computed(() => count.value * 2)


    // ── 生命周期 ──
    onMounted(() => { /* 初始化 */ })
    onBeforeUnmount(() => { /* 清理 */ })


    // ── 方法 ──
    function handleClick() { count.value++ }


    // ⚠️ 必须 return 模板需要的绑定
    return { count, user, double, handleClick }
  },
}
```

---

## 4. `<script setup>` 规范（推荐新项目）

当前项目暂无使用，新页面建议优先采用：

```html
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

// ── Props ──
const props = defineProps({
  visible: { type: Boolean, default: false },
  title: { type: String, default: '' },
})

// ── Emits ──
const emit = defineEmits(['close', 'submit'])

// ── 响应式状态 ──
const form = ref({ name: '', desc: '' })
const loading = ref(false)

// ── 计算属性 ──
const isDisabled = computed(() => !form.value.name)

// ── 生命周期 ──
onMounted(() => { /* 初始化 */ })

// ── 方法（顶层函数自动暴露给模板）──
function handleSubmit() {
  loading.value = true
  emit('submit', form.value)
}
</script>
```

**优势：**
- 无需 `return`，顶层绑定自动暴露给模板
- 更少样板代码
- 更好的 TypeScript 推导

---

## 5. Options API → Composition API 迁移模式

### 5.1 data → ref/reactive

```javascript
// Options
data() { return { count: 0, user: { name: '' } } }

// Composition
const count = ref(0)
const user = reactive({ name: '' })
```

### 5.2 computed → computed

```javascript
// Options
computed: { double() { return this.count * 2 } }

// Composition
const double = computed(() => count.value * 2)
```

### 5.3 methods → 函数

```javascript
// Options
methods: { handleClick() { this.count++ } }

// Composition
function handleClick() { count.value++ }
```

### 5.4 watch → watch

```javascript
// Options
watch: { count(newVal) { console.log(newVal) } }

// Composition
watch(count, (newVal) => { console.log(newVal) })
```

### 5.5 生命周期映射

| Options API | Composition API |
|-------------|----------------|
| `created()` | 逻辑直接放在 `setup()` 或 `<script setup>` 顶层 |
| `mounted()` | `onMounted(() => {})` |
| `beforeUnmount()`（原名 `beforeDestroy`） | `onBeforeUnmount(() => {})` |
| `unmounted()`（原名 `destroyed`） | `onUnmounted(() => {})` |
| `watch` | `watch()` 或 `watchEffect()` |

---

## 6. 禁止使用的 Vue 2 遗留语法

| ❌ 禁止 | ✅ 替换为 | 原因 |
|---------|----------|------|
| `filters: { ... }` | methods 或 computed | Vue 3 已移除 |
| `beforeDestroy` | `beforeUnmount` | Vue 3 已废弃 |
| `destroyed` | `unmounted` | Vue 3 已废弃 |
| `:visible.sync` | `v-model` | Vue 3 已移除 `.sync` |
| `$listeners` | `$attrs` 继承 | Vue 3 已合并到 `$attrs` |
| `$children` | `$refs` 或 `provide/inject` | Vue 3 不推荐 |
| props 数组简写 | props 对象式声明 | 缺少类型校验 |

---

## 7. Composables 复用模式

对于跨组件的逻辑复用，用 Composables 替代 Vue 2 的 Mixins：

```javascript
// src/composables/usePage.js
import { ref, onMounted } from 'vue'

export function usePage(fetchFn) {
  const loading = ref(false)
  const data = ref([])

  async function loadData() {
    loading.value = true
    try {
      const res = await fetchFn()
      data.value = res.data
    } finally {
      loading.value = false
    }
  }

  onMounted(() => loadData())

  return { loading, data, loadData }
}
```

```html
<script setup>
import { usePage } from '@/composables/usePage'
import { getList } from '@/api/xxx'

const { loading, data } = usePage(getList)
</script>
```

---

## 8. 迁移优先级建议

| 优先级 | 场景 | 推荐写法 |
|--------|------|---------|
| **P0** | 新页面开发 | `<script setup>` |
| **P0** | 新组件/工具组件 | `Composition API + setup()` |
| **P1** | 修复已有组件时顺便迁移 | 迁移到 Composition API |
| **P2** | 批量迁移 | 保持 Options API |
| **P3** | 稳定模块 | 不主动迁移 |

---

## 参考资料

- [Vue 3 组合式 API 文档](https://cn.vuejs.org/guide/composition-api-introduction.html)
- [Vue 3 `<script setup>` 文档](https://cn.vuejs.org/api/sfc-script-setup.html)
- [Vue 2 → Vue 3 迁移指南](https://v3-migration.vuejs.org/zh/)

---

## 相关笔记

- [[Frontend Patterns]] — 编码模式
- [[Layout Framework]] — 主框架布局
- [[UI Standards]] — 样式规范
- [[Vue3 Migration Summary]] — Vue 3 迁移总结
