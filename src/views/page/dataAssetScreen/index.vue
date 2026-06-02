<template>
  <div class="data-asset-screen">
    <TopTitle class="top-title" :title="title" />
    <div class="screen-content">
      <div class="screen-content-left">
        <DataReconciliation :data="screenData.dataRecon" />
        <!--数据对账-->
        <DataBloodline
          class="data-bloodline mt3"
          :data="screenData.dataBlood"
        />
        <!--数据血缘-->
        <DataAccessVolume class="mt3" :data="screenData.dataAccessSums" />
        <!--数据接入量-->
      </div>
      <div class="screen-content-center">
        <DataCenter
          :realTimeLibrary="platformAssets.realTimeLibrary"
          :offlineLibrary="platformAssets.offlineLibrary"
        />
      </div>
      <div class="screen-content-right">
        <DataAlarm :data="screenData.dataAlarms" />
        <!--数据告警-->
        <DataResources
          class="data-resources"
          :data="screenData.dataResources"
        />
        <!--数据资源-->
        <ExternalServices
          class="external-services"
          :kexin="externalServer.kexin"
          :wangan="externalServer.wangan"
        />
        <!--对外服务-->
        <DataHeat class="data-heat" :data="screenData.dataUseHots" />
        <!--数据热度-->
      </div>
    </div>
    <BtnLink class="btn-link" :data="linkList" />
    <div class="screen-left-bg absolute"></div>
    <div class="screen-right-bg absolute"></div>
    <div class="screen-bottom-bg absolute"></div>
  </div>
</template>

<script>
import '@/assets/dataAssetScreen/font/index.css' //字体
import {
  TopTitle,
  BtnLink,
  DataAccessVolume,
  DataAlarm,
  DataBloodline,
  DataHeat,
  DataCenter,
  DataReconciliation,
  DataResources,
  ExternalServices,
} from './components/index'
import { getPropertyLargeScreenDataForNB } from '@/api/assetsBigscreen'
const { largeSreenArea, assetsLargeSreenInterval } = window
let intervalClear = null
export default {
  name: 'dataAssetScreen',
  components: {
    TopTitle,
    BtnLink,
    DataAccessVolume,
    DataAlarm,
    DataBloodline,
    DataHeat,
    DataCenter,
    DataReconciliation,
    DataResources,
    ExternalServices,
  },
  data() {
    return {
      title: largeSreenArea || '数据资产大屏',
      assetsLargeSreenInterval: assetsLargeSreenInterval
        ? assetsLargeSreenInterval * 1000
        : '',
      linkList: window.largeSreenLinks || [],
      loading: false,
      screenData: {},
      platformAssets: {
        realTimeLibrary: {},
        offlineLibrary: {},
      },
      externalServer: {
        kexin: {},
        wangan: {},
      },
      intervalClear: null,
    }
  },
  created() {
    this.getData()
    if (this.assetsLargeSreenInterval)
      this.intervalData(this.assetsLargeSreenInterval) // assetsLargeSreenInterval存在开启定时
  },
  beforeDestroy() {
    clearInterval(intervalClear)
  },
  methods: {
    /**
     * 定时刷新数据
     * @param {Number} timer 刷新时间
     */
    intervalData(timer) {
      if (intervalClear) clearInterval(intervalClear)
      intervalClear = setInterval(() => {
        this.getData()
      }, timer)
    },
    /**
     * 获取接口数据
     */
    getData() {
      this.loading = true
      getPropertyLargeScreenDataForNB()
        .then((res) => {
          const { result, status } = res
          if (`${status}` !== '1') {
            this.$message.error(res.message)
          } else {
            this.screenData = result
            this.platformAssets = result.platformAssets
            this.externalServer = result.externalServer
          }
        })
        .catch((err) => {
          this.$message.error(err.message)
        })
        .finally(() => {
          this.loading = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.data-asset-screen {
  width: 100vw;
  height: 100vh;
  background: url('~@/assets/dataAssetScreen/images/bj.png') no-repeat center
    top;
  overflow: hidden;
  position: relative;
  z-index: 1;
  .absolute {
    position: absolute;
  }
  .mt3 {
    margin-top: 1.5rem;
  }
  .screen-content {
    // position: relative;
    // z-index: 2;
    display: flex;
    width: calc(100vw - 3.75rem);
    margin: 0 auto;
    &-center {
      flex: auto;
    }
    &-left {
      width: 26.25rem;
      margin-top: -1.5rem;
    }
    &-center {
      width: 26.25rem;
      top: 6.875rem;
    }
    &-right {
      width: 26.25rem;
      margin-top: -1.5rem;
      .data-resources {
        margin-top: 1rem;
      }
      .data-heat {
      }
    }
  }
  .screen-left-bg {
    width: 19.875rem;
    height: 100%;
    top: 0;
    left: 0;
    background: url('~@/assets/dataAssetScreen/images/screenLeftBg.png')
      no-repeat center top;
    background-size: cover;
  }
  .screen-right-bg {
    width: 19.8125rem;
    height: 100%;
    top: 0;
    right: 0;
    background: url('~@/assets/dataAssetScreen/images/screenRightBg.png')
      no-repeat center top;
    background-size: cover;
  }
  .screen-bottom-bg {
    width: 100%;
    height: 3.375rem;
    bottom: 0;
    background: url('~@/assets/dataAssetScreen/images/screenBottomBg.png')
      no-repeat center top;
    background-size: cover;
  }
  .btn-link {
    width: 40.625rem;
    height: 7.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 1.375rem;
    color: #fff;
    position: absolute;
    bottom: 54px;
    left: calc(50% - 325px);
  }
}
@media screen and (min-width: 1900px) and (min-height: 981px) {
  .data-asset-screen {
    .mt3 {
      margin-top: 1.875rem;
    }
    .screen-content {
      &-center {
        flex: auto;
      }
      &-left {
        margin-top: -0.5rem;
      }
      &-right {
        margin-top: -0.5rem;
        .data-resources {
          margin-top: 1.25rem;
        }
        .data-heat {
          margin-top: 1.875rem;
        }
      }
    }
  }
}
</style>
