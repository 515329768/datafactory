<template>
  <df-base-dialog
    title="提交确认"
    width="400px"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
  >
    <div class="dialog-tip">即将选择的对账信息全部销账，继续操作？</div>
  </df-base-dialog>
</template>

<script>
import { cancelBill } from '@/api/dataJob/dataReconciliation'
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
    /**
     * @description 获取ids
     */
    getAccBillNos() {
      const accBillNos = []
      this.selectionData.forEach((item) => {
        accBillNos.push(item.acceptorBillNo)
      })
      return accBillNos.join(',')
    },
    /**
     * @description 销账方法
     */
    _cancelBill() {
      const params = {
        accBillNos: this.getAccBillNos(),
      }
      cancelBill(params)
        .then((res) => {
          this.$emit('updateValue')
          this._showMessage('销账成功！')
        })
        .catch((err) => {
          const message = err && err.message ? err.message : '销账失败！'
          this._showEorrMessage(message)
        })
    },
    /**
     * @description 取消
     */
    handleClose() {
      this.$emit('close')
    },
    /**
     * @description 提交
     */
    handleSubmit() {
      this._cancelBill()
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
