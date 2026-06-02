<template>
  <div class="assets-statistics">
    <div class="panel-group">
      <div class="panel" :class="version == 'tgj' ? 'panel-min-height' : ''">
        <div class="title">对外共享</div>
        <ExternalSharingCustom
          v-if="version == 'tgj'"
          :bigScreenData="bigScreenData"
        />
        <ServiceFactory v-else :bigScreenData="bigScreenData" />
      </div>
      <div class="panel" :class="version == 'tgj' ? 'panel-min-height' : ''">
        <div class="title" v-if="version == 'tgj'">资产使用情况</div>
        <AssetsUsage :bigScreenData="bigScreenData" />
      </div>
      <div
        class="panel"
        :class="version == 'tgj' ? 'panel-min-height' : ''"
        v-if="version == 'gxzd'"
      >
        <div class="title">数据地图资产</div>
        <ServicesBloodCustom :bigScreenData="bigScreenData" />
      </div>
    </div>
  </div>
</template>

<script>
import AssetsUsage from './components/AssetsUsage'
import ServiceFactory from './components/ServiceFactory'
import ExternalSharingCustom from '../AssetsStatus/components/ExternalSharingCustom'
import ServicesBloodCustom from '../AssetsStatus/components/ServicesBloodCustom'
export default {
  name: 'AssetsStatistics',
  props: {
    bigScreenData: Object,
  },
  components: {
    AssetsUsage,
    ServiceFactory,
    ExternalSharingCustom,
    ServicesBloodCustom,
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
.assets-statistics {
  width: 100%;
  height: 100%;
  .panel-group {
    height: 100%;
    .panel-min-height {
      min-height: 2.733rem;
    }
    .panel {
      padding: 0rem 0.2rem;
      .title {
        height: 0.683rem;
        padding-left: 20px;
        font-family: MicrosoftYaHei;
        font-size: 0.225rem;
        font-weight: normal;
        font-stretch: normal;
        line-height: 0.56rem;
        letter-spacing: 0rem;
        color: #ffffff;
        background: url(~@/assets/assetsbigscreen_images/title.png) no-repeat -15px;
      }
    }
  }
}
</style>
