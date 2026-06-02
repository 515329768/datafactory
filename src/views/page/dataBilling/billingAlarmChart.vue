<template>
  <div class="alarmChart" :resourceId="resourceId">
    <div class="handle-btns">
      <el-button
        class="handle-btn"
        v-bind:class="{ active: type === 'daily' }"
        size="small"
        @click="type = 'daily'"
        >近八天数据量</el-button
      >
    </div>
    <div
      id="dailyContainer"
      style="width: 100%; height: 400px"
      v-show="type === 'daily'"
    ></div>
    <div
      id="hourContainer"
      style="width: 100%; height: 400px"
      v-show="type === 'hour'"
    ></div>
  </div>
</template>

<script>
import {
  getRecentDailyStatisticsList,
  getRecentHourStatisticsList,
} from '@/api/dataBilling'
import { ElMessage as Message } from 'element-plus'
import { Line } from '@antv/g2plot'

export default {
  name: 'billAlarmChart',
  props: {
    resourceId: String,
    dataTime: String,
    // userId: String,
    // direction: String
    linkId: String,
  },
  data() {
    return {
      type: 'daily',
      dailyData: [],
      hourData: [],
    }
  },
  created() {
    this.initDailyData()
    // this.initHourData();
  },
  methods: {
    // 初始化图表
    initDailyG2Plot() {
      if (document.querySelector('#dailyContainer')) {
        const barPlot = new Line('dailyContainer', {
          padding: 'auto',
          forceFit: true,
          data: this.dailyData,
          xField: 'dataTime',
          yField: 'providerCount',
          description: {
            visible: true,
            text: '条',
          },
          legend: {
            visible: true,
            position: 'top-right',
          },
          point: {
            visible: true,
          },
          xAxis: {
            visible: true,
            label: {
              formatter: function (value) {
                let firstTemp = value.substring(0, 4) + '\n'
                let sencondTemp = value.substring(5, value.length)
                return firstTemp + sencondTemp
              },
            },
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
          },
          color: ['#e536a7', '#40BEFF', '#FAB149'],
          seriesField: 'linkType',
          responsive: true,
        })
        barPlot.render()
      } else {
        setTimeout(() => {
          this.initDailyG2Plot()
        }, 500)
      }
    },
    initHourG2Plot() {
      if (document.querySelector('#hourContainer')) {
        const plot = new Line('hourContainer', {
          padding: 'auto',
          forceFit: true,
          data: this.hourData,
          xField: 'dataTimeStr',
          yField: 'outputNum',
          description: {
            visible: true,
            text: '条',
          },
          legend: {
            position: 'top-right',
          },
          point: {
            visible: true,
          },
          yAxis: {
            visible: true,
            line: {
              visible: false,
            },
          },
          color: ['#49D3A4', '#40BEFF', '#FAB149'],
          seriesField: 'tache',
          responsive: true,
        })
        plot.render()
      } else {
        setTimeout(() => {
          this.initHourG2Plot()
        }, 500)
      }
    },
    // 相关数据获取
    initDailyData() {
      return new Promise((resolve, reject) => {
        let params = {
          dataTime: this.dataTime,
          resourceId: this.resourceId,
          linkId: this.linkId,
        }
        console.log('this.chartParams: ', params)
        getRecentDailyStatisticsList(params)
          .then((response) => {
            resolve(response)
            this.dailyData = response.data
            this.initDailyG2Plot()
          })
          .catch((error) => {
            reject('近8天数据查询接口报错' + error)
          })
      })
    },
    initHourData() {
      return new Promise((resolve, reject) => {
        let params = {
          resourceId: this.resourceId,
          // isIssued: this.isIssued,
          // userId: this.userId,
          // direction: this.direction
        }
        getRecentHourStatisticsList(params)
          .then((response) => {
            resolve(response)
            this.hourData = response.data
            this.initHourG2Plot()
          })
          .catch((error) => {
            reject('近24小时数据查询接口报错' + error)
          })
      })
    },
    // 提示信息
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/sass-variables.scss';
.alarmChart {
  height: 100%;
  .handle-btns {
    .handle-btn {
      width: 112px;
      height: 32px;
      margin-left: -1px;
      border-radius: 0;
      &:hover {
        cursor: pointer;
        background: none;
        border-radius: 0;
        color: #606266;
        border: 1px solid #dcdfe5;
      }
      &.active {
        background: $mainColor;
        color: #fff;
        border: 1px solid $mainColor;
        border-radius: 0;
        &:hover {
          background: $mainColor;
          color: #fff;
          border: 1px solid $mainColor;
          border-radius: 0;
        }
      }
    }
  }
}
</style>
