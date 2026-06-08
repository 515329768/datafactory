<template>
  <el-dialog title="过滤条件" :model-value="dialogVisible" @update:model-value="$emit('update:dialogVisible', $event)" width="500px" @close="hideDialog">
    <div>过滤配置</div>
    <template #footer><span>
      <el-button @click="hideDialog">取消</el-button>
      <el-button type="primary" @click="hideDialog">确定</el-button>
    </span></template>
  </el-dialog>
</template>

<script>
export default {
  name: 'filterDialog',
  props: {
    dialogVisible: Boolean,
    dialogObj: Object,
    sourceList: Array,
  },
  methods: {
    hideDialog() {
      this.$emit('hideDialog')
    },
  },
}
</script>
