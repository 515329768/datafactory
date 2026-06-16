<template>
  <div class="uniquePassRatio">
    <div class="sub-title cur-pointer" @click="showModal">
      主键唯一性和数据唯一性
    </div>
    <df-common-chart
      v-if="Object.keys(optionData).length > 0"
      id="unique-passRatio"
      @handleClick="handleClick"
      :height="`350`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
      :element-loading-text="tipText"
    ></df-common-chart>

    <div class="table-content" v-if="tableData.length > 0">
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        :header-cell-style="{ background: '#ebeef7' }"
        :cell-style="{ background: '#ebeef7' }"
        style="width: 100%"
      >
        <el-table-column
          prop="quotaName"
          label="指标名称"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="weight"
          label="权重(系数)"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="fieldNameZh"
          label="中文字段名"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="fieldNameEn"
          label="英文字段名"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="detectNum"
          label="检测总记录数"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="errorNum"
          label="错误记录数"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="passRatio"
          sortable
          label="指标合格率(%)"
          align="center"
          min-width="140px"
        >
          <template #default="scope">
            <span class="table-font-red" v-if="`${scope.row.passRatio}` === '0'"
              >0</span
            >
            <span v-else>{{ scope.row.passRatio }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="quotaTrendNum"
          label="指标状态(%)"
          align="center"
          min-width="140px"
        >
          <template #header="scope">
            <span>指标状态(%)</span>
            <el-popover placement="right" trigger="hover">
              <span>以当前字段指标合格率与前一天对比展示状态</span>
              <el-icon style="color: #999999; margin-left: 5px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </template>
          <template #default="scope">
            <span
              class="text"
              :class="
                scope.row.quotaTrend == 'UP'
                  ? 'red'
                  : scope.row.quotaTrend == 'DOWN'
                  ? 'green'
                  : ''
              "
              >{{ scope.row.quotaTrendNum }}</span
            >
            <img
              v-if="scope.row.quotaTrend == 'UP'"
              class="icon-op"
              src="@/assets/image/dataquality/up.png"
              alt
            />
            <img
              v-else-if="scope.row.quotaTrend == 'DOWN'"
              class="icon-op"
              src="@/assets/image/dataquality/down.png"
              alt
            />
            <span
              v-else
              style="display: inline-block; width: 10px; margin-left: 5px"
            ></span>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <el-empty
      v-if="Object.keys(optionData).length == 0"
      :image-size="300"
      :image="getImageUrl('@/assets/image/nodata.png')"
    ></el-empty>

    <div class="sub-title cur-pointer" @click="dataUpdateFn">
      数据更新及时性
    </div>

    <div v-for="(timelinessObj, index) in timelinessArr">
      <template>
        <df-common-chart
          class="timeliness-chart"
          v-if="Object.keys(timelinessObj).length > 0"
          :id="`unique-passRatio${index}`"
          @handleClick="(param) => handleClickTwo(param.dataIndex, index)"
          :height="`350`"
          :option="timelinessObj"
          v-loading="loading"
          element-loading-spinner="false"
          :element-loading-text="tipText"
          :key="`unique-passRatio${index}`"
        ></df-common-chart>

        <div
          class="table-content"
          v-if="tableObj[index] && tableObj[index].length > 0"
        >
          <el-table
            class="table-lined"
            :ref="`multipleTable${index}`"
            border
            :data="tableObj[index]"
            tooltip-effect="light"
            :header-cell-style="{ background: '#ebeef7' }"
            :cell-style="{ background: '#ebeef7' }"
            style="width: 100%"
          >
            <el-table-column
              prop="inceptFieldNameCh"
              label="数据入库时间中文名"
              align="center"
              min-width="180px"
            ></el-table-column>
            <el-table-column
              prop="updateFieldNameCh"
              label="数据变更时间中文名"
              align="center"
              min-width="180px"
            ></el-table-column>
            <el-table-column
              prop="updateFieldNameEn"
              label="数据变更时间英文名"
              align="center"
              min-width="180px"
            ></el-table-column>
            <el-table-column
              prop="proportion"
              label="分布占比（%）"
              align="center"
              min-width="140px"
            ></el-table-column>
            <el-table-column
              prop="num"
              label="数据量（条）"
              align="center"
              min-width="140px"
            ></el-table-column>
            <el-table-column
              prop="delayTime"
              label="延迟时长"
              align="center"
              min-width="140px"
            ></el-table-column>
            <el-table-column
              prop="inceptFieldNameEn"
              label="数据入库英文名"
              align="center"
              min-width="140px"
            ></el-table-column>
          </el-table>
        </div>

        <el-empty
          v-if="Object.keys(timelinessObj).length == 0"
          :image-size="300"
          :image="getImageUrl('@/assets/image/nodata.png')"
        ></el-empty>
      </template>
    </div>

    <el-dialog
      title="主键唯一性和数据唯一性"
      v-model="visible"
      :append-to-body="true"
      width="58%"
      class="my-rule"
    >
      <div>
        <div class="my-rule-title">主键唯一性指标信息</div>
        <div class="my-rule-table">
          <el-table
            class="table-lined"
            border
            :data="queueTable"
            tooltip-effect="light"
            :header-cell-style="{ background: '#ebeef7' }"
            style="width: 100%"
          >
            <el-table-column
              prop="sIndex"
              label="序号"
              align="center"
              min-width="60px"
            ></el-table-column>
            <el-table-column
              prop="zwmc"
              label="数据项中文名称"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="nbbsf"
              label="数据元内部标识符"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="xdcbsf"
              label="限定词标识符"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="sjxbsf"
              label="数据项标识符"
              align="center"
              min-width="130px"
            ></el-table-column>
            <template #empty>
              <div style="width: inherit; height: 100%; margin: 0px auto">
                <el-empty
                  :image-size="300"
                  :image="getImageUrl('@/assets/image/nodata.png')"
                ></el-empty>
              </div>
            </template>
          </el-table>
        </div>

        <div class="my-rule-title">数据唯一性指标信息</div>
        <div class="my-rule-table">
          <el-table
            class="table-lined"
            border
            :data="dataTable"
            tooltip-effect="light"
            :header-cell-style="{ background: '#ebeef7' }"
            style="width: 100%"
          >
            <el-table-column
              prop="sIndex"
              label="序号"
              align="center"
              min-width="60px"
            ></el-table-column>
            <el-table-column
              prop="zwmc"
              label="数据项中文名称"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="nbbsf"
              label="数据元内部标识符"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="xdcbsf"
              label="限定词标识符"
              align="center"
              min-width="130px"
            ></el-table-column>
            <el-table-column
              prop="sjxbsf"
              label="数据项标识符"
              align="center"
              min-width="130px"
            ></el-table-column>
            <template #empty>
              <div style="width: inherit; height: 100%; margin: 0px auto">
                <el-empty
                  :image-size="300"
                  :image="getImageUrl('@/assets/image/nodata.png')"
                ></el-empty>
              </div>
            </template>
          </el-table>
        </div>
      </div>
    </el-dialog>

    <el-dialog
      title="数据更新及时性指标信息表"
      v-model="updateVisible"
      :append-to-body="true"
      width="58%"
      class="my-rule"
    >
      <div class="my-rule-title">数据更新及时性指标信息表</div>
      <div class="my-rule-table">
        <el-table
          class="table-lined"
          border
          :data="dataUpdateTable"
          tooltip-effect="light"
          :header-cell-style="{ background: '#ebeef7' }"
          style="width: 100%"
        >
          <el-table-column
            prop="sIndex"
            label="序号"
            align="center"
            min-width="60px"
          ></el-table-column>
          <el-table-column
            prop="zwmc"
            label="数据项中文名称"
            align="center"
            min-width="130px"
          ></el-table-column>
          <el-table-column
            prop="nbbsf"
            label="数据元内部标识符"
            align="center"
            min-width="130px"
          ></el-table-column>
          <el-table-column
            prop="xdcbsf"
            label="限定词标识符"
            align="center"
            min-width="130px"
          ></el-table-column>
          <el-table-column
            prop="sjxbsf"
            label="数据项标识符"
            align="center"
            min-width="130px"
          ></el-table-column>
          <template #empty>
            <div style="width: inherit; height: 100%; margin: 0px auto">
              <el-empty
                :image-size="300"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </div>
          </template>
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  getUniqueHistoryPassRatio,
  getUpdateRealTimeHistoryPassRatio,
} from '@/api/dataQuality/qualityManage'
import echarts from 'echarts'
import commonChart from '@/components/df-common-chart/index.vue'
import { QUEUE_DATA, DATA_ARR, UPDATE_ARR } from './config'
export default {
  components: {
    commonChart,
    ElIconQuestion,
  },
  name: 'uniquePassRatio',
  props: {
    reportId: {
      type: String,
    },
    isExport: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      queueTable: QUEUE_DATA, // 唯一完整性表格
      dataTable: DATA_ARR,
      dataUpdateTable: UPDATE_ARR,
      isLoading: true,
      optionData: {},

      tipText: '正在加载',
      passRatioData: {},
      tableData: [],
      visible: false,
      updateVisible: false,

      timelinessArr: [],
      tableObj: [],
      loading: false,
      tableAll: [],
    }
  },
  watch: {
    // 资源标签信息有回显值时
    reportId: {
      handler(val) {
        if (!!val) {
          this.getUniqueHistoryPassRatio(val)
          this.getUpdateRealTimeHistoryPassRatioFn(val)
        } else {
          this.optionData = {}
          this.tableData = []
          this.timelinessArr = []
          this.tableObj = []
          this.tableAll = []
        }
      },
      immediate: true,
    },
  },
  mounted() {},
  methods: {
    getImageUrl,
    dataUpdateFn() {
      this.updateVisible = true
    },
    // 展开弹框
    showModal() {
      this.visible = true
    },
    handleClick(param) {
      this.handleClickFn(param.name)
    },
    handleClickFn(name) {
      this.tableData =
        (this.passRatioData[name] && this.passRatioData[name].table) || []
    },

    handleClickTwo(dataIndex, index) {
      const arr =
        (this.tableAll[index] && this.tableAll[index][dataIndex]) || []
      this.tableObj.splice(index, 1, arr)
    },

    getUpdateRealTimeHistoryPassRatioFn(val) {
      this.timelinessArr = []
      this.tableObj = []
      this.tableAll = []

      let params = {
        reportId: val,
      }
      return new Promise((resolve, reject) => {
        getUpdateRealTimeHistoryPassRatio(params)
          .then((response) => {
            let obj = response.data || {}
            let xAxisData = Object.keys(obj)
            let valueArr = Object.values(obj)
            let optionArr = []
            let maxLength = 0

            valueArr.forEach((item) => {
              maxLength = Math.max(item.length, maxLength)
            })

            for (let i = 0; i < maxLength; i++) {
              let higDelay = [],
                superHigDelay = [],
                midDelay = [],
                lowerDelay = [],
                table = []
              valueArr.forEach((item) => {
                higDelay.push((item[i] && item[i].higDelay) || 0)
                superHigDelay.push((item[i] && item[i].superHigDelay) || 0)
                midDelay.push((item[i] && item[i].midDelay) || 0)
                lowerDelay.push((item[i] && item[i].lowerDelay) || 0)
                table.push((item[i] && item[i].table) || [])
              })

              optionArr.push({
                xAxisData,
                higDelay,
                superHigDelay,
                midDelay,
                lowerDelay,
                table,
              })

              this.tableObj.push([])
              this.tableAll.push(table)
            }

            this.getOptionTwo(optionArr)

            const self = this

            this.$nextTick(() => {
              self.tableAll.forEach((item, index) => {
                const dataIndex = item.length > 0 ? item.length - 1 : -1
                self.handleClickTwo(dataIndex, index)
              })
            })
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    /**
     * 调用后台方法获取数据
     */
    getUniqueHistoryPassRatio(val) {
      this.passRatioData = {}
      this.tableData = []
      let params = {
        reportId: val,
      }
      return new Promise((resolve, reject) => {
        getUniqueHistoryPassRatio(params)
          .then((response) => {
            let obj = response.data || {}
            this.passRatioData = Object.assign({}, obj)
            let xAxisData = Object.keys(obj)
            let valueArr = Object.values(obj)
            let primaryKeyUniqueRatio = valueArr.map(
              (item) => item.primaryKeyUniqueRatio
            )
            let dataUniqueRatio = valueArr.map((item) => item.dataUniqueRatio)
            let option = {
              xAxisData,
              valueArr,
              primaryKeyUniqueRatio,
              dataUniqueRatio,
            }
            const sItem =
              xAxisData.length > 0 ? xAxisData[xAxisData.length - 1] : null
            this.handleClickFn(sItem)

            this.getOption(option)
            this.isLoading = false
            resolve(response)
          })
          .catch((error) => {
            this.isLoading = false
            reject(error)
          })
      })
    },

    /**
     * 获取图表配置项
     */
    getOption(params) {
      const textColor = '#333'

      this.optionData = {
        tooltip: {
          trigger: 'axis',
          // formatter: function(params) {
          //   var html = params[0].name + "<br/>";

          //   for (var i = 0; i < params.length; i++) {
          //     html +=
          //       params[i].marker +
          //       params[i].seriesName +
          //       params[i].value +
          //       "%" +
          //       "<br/>";
          //   }
          //   return html;
          // },
        },
        legend: {
          right: '5%',
        },
        grid: {
          left: '5%',
          right: '5%',
          bottom: '10%',
          top: '12%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: params.xAxisData,
          axisLabel: {
            textStyle: {
              color: '#666666',
            },
            interval: 0,
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisPointer: {
            type: 'shadow',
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
            formatter: '{value} %',
            color: '#666666',
          },
        },
        series: [
          {
            name: '主键唯一',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' %'
              },
            },
            data: params.primaryKeyUniqueRatio,
            barWidth: '30%',
            type: 'bar',
            label: {
              show: true,
              position: 'top',
              // color: "#3478fb",
              color: textColor,
              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#b2ccff',
                  },
                  {
                    offset: 0,
                    color: '#3478fb',
                  },
                ]),
              },
            },
          },
          {
            name: '数据唯一',
            type: 'bar',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' %'
              },
            },
            data: params.dataUniqueRatio,
            barWidth: '30%',
            label: {
              show: true,
              position: 'top',
              // color: "#00c3de",
              color: textColor,

              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#aeecf5',
                  },
                  {
                    offset: 0,
                    color: '#00c3de',
                  },
                ]),
              },
            },
          },
        ],
      }
    },
    /**
     * 获取图表配置项
     */
    getOptionTwo(paramsArr) {
      const textColor = '#333'

      this.timelinessArr = []

      paramsArr.forEach((params) => {
        this.timelinessArr.push({
          tooltip: {
            trigger: 'axis',
            formatter: function (params) {
              var html = params[0].name + '<br/>'

              for (var i = 0; i < params.length; i++) {
                html +=
                  params[i].marker +
                  params[i].seriesName +
                  params[i].value +
                  '%' +
                  '<br/>'
              }
              return html
            },
          },
          legend: {
            right: '5%',
          },
          grid: {
            left: '5%',
            right: '5%',
            bottom: '10%',
            top: '12%',
            containLabel: true,
          },
          xAxis: {
            type: 'category',
            data: params.xAxisData,
            axisLabel: {
              textStyle: {
                color: '#666',
              },
              interval: 0,
            },
            axisTick: {
              show: false,
            },
            axisLine: {
              show: false,
            },
            axisPointer: {
              type: 'shadow',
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
              formatter: '{value} %',
              color: '#666',
            },
          },
          series: [
            {
              name: '最高延迟占比',
              type: 'bar',
              stack: 'total',

              data: params.superHigDelay,
              barWidth: '30%',
              label: {
                show: true,
                color: textColor,
              },
              itemStyle: {
                normal: {
                  color: '#3478fb',
                },
              },
            },
            {
              name: '高延迟占比',
              type: 'bar',
              stack: 'total',

              data: params.higDelay,
              barWidth: '30%',
              label: {
                show: true,
                color: textColor,
              },
              itemStyle: {
                normal: {
                  color: '#3597fb',
                },
              },
            },
            {
              name: '中等延迟占比',
              type: 'bar',
              stack: 'total',

              data: params.midDelay,
              barWidth: '30%',
              label: {
                show: true,
                color: textColor,
              },
              itemStyle: {
                normal: {
                  color: '#aeecf5',
                },
              },
            },

            {
              name: '最低延迟占比',
              type: 'bar',
              stack: 'total',

              data: params.lowerDelay,
              barWidth: '30%',
              label: {
                show: true,
                color: textColor,
              },
              itemStyle: {
                normal: {
                  color: '#00c3de',
                },
              },
            },
          ],
        })
      })
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.uniquePassRatio {
  .sub-title {
    padding: 15px 0 10px 10px;
    color: #141736;
    font-size: 16px;
    font-weight: bold;
  }
  .table-content {
    padding: 0 50px 0 60px;
    margin-bottom: 20px;
  }
  .text {
    vertical-align: middle;
    &.red {
      color: #ff5959;
    }
    &.green {
      color: #00de7d;
    }
  }
}

.timeliness-chart {
  margin-bottom: 10px;
}
</style>
