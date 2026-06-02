<template>
  <div class="content-box">
    <div class="title-text">数据治理</div>
    <div class="panel-box">
      <div class="panel-item one">
        <h2>数据血缘关系</h2>
        <ServicesBlood v-bind="$attrs" />
      </div>
      <div class="panel-item two">
        <h2>数据质量定义</h2>
        <ServicesQuality v-bind="$attrs" />
      </div>
      <div class="panel-item three">
        <h2>标准定义</h2>
        <ServicesStandard v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import ServicesBlood from './components/ServicesBlood'
import ServicesQuality from './components/ServicesQuality'
import ServicesStandard from './components/ServicesStandard'
export default {
  name: 'ResourceServices',
  components: {
    ServicesBlood,
    ServicesQuality,
    ServicesStandard,
  },
}
</script>

<style lang="scss" scoped>
.content-box {
  width: 100%;
  height: 100%;
  background: url(~@/assets/bigscreen_images/list-bg.png) no-repeat;
  background-size: 100% 100%;
  .title-text {
    font-size: 0.25rem;
    text-align: center;
    color: #e5e5e5;
    line-height: 0.4rem;
    letter-spacing: 2px;
  }
  .panel-box {
    height: 3.5rem;
    display: flex;
    h2 {
      width: 6rem;
      display: block;
      color: #1788f1;
      font-size: 0.23rem;
      font-weight: normal;
      background: url(~@/assets/bigscreen_images/line2.png) no-repeat center;
      background-size: 100%;
      padding: 0;
      margin: 0.25rem 0 0.083333rem 0.186667rem;
    }
    .panel-item {
      &.one {
        width: 33.33%;
      }
      &.two {
        width: 49.965%;
        h2 {
          width: 9.7rem;
          background: url(~@/assets/bigscreen_images/line3.png) no-repeat center;
          background-size: 100%;
        }
      }
      &.three {
        width: 16.705%;
        h2 {
          width: 3.3rem;
          background: url(~@/assets/bigscreen_images/line4.png) no-repeat center;
          background-size: 100%;
        }
      }
    }
  }
}
</style>
