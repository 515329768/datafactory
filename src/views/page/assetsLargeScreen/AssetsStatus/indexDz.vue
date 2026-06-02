<template>
  <div class="assets-status">
    <div class="panel-group">
      <div class="panel">
        <div class="title">
          原始库资产 <span>({{ originalTableCount }})</span>
        </div>
        <OriginalBase :bigScreenData="bigScreenData" />
      </div>
      <div class="panel">
        <div class="title">
          原始业务库资产 <span>({{ originalBusinessTableCount }})</span>
        </div>
        <BusinessBase :bigScreenData="bigScreenData" />
      </div>
      <div class="panel">
        <div class="title">
          资源库资产 <span>({{ resourceLibraryTableCount }})</span>
        </div>
        <ResourceBase :bigScreenData="bigScreenData" />
      </div>
      <div class="panel">
        <div class="title">对外共享</div>
        <ExternalSharing :bigScreenData="bigScreenData" />
      </div>
    </div>
  </div>
</template>

<script>
import OriginalBase from './components/OriginalBase'
import ResourceBase from './components/ResourceBase'
import BusinessBase from './components/BusinessBase'
import ExternalSharing from '../AssetsStatistics/components/ExternalSharing'
export default {
  name: 'AssetsStatusDz',
  props: {
    bigScreenData: Object,
  },
  components: {
    OriginalBase,
    ResourceBase,
    BusinessBase,
    ExternalSharing,
  },
  data() {
    return {
      originalTableCount: '',
      originalBusinessTableCount: '',
      resourceLibraryTableCount: '',
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        this.originalTableCount = newVal.originalTableCount
        this.originalBusinessTableCount = newVal.originalBusinessTableCount
        this.resourceLibraryTableCount = newVal.resourceLibraryTableCount
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.assets-status {
  width: 100%;
  height: 100%;
  .panel-group {
    height: 100%;
    .panel {
      min-height: 2.733rem;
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
