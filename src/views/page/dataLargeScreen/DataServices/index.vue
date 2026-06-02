<template>
  <div class="content-box">
    <div class="title-text">数据服务</div>
    <div class="panel-box">
      <div class="panel-item">
        <h2>资产总览</h2>
        <AssetOverview v-bind="$attrs" />
      </div>
      <div class="panel-item">
        <h2>资产共享</h2>
        <AssetSharing v-bind="$attrs" />
      </div>
      <div class="panel-item">
        <h2>数据服务</h2>
        <AssetServices v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import AssetOverview from './components/AssetOverview'
import AssetSharing from './components/AssetSharing'
import AssetServices from './components/AssetServices'
export default {
  name: 'DataServices',
  components: {
    AssetOverview,
    AssetSharing,
    AssetServices,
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
    display: flex;
    height: 2.75rem;
    .panel-item {
      flex: 1;
      h2 {
        width: 6.8rem;
        display: block;
        color: #1788f1;
        font-size: 0.23rem;
        font-weight: normal;
        background: url(~@/assets/bigscreen_images/line2.png) no-repeat center;
        background-size: 100%;
        margin: 0.25rem 0 0.083333rem 0.186667rem;
        padding: 0;
      }
    }
  }
}
</style>
