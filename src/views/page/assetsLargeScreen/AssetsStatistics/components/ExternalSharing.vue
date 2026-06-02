<template>
  <div class="external-sharing">
    <div class="box">
      <div class="icon-dz-1" v-if="version == 'dz'"></div>
      <div class="icon" v-else>
        <img src="~@/assets/assetsbigscreen_images/share-data-type.png" />
      </div>
      <h5 title="共享数据种类">共享数据种类</h5>
      <h6 v-bind:title="publishInfo.publishDataTypes">
        {{ publishInfo.publishDataTypes }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon-dz-2" v-if="version == 'dz'"></div>
      <div class="icon" v-else>
        <img
          src="~@/assets/assetsbigscreen_images/share-service-interface.png"
        />
      </div>
      <h5 title="共享服务接口数">共享服务接口数</h5>
      <h6 v-bind:title="publishInfo.publishServiceTypes">
        {{ publishInfo.publishServiceTypes }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon-dz-3" v-if="version == 'dz'"></div>
      <div class="icon" v-else>
        <img src="~@/assets/assetsbigscreen_images/share-data-count.png" />
      </div>
      <h5 title="共享数据量">共享数据量</h5>
      <h6 v-bind:title="publishInfo.publishDataInfoCountStr">
        {{ publishInfo.publishDataInfoCountStr }}
      </h6>
    </div>
    <div class="line"></div>
    <div class="box">
      <div class="icon-dz-4" v-if="version == 'dz'"></div>
      <div class="icon" v-else>
        <img src="~@/assets/assetsbigscreen_images/interface-used-times.png" />
      </div>
      <h5 title="接口调用次数">接口调用次数</h5>
      <h6 v-bind:title="publishInfo.publishServiceInfoCountStr">
        {{ publishInfo.publishServiceInfoCountStr }}
      </h6>
    </div>
    <div class="clearfix"></div>
    <div v-show="dataDialogVisible" class="dialog-div">
      <div class="dialog-title">数据共享详情</div>
      <div class="dialog-table dialog-table-header">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr>
              <td>
                <span>数据名称</span>
              </td>
              <td>
                <span>数据记录数</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="dialog-table dialog-table-body">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr v-for="(item, index) in dataDetailData" :key="index">
              <td>
                <span v-bind:title="item.c1">{{ item.c1 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c2">{{ item.c2 }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div v-show="serviceDialogVisible" class="dialog-div">
      <div class="dialog-title">服务共享详情</div>
      <div class="dialog-table dialog-table-header">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr>
              <td>
                <span>服务接口名称</span>
              </td>
              <td>
                <span>调用次数</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="dialog-table dialog-table-body">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr v-for="(item, index) in serviceDetailData" :key="index">
              <td>
                <span v-bind:title="item.c1">{{ item.c1 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c2">{{ item.c2 }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ExternalSharing',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      publishInfo: {
        publishDataTypes: 0,
        publishServiceTypes: 0,
        publishDataInfoCount: 0,
        publishDataInfoCountStr: '0条',
        publishServiceInfoCount: 0,
        publishServiceInfoCountStr: '0次',
      },
      dataDialogVisible: false,
      serviceDialogVisible: false,
      serviceDetailData: [],
      dataDetailData: [],
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.publishInfo) {
        this.publishInfo = newVal.publishInfo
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
  height: 1.48rem;
  padding-left: 0.2rem;
  position: relative;
  font-size: 0.175rem;
  .box {
    float: left;
    width: 1.4rem;
    height: 1.163rem;
    text-align: center;
    .icon {
      width: 0.625rem;
      height: 0.538rem;
      margin: 0 auto;
      position: relative;
      background-image: url(~@/assets/assetsbigscreen_images/circle-bg.png);
      background-position: center;
      background-repeat: no-repeat;
      background-size: 100% 100%;
      img {
        position: absolute;
        width: 0.225rem;
        height: 0.225rem;
        top: 0.1rem;
        left: 0.2rem;
        z-index: 999;
      }
    }
    .icon-dz-1 {
      width: 1rem;
      height: 0.875rem;
      margin: 0 auto;
      background: url(~@/assets/assetsbigscreen_images/share-data-type-dz.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-2 {
      width: 1rem;
      height: 0.875rem;
      margin: 0 auto;
      background: url(~@/assets/assetsbigscreen_images/share-service-interface-dz.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-3 {
      width: 1rem;
      height: 0.875rem;
      margin: 0 auto;
      background: url(~@/assets/assetsbigscreen_images/share-data-count-dz.png)
        no-repeat center;
      background-size: 100% 100%;
    }
    .icon-dz-4 {
      width: 1rem;
      height: 0.875rem;
      margin: 0 auto;
      background: url(~@/assets/assetsbigscreen_images/interface-used-times-dz.png)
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

  .dialog-div {
    width: 3.925rem;
    height: 6.275rem;
    position: absolute;
    bottom: 2.063rem;
    left: 1.512rem;
    padding: 0.125rem 0.263rem 0.25rem 0.263rem;
    z-index: 999;
    background: url(~@/assets/assetsbigscreen_images/two-column.png) no-repeat
      center;
    background-size: 108% 104.5%;
    .dialog-title {
      height: 0.513rem;
      margin-bottom: 0.2rem;
      background: url(~@/assets/assetsbigscreen_images/two-column-title.png)
        no-repeat center left;
      background-position-x: -0.1rem;
      padding-left: 0.338rem;
      font-family: MicrosoftYaHei;
      font-size: 0.225rem;
      font-weight: normal;
      font-stretch: normal;
      line-height: 0.513rem;
      letter-spacing: 0rem;
      color: #ffffff;
    }
    .dialog-table {
      table {
        width: 100%;
        td {
          width: 50%;
          padding-left: 0.133333rem;
          font-size: 0.175rem;
          line-height: 0.463rem;
          color: #ffffff;
          text-overflow: ellipsis;
          display: inline-block;
          white-space: nowrap;
          overflow: hidden;
        }
      }
    }
    .dialog-table-header {
      table {
        background-color: #145c98;
        tr {
          height: 0.5rem;
          line-height: 0.463rem;
          vertical-align: middle;
        }
        td {
          font-family: MicrosoftYaHei-Bold;
        }
      }
    }
    .dialog-table-body {
      height: 4.575rem;
      overflow-y: auto;
      table {
        td {
          font-family: MicrosoftYaHei;
        }
        tr:nth-child(odd) {
          background-color: rgba(35, 41, 203, 0.18);
        }
        tr:nth-child(even) {
          background-color: rgba(35, 126, 203, 0.2);
        }
      }
    }
  }
}
</style>
