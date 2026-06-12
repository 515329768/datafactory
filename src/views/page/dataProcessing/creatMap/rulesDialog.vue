<template>
  <div>
    <el-dialog
      :model-value="isShow"
      title="适配规则"
      width="750px"
      @close="closeDialog"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-tabs :model-value="activeTab" style="overflow: hidden; width: 100%">
        <el-tab-pane label="手动配置" name="rule">
          <div class="pd12">
            <rule-tab
              :dialog-visible="dialogVisible"
              :dialog-obj="dialogObj"
              v-bind="$attrs"
              v-on="$listeners"
              @change="changeFn"
            />
          </div>
        </el-tab-pane>
        <el-tab-pane label="引用配置" name="quote">
          <div class="pd12">
            <quote-tab
              :dialog-visible="dialogVisible"
              :dialog-obj="dialogObj"
              v-bind="$attrs"
              v-on="$listeners"
              @change="changeFn"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
  </div>
</template>

<script>
import ruleTab from './ruleTab.vue'
import quoteTab from './quoteTab.vue'

export default {
  name: 'rulesDialog',
  props: {
    dialogVisible: {
      type: null
    },
    dialogObj: {
      type: null
    }
  },
  data() {
    return {
      activeTab: 'rule',
      isShow: this.dialogVisible,
      isRuleChange: false,
      isQuoteChange: false,
    }
  },
  components: {
    'rule-tab': ruleTab,
    'quote-tab': quoteTab,
  },
  mounted() {},
  watch: {
    dialogVisible(val) {
      this.isShow = val
      this.activeTab = 'rule'
    },
    fileList: {
      handler(val) {
        console.log(val)
      },
      deep: true,
    },
  },
  methods: {
    changeFn(val, type) {
      if (type === 'rule') {
        this.isRuleChange = val
      } else {
        this.isQuoteChange = val
      }
    },
    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow)
    },
    beforeLeave(activeName) {
      return new Promise((resolve, reject) => {
        this.$confirm('您有更改未保存离开将丢失数据，确定离开吗?', '温馨提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'error',
        })
          .then((res) => {
            this.activeTab = activeName
            resolve()
          })
          .catch(() => {
            reject()
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.addRule {
  border: 1px solid #ebeef5;
  margin-top: -1px;
  padding: 12px 0;
  text-align: center;
  .rule-span {
    margin: 0 auto;
    display: flex;
    justify-content: center;
    width: 60px;
    cursor: pointer;
    span {
      color: #00c2de;
      display: inline-block;
      height: 18px;
      line-height: 18px;
    }
    span:first-child {
      width: 18px;
      height: 18px;
      border-radius: 200px;
      background-color: #00c2de;
      color: #fff;
    }
    span:last-child {
      margin-left: 3px;
      font-size: 14px;
    }
  }
}
.rule-upload {
  float: left;
  margin-right: 10px;
  :deep(.el-upload--text){
    border: none;
    display: inline-block;
    width: auto;
    height: auto;
    border-radius: 0;
  }
}
// :deep(.el-form-item__error){
//   top: 22px;
// }

.adapCity {
  width: 80%;
}
</style>

<style lang="scss">
.pd12 {
  padding: 12px;
}
</style>
