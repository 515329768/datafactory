<template>
  <el-tooltip class="tooltip-custom-wrap" placement="top">
    <div
      class="tooltip-custom-content"
      :style="{ 'max-width': maxWidth }"
      slot="content"
    >
      {{ content }}
    </div>
    <el-icon class="ml-5"><el-icon-question /></el-icon>
  </el-tooltip>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
export default {
  components: {
    ElIconQuestion,
  },
  name: 'SubTitle',
  props: {
    content: {
      type: String,
      default: '',
    },
    maxWidth: {
      type: String,
      default: '200px',
    },
  },
  data() {
    return {}
  },
}
</script>

<style lang="scss" scoped>
.tooltip-custom-wrap {
  .tooltip-custom-content {
  }
}
</style>
