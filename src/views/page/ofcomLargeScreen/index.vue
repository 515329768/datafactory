<template>
  <div class="home-index-container">
    <div class="wrap">
      <header>
        <img
          src="~@/assets/assetsbigscreen_images/data-assets-largescreen.png"
        />
      </header>
      <section class="main-box">
        <div class="main-div">
          <div class="item left">
            <AssetsStatus
              v-if="version == 'tgj'"
              :bigScreenData="bigScreenData"
              :intervalTimeSec="intervalTimeSec"
              :intervalTimeMin="intervalTimeMin"
            />
            <AssetsStatusZd
              v-else
              :bigScreenData="bigScreenData"
              :intervalTimeSec="intervalTimeSec"
              :intervalTimeMin="intervalTimeMin"
            />
          </div>
          <div class="item center">
            <TotalAssets :bigScreenData="bigScreenData" />
          </div>
          <div class="item right">
            <AssetsStatistics :bigScreenData="bigScreenData" />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import dashboardFlexible from '@/utils/myLibFlexible'
import { ElMessage as Message } from 'element-plus'
import { getRefreshInterval } from '@/api/dataBigscreen'
import {
  getPropertyLargeScreenData,
  getPropertyLargeScreenMockData,
} from '@/api/assetsBigscreen'
import TotalAssets from './TotalAssets'
import AssetsStatus from './AssetsStatus'
import AssetsStatusZd from './AssetsStatus/indexZd'
import AssetsStatistics from './AssetsStatistics'
import { reject } from 'lodash/collection'

export default {
  name: 'dataBigScreen',
  components: {
    TotalAssets,
    AssetsStatus,
    AssetsStatusZd,
    AssetsStatistics,
  },
  data() {
    return {
      bigScreenData: null,
      mockData: null,
      intervalTimeSec: null,
      intervalTimeMin: null,
      interval: null,
      intervalTime: window.assetsLargeSreenInterval * 1000,
      mockFlag: window.assetsLargeSreenMock,
      version: window.assetsLargeSreenVersion,
    }
  },
  mounted() {
    this.getRefreshInterval()
    if (this.version == 'gxzd' || (!this.mockFlag && this.version == 'tgj')) {
      this.getPropertyLargeScreenDataMerge()
    } else {
      this.getPropertyLargeScreenData()
    }
    this.assetsIntervalFun()
  },
  created() {
    dashboardFlexible.init(16 / 9)
  },
  beforeDestroy() {
    clearInterval(this.interval)
  },
  methods: {
    // 定时刷新时间间隔获取
    getRefreshInterval() {
      if (this.mockFlag) {
        return
      }
      getRefreshInterval()
        .then((response) => {
          this.intervalTimeSec = parseInt(response.data.sec)
          this.intervalTimeMin = parseInt(response.data.min)
        })
        .catch((error) => {})
    },
    // 定时请求大屏接口
    assetsIntervalFun() {
      if (this.mockFlag) {
        return
      }
      this.interval = window.setInterval(() => {
        setTimeout(() => {
          this.getPropertyLargeScreenData()
        }, 1)
      }, this.intervalTime)
    },
    // 大屏数据获取
    getPropertyLargeScreenData() {
      getPropertyLargeScreenData()
        .then((response) => {
          if (this.version == 'gxzd') {
            this.bigScreenDataMerge(response.data)
          } else if (!this.mockFlag && this.version == 'tgj') {
            this.mockDataMerge(response.data)
          } else {
            this.bigScreenData = response.data
          }
        })
        .catch((error) => {
          reject(error)
        })
    },
    // 大屏数据获取接口数据并合并配置数据
    getPropertyLargeScreenDataMerge() {
      getPropertyLargeScreenMockData()
        .then((response) => {
          this.mockData = response.data
          this.getPropertyLargeScreenData()
        })
        .catch((error) => {
          reject(error)
        })
    },
    // 大屏数据处理-gxzd
    bigScreenDataMerge(bigScreenData) {
      let mockData = this.mockData
      // 应用使用热度
      if (
        bigScreenData.propertyUsage &&
        bigScreenData.propertyUsage.applicationUseHeatList
      ) {
        mockData.propertyUsage.applicationUseHeatList =
          bigScreenData.propertyUsage.applicationUseHeatList
      }
      // 大数据存储排行榜
      if (bigScreenData.largeStorageDataList) {
        mockData.largeStorageDataList = bigScreenData.largeStorageDataList
      }
      // 日增量
      if (bigScreenData.totalDataProperty) {
        mockData.totalDataProperty.dailyIncrement =
          bigScreenData.totalDataProperty.dailyIncrement
        if (mockData.totalDataProperty.dataTotalVolume != 0) {
          mockData.totalDataProperty.ratioOfData =
            parseFloat(
              (mockData.totalDataProperty.dailyIncrement * 100) /
                mockData.totalDataProperty.dataTotalVolume
            ).toFixed(2) + '%'
        }
      }
      // 运营商数据日接入情况
      if (bigScreenData.operatorDataList) {
        mockData.operatorDataList = bigScreenData.operatorDataList
      }
      // 原始库日接入情况
      if (bigScreenData.originalDataMap) {
        mockData.originalDataMap = bigScreenData.originalDataMap
      }
      this.bigScreenData = this.mockData
    },
    // 大屏数据处理-tgj
    mockDataMerge(bigScreenData) {
      let mockData = this.mockData
      // 数据地图资产
      if (mockData.dataMapAssets) {
        bigScreenData.dataMapAssets = mockData.dataMapAssets
      }
      // 运维库
      if (mockData.totalDataProperty) {
        bigScreenData.totalDataProperty.unstructuredShow =
          mockData.totalDataProperty.unstructuredShow
        bigScreenData.totalDataProperty.unstructuredLibrary =
          mockData.totalDataProperty.unstructuredLibrary
      }
      this.bigScreenData = bigScreenData
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: 'my-message-class',
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.home-index-container {
  width: 100%;
  height: 100%;
  background: #162a67;
  .wrap {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
    // width: 24rem;
    width: 100%;
    height: 13.5rem;
    overflow: hidden;
    background: url(~@/assets/assetsbigscreen_images/bg.png) no-repeat;
    background-size: 100% 100%;
    header {
      position: fixed;
      // width: 24rem;
      width: 100%;
      height: 1.038rem;
      text-align: center;
      background: url(~@/assets/assetsbigscreen_images/head.png) no-repeat top
        center;
      background-size: 100% 100%;
      img {
        width: 3.125rem;
        height: 0.438rem;
        margin: 0.375rem 0rem 0.213rem 0rem;
      }
    }
    .main-box {
      width: 100%;
      overflow: hidden;
      z-index: 11;
      top: 1.038rem;
      position: relative;
      .main-div {
      }
      .item {
        top: 0;
        position: relative;
        &.left {
          // width: 6.338rem;
          width: 26%;
          height: 13.5rem;
          left: 0rem;
        }
        &.center {
          // width: 11.4rem;
          width: 48%;
          height: 13.5rem;
          // left:6.338rem;
          left: 26%;
          position: absolute;
        }
        &.right {
          // width: 6.263rem;
          width: 26%;
          height: 13.5rem;
          right: 0;
          position: absolute;
        }
      }
    }
  }
}
</style>

<style>
.main-container {
  height: 100% !important;
}

.my-message-class {
  font-size: 0.233333rem;
}
.my-message-class i {
  font-size: 0.266667rem;
}
</style>
