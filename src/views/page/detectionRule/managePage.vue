<template>
  <el-card
    class="box-card cardClass manage-box"
    shadow="never"
    :style="{ height: scrollerHeight }"
  >
    <el-tabs
      v-model="configTabsValue"
      style="overflow: hidden; width: 100%; height: 100%"
    >
      <el-tab-pane
        label="数据集检测规则"
        style="margin-left: 5px"
        name="knowledgeBaseConfig"
      >
        <knowledgeBaseManagePage />
      </el-tab-pane>

      <el-tab-pane
        label="数据项检测规则"
        style="margin-left: 5px"
        name="ruleConfig"
      >
        <ruleConfigIndex />
      </el-tab-pane>
    </el-tabs>
  </el-card>
</template>

<script>
import ruleConfigIndex from './ruleConfig/ruleConfigPage'
import knowledgeBaseManagePage from './knowledgeBase/knowledgeBaseManagePage'
export default {
  name: 'detectionRuleIndex',
  components: {
    ruleConfigIndex,
    knowledgeBaseManagePage,
  },
  data() {
    return {
      configTabsValue: 'knowledgeBaseConfig',
    }
  },
  mounted() {
    //V1.7目前来讲跳转过来的都是到规则页面的
    if (
      this.$route.query.filterLinked ||
      this.$route.query.fieldId ||
      this.$route.query.jumpType
    ) {
      this.configTabsValue = 'ruleConfig'
    }
  },
  methods: {},
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 90 + 'px'
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
.manage-box {
  border: 0 !important;
  border-radius: 0;
  margin: 0 !important;
  padding: 15px;
  .el-tabs__header {
    margin-left: -15px;
  }
  .el-card__body {
    padding: 0 !important;
  }
  .el-tabs__nav-wrap::after {
    background-color: #e0e0e9;
  }
}
</style>
