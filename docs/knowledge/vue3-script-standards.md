# Vue 3 脚本标准

> 本文档定义 Vue 3 SFC 的脚本写法、存量维护策略和迁移边界。

## 当前项目状态

- 存量组件以 Options API 为主。
- 新页面可以使用 Composition API 或 `<script setup>`，但要和所在模块风格一致。
- 维护旧页面时优先沿用原写法，不为了风格统一做大规模重构。

## Options API 标准顺序

```js
export default {
  name: 'ExamplePage',
  components: {},
  props: {},
  data() {
    return {}
  },
  computed: {},
  watch: {},
  created() {},
  mounted() {},
  methods: {},
}
```

要点：

- `data()` 返回对象，不在外部共享可变状态。
- API 调用集中在 `methods`，保持页面原有请求逻辑。
- 修改页面外壳时不改业务方法和接口参数。

## `<script setup>` 使用边界

适用：

- 新增轻量页面。
- 新增可复用逻辑较清晰的组件。
- 不依赖大量 Options API mixins 的场景。

不适用：

- 大型存量页面的小修小改。
- 强依赖 `this`、filters、复杂生命周期迁移的页面。
- 本轮需求只涉及样式或页面外壳时。

## 导入规范

- 使用 `@` 指向 `src/`。
- Element Plus 图标按需导入。
- 公共组件优先使用 `@/components/df-*` 路径。

示例：

```js
import { Search, Edit } from '@element-plus/icons'
import baseTable from '@/components/df-base-table/index'
```

## 模板规范

- 公共组件标签优先使用 kebab-case。
- 图标按钮统一使用 `<el-icon class="icon-op"><Edit /></el-icon>`。
- 查询按钮统一 `type="primary"`。
- 表格已有 `el-table` 就保留 `el-table`。

## 迁移原则

1. 小需求只做小改动，不重写组件结构。
2. 样式统一优先改全局样式和页面外壳。
3. 业务逻辑、接口、表格列、弹框内容不随样式需求重构。
4. 修改公共组件前先确认影响面。
