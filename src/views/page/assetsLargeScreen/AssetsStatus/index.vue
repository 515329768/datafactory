<template>
  <div class="assets-status">
    <div class="panel-group">
      <div class="panel">
        <div class="title">原始库资产情况</div>
        <OriginalBase v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">资源库资产情况</div>
        <ResourceBase v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">主题库资产情况</div>
        <SubjectBase v-bind="$attrs" />
      </div>
      <div class="panel">
        <div class="title">标签库资产情况</div>
        <LabelBase v-bind="$attrs" />
      </div>
    </div>
  </div>
</template>

<script>
import OriginalBase from './components/OriginalBase'
import ResourceBase from './components/ResourceBase'
import SubjectBase from './components/SubjectBase'
import LabelBase from './components/LabelBase'
export default {
  name: 'AssetsStatus',
  components: {
    OriginalBase,
    ResourceBase,
    SubjectBase,
    LabelBase,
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
      }
    }
  }
}
</style>
