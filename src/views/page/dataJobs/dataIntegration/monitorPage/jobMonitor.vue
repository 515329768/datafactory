<template>
  <div class="summary-page">
    <div class="summary-page-info">运行监测</div>
    <div class="minitor-info">
      <div class="minitor-item">
        <i class="workTotalPic"></i>
        <div>
          <span>作业总数</span>
          <p>{{ monitorData.totalNum }}</p>
        </div>
      </div>
      <div class="minitor-item">
        <i class="successPic"></i>
        <div>
          <span>运行成功</span>
          <p>{{ monitorData.successNum }}</p>
        </div>
      </div>
      <div class="minitor-item">
        <i class="failPic"></i>
        <div>
          <span>运行失败</span>
          <p>{{ monitorData.failNum }}</p>
        </div>
      </div>
      <div class="minitor-item">
        <i class="runningPic"></i>
        <div>
          <span>正在运行</span>
          <p>{{ monitorData.runningNum }}</p>
        </div>
      </div>
      <div class="minitor-item">
        <i class="waitPic"></i>
        <div>
          <span>等待运行</span>
          <p>{{ monitorData.waitNum }}</p>
        </div>
      </div>
      <div class="minitor-item item-small">
        <i class="noStartPic"></i>
        <div>
          <span>未启动</span>
          <p>{{ monitorData.notStartNum }}</p>
        </div>
      </div>
      <div class="minitor-item item-small">
        <i class="pausePic"></i>
        <div>
          <span>已暂停</span>
          <p>{{ monitorData.pauseNum }}</p>
        </div>
      </div>
      <div class="minitor-item item-small">
        <i class="stopPic"></i>
        <div>
          <span>已终止</span>
          <p>{{ monitorData.stopNum }}</p>
        </div>
      </div>
    </div>
    <el-divider></el-divider>
    <div class="summary-page-info">
      运行统计
      <div class="echart-btn">
        <el-radio-group
          v-model="runningState"
          size="small"
          @change="getRunningStateList"
        >
          <el-radio-button label="oneMonthData">本月</el-radio-button>
          <el-radio-button label="latestThirty">近30天</el-radio-button>
        </el-radio-group>
      </div>
    </div>
    <div class="statistics">
      <el-row :gutter="20">
        <el-col :span="10">
          <div class="echart-content">
            <div ref="pieEchart"></div>
          </div>
        </el-col>
        <el-col :span="14">
          <div class="echart-content">
            <div ref="barEchart" v-if="barShow.length > 0"></div>
            <el-empty
              v-else
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </div>
        </el-col>
      </el-row>
    </div>
    <el-divider></el-divider>
    <div class="summary-page-info">运行排行</div>
    <div class="run-rank">
      <el-row :gutter="20">
        <el-col :span="12">
          <div class="rank-title">近30天批处理任务数据处理（TOP10）</div>
          <el-table
            class="table-lined"
            border
            :data="tableList1"
            tooltip-effect="light"
            style="width: 100%"
          >
            <el-table-column
              prop="jobName"
              label="作业名称"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="dispatchTimes"
              label="调度次数"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="count"
              label="数据处理（条）"
              align="right"
            ></el-table-column>
            <template #empty>
              <el-empty
                :image-size="200"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </el-col>
        <el-col :span="12">
          <div class="rank-title">近30天批处理任务执行时长（TOP10）</div>
          <el-table
            class="table-lined"
            border
            :data="tableList2"
            tooltip-effect="light"
            style="width: 100%"
          >
            <el-table-column
              prop="jobName"
              label="作业名称"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="dispatchTimes"
              label="调度次数"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="totalTime"
              label="累计时长（秒）"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="avgTime"
              label="平均时长（秒）"
              align="right"
            ></el-table-column>
            <template #empty>
              <el-empty
                :image-size="200"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </el-col>
      </el-row>
    </div>
    <!-- <el-table
        class="table-lined"
        border
        :data="tableList3"
        tooltip-effect="dark"
        height="100%"
        v-loading="loading"
        style="width: 30%;margin-top: 5px;margin-left:10px;"
      >
        <el-table-column label="近30天任务资源占用（TOP10）" align="center">
          <el-table-column prop="dispatchType" label="作业名称" width="120"></el-table-column>
          <el-table-column prop="startTime" label="最大CPU（个）"></el-table-column>
          <el-table-column prop="endTime" label="最大MEM（MB）"></el-table-column>
        </el-table-column>
      </el-table> -->
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  getDisTypeList,
  getMonitorList,
  getBatchCountList,
  getBatchTimeList,
  getRunningStateList,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
import echarts from 'echarts'
export default {
  name: 'summaryPage',
  data() {
    return {
      monitorData: {},
      disTypeData: [],
      runningState: 'latestThirty',
      xData: [],
      runningData: [],
      successData: [],
      failData: [],
      tableList1: [],
      tableList2: [],
      myPieEchart: null,
      myBarEchart: null,
      barShow: [],
      pieShow: true,
    }
  },
  mounted() {
    this.getMonitor()
    this.getDisType()
    this.getRunningStateList('latestThirty')
    this.getBatchCountRank()
    this.getBatchTimeRank()
  },
  methods: {
    getImageUrl,
    getPieEcharts() {
      this.myPieEchart = this.$echarts.init(this.$refs.pieEchart)
      let option = {
        title: {
          text: '调度类型发布统计',
          x: 'center',
          y: 'bottom',
        },
        tooltip: {
          trigger: 'item',
          formatter: '{b} : {c} ({d}%)',
        },
        series: [
          {
            name: '调度类型发布统计',
            type: 'pie',
            radius: '68%',
            center: ['46%', '46%'],
            // data: [
            //   { value: 24, name: "一次调度" },
            //   { value: 0, name: "间隔调度" },
            //   { value: 0, name: "定时调度" },
            //   { value: 0, name: "实时调度" }
            // ],
            data: this.disTypeData,
            itemStyle: {
              emphasis: {
                shadowBlue: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
              normal: {
                color: function (params) {
                  var colorList = [
                    {
                      c1: '#a8c6ff',
                      c2: '#3478fb',
                    },
                    {
                      c1: '#ffb0b1',
                      c2: '#ff3e3e',
                    },
                    {
                      c1: '#eae3e0',
                      c2: '#e9e9e9',
                    },
                    {
                      c1: '#ffebd7',
                      c2: '#e0c3a6',
                    },
                  ]
                  return new echarts.graphic.LinearGradient(1, 0, 0, 0, [
                    {
                      offset: 0,
                      color: colorList[params.dataIndex].c1,
                    },
                    {
                      offset: 1,
                      color: colorList[params.dataIndex].c2,
                    },
                  ])
                },
                borderColor: '#fff',
                borderWidth: 3,
              },
            },
            labelLine: {
              normal: {
                show: true,
              },
            },
            label: {
              normal: {
                position: 'outer',
                formatter: '{b}：{d}%',
                textStyle: {
                  color: '#666666',
                },
              },
            },
          },
        ],
      }
      this.myPieEchart.setOption(option)
      let _this = this
      window.addEventListener('resize', function () {
        _this.myPieEchart.resize()
      })
    },
    getBarEcharts() {
      this.myBarEchart = this.$echarts.init(this.$refs.barEchart)
      let option = {
        title: {
          text: '运行情况汇总统计',
          x: 'center',
          y: 'bottom',
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
            shadowStyle: {
              color: 'rgba(225, 196, 169, 0.3)',
            },
          },
        },
        xAxis: {
          type: 'category',
          // data: ["day1", "day2", "day3", "day4", "day5"],
          data: this.xData,
          axisPointer: {
            type: 'shadow',
          },
          axisLabel: {
            textStyle: {
              color: '#666666',
            },
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
        },
        yAxis: {
          type: 'value',
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            formatter: '{value}',
            color: '#666666',
          },
        },
        series: [
          {
            name: '运行中',
            type: 'bar',
            // data: [30, 40, 50, 60, 70],
            data: this.runningData,
            // barWidth: "16", // 柱形体宽度
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#ffeddb',
                  },
                  {
                    offset: 0,
                    color: '#e0c3a7',
                  },
                ]),
              },
            },
          },
          {
            name: '成功',
            type: 'bar',
            // data: [30, 40, 50, 60, 70],
            data: this.successData,
            // barWidth: "16", // 柱形体宽度
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#afecf5',
                  },
                  {
                    offset: 0,
                    color: '#00c3de',
                  },
                ]),
              },
            },
          },
          {
            name: '失败',
            type: 'bar',
            // data: [30, 40, 50, 60, 70],
            data: this.failData,
            // barWidth: "16", // 柱形体宽度
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#d9e4ff',
                  },
                  {
                    offset: 0,
                    color: '#0097ff',
                  },
                ]),
              },
            },
          },
        ],
      }
      this.myBarEchart.setOption(option)
      let _this = this
      window.addEventListener('resize', function () {
        _this.myBarEchart.resize()
      })
    },
    resizeChart() {
      this.$nextTick(() => {
        this.myPieEchart && this.myPieEchart.resize()
        this.myBarEchart && this.myBarEchart.resize()
      })
    },
    // 运行监测数据
    getMonitor() {
      getMonitorList().then((res) => {
        this.monitorData = res.data || {}
      })
    },
    // 获取调度类型
    getDisType() {
      getDisTypeList().then((res) => {
        this.disTypeData.push({
          value: res.data.oncePercent || 0,
          name: '一次调度',
        })
        this.disTypeData.push({
          value: res.data.timerPercent || 0,
          name: '定时调度',
        })
        this.disTypeData.push({
          value: res.data.realTimePercent || 0,
          name: '实时调度',
        })
        this.disTypeData.push({
          value: res.data.intervalPercent || 0,
          name: '间隔调度',
        })
        this.getPieEcharts()
      })
    },
    // 运行情况汇总统计
    getRunningStateList(type) {
      getRunningStateList()
        .then((res) => {
          this.xData = []
          this.runningData = []
          this.successData = []
          this.failData = []
          let data = []
          // 近30天
          if (type == 'latestThirty') {
            data = (res.data && res.data.latestThirty) || []
          }
          // 本月
          else {
            data = (res.data && res.data.oneMonthData) || []
          }
          this.barShow = data
          if (this.barShow.length == 0) return
          data.forEach((item) => {
            this.xData.push(item.date)
            this.runningData.push(item.jobStatusVO.run)
            this.successData.push(item.jobStatusVO.success)
            this.failData.push(item.jobStatusVO.pass)
          })
          this.$nextTick(() => {
            this.getBarEcharts()
          })
        })
        .catch((error) => {})
    },

    // 数据量排行
    getBatchCountRank() {
      getBatchCountList()
        .then((res) => {
          this.tableList1 = res.data || []
        })
        .catch(() => {})
    },
    // 处理时间排行
    getBatchTimeRank() {
      getBatchTimeList()
        .then((res) => {
          this.tableList2 = res.data || []
        })
        .catch((error) => {})
    },
  },
}
</script>

<style lang="scss" scoped>
.summary-page {
  width: 100%;
  .summary-page-info {
    font-size: 16px;
    font-weight: bold;
    color: #141736;
    border-left: 3px solid #00c2de;
    padding-left: 10px;
    margin: 10px 0 20px 15px;
  }
  .minitor-info {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    height: 100px;
    border-radius: 5px;
    .minitor-item {
      flex: 3;
      height: 100%;
      margin-right: 8px;
      padding-left: 10px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      background-color: rgba(255, 255, 255, 0.8);
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      &:hover {
        background-image: linear-gradient(0deg, #00c2de 0%, #0083de 100%);
        background: url(@/assets/image/dataset-bg.png) center no-repeat;
        background-size: 100% 100%;
        & > div {
          color: #ffffff;
        }
      }
      & > i {
        width: 84px;
        height: 84px;
        margin-top: 16px;
      }
      & > div {
        color: #818590;
        span {
          font-size: 14px;
        }
        p {
          font-size: 28px;
          margin: 2px 0 0;
        }
      }
      .workTotalPic {
        background: url(../../../../../assets/image/jobMonitoring/work-total.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .successPic {
        background: url(../../../../../assets/image/jobMonitoring/success.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .failPic {
        background: url(../../../../../assets/image/jobMonitoring/fail.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .runningPic {
        background: url(../../../../../assets/image/jobMonitoring/running.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .waitPic {
        background: url(../../../../../assets/image/jobMonitoring/wait.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .noStartPic {
        background: url(../../../../../assets/image/jobMonitoring/no-start.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .pausePic {
        background: url(../../../../../assets/image/jobMonitoring/pause.png)
          no-repeat center;
        background-size: 100% 100%;
      }
      .stopPic {
        background: url(../../../../../assets/image/jobMonitoring/stop.png)
          no-repeat center;
        background-size: 100% 100%;
      }
    }
    .item-small {
      flex: 2;
      background-color: #f1f3f9;
      border: solid 1px #d4dae9;
      box-shadow: none;
      i {
        width: 32px;
        height: 32px;
        margin-right: 5px;
      }
    }
  }
  .echart-btn {
    float: right;
    padding-right: 10px;
  }
  .statistics {
    width: 100%;
    .echart-content {
      height: 300px;
      padding: 10px;
      border-radius: 10px;
      background-color: #ffffff;
      & > div {
        width: 100%;
        height: 100%;
      }
    }
  }
  .run-rank {
    padding: 10px 10px 20px;
    background-color: #ffffff;
    border-radius: 10px;
    .rank-title {
      font-weight: bold;
      text-align: center;
      color: #8181ac;
      font-size: 14px;
      margin: 10px 0;
    }
  }
  .el-divider {
    background-color: #d9deef;
  }
}
</style>
