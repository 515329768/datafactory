<template>
  <div class="assets-status">
    <div class="panel-group">
      <div class="panel">
        <div class="title">原始库日接入情况</div>
        <OriginalChart v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">运营商数据日接入情况</div>
        <OperatorData v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">数据组织资产</div>
        <OrganizationCategoryCustom v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import OrganizationCategoryCustom from './components/OrganizationCategoryCustom'
import OriginalChart from '../AssetsStatistics/components/OriginalChart'
import OperatorData from '../../assetsLargeScreen/AssetsStatistics/components/OperatorData'
export default {
  name: 'AssetsStatusZd',
  // props: {
  //     bigScreenData: Object,
  // },
  components: {
    OrganizationCategoryCustom,
    OriginalChart,
    OperatorData,
  },
  data() {
    return {
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {},
}
</script>

<style lang="scss" scoped>
.assets-status {
  width: 100%;
  height: 100%;
  .panel-group {
    height: 100%;
    .panel {
      min-height: 3.588rem;
      padding: 0rem 0.2rem;
      .title {
        height: 0.683rem;
        // padding-left: 0.517rem;
        padding-left: 15px;
        font-family: MicrosoftYaHei;
        font-size: 0.225rem;
        font-weight: normal;
        font-stretch: normal;
        line-height: 0.56rem;
        letter-spacing: 0rem;
        color: #ffffff;
        // background: url(~@/assets/assetsbigscreen_images/title.png) no-repeat center left;
        background: url(~@/assets/assetsbigscreen_images/title.png) no-repeat -20px;
        span {
          color: #ff9e01;
        }
      }
    }
  }
}
</style>
