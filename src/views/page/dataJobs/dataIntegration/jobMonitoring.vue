<template>
  <div class="job-monitor">
    <el-tabs v-model="activeName" @tab-click="tabChange">
      <el-tab-pane label="作业概览" name="0">
        <jobMonitor ref="summary"></jobMonitor>
      </el-tab-pane>
      <el-tab-pane label="运行报表" name="1">
        <runMonitor></runMonitor>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import jobMonitor from './monitorPage/jobMonitor'
import runMonitor from './monitorPage/runMonitor'
export default {
  name: 'jobMonitoring',
  components: {
    jobMonitor,
    runMonitor,
  },
  data() {
    return {
      activeName: '0',
      // 首次打开页面
      loadFlag: true,
    }
  },
  mounted() {
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag) {
      this.tabChange()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    tabChange() {
      if (this.activeName == '0') {
        // resize 图表
        this.$refs.summary && this.$refs.summary.resizeChart()
      }
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
</style>

<style lang="scss" scoped>
.job-monitor {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #fff;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  :deep(.el-tabs) {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    .el-tabs__item:not(.is-active) {
      color: #818590;
    }
  }
  :deep(.el-tabs__header) {
    flex-shrink: 0;
  }
  :deep(.el-tabs__nav-wrap::after) {
    background-color: #e0e0e9;
  }
  :deep(.el-tabs__content) {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 20px 10px 10px;
  }
  :deep(.el-tab-pane) {
    height: 100%;
    display: flex;
    min-height: 0;
  }
}
</style>
