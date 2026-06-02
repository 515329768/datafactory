<template>
  <div class="total-assets">
    <div class="count-div">
      <div class="title">
        <h5>数据总资产</h5>
      </div>
      <div class="content-bg"></div>
      <div class="content">
        <div class="item left">
          <div>
            <span class="description">日增量</span>
            <span
              class="count"
              style="color: #19749d"
              v-bind:title="totalDataProperty.dailyIncrement + '亿条'"
              >{{ totalDataProperty.dailyIncrement }}亿条</span
            >
          </div>
          <div>
            <span class="description">数据总量</span>
            <span
              class="count"
              style="color: #199d9b"
              v-bind:title="totalDataProperty.dataTotalVolume + '亿条'"
              >{{ totalDataProperty.dataTotalVolume }}亿条</span
            >
          </div>
        </div>
        <div class="item right">
          <div>
            <span class="description">已用存储</span>
            <span
              class="count"
              style="color: #19749d"
              v-bind:title="totalDataProperty.totalStorageUsed + 'PB'"
              >{{ totalDataProperty.totalStorageUsed }}PB</span
            >
          </div>
          <div>
            <span class="description">总存储</span>
            <span
              class="count"
              style="color: #199d9b"
              v-bind:title="totalDataProperty.totalStorage + 'PB'"
              >{{ totalDataProperty.totalStorage }}PB</span
            >
          </div>
        </div>
        <div class="clearfix"></div>
      </div>
    </div>
    <AssetsMap :bigScreenData="bigScreenData" />
    <StorageStatus :bigScreenData="bigScreenData" />
  </div>
</template>

<script>
import AssetsMap from './components/AssetsMap'
import StorageStatus from './components/StorageStatus'
export default {
  name: 'TotalAssets',
  props: {
    bigScreenData: Object,
  },
  components: {
    AssetsMap,
    StorageStatus,
  },
  data() {
    return {
      totalDataProperty: {
        dailyIncrement: 0,
        totalStorageUsed: 0,
        dataTotalVolume: 0,
        totalStorage: 0,
      },
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.totalDataProperty) {
        this.totalDataProperty = newVal.totalDataProperty
      }
    },
  },
  mounted() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.total-assets {
  width: 100%;
  height: 100%;
  position: relative;
  .count-div {
    height: 2.613rem;
    background: url(~@/assets/assetsbigscreen_images/kuang.png) no-repeat top
      center;
    background-size: 100% 100%;
    .title {
      height: 0.563rem;
      text-align: center;
      h5 {
        line-height: 0.563rem;
        font-family: MicrosoftYaHei;
        font-size: 0.225rem;
        font-weight: normal;
        font-stretch: normal;
        letter-spacing: 0rem;
        color: #ffffff;
        background: url(~@/assets/assetsbigscreen_images/data-assets.png)
          no-repeat center;
      }
    }
    .content-bg {
      width: 100%;
      height: 2.05rem;
      background: url(~@/assets/assetsbigscreen_images/juxing.png) no-repeat;
      background-size: 100% 100%;
      position: absolute;
      z-index: -1;
    }
    .content {
      height: 2.05rem;
      span {
        font-weight: 600;
        font-stretch: normal;
        letter-spacing: 0rem;
        color: #ffffff;
        float: left;
        display: block;
        line-height: 0.575rem;
        margin-bottom: 0.238rem;
      }
      .count {
        font-family: AdobeHeitiStd-Regular;
        font-size: 0.4rem;
        letter-spacing: 0.05rem;
        width: 70%;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
      }
      .description {
        font-family: MicrosoftYaHei;
        font-size: 0.2rem;
        width: 30%;
      }
      .item {
        width: 50%;
        height: 100%;
        float: left;
        padding: 0.3rem 0rem 0.323rem 0.425rem;
        &.left {
        }
        &.right {
        }
      }
    }
  }
}
</style>
