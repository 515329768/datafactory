<template>
  <div class="dataQualityReport" v-loading="loading">
    <div id="reportContainer">
      <div class="main-title">
        <div class="leftImg"></div>
        <p>{{ executeRecord.taskName }}</p>
        <div class="rightImg"></div>
      </div>
      <div class="export-line">
        <div>质量报告</div>
        <el-button
          class="customBtn"
          type="primary"
          size="small"
          @click="exportPdf"
          :disabled="!this.reportInfo.reportId"
          v-if="!isExport"
          >质量报告导出</el-button
        >
      </div>
      <div class="msg-line">
        <el-row type="flex" justify="center">
          <el-col :span="8">
            <span>资源标识符：{{ reportInfo.sjzybsf }}</span>
          </el-col>
          <el-col :span="4">
            <span>检测数据条数：{{ executeRecord.detectNum }}条</span>
          </el-col>
          <el-col :span="6">
            <span>检测开始时间：{{ executeRecord.beginTimeFormat }}</span>
          </el-col>
          <el-col :span="6">
            <span>检测结束时间：{{ executeRecord.endTimeFormat }}</span>
          </el-col>
          <el-col :span="6">
            <span>报告生成时间：{{ reportInfo.updateTimeFormat }}</span>
          </el-col>
        </el-row>
        <el-button
          @click="checkDirtyData"
          class="customBtn"
          type="primary"
          size="small"
          :disabled="!this.reportInfo.reportId"
          v-if="!isExport"
          >查看错误数据</el-button
        >
      </div>
      <div class="header-title"></div>
      <div class="text-line">{{ reportInfo.summary }}</div>
      <el-row class="table-container">
        <el-col :span="19">
          <el-row :gutter="20" class="header-row">
            <el-col :span="8">指标分类</el-col>

            <el-col :span="8">
              权重得分
              <el-popover placement="right" trigger="hover">
                <span>汇总指标得分</span>
                <el-icon style="color: #999; margin-left: 5px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </el-col>
            <el-col :span="8">
              质量评分
              <el-popover placement="right" trigger="hover">
                <span>汇总质量得分</span>
                <el-icon style="color: #999; margin-left: 5px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </el-col>
          </el-row>
          <el-row
            :gutter="20"
            v-for="(item, index) in reportInfo.itemScores"
            :key="index"
            class="content-row"
          >
            <el-col :span="8">{{ item.quotaType }}</el-col>
            <el-col :span="8">{{
              item.passRatio > -1 ? item.passRatio : ''
            }}</el-col>
            <el-col
              :span="8"
              v-if="
                reportInfo.itemScores &&
                reportInfo.itemScores.length &&
                Math.floor(reportInfo.itemScores.length / 2) == index
              "
              >{{ reportInfo.score }}</el-col
            >
          </el-row>
        </el-col>
        <el-col :span="5" class="img-col" v-if="!!reportInfo.result">
          <img
            v-if="reportInfo.result == 'pass'"
            src="@/assets/image/qualified.png"
            alt
          />
          <img
            v-if="reportInfo.result == 'miss'"
            src="@/assets/image/unqualified.png"
            alt
          />
          <img
            v-if="reportInfo.result == 'normal'"
            src="@/assets/image/img-normal.png"
            alt
          />
          <img
            v-if="reportInfo.result == 'excellent'"
            src="@/assets/image/img-excellent.png"
            alt
          />
        </el-col>
      </el-row>

      <!-- 指标-堆叠柱形图-->
      <quota-stack :reportId="reportInfo.reportId"></quota-stack>

      <div class="header-title">信息详情</div>

      <!-- 唯一性图表-->
      <unique-passRatio
        v-if="taskType == 'OFFLINE'"
        :reportId="reportInfo.reportId"
        :isExport="isExport"
      ></unique-passRatio>

      <!-- 接入及时性图表-->
      <RealTime-passRatio
        v-if="taskType == 'ONLINE'"
        :reportId="reportInfo.reportId"
        :isExport="isExport"
      ></RealTime-passRatio>

      <!-- 属性完整性表格 -->
      <classification-table
        type="ATTRIBUTE_COMPLETENESS"
        :fieldReports="attrFieldReports"
        :isExport="isExport"
        @getFieldPassRatio="getFieldPassRatio"
      ></classification-table>

      <!-- 格式有效性表格 -->
      <classification-table
        type="FORMAT_VALIDITY"
        :fieldReports="formatFieldReports"
        :isExport="isExport"
        @getFieldPassRatio="getFieldPassRatio"
      ></classification-table>

      <!-- 逻辑合理性表格 -->
      <classification-table
        type="LOGICAL_VALIDITY"
        :fieldReports="logicalFieldReports"
        :isExport="isExport"
        @getFieldPassRatio="getFieldPassRatio"
      ></classification-table>

      <!-- 值域有效性表格 -->
      <classification-table
        type="RANGE_VALIDITY"
        :fieldReports="rangeFieldReports"
        :isExport="isExport"
        @getFieldPassRatio="getFieldPassRatio"
      ></classification-table>

      <!-- 业务合理性表格 -->
      <classification-table
        type="BUSINESS_RATIONALITY"
        :fieldReports="businessFieldReports"
        :isExport="isExport"
        @getFieldPassRatio="getFieldPassRatio"
      ></classification-table>
    </div>

    <!-- 合格率 -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="900px">
      <!-- 折线图 -->
      <df-common-chart
        id="line-chart"
        :height="`350`"
        :option="lineOptionData"
      ></df-common-chart>
      <el-table
        class="table-lined"
        ref="multipleTable"
        :data="tableData"
        border
        tooltip-effect="light"
        style="width: 100%"
      >
        <el-table-column
          v-for="(item, index) in tableHead"
          :key="index"
          :prop="item"
          :label="item"
          min-width="140"
          align="center"
          show-overflow-tooltip
        >
          <template #header>
            <span>{{ item }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import echarts from 'echarts'
import commonChart from '@/components/df-common-chart/index.vue'
import SimpleSearch from '@/components/df-commons/df-search'
import SimpleButton from '@/components/df-commons/df-button'
import quotaStack from './components/quotaStack'
import uniquePassRatio from './components/uniquePassRatio'
import RealTimePassRatio from './components/RealTimePassRatio'
import classificationTable from './components/classificationTable'
import {
  getReportByExecuteRecordId,
  getReportByTaskId,
  getReportByTableNameEn,
  getFieldHistoryPassRatio,
} from '@/api/dataQuality/qualityManage'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    commonChart,
    quotaStack,
    uniquePassRatio,
    RealTimePassRatio,
    classificationTable,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconQuestion,
  },
  name: 'dataQualityReport',
  data() {
    return {
      loading: false,
      isExport: false,
      taskType: 'OFFLINE',
      executeRecord: {
        taskName: '',
        detectNum: '',
        beginTimeFormat: '',
        endTimeFormat: '',
      },
      fieldReports: [],
      reportInfo: {
        summary: '',
        result: '',
      },
      attrFieldReports: [], // 属性完整性表格数据
      formatFieldReports: [], // 格式有效性表格数据
      logicalFieldReports: [], // 逻辑合理性表格数据
      rangeFieldReports: [], // 值域有效性表格数据
      businessFieldReports: [], //业务合理性表格数据
      lineOptionData: {},
      dialogTitle: '合格率',
      dialogVisible: false,
      tableHead: [],
      tableData: [],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  created() {
    this.getReportByExecuteRecordIdAndTaskId()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.getReportByExecuteRecordIdAndTaskId()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    getReportByExecuteRecordIdAndTaskId() {
      this.loading = true

      this.taskType = this.$route.query.taskType
      let methodsUrl = getReportByExecuteRecordId,
        params = {}
      /** 1. 从核检执行记录进来时 */
      if (this.$route.query.jumpUrl == 'executeRecord') {
        methodsUrl = getReportByExecuteRecordId
        params = {
          recordId: this.$route.query.recordId,
        }
      }
      /** 2. 从核检执行记录进来时 */
      if (this.$route.query.jumpUrl == 'task') {
        methodsUrl = getReportByTaskId
        params = {
          taskId: this.$route.query.taskId,
        }
      }
      /** 3. 从资产详情进来时 */
      if (this.$route.query.jumpUrl == 'tableResource') {
        methodsUrl = getReportByTableNameEn
        params = {
          tableNameEn: this.$route.query.tableNameEn,
        }
      }

      return new Promise((resolve, reject) => {
        methodsUrl(params)
          .then((response) => {
            if (!!response.data) {
              let { executeRecord, fieldReports, reportInfo } =
                response.data || {}
              // 实体报告标题名改为数据名称,如果数据名称为空则显示任务名称
              executeRecord.taskName =
                executeRecord.dataName == '' || executeRecord.dataName == null
                  ? executeRecord.taskName
                  : executeRecord.dataName
              this.executeRecord = executeRecord
              this.reportInfo = reportInfo
              this.fieldReports = fieldReports

              // 属性完整性
              let attr = this.fieldReports.filter(
                (item) =>
                  item.quotaSecondClassification == 'ATTRIBUTE_COMPLETENESS'
              )
              this.attrFieldReports = this.$deepcopy(attr)
              // 格式有效性
              let format = this.fieldReports.filter(
                (item) => item.quotaSecondClassification == 'FORMAT_VALIDITY'
              )
              this.formatFieldReports = this.$deepcopy(format)
              // 属性完整性
              let logical = this.fieldReports.filter(
                (item) => item.quotaSecondClassification == 'LOGICAL_VALIDITY'
              )
              this.logicalFieldReports = this.$deepcopy(logical)
              // 值域有效性
              let range = this.fieldReports.filter(
                (item) => item.quotaSecondClassification == 'RANGE_VALIDITY'
              )
              this.rangeFieldReports = this.$deepcopy(range)
            }

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    getFieldPassRatio(row, type) {
      this.loading = true
      let params = {
        reportId: this.reportInfo.reportId,
        type: type,
        fieldNameEn: row.fieldNameEn,
      }
      return new Promise((resolve, reject) => {
        getFieldHistoryPassRatio(params)
          .then((response) => {
            this.dialogVisible = true
            this.dialogTitle = `【${row.fieldNameCh}】历史合格率`
            let obj = response.data || {}
            let xAxisData = Object.keys(obj)
            this.tableHead = this.$deepcopy(xAxisData)
            this.tableHead.unshift('检测信息')
            this.tableData = []
            let seriesData = [],
              totalObj = { 检测信息: '检测数量(条)' },
              passNumObj = { 检测信息: '合格数量(条)' },
              passRatioObj = { 检测信息: '通过率(%)' }
            for (let key in obj) {
              seriesData.push(obj[key].passRatio)
              totalObj[key] = obj[key].total
              passNumObj[key] = obj[key].passNum
              passRatioObj[key] = obj[key].passRatio
            }
            this.tableData.push(totalObj, passNumObj, passRatioObj)
            let option = { xAxisData, seriesData }
            this.$nextTick(() => {
              this.getLineData(option)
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

    getLineData(params) {
      this.lineOptionData = {
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          left: '5%',
          right: '5%',
          bottom: '10%',
          top: '10%',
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
            formatter: '{value}',
            color: '#666666',
          },
        },
        series: [
          {
            name: '合格率',
            type: 'line',
            smooth: 0.6,
            symbolSize: 8,
            lineStyle: {
              width: 4,
            },
            data: params.seriesData,
            label: {
              show: true,
              position: 'top',
              color: '#00c3de',
              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  {
                    offset: 1,
                    color: '#3578fb',
                  },
                  {
                    offset: 0,
                    color: '#32c6e1',
                  },
                ]),
              },
            },
          },
        ],
      }
    },
    // 从数据质量报告的的查看错误数据按钮跳转
    checkDirtyData() {
      if (!this.reportInfo.reportId) return
      this.$router.push({
        name: 'dirtyData',
        query: {
          jumpUrl: 'report',
          reportId: this.reportInfo.reportId,
        },
      })
    },
    // 导出页面为PDF
    exportPdf() {
      this.isExport = true
      this.$nextTick(() => {
        this.getPdf('reportContainer', '质量报告')
        this.isExport = false
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.dataQualityReport {
  width: 100%;
  height: 100%;
  background-color: #ebeef7;
  overflow: auto;
  #reportContainer {
    padding: 30px 30px 20px;
  }
  .main-title {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 10px 0;
    p {
      height: 35px;
      margin: 0;
      font-size: 28px;
      color: #333333;
      font-weight: normal;
      font-family: 'MicrosoftYaHei';
      max-width: 600px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .leftImg {
      width: 300px;
      height: 23px;
      margin-right: 25px;
      background: url('@/assets/image/left-icon.png') no-repeat;
      background-size: cover;
    }
    .rightImg {
      width: 300px;
      height: 23px;
      margin-left: 25px;
      background: url('@/assets/image/right-icon.png') no-repeat;
      background-size: cover;
    }
  }
  .export-line {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #d9deef;
    div {
      color: #333333;
      font-size: 20px;
      font-weight: bold;
    }
  }
  .msg-line {
    padding: 10px 0;
    position: relative;
    padding-right: 120px;
    div {
      height: 32px;
      line-height: 32px;
      text-align: center;
      color: #818590;
      font-size: 14px;
    }
    .el-button {
      position: absolute;
      right: 0;
      top: 10px;
    }
  }
  .text-line {
    padding: 10px 50px;
    line-height: 24px;
    color: #818590;
    font-size: 14px;
    white-space: pre-wrap;
    text-indent: 2em;
  }
  .table-container {
    padding: 15px 90px 40px 110px;
    .header-row {
      height: 36px;
      line-height: 36px;
      font-size: 14px;
      color: #595959;
    }
    .content-row {
      height: 36px;
      line-height: 36px;
      font-size: 14px;
      color: #818590;
    }
    .el-col {
      text-align: center;
    }
    .img-col {
      height: 260px;
      position: relative;
    }
    img {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
  .table-content {
    padding: 0 50px 0 60px;
  }

  :deep(.el-input__inner){
    background-color: #ebeef7;
    border-color: #aaaaaa;
  }
  :deep(.el-pagination){
    .el-input__inner {
      border-color: #cccccc;
    }
    .btn-prev,
    .btn-next,
    .el-pager,
    .number {
      background-color: #ebeef7;
    }
  }
}
</style>
