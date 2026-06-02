<template>
  <div class="billChart mb-m">
    <div class="handle-btns">
      <el-button
        class="handle-btn"
        v-bind:class="{ active: showType === 'current' }"
        size="small"
        @click="showTypeChange('current')"
        >今日对账
      </el-button>
      <el-button
        class="handle-btn"
        v-bind:class="{ active: showType === 'history' }"
        size="small"
        @click="showTypeChange('history')"
        >历史对账
      </el-button>
    </div>
    <div v-if="showType === 'history'" class="time-labels">
      <div style="float: left; padding: 0px 10px">
        <span
          class="time-label"
          v-bind:class="{ active: dataType === 1 }"
          @click="dataTypeChange(1)"
          >近一周</span
        >/<span
          class="time-label"
          v-bind:class="{ active: dataType === 2 }"
          @click="dataTypeChange(2)"
          >近一个月</span
        >/<span
          class="time-label"
          v-bind:class="{ active: dataType === 3 }"
          @click="dataTypeChange(3)"
          >自定义时段</span
        >
      </div>
      <el-date-picker
        :shortcuts="pickerdefinedStartTime && pickerdefinedStartTime.shortcuts"
        :disabled-date="
          pickerdefinedStartTime && pickerdefinedStartTime.disabledDate
        "
        :cell-class-name="
          pickerdefinedStartTime && pickerdefinedStartTime.cellClassName
        "
        class="datePicker"
        size="small"
        v-model="definedStartTime"
        type="date"
        placeholder="起始时间"
        :clearable="false"
        value-format="yyyy-MM-dd"
        v-if="dataType === 3"
        @pick="dateChanged"
      >
      </el-date-picker>
      <span v-if="dataType === 3"> ~ </span>
      <el-date-picker
        :shortcuts="pickerdefinedEndTime && pickerdefinedEndTime.shortcuts"
        :disabled-date="
          pickerdefinedEndTime && pickerdefinedEndTime.disabledDate
        "
        :cell-class-name="
          pickerdefinedEndTime && pickerdefinedEndTime.cellClassName
        "
        class="datePicker"
        size="small"
        v-model="definedEndTime"
        type="date"
        placeholder="截止时间"
        :clearable="false"
        value-format="yyyy-MM-dd"
        v-if="dataType === 3"
        @pick="dateChanged"
      >
      </el-date-picker>
      <div class="clearfix"></div>
    </div>
    <div>
      <div class="accessData">
        <h4>{{ showTypeStr }}接入表数量</h4>
        <p>{{ dataCount }}</p>
      </div>
      <div
        id="countContainer"
        style="
          float: left;
          width: 45%;
          height: 48%;
          max-height: 280px;
          margin-right: 20px;
        "
      >
        <h4 style="position: absolute; top: 0px; left: 45%">
          {{ showTypeStr }}推送数据总量
        </h4>
      </div>
      <div
        id="sizeContainer"
        style="float: left; width: 45%; height: 48%; max-height: 280px"
      >
        <h4 style="position: absolute; top: 0px; left: 45%">
          {{ showTypeStr }}推送数据总物理量
        </h4>
      </div>
      <div class="clearfix"></div>
    </div>
  </div>
</template>

<script>
import {
  getCurrentBillStatistics,
  getHistoryBillStatistics,
  getAccessDataCount,
} from '@/api/accessDataBilling'
import { ElMessage as Message } from 'element-plus'
import { parseTime, dateDiff } from '@/utils/index'
import { Line } from '@antv/g2plot'

let today = new Date()
let timeToday = parseTime(today, '{y}-{m}-{d}')

export default {
  name: 'accessBillStatistics',
  data() {
    return {
      showType: 'current',
      showTypeStr: '今日',
      dataCount: 0,
      definedStartTime: '',
      definedEndTime: '',
      numData: [],
      sizeData: [],
      numPlot: null,
      sizePlot: null,
      dataType: 1,
      queryParams: {
        startTime: timeToday,
        endTime: timeToday,
        days: '7',
      },
      myInterval: null,
    }
  },
  created() {
    this.getAccessDataCount()
    this.initCurrentChartData()
    this.initDatePicker()
    this.myIntervalFun()
  },
  watch: {
    definedStartTime: 'dateChanged',
    definedEndTime: 'dateChanged',
  },
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  methods: {
    // 定时方法
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          if (this.showType == 'current') {
            this.queryParams.startTime = timeToday
            this.queryParams.endTime = timeToday
            this.getAccessDataCount()
            this.initCurrentChartData()
          }
        }, 1)
      }, 5000)
    },
    // 今日/历史切换
    showTypeChange(showType) {
      this.showType = showType
      this.showTypeStr = this.showType == 'current' ? '今日' : '历史'
      if (this.showType == 'current') {
        this.showTypeStr = '今日'
        // this.dataType = 1;
        this.queryParams.startTime = timeToday
        this.queryParams.endTime = timeToday
        this.getAccessDataCount()
        this.initCurrentChartData()
      } else {
        this.showTypeStr = '历史'
        this.dataTypeChange(1)
      }
    },
    // 时段切换
    dataTypeChange(dataType) {
      let _this = this
      _this.dataType = dataType
      if (_this.dataType == 1) {
        _this.queryParams.days = 7
        _this.queryParams.endTime = timeToday
        let passDayMs = today.getTime() - 1000 * 60 * 60 * 24 * 6
        let passDay = today.setTime(passDayMs)
        _this.queryParams.startTime = parseTime(passDay, '{y}-{m}-{d}')
      } else if (_this.dataType == 2) {
        _this.queryParams.days = 30
        _this.queryParams.endTime = timeToday
        let passDayMs = today.getTime() - 1000 * 60 * 60 * 24 * 29
        let passDay = today.setTime(passDayMs)
        _this.queryParams.startTime = parseTime(passDay, '{y}-{m}-{d}')
      } else if (_this.definedStartTime && _this.definedEndTime) {
        _this.queryParams.days =
          dateDiff(_this.definedEndTime, _this.definedStartTime) + 1
        _this.queryParams.startTime = _this.definedStartTime
        _this.queryParams.endTime = _this.definedEndTime
      }
      _this.getAccessDataCount()
      _this.initHistoryChartData()
    },
    // 时段选择
    dateChanged() {
      let _this = this
      if (this.showType == 'current') {
        this.queryParams.startTime = timeToday
        this.queryParams.endTime = timeToday
        return
      }
      _this.queryParams.days =
        dateDiff(_this.definedEndTime, _this.definedStartTime) + 1
      _this.queryParams.startTime = _this.definedStartTime
      _this.queryParams.endTime = _this.definedEndTime
      _this.getAccessDataCount()
      _this.initHistoryChartData()
    },
    // 时段初始化
    initDatePicker() {
      this.definedEndTime = timeToday
      let passDayMs = today.getTime() - 1000 * 60 * 60 * 24 * 6
      let passDay = today.setTime(passDayMs)
      this.definedStartTime = parseTime(passDay, '{y}-{m}-{d}')
      this.queryParams.startTime = this.definedStartTime
      this.queryParams.endTime = this.definedEndTime
    },
    // 初始化图表
    initCountG2Plot() {
      if (null != this.numPlot) {
        this.numPlot.changeData(this.numData)
        return
      }
      if (document.querySelector('#countContainer')) {
        this.numPlot = new Line('countContainer', {
          padding: '[16, 8, 16, 8]',
          forceFit: true,
          data: this.numData,
          xField: 'dataTime',
          yField: 'dataCount',
          description: {
            visible: true,
            text: '万',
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
            tickCount: 7,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
          },
          color: ['#4A7EBB', '#BE4B48'],
          seriesField: 'dataType',
          responsive: true,
        })
        this.numPlot.render()
      } else {
        setTimeout(() => {
          this.initCountG2Plot()
        }, 500)
      }
    },
    initSizeG2Plot() {
      if (null != this.sizePlot) {
        this.sizePlot.changeData(this.sizeData)
        return
      }
      if (document.querySelector('#sizeContainer')) {
        this.sizePlot = new Line('sizeContainer', {
          padding: '[16, 8, 16, 8]',
          forceFit: true,
          data: this.sizeData,
          xField: 'dataTime',
          yField: 'dataCount',
          description: {
            visible: true,
            text: '兆',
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
            tickCount: 7,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
          },
          color: ['#4A7EBB', '#BE4B48'],
          seriesField: 'dataType',
          responsive: true,
        })
        this.sizePlot.render()
      } else {
        setTimeout(() => {
          this.initSizeG2Plot()
        }, 500)
      }
    },
    // 接入表数量
    getAccessDataCount() {
      let _this = this
      return new Promise((resolve, reject) => {
        getAccessDataCount(_this.queryParams)
          .then((response) => {
            resolve(response)
            _this.dataCount = response.data
          })
          .catch((error) => {
            reject('接入表数量统计报错' + error)
          })
      })
    },
    // 今日对账统计数据
    initCurrentChartData() {
      return new Promise((resolve, reject) => {
        getCurrentBillStatistics()
          .then((response) => {
            resolve(response)
            this.handleResult(response.data)
            this.initCountG2Plot()
            this.initSizeG2Plot()
          })
          .catch((error) => {
            reject('今日对账统计数据查询接口报错' + error)
          })
      })
    },
    // 历史对账统计数据
    initHistoryChartData() {
      let _this = this
      return new Promise((resolve, reject) => {
        getHistoryBillStatistics(_this.queryParams)
          .then((response) => {
            resolve(response)
            _this.handleResult(response.data)
            _this.initCountG2Plot()
            _this.initSizeG2Plot()
          })
          .catch((error) => {
            reject('历史对账统计数据查询接口报错' + error)
          })
      })
    },
    handleResult(resultList) {
      this.numData = []
      this.sizeData = []
      resultList.forEach((e) => {
        let receiveNum = {}
        receiveNum.dataTime = e.dataTime
        receiveNum.dataType = '推送成功数据量'
        receiveNum.dataCount = e.receiveNum
        this.numData.push(receiveNum)
        let receiveFailNum = {}
        receiveFailNum.dataTime = e.dataTime
        receiveFailNum.dataType = '推送失败数据量'
        receiveFailNum.dataCount = e.receiveFailNum
        this.numData.push(receiveFailNum)
        let receiveSize = {}
        receiveSize.dataTime = e.dataTime
        receiveSize.dataType = '推送成功大小'
        receiveSize.dataCount = e.receiveSize
        this.sizeData.push(receiveSize)
        let receiveFailSize = {}
        receiveFailSize.dataTime = e.dataTime
        receiveFailSize.dataType = '推送失败大小'
        receiveFailSize.dataCount = e.receiveFailSize
        this.sizeData.push(receiveFailSize)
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
  computed: {
    pickerdefinedStartTime: function () {
      let _this = this
      return {
        disabledDate: (time) => {
          if (_this.definedEndTime) {
            let definedEndTime = _this.definedEndTime.replace(/-/g, '/')
            return time.getTime() > new Date(definedEndTime)
          }
        },
      }
    },
    pickerdefinedEndTime: function () {
      let _this = this
      return {
        disabledDate: (time) => {
          if (_this.definedStartTime) {
            let definedStartTime = _this.definedStartTime.replace(/-/g, '/')
            return time.getTime() < new Date(definedStartTime)
          }
        },
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/sass-variables.scss';

.billChart {
  height: 100%;
}

.accessData {
  padding: 80px 0px;
  width: 8%;
  float: left;
  text-align: center;
  p {
    word-break: break-all;
  }
}

.handle-btns {
  padding: 10px 0 0px 0;
  margin-left: 8px;

  .handle-btn {
    height: 32px;
    margin-left: -1px;
    border: 1px solid #dcdfe5;
    color: #606266;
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

.time-labels {
  line-height: 30px;
}

.time-label {
  color: #606266;
  font-size: 12px;

  &:hover {
    cursor: pointer;
  }

  &.active {
    color: $mainColor;
  }
}
</style>
