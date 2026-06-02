<template>
  <base-dialog
    :title="dialogConfig.title"
    :width="dialogConfig.width"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
  >
    <div class="dialog-tip">{{ dialogConfig.tip }}</div>
  </base-dialog>
</template>

<script>
import { enablePolicy, deleteFn } from '@/api/dataJob/dataReconciliation'
import { BaseDialog } from '@/components/BaseDialog'
import commonMessage from '@/mixins/common-message'

export default {
  name: 'ConfimSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    type: {
      type: String,
      default: '',
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    selectionData: {
      type: Array,
      default: () => [],
    },
  },
  components: {
    BaseDialog,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {},
  data() {
    return {
      dialogVisible: false,
    }
  },
  methods: {
    handleClose() {
      this.$emit('close')
    },
    handleSubmit() {
      const { type } = this.dialogConfig
      this.$emit('updateValue', {}, type)
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-tip {
  display: flex;
  justify-content: center;
}
</style>
