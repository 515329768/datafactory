<template>
  <div class="assets-status">
    <div class="panel-group">
      <div class="panel">
        <div class="title">数据组织资产</div>
        <OrganizationCategoryCustom v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">数据地图资产</div>
        <ServicesBloodCustom v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">对外共享</div>
        <ExternalSharingCustom v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import OrganizationCategoryCustom from './components/OrganizationCategoryCustom'
import ServicesBloodCustom from './components/ServicesBloodCustom'
import ExternalSharingCustom from './components/ExternalSharingCustom'
export default {
  name: 'AssetsStatus',
  // props: {
  //     bigScreenData: Object,
  // },
  components: {
    OrganizationCategoryCustom,
    ServicesBloodCustom,
    ExternalSharingCustom,
  },
  data() {
    return {}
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
