<template>
  <div
    class="original-base"
    :class="version == 'dz' ? 'div-height-dz' : 'div-height'"
  >
    <vue-seamless-scroll
      v-if="tabData.length > 0"
      :data="tabData"
      class="seamless-warp"
      :class-option="optionSetting"
    >
      <table border="0" cellpadding="0" cellspacing="0" class="table-body">
        <tbody>
          <tr v-for="(item, index) in tabData" :key="index">
            <td width="20%">
              <span v-bind:title="item.name">{{ item.name }}</span>
            </td>
            <td width="12%">
              <span v-bind:title="item.tableCount + '种'"
                >{{ item.tableCount }}种</span
              >
            </td>
            <td width="50%">
              <div
                :class="barClass(index)"
                :style="{ width: item.ratio }"
              ></div>
            </td>
            <td width="18%">
              <span v-bind:title="item.tableDataVolumeStr">{{
                item.tableDataVolumeStr
              }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </vue-seamless-scroll>
    <div v-show="dialogVisible" class="dialog-div">
      <div class="dialog-title">原始库资产详情</div>
      <div class="dialog-table dialog-table-header">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr>
              <td>
                <span>数据名称</span>
              </td>
              <td>
                <span>物理表名</span>
              </td>
              <td>
                <span>数据量(亿条)</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="dialog-table dialog-table-body">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr v-for="(item, index) in detailData" :key="index">
              <td>
                <span v-bind:title="item.c1">{{ item.c1 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c2">{{ item.c2 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c3">{{ item.c3 }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import vueSeamlessScroll from 'vue-seamless-scroll'
export default {
  name: 'OriginalBase',
  props: {
    bigScreenData: Object,
  },
  components: {
    vueSeamlessScroll,
  },
  data() {
    return {
      tabData: [],
      detailData: [],
      dialogVisible: false,
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        this.tabData = newVal.originalDataList
        if (this.tabData.length > 0) {
          let max = this.tabData[0].tableDataVolume
          if (max != 0) {
            for (let i = 0; i < this.tabData.length; i++) {
              let ratio = this.tabData[i].tableDataVolume / max
              this.tabData[i].ratio = ratio * 100 + '%'
            }
          }
        }
      }
    },
  },
  computed: {
    optionSetting() {
      return {
        step: 0.15, // 数值越大速度滚动越快
        limitMoveNum: 7, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000, // 单步运动停止的时间(默认值1000ms)
      }
    },
  },
  mounted() {},
  methods: {
    barClass(index) {
      index = index % 7
      return 'bar' + index
    },
  },
}
</script>

<style lang="scss" scoped>
.div-height {
  height: 2.575rem;
}
.div-height-dz {
  height: 2.475rem;
}
.original-base {
  font-size: 0.175rem;
  width: 100%;
  padding-left: 0.3rem;
  table {
    width: 100%;
    tr {
      height: 0.4rem;
      line-height: 0.4rem;
      vertical-align: middle;
    }
    td {
      padding: 0 0.05rem;
      text-overflow: ellipsis;
      display: inline-block;
      vertical-align: middle;
      font-family: MicrosoftYaHei;
      color: #ffffff;
      overflow: hidden;
      white-space: nowrap;
    }
  }
  .seamless-warp {
    height: 2.375rem;
    overflow: hidden;
    visibility: visible;
  }
  .bar0 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #dc1914 0%, #ec342f 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.069rem;
  }
  .bar1 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #d45614 0%, #ef702e 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar2 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #d99019 0%, #f6b54b 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar3 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #06978f 0%, #00aea5 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar4 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #1686cf 0%, #35aaf6 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar5 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #737af0 0%, #7f95f6 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar6 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #e06565 0%, #ed6c9e 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }

  .dialog-div {
    width: 5.425rem;
    height: 6.275rem;
    position: absolute;
    top: 0;
    left: 4.35rem;
    padding: 0.125rem 0.263rem 0.25rem 0.263rem;
    z-index: 999;
    background: url(~@/assets/assetsbigscreen_images/three-column.png) no-repeat
      center;
    background-size: 108% 104.5%;
    .dialog-title {
      height: 0.513rem;
      margin-bottom: 0.2rem;
      background: url(~@/assets/assetsbigscreen_images/three-column-title.png)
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
          width: 33.33%;
          padding-left: 0.133333rem;
          font-size: 0.175rem;
          line-height: 0.463rem;
          color: #ffffff;
          text-overflow: ellipsis;
          display: inline-block;
          white-space: nowrap;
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

  // scrollbar样式
  ::-webkit-scrollbar {
    // width: 0.068rem;
    // height: 0.008rem;
    width: 8px;
    height: 8px;
    background-color: rgba(4, 31, 59, 1);
  }

  ::-webkit-scrollbar-thumb {
    background-color: rgba(25, 115, 156, 0.4);
  }

  ::-webkit-scrollbar-track-piece,
  ::-webkit-scrollbar-thumb:vertical,
  ::-webkit-scrollbar-thumb:horizontal {
    height: 8px;
    border-radius: 8px;
    -webkit-border-radius: 8px;
    // height: 0.008rem;
    // border-radius: 0.044rem;
    // -webkit-border-radius: 0.044rem;
  }

  ::-webkit-scrollbar-thumb:hover {
    background-color: rgba(25, 115, 156, 1);
  }
}
</style>
