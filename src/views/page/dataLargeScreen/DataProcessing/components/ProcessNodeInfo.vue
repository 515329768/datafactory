<template>
  <div class="detail-box">
    <div class="table">
      <table border="0" cellpadding="0" cellspacing="0" class="table-header">
        <tbody>
          <tr>
            <td>
              <span>节点标识</span>
            </td>
            <td>
              <span>处理数量种类</span>
            </td>
            <td>
              <span>今日处理数据量</span>
            </td>
          </tr>
        </tbody>
      </table>
      <vue-seamless-scroll
        :data="listData"
        class="seamless-warp"
        :class-option="optionSetting"
      >
        <table border="0" cellpadding="0" cellspacing="0" class="table-body">
          <tbody>
            <tr v-for="(item, index) in listData" :key="index">
              <td class="title" :title="item.dataName">
                <span>{{ item.dataName }}</span>
              </td>
              <td>
                <span>{{ item.typeCount }}</span>
              </td>
              <td>
                <span>{{ item.dataCount }}亿</span>
              </td>
            </tr>
          </tbody>
        </table>
      </vue-seamless-scroll>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import vueSeamlessScroll from 'vue-seamless-scroll'
import { getHandleNodeStatistics } from '@/api/dataBigscreen'
export default {
  name: 'ProcessNodeInfo',
  props: {
    intervalTime: {
      type: null
    }
  },
  components: {
    vueSeamlessScroll,
  },
  data() {
    return {
      listData: [
        {
          dataName: '192.168.37.3:9090',
          typeCount: 100,
          dataCount: 90,
        },
        {
          dataName: '192.168.37.4',
          typeCount: 90,
          dataCount: 100,
        },
        {
          dataName: '192.168.37.5',
          typeCount: 110,
          dataCount: 300,
        },
        {
          dataName: '192.168.37.6',
          typeCount: 190,
          dataCount: 56,
        },
        {
          dataName: '192.168.37.7',
          typeCount: 10,
          dataCount: 250,
        },
        {
          dataName: '192.168.37.8',
          typeCount: 25,
          dataCount: 36,
        },
        {
          dataName: '192.168.37.9',
          typeCount: 75,
          dataCount: 60,
        },
      ],
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getHandleNodeStatistics() {
      getHandleNodeStatistics()
        .then((response) => {
          this.listData = response.data
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getHandleNodeStatistics()
        }, 1)
      }, this.myIntervalTime)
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
  created() {
    if (window.largeSreenSwitch) {
      this.getHandleNodeStatistics()
    }
  },
  mounted() {},
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  computed: {
    optionSetting() {
      return {
        step: 0.15, // 数值越大速度滚动越快
        limitMoveNum: 5, // 开始无缝滚动的数据量 this.dataList.length
        hoverStop: true, // 是否开启鼠标悬停stop
        direction: 1, // 0向下 1向上 2向左 3向右
        openWatch: true, // 开启数据实时监控刷新dom
        singleHeight: 0, // 单步运动停止的高度(默认值0是无缝不停止的滚动) direction => 0/1
        singleWidth: 0, // 单步运动停止的宽度(默认值0是无缝不停止的滚动) direction => 2/3
        waitTime: 1000, // 单步运动停止的时间(默认值1000ms)
      }
    },
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  height: 3rem;
  color: #c7cedf;
  font-size: 0.21rem;
  background: url(@/assets/bigscreen_images/bottom.png) no-repeat bottom center;
  background-size: 100%;
  table {
    width: 100%;
    tr {
      &:nth-child(even) {
        background: rgba($color: #082a65, $alpha: 0.16);
      }
    }
    td {
      width: 33.3333%;
      line-height: 0.4rem;
      text-overflow: ellipsis;
      display: inline-block;
      white-space: nowrap;
      overflow: hidden;
    }
    &.table-header {
      color: #3978b8;
      background: url(@/assets/bigscreen_images/top.png) no-repeat bottom
        center;
      background-size: 100%;
      padding-bottom: 0.033333rem;
    }
  }
  .seamless-warp {
    height: 2.5rem;
    overflow: hidden;
    visibility: visible;
    &.table-body {
      height: auto;
    }
  }
}
</style>
