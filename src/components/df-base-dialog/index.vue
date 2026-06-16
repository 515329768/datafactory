<template>
  <!--title="title"-->
  <el-dialog
    lock-scroll
    append-to-body
    class="base-dialog"
    v-model="dialogVisible"
    :width="width"
    :top="top"
    :fullscreen="fullscreen"
    :close-on-click-modal="closeOnClickModal"
    @closed="handleClose"
  >
    <template #title><div class="base-dialog-title">
      {{ title }}
    </div></template>
    <div class="dialog-content">
      <slot></slot>
    </div>
    <template #footer><div class="dialog-footer" v-if="!hideFoot">
      <el-button @click="handleClose" size="small">{{ closeName }}</el-button>
      <el-button
        class="el-button-submit"
        type="primary"
        :loading="loading"
        @click="handleSubmit"
        size="small"
        >{{ submitName }}</el-button
      >
    </div></template>
  </el-dialog>
</template>

<script>
export default {
  name: 'df-base-dialog',
  components: {},
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    currentRows: {
      type: Array,
      default: () => [],
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    hideFoot: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: '',
    },
    width: {
      type: String,
      default: '400px',
    },
    top: {
      type: String,
      default: '15vh',
    },
    closeOnClickModal: {
      type: Boolean,
      default: false,
    },
    submitName: {
      type: String,
      default: '确 定',
    },
    closeName: {
      type: String,
      default: '取 消',
    },
    fullscreen: {
      type: Boolean,
      default: false,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    visible(val) {
      this.dialogVisible = val
    },
  },
  data() {
    return {
      dialogVisible: false,
    }
  },
  methods: {
    /**
     * @description 显示隐藏弹窗
     * @param {Boolean} flag true false
     */
    handleClose() {
      this.dialogVisible = false
      this.$emit('close', false)
    },
    /**
     * @description 提交表单
     */
    handleSubmit() {
      this.$emit('submit')
    },
  },
}
</script>

<style lang="scss" scoped>
.base-dialog {
  display: flex;
  flex-direction: column;
  :deep(.el-dialog__header){
    .base-dialog-title {
      font-size: 16px;
    }
  }
  :deep(.el-dialog__body){
    padding: 10px 15px;
  }
  .dialog-content {
    //max-height: calc(100vh - 180px);
  }
  .dialog-footer {
    text-align: center;
    .el-button-submit {
      margin-left: 50px;
    }
  }
}
</style>
