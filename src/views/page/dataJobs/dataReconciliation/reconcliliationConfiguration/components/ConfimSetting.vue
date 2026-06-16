<template>
  <df-base-dialog
    :title="dialogConfig.title"
    :width="dialogConfig.width"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
  >
    <div class="dialog-tip">{{ dialogConfig.tip }}</div>
  </df-base-dialog>
</template>

<script>
import { enablePolicy, deleteFn } from '@/api/dataJob/dataReconciliation'
import { DfBaseDialog } from '@/components/df-base-dialog'
import commonMessage from '@/mixins/common-message'

export default {
  name: 'ConfimSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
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
    DfBaseDialog,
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
    getPolicyIds() {
      const ids = []
      this.selectionData.forEach((item) => {
        ids.push(item.policyId)
      })
      return ids.join(',')
    },
    _enablePolicy(type) {
      const params = {
        enable: type,
        policyIds: this.getPolicyIds(),
      }
      enablePolicy(params)
        .then((res) => {
          this.$emit('updateValue')
          if (res.success) {
            this._showMessage(type === 'enable' ? '已启用！' : '已禁用！')
          } else {
            this._showEorrMessage(res.message)
          }
        })
        .catch((err) => {
          const message = err && err.message ? err.message : '操作失败！'
          this._showEorrMessage(message)
        })
    },
    _deleteFn() {
      const params = {
        policyIds: this.getPolicyIds(),
      }
      deleteFn(params)
        .then((res) => {
          this.$emit('updateValue')
          if (res.success) {
            this._showMessage('删除成功！')
          } else {
            this._showEorrMessage(res.message)
          }
        })
        .catch((err) => {
          const message = err && err.message ? err.message : '删除失败！'
          this._showEorrMessage(message)
        })
    },
    handleSubmit() {
      const { type } = this.dialogConfig
      type === 'del' ? this._deleteFn() : this._enablePolicy(type)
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
