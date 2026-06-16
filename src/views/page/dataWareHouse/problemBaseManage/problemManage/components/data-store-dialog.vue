<template>
  <df-base-dialog
    title="问题数据保存周期配置"
    width="600px"
    top="100px"
    :visible="visible"
    :hide-foot="true"
    @close="handleClose"
    @submit="handleSubmit"
    :hideFoot="false"
    :loading="saveLoad"
  >
    <div class="dialog-detail">
      <df-sub-title
        title="问题数据保存规则"
        class="mb-10"
        pyTitle="WENTISHUJUBAOCUNGUIZE"
      />

      <div class="dialog-problem">
        <span>*</span>
        <div style="margin-right: 8px">问题数据存储周期：</div>
        <el-input
          size="small"
          type="number"
          style="width: 100px; margin-right: 8px"
          :min="1"
          v-model="saveDays"
        ></el-input>
        天
      </div>
    </div>
  </df-base-dialog>
</template>

<script>
import { DfBaseDialog } from '@/components/df-base-dialog'
import { DfSubTitle } from '@/components/df-sub-title'
import commonMessage from '@/mixins/common-message'
import { backDataStoreCfg, saveDataStoreCfg } from '@/api/dataProblem'

export default {
  name: 'ConfimSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    DfSubTitle,
    DfBaseDialog,
  },
  mixins: [commonMessage],
  computed: {},
  watch: {
    visible(val) {
      // 清空
      this.clearFn()

      if (val) this.initData()
    },
  },
  data() {
    return {
      dialogVisible: false,
      saveDays: null,
      saveLoad: false,
      loading: false,
    }
  },
  methods: {
    clearFn() {
      this.saveDays = null
    },
    initData() {
      backDataStoreCfg().then((res) => {
        this.saveDays = res.data || null
      })
    },
    handleClose() {
      this.$emit('close')
    },
    handleSubmit() {
      if (!this.saveDays) {
        this.$message.info('请输入问题数据存储周期')
        return
      }
      this.saveLoad = true
      saveDataStoreCfg({ saveDays: this.saveDays })
        .then((res) => {
          this.$message.success('保存成功!')
          this.$emit('close')
        })
        .catch()
        .finally(() => {
          this.saveLoad = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.dialog-detail {
  .dialog-problem {
    display: flex;
    align-items: center;
    flex: 1;
    flex-direction: row;
    span {
      margin-right: 10px;
      color: red;
    }
  }
  padding-top: 10px;
  .mb-10 {
    margin-bottom: 10px;
  }
}
</style>
