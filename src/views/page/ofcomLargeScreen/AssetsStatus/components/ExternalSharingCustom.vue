<template>
  <div class="external-sharing">
    <div class="title-row">
      <h6 class="title">服务工厂</h6>
    </div>
    <div class="box">
      <div class="icon icon-dz-1"></div>
      <h5 title="共享数据种类">共享数据种类</h5>
      <h6 v-bind:title="publishInfo.publishDataTypes">
        {{ publishInfo.publishDataTypes }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon icon-dz-2"></div>
      <h5 title="共享服务数">共享服务数</h5>
      <h6 v-bind:title="publishInfo.publishServiceTypes">
        {{ publishInfo.publishServiceTypes }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon icon-dz-3"></div>
      <h5 v-if="version == 'tgj'" title="共享应用系统">共享应用系统</h5>
      <h5 v-else title="服务调用次数">服务调用次数</h5>
      <h6 v-bind:title="publishInfo.publishServiceInfoCountStr">
        {{ publishInfo.publishServiceInfoCountStr }}
      </h6>
    </div>
    <div class="clearfix"></div>
    <div class="title-row">
      <h6 class="title">服务总线</h6>
    </div>
    <div class="box">
      <div class="icon icon-dz-4"></div>
      <h5 v-if="version == 'tgj'" title="申请数据种类">申请数据种类</h5>
      <h5 v-else title="注册平台数">注册平台数</h5>
      <h6 v-bind:title="pyPublishInfo.registerPlatformCountStr">
        {{ pyPublishInfo.registerPlatformCountStr }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon icon-dz-5"></div>
      <h5 v-if="version == 'tgj'" title="申请服务数">申请服务数</h5>
      <h5 v-else title="注册服务数">注册服务数</h5>
      <h6 v-bind:title="pyPublishInfo.registerServiceCountStr">
        {{ pyPublishInfo.registerServiceCountStr }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon icon-dz-6"></div>
      <h5 title="服务调用次数">服务调用次数</h5>
      <h6 v-bind:title="pyPublishInfo.publishServiceInfoCountStr">
        {{ pyPublishInfo.publishServiceInfoCountStr }}
      </h6>
    </div>
    <div class="clearfix"></div>
  </div>
</template>

<script>
export default {
  name: 'ExternalSharingCustom',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      publishInfo: {
        publishDataTypes: 0,
        publishServiceTypes: 0,
        publishServiceInfoCount: 0,
        publishServiceInfoCountStr: '0次',
      },
      pyPublishInfo: {
        registerPlatformCountStr: '0',
        registerServiceCountStr: '0',
        publishServiceInfoCountStr: '0',
      },
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.publishInfo) {
        this.publishInfo = newVal.publishInfo
      }
      if (null != newVal && null != newVal.pyPublishInfo) {
        this.pyPublishInfo = newVal.pyPublishInfo
      }
    },
  },
  mounted() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.external-sharing {
  width: 100%;
  // height: 4.463rem;
  padding-left: 0.34rem;
  position: relative;
  font-size: 0.175rem;
  margin-bottom: 0.15rem;
  .box {
    float: left;
    width: 1.8rem;
    text-align: center;
    .icon {
      width: 1rem;
      height: 1rem;
      margin: 0 auto;
    }
    .icon-dz-1 {
      background: url(~@/assets/assetsbigscreen_images/share-icon-1.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-2 {
      background: url(~@/assets/assetsbigscreen_images/share-icon-2.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-3 {
      background: url(~@/assets/assetsbigscreen_images/share-icon-3.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-4 {
      background: url(~@/assets/assetsbigscreen_images/share-icon-4.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-5 {
      background: url(~@/assets/assetsbigscreen_images/share-icon-5.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-6 {
      background: url(~@/assets/assetsbigscreen_images/share-icon-6.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    h5 {
      font-family: MicrosoftYaHei;
      font-size: 0.175rem;
      font-weight: normal;
      color: #ffffff;
      margin: 0.175rem 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    h6 {
      font-family: MicrosoftYaHei;
      font-size: 0.175rem;
      font-weight: normal;
      color: #ff9e01;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  .line {
    background: #124e92;
    width: 0.013rem;
    height: 0.563rem;
    margin: 0.313rem 0 0.288rem 0;
    float: left;
  }

  .title-row {
    padding-left: 0.125rem;
    margin: 0.045rem 0rem;
    background: url(~@/assets/assetsbigscreen_images/split.png) no-repeat center
      left;
    .title {
      font-family: MicrosoftYaHei;
      line-height: 0.4rem;
      color: #ffffff;
      margin: 0;
      font-size: 0.175rem;
      font-weight: normal;
    }
  }
}
</style>
