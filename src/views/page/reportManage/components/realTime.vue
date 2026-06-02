<template>
  <div class="report-detail">
    <div class="row">
      <span class="modelTitle">历史结果比对</span>
      <div
        class="cont-items w100"
        style="border-top: 1px solid rgba(236, 238, 245, 0.8)"
        v-loading="loadingIncep"
      >
        <p class="item-title"><i></i>接入及时历史对比</p>
        <div ref="inceptEchart" class="echartStyle" id="hisEchart"></div>
        <div class="analyze-result">
          <el-row :gutter="10" class="result-list">
            <el-col :xs="24" :sm="24" :md="12" :lg="8"
              ><p>
                <label>数据项标识符：</label
                ><span>{{ inceptRealTime.currentTableNorm.dataID }}</span>
              </p></el-col
            >
            <el-col :xs="24" :sm="24" :md="12" :lg="8"
              ><p>
                <label>数据读取开始时间：</label
                ><span>{{ inceptRealTime.currentTableNorm.beginTime }}</span>
              </p></el-col
            >
            <el-col :xs="24" :sm="24" :md="12" :lg="8"
              ><p>
                <label>数据读取结束时间：</label
                ><span>{{ inceptRealTime.currentTableNorm.endTime }}</span>
              </p></el-col
            >
          </el-row>
          <el-row :gutter="10" class="result-list">
            <el-col :xs="24" :sm="24" :md="12" :lg="8"
              ><p>
                <label>检测记录数：</label
                ><span>{{
                  inceptRealTime.currentTableNorm.detectedRecord
                }}</span>
              </p></el-col
            >
            <el-col :xs="24" :sm="24" :md="12" :lg="8"
              ><p>
                <label>错误记录数：</label
                ><span>{{ inceptRealTime.currentTableNorm.errorRecord }}</span>
              </p></el-col
            >
            <el-col :xs="24" :sm="24" :md="12" :lg="8"
              ><p>
                <label>接入及时百分比：</label
                ><span class="colorRed"
                  >{{ inceptRealTime.currentTableNorm.rightRatio }}%</span
                >
              </p></el-col
            >
          </el-row>
        </div>
      </div>
      <!--表格暂时删除  后面还要  使用时，将上面的w100class去掉即可 在watch中towei空的判断中，清除数据-->
      <!--<div class="cont-items" v-loading="loadingComp">
          <p class="item-title"><i></i>记录完整性历史对比</p>
          <div ref="recordCompEchart" class="echartStyle" id="recordCompEchart"></div>
          <div class="analyze-result">
            <el-row :gutter="10" class="result-list">
              <el-col :xs="24" :sm="24" :md="12" :lg="8"><p><label>数据项标识符：</label><span>{{recordCompletion.currentTableNorm.dataID}}</span></p></el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="8"><p><label>数据读取开始时间：</label><span>{{recordCompletion.currentTableNorm.beginTime}}</span></p></el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="8"><p><label>数据读取结束时间：</label><span>{{recordCompletion.currentTableNorm.endTime}}</span></p></el-col>
            </el-row>
            <el-row :gutter="10" class="result-list">
              <el-col :xs="24" :sm="24" :md="12" :lg="8"><p><label>应读记录数：</label><span>{{recordCompletion.currentTableNorm.shouldReaderRecordNum}}</span></p></el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="8"><p><label>实际读取记录数：</label><span>{{recordCompletion.currentTableNorm.actuallyReaderRecordNum}}</span></p></el-col>
              <el-col :xs="24" :sm="24" :md="12" :lg="8"><p><label>接入即使百分比：</label><span class="colorRed">{{recordCompletion.currentTableNorm.rightRatio}}%</span></p></el-col>
            </el-row>
          </div>
        </div>-->

      <div class="cont-items">
        <p class="item-title">
          <span v-if="currentFieldName != null && currentFieldName != ''"
            >·【{{ currentFieldName }}】</span
          >
          历史合格率比对
        </p>
        <div
          ref="hisPassEchart"
          class="echartStyle"
          id="hisPassEchart"
          v-loading="loadingPas"
        ></div>
      </div>
    </div>

    <div style="width: 100%">
      <span class="modelTitle">数据项检测结果</span>
      <span style="float: right">
        <el-switch
          v-model="tableSwitch"
          active-text="按数据量"
          inactive-color="#409eff"
          inactive-text="按百分比"
        />
      </span>
    </div>
    <div
      class="cont-items w100"
      style="border-top: 1px solid rgba(236, 238, 245, 0.8)"
    >
      <transition name="el-zoom-in-top">
        <div class="data-detection-table" v-if="!tableSwitch">
          <div class="online-search mb-m">
            <SearchInput
              style="padding: 0"
              v-on:inputVal="searchRateTableData"
              :placeholder="placeholder"
              ref="searchInput"
            ></SearchInput>
          </div>
          <el-table
            class="my-table"
            size="small"
            style="width: 100%; height: 600px"
            :data="fieldDetectionRateTableData"
            v-loading="loadingField"
            height="750px"
            @filter-change="onLineRateFilter"
            @row-click="tableClickHandle"
            @row-dblclick="getDataOfRangeTestTable"
            border
          >
            <el-table-column
              prop="fieldNameZH"
              align="center"
              show-overflow-tooltip
              label="数据项"
            >
            </el-table-column>

            <el-table-column
              prop="attributeCompletenessRateStr"
              :filters="[
                { text: '检测', value: 'DETECT' },
                { text: '未检测', value: 'UNDETECT' },
              ]"
              :filter-method="filterStatus"
              :filter-multiple="true"
              column-key="attributeCompletenessRateStr"
              align="center"
              label="属性完整性(%)"
            >
              <template slot-scope="scope">
                <span
                  v-if="scope.row.ifAttributeCompletenessRateException == true"
                  style="color: red"
                  >{{ scope.row.attributeCompletenessRateStr }}</span
                >
                <span v-else>{{ scope.row.attributeCompletenessRateStr }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="formatValidityRateStr"
              :filters="[
                { text: '检测', value: 'DETECT' },
                { text: '未检测', value: 'UNDETECT' },
              ]"
              :filter-method="filterStatus"
              :filter-multiple="true"
              column-key="formatValidityRateStr"
              align="center"
            >
              <template slot="header" slot-scope="scope"
                >格式有效性(%)<simple-tooltip
                  message="非法记录数不包含空值记录"
                ></simple-tooltip>
              </template>

              <template slot-scope="scope">
                <span
                  v-if="scope.row.ifFormatValidityRateException == true"
                  style="color: red"
                  >{{ scope.row.formatValidityRateStr }}</span
                >
                <span v-else>{{ scope.row.formatValidityRateStr }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="logicValidityRateStr"
              :filters="[
                { text: '检测', value: 'DETECT' },
                { text: '未检测', value: 'UNDETECT' },
              ]"
              :filter-method="filterStatus"
              :filter-multiple="true"
              column-key="logicValidityRateStr"
              align="center"
            >
              <template slot="header" slot-scope="scope"
                >逻辑有效性(%)<simple-tooltip
                  message="非法记录数不包含空值记录"
                ></simple-tooltip>
              </template>

              <template slot-scope="scope">
                <span
                  v-if="scope.row.ifLogicValidityRateException == true"
                  style="color: red"
                  >{{ scope.row.logicValidityRateStr }}</span
                >
                <span v-else>{{ scope.row.logicValidityRateStr }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="rangeValidityRateStr"
              :filters="[
                { text: '检测', value: 'DETECT' },
                { text: '未检测', value: 'UNDETECT' },
              ]"
              :filter-method="filterStatus"
              :filter-multiple="true"
              column-key="rangeValidityRateStr"
              align="center"
            >
              <template slot="header" slot-scope="scope"
                >值域有效性(%)<simple-tooltip
                  message="非法记录数不包含空值记录"
                ></simple-tooltip>
              </template>

              <template slot-scope="scope">
                <span
                  v-if="scope.row.ifRangeValidityRateException == true"
                  style="color: red"
                  >{{ scope.row.rangeValidityRateStr }}</span
                >
                <span v-else>{{ scope.row.rangeValidityRateStr }}</span>
              </template>
            </el-table-column>

            <el-table-column
              prop="nullRecordRateStr"
              align="center"
              label="非空率(%)"
            ></el-table-column>
            <el-table-column
              prop="illegalRateStr"
              align="center"
              label="非法值率(%)"
            ></el-table-column>
            <el-table-column
              prop="hitRateStr"
              align="center"
              label="码值检测(%)"
            >
              <template slot-scope="scope">
                <span @click="handleDictionaryValues(scope.row)">{{
                  scope.row.hitRateStr
                }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <!--<div style="text-align:right;padding: 10px 0;">-->
        <!--<el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" layout="total, sizes, prev, pager, next, jumper"-->
        <!--:current-page="currentPage" :page-sizes="[5, 10, 20, 30, 100]" :page-size="pageSize" :total="totalCount">-->
        <!--</el-pagination>-->
        <!--</div>-->
      </transition>

      <transition name="el-zoom-in-top">
        <div
          style="width: 100%; border-top: 1px solid rgba(236, 238, 245, 0.8)"
          v-if="tableSwitch"
        >
          <div class="online-search mb-m">
            <SearchInput
              style="padding: 0"
              v-on:inputVal="searchTableData"
              :placeholder="placeholder"
              ref="searchInput"
            ></SearchInput>
          </div>

          <div class="data-detection-table">
            <el-table
              class="my-table"
              style="width: 100%; height: 600px; font-size: 12px"
              :data="fieldDetectionTableData"
              v-loading="loadingField"
              height="750px"
              border
              @row-dblclick="getDataOfRangeTestTable"
              @filter-change="onLineNumberFilter"
            >
              <el-table-column
                prop="fieldNameZH"
                align="center"
                show-overflow-tooltip
                label="数据项"
              ></el-table-column>

              <el-table-column
                prop="attributeCompletenessStr"
                :filters="[
                  { text: '检测', value: 'DETECT' },
                  { text: '未检测', value: 'UNDETECT' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                column-key="attributeCompletenessNumberStr"
                align="center"
                label="属性完整性"
              >
                <template slot-scope="scope">
                  <span
                    v-if="
                      scope.row.ifAttributeCompletenessNumberException == true
                    "
                    style="color: red"
                    >{{ scope.row.attributeCompletenessStr }}</span
                  >
                  <span v-else>{{ scope.row.attributeCompletenessStr }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="formatValidityNumberStr"
                :filters="[
                  { text: '检测', value: 'DETECT' },
                  { text: '未检测', value: 'UNDETECT' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                column-key="formatValidityNumberStr"
                align="center"
                label="格式有效性"
              >
                <template slot-scope="scope">
                  <span
                    v-if="scope.row.ifFormatValidityNumberException == true"
                    style="color: red"
                    >{{ scope.row.formatValidityNumberStr }}</span
                  >
                  <span v-else>{{ scope.row.formatValidityNumberStr }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="logicValidityNumberStr"
                :filters="[
                  { text: '检测', value: 'DETECT' },
                  { text: '未检测', value: 'UNDETECT' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                column-key="logicValidityNumberStr"
                align="center"
                label="逻辑有效性"
              >
                <template slot-scope="scope">
                  <span
                    v-if="scope.row.ifLogicValidityNumberException == true"
                    style="color: red"
                    >{{ scope.row.logicValidityNumberStr }}</span
                  >
                  <span v-else>{{ scope.row.logicValidityNumberStr }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="rangeValidityNumberStr"
                :filters="[
                  { text: '检测', value: 'DETECT' },
                  { text: '未检测', value: 'UNDETECT' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                column-key="rangeValidityNumberStr"
                align="center"
                label="值域有效性"
              >
                <template slot-scope="scope">
                  <span
                    v-if="scope.row.ifRangeValidityNumberException == true"
                    style="color: red"
                    >{{ scope.row.rangeValidityNumberStr }}</span
                  >
                  <span v-else>{{ scope.row.rangeValidityNumberStr }}</span>
                </template>
              </el-table-column>

              <el-table-column
                prop="nullRecordNumber"
                align="center"
                label="非空"
              ></el-table-column>
              <el-table-column
                prop="illegalNumber"
                align="center"
                label="非法值"
              ></el-table-column>
              <el-table-column
                prop="hitNumberStr"
                align="center"
                label="码值检测"
              ></el-table-column>
            </el-table>
          </div>
        </div>
      </transition>

      <el-dialog
        title="新增码值"
        :visible.sync="handleDictionaryValuesDialog"
        :close-on-click-modal="false"
        height="500px;"
        width="58%"
      >
        <div class="content">
          <div class="btn-group" style="height: 30px; width: 63px">
            <simple-button
              buttonValue="导出"
              buttonType="defaultBut"
              @handleClick="handleDictionaryExport"
            ></simple-button>
          </div>
          <div class="data-detection-table">
            <el-table
              style="width: 100%; height: 400px; font-size: 12px"
              :data="dictionaryValueList"
              v-loading="loadingField"
              height="250px"
              border
              @row-dblclick="getDataOfRangeTestTable"
            >
              <el-table-column
                prop="tableNameEN"
                show-overflow-tooltip
                align="center"
                label="检测表名"
              ></el-table-column>
              <el-table-column
                prop="fieldNameZH"
                show-overflow-tooltip
                align="center"
                label="检测字段名"
              ></el-table-column>
              <el-table-column
                prop="fieldID"
                align="center"
                label="数据元内部标识符"
              ></el-table-column>
              <el-table-column
                prop="dictionaryValues"
                show-overflow-tooltip
                align="center"
                label="新增字典项"
              ></el-table-column>
            </el-table>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import echarts from 'echarts'
import simpleToolTip from '@/components/commons/tooltip'
import SearchInput from '@/components/SearchInp'
import { getPreDays } from '@/utils/validate.js'
import SimpleButton from '@/components/commons/simplebutton'
import {
  inceptRealTimeAndRecordCompletion,
  historicalPassRatio,
  fieldDetection,
  fieldDetectionDetail,
  getNumberOfFieldDetection,
} from '@/api/reporter'

export default {
  name: '',
  components: {
    SearchInput,
    'simple-tooltip': simpleToolTip,
    'simple-button': SimpleButton,
  },
  data() {
    return {
      dictionaryValueList: [],
      handleDictionaryValuesDialog: false,
      currentFieldName: '',
      rateDetectionValue: '',
      detectionValue: '',
      placeholder: '请输入数据项名',

      formatValidityRateStr: '',
      attributeCompletenessRateStr: '',
      logicValidityRateStr: '',
      rangeValidityRateStr: '',

      formatValidityNumberStr: '',
      attributeCompletenessNumberStr: '',
      logicValidityNumberStr: '',
      rangeValidityNumberStr: '',
      tableSwitch: false,
      reportID: '',
      echaerDate: getPreDays(5).join(','),
      COLOR: ['#49d3a4', '#f47171', '#40beff', '#fab149'],
      inceptRealTime: {
        currentTableNorm: {},
        recordCompletion: {},
      },
      recordCompletion: {
        currentTableNorm: {},
        recordCompletion: {},
      },
      historyQualified: [],
      fieldDetectionDetailData: [],
      fieldDetectionRateTableData: [], //数据项检测结果的比率
      fieldDetectionTableData: [], //数据项检测结果的数据条数
      tableData: [],
      currentPage: 1,
      pageSize: 5,
      totalCount: 0,
      loadingIncep: false,
      loadingComp: false,
      loadingPas: false,
      loadingRange: false,
      loadingField: false,
    }
  },
  computed: {
    listenreportIDIn() {
      return this.$store.getters.reportIDIn
    },
  },
  watch: {
    listenreportIDIn: function (to, from) {
      if (to === '') {
        // this.inceptRealTime.currentTableNorm = {}
        // this.inceptRealTime.recordCompletion = {}
        // this.hisPassEchart()
        // this.inceptEchart()
        // echarts.init(this.$refs.inceptEchart).dispose() //没有数据，销毁
        // echarts.init(this.$refs.hisPassEchart).dispose() //没有数据，销毁
        // this.fieldDetectionDetailData = []
        // this.fieldDetectionRateTableData = []
        // this.currentPage= 1
        // this.pageSize= 5
        // this.totalCount= 0
      } else {
        this.reportID = to
        this.getInceptRealTime()
        /*暂时删除 完整性 后面还要*/
        /*this.getRecordCompletion()*/
        this.historicalPassRatio()
        this.fieldDetection()
      }
    },
  },
  mounted() {
    // this.initEchart()
  },
  methods: {
    handleDictionaryExport() {
      require.ensure([], () => {
        const {
          export_json_to_excel,
        } = require('../../../../plugins/Export2Excel')
        const tHeader = ['检测表名', '检测字段名', '元素编码', '新增字典项']
        // 上面设置Excel的表格第一行的标题
        const filterVal = [
          'tableNameEN',
          'fieldNameZH',
          'fieldID',
          'dictionaryValues',
        ]
        // 上面的index、nickName、name是tableData里对象的属性
        const list = this.dictionaryValueList //把data里的tableData存到list
        const data = this.formatJson(filterVal, list)
        export_json_to_excel(tHeader, data, '新增码表值')
      })
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) => filterVal.map((j) => v[j]))
    },
    handleDictionaryValues(row) {
      if (!row.dictionaryValues) {
        return
      }
      this.dictionaryValueList.splice(0, this.dictionaryValueList.length) //先清除
      this.handleDictionaryValuesDialog = true
      let dictionarys = row.dictionaryValues.split(',') //数组
      // let array = new Array(dictionarys.length);
      dictionarys.forEach((e) => {
        let newRow = {
          tableNameEN: this.tableNameEN,
          fieldNameZH: row.fieldNameZH,
          //fieldID:row.fieldID,
          dictionaryValues: e,
        }
        this.dictionaryValueList.push(newRow)
      })
      //获取rowID，查找字典值
      //显示dialog，
      //dialog的导出功能
    },
    tableClickHandle(row) {
      this.currentFieldName = row.fieldNameZH
      console.log('单机事件:', row)
      this.historicalPassRatio(row.fieldNameZH)
      //this.getDataOfChartLine(row.fieldNameEN);
    },
    searchRateTableData(inputVal) {
      this.rateDetectionValue = inputVal
      this.fieldDetection()
    },
    searchTableData(inputVal) {
      this.detectionValue = inputVal
      this.fieldDetectionNumber()
    },
    filterStatus(value, row) {
      return true
    },
    onLineRateFilter(filters) {
      console.log('filters:', filters)
      // 表格筛选条件发生改变
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
      console.log('row:', row)
      switch (row) {
        case 'attributeCompletenessRateStr':
          this.attributeCompletenessRateStr = val
          break
        case 'formatValidityRateStr':
          this.formatValidityRateStr = val
          break
        case 'logicValidityRateStr':
          this.logicValidityRateStr = val
          break
        case 'rangeValidityRateStr':
          this.rangeValidityRateStr = val
          break
      }
      //重新获取列表
      this.fieldDetection()
    },
    onLineNumberFilter(filters) {
      let row = null
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
      console.log('row:', row)
      switch (row) {
        case 'attributeCompletenessNumberStr':
          this.attributeCompletenessNumberStr = val
          break
        case 'formatValidityNumberStr':
          this.formatValidityNumberStr = val
          break
        case 'logicValidityNumberStr':
          this.logicValidityNumberStr = val
          break
        case 'rangeValidityNumberStr':
          this.rangeValidityNumberStr = val
          break
      }
      //重新获取列表
      this.fieldDetectionNumber()
    },
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },

    forceUpdate(reportID) {
      if (reportID) this.reportID = reportID
      this.initEchart()
      this.$forceUpdate()
    },
    formatZHName(row) {
      let ZHName = ''
      switch (row.type) {
        case 'range_validity':
          ZHName = '值域'
          break
        case 'logic_validity':
          ZHName = '逻辑'
          break
        case 'format_validity':
          ZHName = '格式'
          break
        case 'attribute_completeness':
          ZHName = '属性'
          break
      }
      return ZHName
    },
    initEchart() {
      echarts.init(this.$refs.hisPassEchart).dispose() //没有数据，销毁

      window.addEventListener('resize', () => {
        this.inceptEchart = echarts.init(this.$refs.inceptEchart)
        this.inceptEchart.resize()
        /*暂时删除 完整性 后面还要*/
        // this.recordCompEchart = echarts.init(this.$refs.recordCompEchart)
        // this.recordCompEchart.resize()
        this.hisPassEchart = echarts.init(this.$refs.hisPassEchart)
        this.hisPassEchart.resize()
      })
      this.getInceptRealTime()
      /*暂时删除 完整性 后面还要*/
      /*this.getRecordCompletion()*/
      //this.historicalPassRatio()
      this.fieldDetection()
      this.fieldDetectionNumber()
    },
    //接入及时性
    getInceptRealTime() {
      let _this = this
      let params = {
        dateStrList: _this.echaerDate,
        reportID: _this.reportID,
        type: 'Incept_real_time',
      }
      _this.loadingIncep = true
      inceptRealTimeAndRecordCompletion(params).then((response) => {
        _this.loadingIncep = false
        const result = response.data
        _this.inceptRealTime.recordCompletion = { ...result.data }
        _this.inceptRealTime.currentTableNorm = { ...result.currentTableNorm }
        _this.inceptEchart(result.data)
        _this.loadingIncep = false
      })
    },
    //接入及时性 图标
    inceptEchart(data = []) {
      let _this = this
      let xAxisData = Object.keys(data)
      let yAxisData = Object.values(data)
      let inceptEchart = echarts.init(this.$refs.inceptEchart)
      let option = {
        legend: {
          data: ['接入及时历史对比'],
          left: 'right',
        },
        tooltip: {
          trigger: 'axis',
        },
        calculable: true,
        xAxis: [
          {
            boundaryGap: false,
            type: 'category',
            data: xAxisData,
            splitLine: {
              show: true,
              interval: 0,
              lineStyle: {
                type: 'dashed',
              },
            },
            axisTick: {
              length: 3,
            },
          },
        ],
        yAxis: [
          {
            type: 'value',
            splitLine: {
              show: false,
            },
          },
        ],
        series: [
          {
            name: '接入及时历史对比',
            type: 'line',
            data: yAxisData,
            itemStyle: {
              color: '#409eff',
            },
            symbol: 'circle',
          },
        ],
      }
      inceptEchart.setOption(option)
    },
    // 改变页面大小处理
    handleSizeChange(val) {
      let _this = this
      _this.pageSize = val
      _this.fieldDetection()
    },
    // 翻页处理
    handleCurrentChange(val) {
      let _this = this
      _this.currentPage = val
      _this.fieldDetection()
    },

    /*记录完整性*/
    getRecordCompletion() {
      let _this = this
      let params = {
        dateStrList: _this.echaerDate,
        reportID: _this.reportID,
        type: 'Record_completion',
      }
      _this.loadingComp = true
      return new Promise((resolve, reject) => {
        inceptRealTimeAndRecordCompletion(params)
          .then((response) => {
            _this.loadingComp = false
            const result = response.data
            _this.recordCompletion.currentTableNorm = {
              ...result.currentTableNorm,
            }
            _this.recordCompEchart(result.data)
            resolve(response)
          })
          .catch((error) => {
            _this.loadingComp = false
            reject(error)
          })
      })
    },

    recordCompEchart(data = []) {
      let _this = this
      let xAxisData = Object.keys(data)
      let yAxisData = Object.values(data)

      let hisEchart = echarts.init(this.$refs.recordCompEchart)
      let option = {
        legend: {
          data: ['接入及时历史对比'],
          left: 'right',
        },
        calculable: true,
        xAxis: [
          {
            // boundaryGap: ['2%', '2%'],
            boundaryGap: false,
            type: 'category',
            data: xAxisData,
            /*axisTick: {
                              alignWithLabel: true,
                            },*/
            splitLine: {
              show: true,
              interval: 0,
              lineStyle: {
                type: 'dashed',
              },
            },
            axisTick: {
              length: 3,
            },
          },
        ],
        yAxis: [
          {
            type: 'value',
            splitLine: {
              show: false,
            },
          },
        ],
        series: [
          {
            name: '接入及时历史对比',
            type: 'line',
            data: yAxisData,
            itemStyle: {
              color: '#fab149',
            },
            symbol: 'circle',
          },
        ],
      }
      hisEchart.setOption(option)
    },
    /*历史合格率*/
    historicalPassRatio(fieldNameEN) {
      let _this = this
      let params = {
        fieldNameEN: fieldNameEN,
        reportID: _this.reportID,
      }
      _this.loadingPas = true
      return new Promise((resolve, reject) => {
        historicalPassRatio(params)
          .then((response) => {
            _this.loadingPas = false
            const result = response.data
            _this.hisPassEchart(result)
            resolve(response)
          })
          .catch((error) => {
            _this.loadingPas = false
            reject(error)
          })
      })
    },
    hisPassEchart(data = []) {
      let _this = this
      let attributeCompletionArr = Object.values(data).map(
        (ite) => ite.attributeCompleteness
      )
      let formatValidityArr = Object.values(data).map(
        (ite) => ite.formatValidity
      )
      let logicValidityArr = Object.values(data).map((ite) => ite.logicValidity)
      let rangeValidityArr = Object.values(data).map((ite) => ite.rangeValidity)
      let nullRate = Object.values(data).map((item) => item.nullRate)
      let illegalRate = Object.values(data).map((item) => item.illegalRate)

      let xAxisData = Object.keys(data)
      let hisEchart = echarts.init(this.$refs.hisPassEchart)
      let option = {
        legend: {
          data: ['值域', '逻辑', '格式', '属性', '非空', '非法值'],
          left: 'right',
        },
        tooltip: {
          trigger: 'axis',
        },
        calculable: true,
        xAxis: [
          {
            boundaryGap: false,
            type: 'category',
            data: xAxisData,
            splitLine: {
              show: true,
              interval: 0,
              lineStyle: {
                type: 'dashed',
              },
            },
            axisTick: {
              length: 3,
            },
          },
        ],
        yAxis: [
          {
            type: 'value',
            splitLine: {
              show: false,
            },
          },
        ],
        series: [
          {
            name: '值域',
            type: 'line',
            data: rangeValidityArr,
            itemStyle: {
              color: this.COLOR[0],
            },
            symbol: 'circle',
          },
          {
            name: '逻辑',
            type: 'line',
            data: logicValidityArr,
            itemStyle: {
              color: this.COLOR[1],
            },
            symbol: 'circle',
          },
          {
            name: '格式',
            type: 'line',
            data: formatValidityArr,
            itemStyle: {
              color: this.COLOR[2],
            },
            symbol: 'circle',
          },
          {
            name: '属性',
            type: 'line',
            data: attributeCompletionArr,
            itemStyle: {
              color: this.COLOR[3],
            },
            symbol: 'circle',
          },
          {
            name: '非空',
            type: 'line',
            data: nullRate,
            itemStyle: {
              color: this.COLOR[4],
            },
            symbol: 'circle',
          },
          {
            name: '非法值',
            type: 'line',
            data: illegalRate,
            itemStyle: {
              color: this.COLOR[5],
            },
            symbol: 'circle',
          },
        ],
      }
      hisEchart.setOption(option)
    },
    fieldDetectionNumber() {
      let _this = this
      let params = {
        reportID: _this.reportID,
        currentPage: this.currentPage,
        pageSize: this.pageSize,
        formatValidityNumberStr: this.formatValidityNumberStr,
        attributeCompletenessNumberStr: this.attributeCompletenessNumberStr,
        logicValidityNumberStr: this.logicValidityNumberStr,
        rangeValidityNumberStr: this.rangeValidityNumberStr,
        searchValue: this.detectionValue,
      }
      _this.loadingField = true
      getNumberOfFieldDetection(params)
        .then((response) => {
          _this.loadingField = false
          _this.fieldDetectionTableData = response.data
        })
        .catch(() => {
          _this.loadingField = false
        })
    },
    fieldDetection() {
      let _this = this
      let params = {
        reportID: _this.reportID,
        currentPage: _this.currentPage,
        pageSize: _this.pageSize,
        formatValidityRateStr: this.formatValidityRateStr,
        attributeCompletenessRateStr: this.attributeCompletenessRateStr,
        logicValidityRateStr: this.logicValidityRateStr,
        rangeValidityRateStr: this.rangeValidityRateStr,
        searchValue: this.rateDetectionValue,
      }
      _this.loadingField = true
      return new Promise((resolve, reject) => {
        fieldDetection(params)
          .then((response) => {
            _this.fieldDetectionRateTableData = response.data

            resolve(response)
            _this.loadingField = false
          })
          .catch((error) => {
            _this.loadingField = false
            reject(error)
          })
      })
    },
    getDataOfRangeTestTable(row) {
      let _this = this
      let params = {
        reportID: _this.reportID,
        fieldNameEN: row.fieldNameEN,
      }
      _this.loadingRange = true
      return new Promise((resolve, reject) => {
        fieldDetectionDetail(params)
          .then((response) => {
            _this.loadingRange = false
            //实际情况需要加判断
            _this.fieldDetectionDetailData = [...response.data]
            resolve(response)
          })
          .catch((error) => {
            _this.loadingRange = false
            reject(error)
          })
      })
    },
    /**
     * 唯一性单元格样式
     */
    getDetectionCellClass({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 4 && columnIndex === 1) {
        return 'color1'
      } else if (rowIndex === 4 && columnIndex === 2) {
        return 'color2 bge7effe'
      } else if (columnIndex === 2) {
        return 'bge7effe'
      }
    },
    /**
     * 值域检测--表头样式
     */
    ZYJCTitleClass({ row, column, rowIndex, columnIndex }) {
      return 'bgWhite'
    },
    /**
     * 值域检测结果--单元格样式
     */
    ZYtableCellClass({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 4 && columnIndex === 1) {
        return 'color1'
      } else if (rowIndex === 4 && columnIndex === 2) {
        return 'color2'
      } else if (rowIndex === 4 && columnIndex === 3) {
        return 'color3'
      } else if (rowIndex === 4 && columnIndex === 4) {
        return 'color4'
      }
    },
    /**
     * 斑马线--行样式
     */
    tableRowClass({ row, rowIndex }) {
      if (rowIndex % 2 !== 0) {
        return 'bge7effe'
      } else {
        return ''
      }
    },
    /**
     * 数据项检测表头样式
     */
    SJXTitleClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXTitleClass'
    },
    /**
     * 数据项检测--单元格样式
     */
    SJXCellClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXCellClass'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.btn-group {
  border-radius: 2px;
  @include transitionBorder;
  border: 1px solid #2ba1f5;
}

.report-detail {
  padding-bottom: 15px;
  .row {
    width: 100%;
    display: flex;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;

    .cont-items {
      width: 100%;
      padding: 0 10px;
      .item-title {
        text-align: center;
        font-size: 14px;
        i {
          display: inline-block;
          width: 3px;
          height: 3px;
          background-color: #333;
          margin-right: 4px;
          position: relative;
          top: -3px;
        }
      }
      .echartStyle {
        width: 100%;
        height: 258px;
      }
      .analyze-result {
        width: 100%;
        background-color: #f5f7fa;
        border-top: 1px solid transparent;
        padding-bottom: 5px;
        .result-list {
          margin: 5px 0 0;
          p {
            margin: 0;
            padding: 0;
            label {
              display: inline-block;
              width: 110px;
              text-align: right;
              font-size: 12px;
              color: #666;
            }
            span {
              font-size: 12px;
              color: #333;
            }
            span.colorRed {
              color: #f5494d;
              font-size: 20px;
            }
          }
        }
      }

      &.w100 {
        width: 100%;
      }
    }
    .cont-items:nth-child(2n-1) {
      margin-right: 10px;
    }
    .cont-items:nth-child(2n) {
      margin-left: 10px;
    }
  }
}

.online-search {
  margin-top: 10px;
}
</style>

<style lang="scss">
.color1 {
  color: #49d3a4;
}
.color2 {
  color: #f47171;
}
.color3 {
  color: #40beff;
}
.color4 {
  color: #fab149;
}
.bge7effe {
  background-color: #e7effe !important;
}
.bgWhite {
  background-color: #ffffff !important;
}

.SJXCellClass {
  border-bottom: 1px solid #d0d3d9 !important;
  color: #606266;
  font-size: 12px;
}
#unique-table {
  width: 50%;
  margin-top: 40px;
}
#unique-table .el-table--group,
#unique-table .el-table--border {
  border: 1px solid #d0d3d9;
}
#unique-table .el-table--border th,
#unique-table .el-table--border td {
  border-right: 1px solid #d0d3d9;
}
#unique-table .el-table th.is-leaf,
#unique-table .el-table td {
  border-bottom: 1px solid #d0d3d9;
}
</style>
