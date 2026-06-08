<template>
  <div class="xj-ga-container">
    <!-- <div class="update-time">更新时间：{{ pageData.updateTime }}</div> -->
    <!-- <div class="xj-ga-right"  @mouseenter="mouseEnterJump" @mouseleave="mouseLeaveJump">
        <template>
          <i :class="jumpUrllOpen ? 'el-icon-d-arrow-right' : 'el-icon-d-arrow-left'"></i>
          <i :class="jumpUrllOpen ? 'el-icon-d-arrow-right' : 'el-icon-d-arrow-left'"></i>
        </template>
        <span v-if="jumpUrllOpen" class="ml-6" @click="openNewJump">{{jumpText}}</span>
      </div> -->

    <div class="xj-ga-right">
      <span @click="openNewJump">{{ jumpText }}</span>
    </div>

    <div class="top-cont">
      <div class="logo"><img src="@/assets/xj_ga/logo.png" /></div>
    </div>
    <div class="content-cont">
      <div class="left-cont">
        <titleCardVue title="数据接入" height="39%">
          <div class="data-box">
            <div
              class="data-box-item"
              v-for="item in pageData.dataInsert"
              :key="item.name"
            >
              <div class="data-title">{{ item.name }}</div>
              <div class="data-item">
                <span class="yellow">{{ item.num }}</span
                >{{ item.numUnit }}
              </div>
              <div class="data-item">
                <span class="blue">{{ item.volume }}</span
                >{{ item.volumeUnit }}
              </div>
            </div>
          </div>
          <div class="insert-chart">
            <insertChartVue
              :chart-data="pageData.dataInsertChart"
            ></insertChartVue>
          </div>
        </titleCardVue>
        <titleCardVue title="数据组织" height="32.6%">
          <orgChart :chart-data="pageData.dataOrganization"></orgChart>
        </titleCardVue>
        <titleCardVue title="数据告警" height="28.4%">
          <!-- <warnTableVue :warn-data="pageData.warnData"></warnTableVue> -->
          <warnCasderVue :warn-data="pageData.warnData"></warnCasderVue>
        </titleCardVue>
      </div>
      <div class="center-cont">
        <div class="center-main">
          <div class="center-top">
            <div
              class="top-item"
              v-for="item in pageData.dataSource"
              :key="item.label"
            >
              <div class="top-text">{{ item.label }}</div>
              <div class="top-num">
                {{ item.value }}<span class="top-unit">{{ item.unit }}</span>
              </div>
            </div>
          </div>
          <div class="main-chart">
            <centerChartVue
              :chart-data="pageData.gradeAndClass"
            ></centerChartVue>
          </div>
        </div>
        <div class="center-bottom">
          <titleCardVue title="数据使用热度TOP5">
            <barChartVue
              :chart-data="pageData.dataTop5"
              :linearColors="['#004085', '#00baff']"
            ></barChartVue>
          </titleCardVue>
          <titleCardVue title="应用使用热度TOP5">
            <barChartVue
              :chart-data="pageData.appTop5"
              :linearColors="['#018088', '#00ffea']"
            ></barChartVue>
          </titleCardVue>
        </div>
      </div>
      <div class="right-cont">
        <titleCardVue title="数据服务" height="71.6%">
          <subCardVue
            v-for="(item, index) in pageData.dataService"
            :key="item.name"
            :title="item.name"
            height="33.3%"
          >
            <div class="service-box">
              <div
                class="service-item"
                v-for="(subItem, subIndex) in item.data"
                :key="subItem.label"
              >
                <div class="service-img">
                  <img
                    :src="
                      getImageUrl('@/assets/xj_ga/ser-' + index + '-' + subIndex + '.png')
                    "
                  />
                </div>
                <div class="service-num">{{ subItem.value }}</div>
                <div class="service-text">{{ subItem.label }}</div>
              </div>
            </div>
          </subCardVue>
        </titleCardVue>
        <titleCardVue title="服务单位" height="28.4%">
          <serviceChartVue :chart-data="pageData.serviceUnit"></serviceChartVue>
        </titleCardVue>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { getPropertyLargeScreenDataForXJ } from '@/api/dataBigscreen'
import titleCardVue from './components/title-card.vue'
import insertChartVue from './components/insert-chart.vue'
import orgChart from './components/org-chart.vue'
import barChartVue from './components/bar-chart.vue'
import serviceChartVue from './components/service-chart.vue'
import subCardVue from './components/sub-card.vue'
import warnCasderVue from './components/warn-casder.vue'
import centerChartVue from './components/center-chart.vue'
export default {
  components: {
    titleCardVue,
    insertChartVue,
    orgChart,
    barChartVue,
    serviceChartVue,
    subCardVue,
    warnCasderVue,
    centerChartVue,
  },
  data() {
    return {
      pageData: {},
      jumpUrllOpen: false, // 右侧点击隐藏

      jumpText: window.xjgaJumpText,

      jumpUrl: window.xjgaJumpUrl,
    }
  },
  computed: {},
  created() {
    this.getData()
    this.getIntervelData()
  },
  methods: {
    mouseEnterJump() {
      this.jumpUrllOpen = true
    },
    mouseLeaveJump() {
      this.jumpUrllOpen = false
    },
    openNewJump() {
      window.open(this.jumpUrl)
    },
    getData() {
      getPropertyLargeScreenDataForXJ().then((res) => {
        this.pageData = res.data
      })
    },
    getIntervelData() {
      // 5分钟轮询
      this.t = setInterval(this.getData, 5 * 60 * 1000)
    },
  },
  unmounted() {
    if (this.t) {
      clearInterval(this.t)
    }
  },
}
</script>

<style lang="scss" scoped>
.xj-ga-container {
  width: 100%;
  height: 100%;
  background: url('@/assets/xj_ga/bg.png') no-repeat;
  background-size: 100% 100%;
  position: relative;
  .update-time {
    position: absolute;
    font-size: 16px;
    color: #fff;
    right: 20px;
    top: 20px;
  }
  .top-cont {
    height: 85px;
    background: url('@/assets/xj_ga/top.png') no-repeat;
    background-size: 100% 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    .logo {
      width: 24%;
      img {
        width: 100%;
      }
    }
  }
  .content-cont {
    padding: 0 16px 16px 16px;
    height: calc(100% - 85px);
    display: flex;
    .left-cont {
      width: 24.35%;
      height: 100%;
      flex-shrink: 0;
      flex-grow: 0;
      .data-box {
        width: 100%;
        display: flex;
        justify-content: space-between;
        height: 80px;
        .data-box-item {
          width: calc((100% - 28px) / 3);
          background: #032039;
          height: 80px;
          border-left: #1264a0 2px solid;
          color: #fff;
          padding: 12px 20px;
          font-size: 14px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          .data-title {
            padding-bottom: 6px;
          }
          .data-item {
            padding-bottom: 2px;
          }
          .yellow {
            color: #ffc300;
            font-weight: bold;
          }
          .blue {
            color: #008aff;
            font-weight: bold;
          }
        }
      }
      .insert-chart {
        height: calc(100% - 80px);
      }
    }
    .right-cont {
      width: 24.35%;
      height: 100%;
      flex-shrink: 0;
      flex-grow: 0;
      .service-box {
        display: flex;
        justify-content: space-around;
        color: #fff;
        align-items: center;
        width: 100%;
        height: 100%;
        .service-item {
          color: #fff;
          text-align: center;
          white-space: nowrap;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          .service-img {
            width: 3.3854vw;
            height: 2.86458vw;
            background: url('@/assets/xj_ga/ser_bg.png') no-repeat;
            background-size: 100% 100%;
            img {
              width: 1.77083vw;
              height: 1.77083vw;
              min-width: 34px;
              min-height: 34px;
            }
          }
          .service-num {
            font-size: 24px;
            font-weight: bold;
            color: #ffc300;
            padding: 6px 0;
          }
          .service-text {
            font-size: 12px;
          }
        }
      }
    }
    .center-cont {
      width: 51.3%;
      height: 100%;
      display: flex;
      flex-direction: column;
      .center-main {
        height: 71.6%;
        .main-chart {
          height: calc(100% - 116px);
          margin: 0 6.25%;
          background: url('@/assets/xj_ga/main_move.webp') center 90% no-repeat;
          background-size: 100% auto;
        }
        .center-top {
          height: 116px;
          display: flex;
          justify-content: space-between;
          margin: 0 6.25%;
          .top-item {
            width: 261px;
            height: 116px;
            background: url('@/assets/xj_ga/top_bg.png') no-repeat;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            .top-text {
              color: #fff;
              font-weight: bold;
            }
            .top-num {
              color: #ffc300;
              font-weight: bold;
              font-size: 24px;
              margin-top: 6px;
              .top-unit {
                font-size: 16px;
              }
            }
          }
        }
      }
      .center-bottom {
        height: 28.4%;
        flex-shrink: 0;
        flex-grow: 0;
        display: flex;
      }
    }
  }
}

.xj-ga-right {
  cursor: pointer;
  position: absolute;
  right: 0px;
  top: 0px;
  color: #5783b9;
  font-size: 1.6em;
  line-height: 36px;
  padding: 0px 8px;
  z-index: 999;
}
.ml-6 {
  margin-left: 6px;
}
</style>
