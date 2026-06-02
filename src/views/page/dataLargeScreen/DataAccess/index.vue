<template>
  <div class="content-box">
    <div class="title-text">数据接入</div>
    <div class="panel-box">
      <div class="panel">
        <h2>数据接入概况信息</h2>
        <AccessSurvey v-bind="$attrs" />
      </div>
      <div class="panel panel1">
        <h2>数据接入节点信息</h2>
        <AccessNodeInfo v-bind="$attrs" />
      </div>
      <div class="panel panel2">
        <h2>数据接入量统计</h2>
        <AccessWeekIncrease v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import AccessSurvey from './components/AccessSurvey'
import AccessNodeInfo from './components/AccessNodeInfo'
import AccessWeekIncrease from './components/AccessWeekIncrease'
export default {
  name: 'DataAccess',
  components: {
    AccessSurvey,
    AccessNodeInfo,
    AccessWeekIncrease,
  },
  data() {
    return {}
  },
  created() {},
  methods: {},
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
    padding-top: 0.083333rem;
    .panel {
      position: relative;
      height: 2.416667rem;
      padding: 0 0.2rem;
      margin-bottom: 0.416667rem;
      &.panel1 {
        height: 2.666667rem;
      }
      &.panel2 {
        height: 3.166667rem;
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
