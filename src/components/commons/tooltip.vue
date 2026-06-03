<template>
  <el-popover placement="right" width="200" trigger="hover" :content="message">
    <el-icon><el-icon-question /></el-icon>
  </el-popover>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
export default {
  components: {
    ElIconQuestion,
  },
  props: {
    message: {
      type: String,
      default: '空的字符串',
    },
  },
}
</script>
