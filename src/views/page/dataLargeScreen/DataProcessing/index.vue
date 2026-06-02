<template>
  <div class="content-box">
    <div class="title-text">数据处理</div>
    <div class="panel-box">
      <div class="panel">
        <h2>数据处理概况信息</h2>
        <ProcessOptionInfo v-bind="$attrs" />
      </div>
      <div class="panel panel1">
        <h2>数据处理节点信息</h2>
        <ProcessNodeInfo v-bind="$attrs" />
      </div>
      <div class="panel panel2">
        <h2>数据处理量统计</h2>
        <ProcessWeekIncrease v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import ProcessOptionInfo from './components/ProcessOptionInfo'
import ProcessNodeInfo from './components/ProcessNodeInfo'
import ProcessWeekIncrease from './components/ProcessWeekIncrease'
export default {
  name: 'DataProcessing',
  components: {
    ProcessOptionInfo,
    ProcessNodeInfo,
    ProcessWeekIncrease,
  },
}
</script>

<style lang="scss" scoped>
.content-box {
  width: 100%;
  height: 100%;
  background: url(~@/assets/bigscreen_images/first-bg.png) no-repeat;
  background-size: 100% 100%;
  .title-text {
    font-size: 0.25rem;
    text-align: center;
    color: #e5e5e5;
    line-height: 0.4rem;
    letter-spacing: 2px;
  }
  .panel-box {
    padding-top: 0.216667rem;
    .panel {
      position: relative;
      height: 1.8rem;
      padding: 0 0.2rem;
      margin-bottom: 0.416667rem;
      &.panel1 {
        height: 3.2rem;
      }
      &.panel2 {
        height: 3.4rem;
      }
      h2 {
        color: #1788f1;
        font-size: 0.23rem;
        font-weight: normal;
        background: url(~@/assets/bigscreen_images/line-bg.png) no-repeat center;
        background-size: 100%;
      }
    }
  }
}
</style>
