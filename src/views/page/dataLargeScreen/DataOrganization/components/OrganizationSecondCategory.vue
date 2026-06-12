<template>
  <div class="detail-box">
    <div class="table">
      <table border="0" cellpadding="0" cellspacing="0" class="table-header">
        <tbody>
          <tr>
            <td>
              <span>二级分类库</span>
            </td>
            <td>
              <span>数据种类</span>
            </td>
            <td>
              <span>数据总量(条)</span>
            </td>
            <td>
              <span>今日增量(条)</span>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="seam-wrap" @click="handleClick($event)">
        <vue-seamless-scroll
          v-if="listData.length > 0"
          :data="listData"
          class="seamless-warp"
          :class-option="optionSetting"
        >
          <table border="0" cellpadding="0" cellspacing="0" class="table-body">
            <tbody>
              <tr v-for="(item, index) in listData" :key="index">
                <td class="title" :class="{ active: currentIndex == index }">
                  <span
                    style="display: inline-block; width: 100%; height: 100%"
                    :data-obj="JSON.stringify(item)"
                    :id="index"
                    >{{ item.dataName }}</span
                  >
                </td>
                <td>
                  <span>{{ item.typeCount }}</span>
                </td>
                <td>
                  <span>{{ item.dataCount }}亿</span>
                </td>
                <td>
                  <span>{{ item.todayUpdateCount }}亿</span>
                </td>
              </tr>
            </tbody>
          </table>
        </vue-seamless-scroll>
      </div>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getSecondClassifyStatistics } from '@/api/dataBigscreen'
import vueSeamlessScroll from 'vue-seamless-scroll'
export default {
  name: 'OrganizationSecondCategory',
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
          dataName: '公安执法',
          typeCount: 19,
          dataCount: 282,
          todayUpdateCount: 272,
        },
        {
          dataName: '电信',
          typeCount: 192,
          dataCount: 282,
          todayUpdateCount: 23,
        },
        {
          dataName: '互联网',
          typeCount: 3872,
          dataCount: 282.3,
          todayUpdateCount: 3722,
        },
        {
          dataName: '行业数据',
          typeCount: 273,
          dataCount: 223.3,
          todayUpdateCount: 846,
        },
        {
          dataName: '视频数据',
          typeCount: 2721,
          dataCount: 273,
          todayUpdateCount: 2716,
        },
        {
          dataName: '语音数据',
          typeCount: 2732,
          dataCount: 322,
          todayUpdateCount: 838,
        },
      ],
      myInterval: null,
      myIntervalTime: null,
      topDataId: null,
      currentIndex: 0,
      defaultSecondDataId: '',
      defaultSecondName: '',
    }
  },
  created() {},
  mounted() {
    if (window.largeSreenSwitch) {
      this.$nextTick(() => {
        this.getSecondClassifyStatistics()
      })
      this.acceptFromTop()
    }
  },
  beforeDestroy() {
    clearInterval(this.myInterval)
  },

  methods: {
    acceptFromTop() {
      this.$bus.on('setSecond', (dataId) => {
        this.topDataId = dataId
        this.currentIndex = 0
        this.defaultSecondDataId = ''
        this.defaultSecondName = ''
        this.listData = []
        this.$nextTick(() => {
          this.getSecondClassifyStatistics()
        })
      })
    },
    handleClick(event) {
      let item = {}
      if (event.target.dataset.obj) {
        this.currentIndex = Number(event.target.id)
        item = JSON.parse(event.target.dataset.obj)
        this.defaultSecondDataId = item.dataId
        this.defaultSecondName = item.dataName
        this.$bus.emit('setThird', this.defaultSecondDataId)
        this.$bus.emit('setThirdName', this.defaultSecondName)
      }
    },
    getSecondClassifyStatistics() {
      let param = {
        dataId: this.topDataId,
      }
      getSecondClassifyStatistics(param)
        .then((response) => {
          this.listData = response.data
          if (this.defaultSecondDataId == '') {
            this.defaultSecondDataId = this.listData[0].dataId
            this.$bus.emit('setThird', this.defaultSecondDataId)
          }
          if (this.defaultSecondName == '') {
            this.defaultSecondName = this.listData[0].dataName
            this.$bus.emit('setThirdName', this.defaultSecondName)
          }
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getSecondClassifyStatistics()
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
  computed: {
    optionSetting() {
      return {
        step: 0.15, // 数值越大速度滚动越快
        limitMoveNum: 6, // 开始无缝滚动的数据量 this.dataList.length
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
    intervalTime(newVal) {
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
  width: 6.6rem;
  height: 2.5rem;
  padding: 0 0.1rem;
  color: #c7cedf;
  font-size: 0.21rem;
  .table {
    height: 100%;
    table {
      width: 100%;
      tr {
        td {
          &.title {
            &.active {
              span {
                color: #1fd0d7;
                text-decoration: underline;
                cursor: pointer;
              }
            }
          }
        }
      }
      td {
        width: 25%;
        line-height: 0.4rem;
        padding-left: 0.133333rem;
        text-overflow: ellipsis;
        display: inline-block;
        white-space: nowrap;
        overflow: hidden;
        &.title {
          color: rgb(23, 136, 241);
          span {
            &:hover {
              color: #1fd0d7;
              text-decoration: underline;
              cursor: pointer;
            }
          }
        }
      }
      &.table-header {
        color: #3978b8;
        td {
          background: rgba($color: #082a65, $alpha: 0.28);
          border-bottom: 1px solid #0a3580;
        }
      }
      &.table-body {
        overflow: auto;
        td {
          border-bottom: 1px dashed rgba($color: #0a3580, $alpha: 0.43);
        }
      }
    }
  }
  .seamless-warp {
    height: 1.916667rem;
    overflow: hidden;
    visibility: visible;
  }
}
</style>
