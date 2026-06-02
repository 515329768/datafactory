<template>
  <div class="assets-statistics">
    <div class="panel-group">
      <div class="panel" v-if="version == 'jz'">
        <div class="title">运营商数据日接入情况</div>
        <OperatorData :bigScreenData="bigScreenData" />
      </div>
      <div class="panel" v-else>
        <div class="title">原始库日接入情况</div>
        <OriginalChart :bigScreenData="bigScreenData" />
      </div>
      <div class="panel">
        <div class="title">字段分类</div>
        <FieldClassify :bigScreenData="bigScreenData" />
      </div>

      <div class="panel">
        <div class="title">资产使用情况</div>
        <AssetsUsage :bigScreenData="bigScreenData" />
      </div>
      <div class="panel" v-if="version == 'dz'">
        <div class="title">
          主题库资产 <span>({{ themeLibraryTableCount }})</span>
        </div>
        <SubjectBase :bigScreenData="bigScreenData" />
      </div>
      <div class="panel" v-else>
        <div class="title">对外共享</div>
        <ExternalSharing :bigScreenData="bigScreenData" />
      </div>
    </div>
  </div>
</template>

<script>
import OperatorData from './components/OperatorData'
import FieldClassify from './components/FieldClassify'
import AssetsUsage from './components/AssetsUsage'
import ExternalSharing from './components/ExternalSharing'
import OriginalChart from './components/OriginalChart'
import SubjectBase from '../AssetsStatus/components/SubjectBase'
export default {
  name: 'AssetsStatistics',
  props: {
    bigScreenData: Object,
  },
  components: {
    FieldClassify,
    OperatorData,
    AssetsUsage,
    ExternalSharing,
    OriginalChart,
    SubjectBase,
  },
  data() {
    return {
      themeLibraryTableCount: '',
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        this.themeLibraryTableCount = newVal.themeLibraryTableCount
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.assets-statistics {
  width: 100%;
  height: 100%;
  .panel-group {
    height: 100%;
    .panel {
      min-height: 2.733rem;
      padding: 0rem 0.2rem;
      .title {
        height: 0.683rem;
        padding-left: 0.517rem;
        font-family: MicrosoftYaHei;
        font-size: 0.225rem;
        font-weight: normal;
        font-stretch: normal;
        line-height: 0.56rem;
        letter-spacing: 0rem;
        color: #ffffff;
        background: url(~@/assets/assetsbigscreen_images/title.png) no-repeat
          center left;
        span {
          color: #ff9e01;
        }
      }
    }
  }
}
</style>
