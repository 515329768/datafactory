<template>
  <div class="total-assets">
    <AssetsMap :bigScreenData="bigScreenData" />
    <DataAssets :bigScreenData="bigScreenData" />
  </div>
</template>

<script>
import AssetsMap from './components/AssetsMap'
import DataAssets from './components/DataAssets'
export default {
  name: 'TotalAssetsDz',
  props: {
    bigScreenData: Object,
  },
  components: {
    AssetsMap,
    DataAssets,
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
  padding-top: 0.625rem;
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
    .content {
      height: 2.05rem;
      background: url(~@/assets/assetsbigscreen_images/juxing.png) no-repeat;
      background-size: 100% 100%;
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
