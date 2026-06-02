<template>
  <div class="business-base">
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
  </div>
</template>

<script>
import vueSeamlessScroll from 'vue-seamless-scroll'
export default {
  name: 'BusinessBase',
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
        this.tabData = newVal.originalBusinessDataList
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
        limitMoveNum: 9, // 开始无缝滚动的数据量 this.dataList.length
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
      index = index % 8
      return 'bar' + index
    },
  },
}
</script>

<style lang="scss" scoped>
.business-base {
  font-size: 0.175rem;
  height: 3.125rem;
  width: 100%;
  padding-left: 0.3rem;
  table {
    width: 100%;
    tr {
      height: 0.375rem;
      line-height: 0.375rem;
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
    height: 3rem;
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
    background-image: linear-gradient(-60deg, #ffa573 0%, #fffec3 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar6 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #737af0 0%, #7f95f6 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
  .bar7 {
    width: 0;
    height: 0.125rem;
    background-image: linear-gradient(-60deg, #e06565 0%, #ffd4d4 100%);
    background-blend-mode: normal, normal;
    border-radius: 0.063rem;
  }
}
</style>
