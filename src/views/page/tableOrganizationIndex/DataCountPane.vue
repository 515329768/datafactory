<template>
  <div
    class="cont-table"
    :style="{ height: scrollerHeight, overflowY: 'auto' }"
    :tableType="tableType"
    :tableProject="tableProject"
    :tableNameEn="tableNameEn"
  >
    <div>
      <el-form :inline="true" ref="form" :model="queryForm" size="small">
        <el-form-item label="起始日期">
          <el-date-picker
            style="width: 350px"
            v-model="queryForm.dataTime"
            type="daterange"
            size="small"
            align="right"
            clearable
            unlink-panels
            range-separator="~"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            value-format="yyyy-MM-dd"
          >
          </el-date-picker>
        </el-form-item>
        <!--                去除柱状图-->
        <!--                <div style="float: right">-->
        <!--                    <el-tabs v-model="type">-->
        <!--                        <el-tab-pane label="折线图" name="line"></el-tab-pane>-->
        <!--                        <el-tab-pane label="柱状图" name="column"></el-tab-pane>-->
        <!--                    </el-tabs>-->
        <!--                </div>-->
      </el-form>
    </div>
    <!--态势分析-->
    <div>
      <div style="font-size: 16px; text-indent: 32px">{{ message1 }}</div>
      <div style="font-size: 16px; text-indent: 32px">
        <span>{{ message2 }}</span>
        <span style="color: #dc1914">{{ message2E }}</span>
      </div>
      <div style="font-size: 16px; text-indent: 32px">{{ message3 }}</div>
    </div>
    <div>
      <div class="chartTitleContainer">
        <div class="chartTitle">总量（万条）</div>
      </div>
      <div
        id="totalContainerLine"
        class="chartContainer"
        v-show="type === 'line'"
      ></div>
      <div
        id="totalContainerColumn"
        class="chartContainer"
        v-show="type === 'column'"
      ></div>
      <div class="chartTitleContainer">
        <div class="chartTitle">日增量（万条）</div>
      </div>
      <div
        id="incrementContainerLine"
        class="chartContainer"
        v-show="type === 'line'"
      ></div>
      <div
        id="incrementContainerColumn"
        class="chartContainer"
        v-show="type === 'column'"
      ></div>
      <div class="chartTitleContainer">
        <div class="chartTitle">抖动率（%）</div>
      </div>
      <div
        id="dataJitterContainerLine"
        class="chartContainer"
        v-show="type === 'line'"
      ></div>
    </div>
  </div>
</template>

<script>
import { parseTime } from '@/utils/index'
import { Line, Column } from '@antv/g2plot'
import { getDataCountStatistics } from '@/api/tableOrganization/organizationDetail'
export default {
  name: 'DataCountPane',
  props: {
    tableType: String,
    tableProject: String,
    tableNameEn: String,
    tableNameCh: String,
  },
  data() {
    return {
      queryForm: {
        dataTime: '',
      },
      type: 'line',
      chartData: [], //图表数据
      loading: true,
      firstFlag: true,
      message1: '',
      message2: '',
      message2E: '',
      message3: '',
    }
  },
  mounted() {
    this.initDatePicker()
    this.getDataCountStatistics()
  },
  watch: {
    'queryForm.dataTime'(val) {
      this.dataTimeChanged()
    },
  },
  methods: {
    // 时间初始化
    initDatePicker() {
      let beginTime = parseTime(
        new Date().getTime() - 7 * 24 * 60 * 60 * 1000,
        '{y}-{m}-{d}'
      )
      let endTime = parseTime(
        new Date().getTime() - 24 * 60 * 60 * 1000,
        '{y}-{m}-{d}'
      )
      this.queryForm.dataTime = [beginTime, endTime]
    },
    // 时间选择
    dataTimeChanged() {
      if (!this.firstFlag) {
        this.getDataCountStatistics()
      }
    },
    // 总量折线图
    initTotalLine() {
      if (document.querySelector('#totalContainerLine')) {
        document.querySelector('#totalContainerLine').innerHTML = ''
        const barPlot = new Line('totalContainerLine', {
          padding: 'auto',
          forceFit: true,
          width: '100%',
          height: '300',
          data: this.chartData,
          xField: 'dataTime',
          yField: 'totalCount',
          point: {
            visible: true,
          },
          xAxis: {
            visible: true,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
            grid: {
              visible: true,
            },
          },
          tooltip: {
            visible: true,
            formatter: function (xval, yval) {
              return { name: '总量', value: yval + '万条' }
            },
          },
        })
        barPlot.render()
      } else {
        setTimeout(() => {
          this.initTotalLine()
        }, 500)
      }
    },
    // 增量折线图
    initIncrementLine() {
      if (document.querySelector('#incrementContainerLine')) {
        document.querySelector('#incrementContainerLine').innerHTML = ''
        const barPlot = new Line('incrementContainerLine', {
          padding: 'auto',
          forceFit: true,
          width: '100%',
          height: '300',
          data: this.chartData,
          xField: 'dataTime',
          yField: 'incrementCount',
          point: {
            visible: true,
          },
          xAxis: {
            visible: true,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
            grid: {
              visible: true,
            },
          },
          tooltip: {
            visible: true,
            formatter: function (xval, yval) {
              return { name: '日增量', value: yval + '万条' }
            },
          },
        })
        barPlot.render()
      } else {
        setTimeout(() => {
          this.initIncrementLine()
        }, 500)
      }
    },
    // 数据抖动折线图
    initDataJitterLine() {
      if (document.querySelector('#dataJitterContainerLine')) {
        document.querySelector('#dataJitterContainerLine').innerHTML = ''
        const barPlot = new Line('dataJitterContainerLine', {
          padding: 'auto',
          forceFit: true,
          width: '100%',
          height: '300',
          data: this.chartData,
          xField: 'dataTime',
          yField: 'fluctuateRate',
          point: {
            visible: true,
          },
          xAxis: {
            visible: true,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
            grid: {
              visible: true,
            },
          },
          tooltip: {
            visible: true,
            formatter: function (xval, yval) {
              return { name: '抖动率', value: yval + '%' }
            },
          },
        })
        barPlot.render()
      } else {
        setTimeout(() => {
          this.initDataJitterLine()
        }, 500)
      }
    },
    // 总量柱状图
    initTotalColumn() {
      if (document.querySelector('#totalContainerColumn')) {
        document.querySelector('#totalContainerColumn').innerHTML = ''
        const barPlot = new Column('totalContainerColumn', {
          padding: 'auto',
          forceFit: true,
          width: '100%',
          height: '300',
          data: this.chartData,
          xField: 'dataTime',
          yField: 'totalCount',
          point: {
            visible: true,
          },
          xAxis: {
            visible: true,
            title: {
              visible: false,
            },
            tickCount: 7,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
            grid: {
              visible: true,
              style: {
                lineStyle: 'dashed',
              },
            },
            title: {
              visible: false,
            },
          },
          tooltip: {
            visible: true,
            formatter: function (xval, yval) {
              return { name: '总量', value: yval + '万条' }
            },
          },
        })
        barPlot.render()
      } else {
        setTimeout(() => {
          this.initTotalLine()
        }, 500)
      }
    },
    // 增量柱状图
    initIncrementColumn() {
      if (document.querySelector('#incrementContainerColumn')) {
        document.querySelector('#incrementContainerColumn').innerHTML = ''
        const barPlot = new Column('incrementContainerColumn', {
          padding: 'auto',
          forceFit: true,
          width: '100%',
          height: '300',
          data: this.chartData,
          xField: 'dataTime',
          yField: 'incrementCount',
          point: {
            visible: true,
          },
          xAxis: {
            visible: true,
            title: {
              visible: false,
            },
            tickCount: 7,
          },
          yAxis: {
            visible: true,
            line: {
              visible: true,
            },
            grid: {
              visible: true,
            },
            title: {
              visible: false,
            },
          },
          tooltip: {
            visible: true,
            formatter: function (xval, yval) {
              return { name: '日增量', value: yval + '万条' }
            },
          },
        })
        barPlot.render()
      } else {
        setTimeout(() => {
          this.initIncrementLine()
        }, 500)
      }
    },
    // 获取数据量统计
    getDataCountStatistics() {
      let _this = this
      let param = {
        tableType: _this.tableType, //表类型
        tableProject: _this.tableProject, //项目名称
        tableNameEn: _this.tableNameEn, //表名
        tableNameCh: _this.tableNameCh,
        beginTime: _this.queryForm.dataTime ? _this.queryForm.dataTime[0] : '', // 开始日期
        endTime: _this.queryForm.dataTime ? _this.queryForm.dataTime[1] : '', //结束日期
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        getDataCountStatistics(param)
          .then((response) => {
            _this.loading = false
            _this.firstFlag = false
            _this.chartData = response.data
            _this.initTotalLine()
            _this.initIncrementLine()
            _this.initDataJitterLine()
            for (let i = 0; i < _this.chartData.length; i++) {
              let child = _this.chartData[i]
              if (child.isNormal != null) {
                _this.message1 = child.situationInfo.split('||')[0]
                if ('1' === child.isNormal) {
                  _this.message2 = child.situationInfo.split('||')[1]
                } else if ('2' === child.isNormal) {
                  let message = child.situationInfo.split('||')[1]
                  _this.message2 = message.split('#')[0]
                  _this.message2E = message.split('#')[1]
                }
                _this.message3 = child.situationInfo.split('||')[2]
              }
            }

            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 180 + 'px'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-table {
  padding: 10px 35px 0px 35px;
}
.chartTitleContainer {
  padding: 5px 10px;
}
.chartTitle:before {
  content: '';
  display: inline-block;
  position: relative;
  width: 2px;
  height: 15px;
  right: 6px;
  top: 2px;
  background-color: $mainColor;
}
.chartContainer {
}
</style>
