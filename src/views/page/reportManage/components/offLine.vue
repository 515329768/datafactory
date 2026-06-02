<template>
  <div class="offline-content">
    <!--检测信息-->
    <!--表格暂时删除  后面还要，并且在watch中towei空的判断中，清除数据-->

    <div class="modelTitle">汇总信息</div>
    <div class="detection-information border-bottom">
      <!--<div class="blue-point"></div>-->
      <div class="char-wrap">
        <div class="item-title" style="margin: 10px 0">检测信息</div>
        <div
          id="chartBar"
          ref="chartBar"
          class="char-cont"
          v-loading="loadingBar"
        ></div>
      </div>

      <div id="unique-table">
        <!--<div class="item-title" style="margin-bottom: 20px">· 唯一性检测</div>-->
        <el-table
          border
          size="small"
          :data="uniqueTableData"
          style="width: 100%; font-size: 12px"
          v-loading="loadingUniq"
          :header-cell-class-name="getTitleClass"
          :cell-class-name="getDetectionCellClass"
        >
          <el-table-column
            prop="detailInfo"
            align="center"
            label="检测详细信息"
          ></el-table-column>
          <el-table-column
            prop="keyUnique"
            align="center"
            label="主键唯一"
          ></el-table-column>
          <el-table-column
            prop="dataUnique"
            align="center"
            label="数据唯一"
          ></el-table-column>
        </el-table>
      </div>
    </div>

    <!--历史合格率对比&值域检测结果-->
    <div class="detection-information">
      <div class="char-wrap" style="height: 370px; width: 100%">
        <div class="item-title" style="margin-bottom: 20px">
          <span v-if="currentFieldName != null && currentFieldName != ''"
            >·【{{ currentFieldName }}】
          </span>
          历史合格率比对
        </div>
        <div
          id="chartLine"
          ref="chartLine"
          class="char-cont"
          v-loading="loadingLine"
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
    <transition name="el-zoom-in-top">
      <div
        style="width: 100%; border-top: 1px solid rgba(236, 238, 245, 0.8)"
        v-if="!tableSwitch"
      >
        <div class="offline-search">
          <SearchInput
            v-on:inputVal="searchRateTableData"
            :placeholder="placeholder"
            ref="searchInput"
            style="padding: 0"
          ></SearchInput>
        </div>
        <div
          style="
            width: 104px;
            float: right;
            text-align: center;
            margin-top: 15px;
          "
        >
          <el-button size="small" @click="toDqcDirtyData"
            >查看错误数据</el-button
          >
        </div>
        <div class="data-detection-table">
          <el-table
            style="width: 100%; height: 600px; font-size: 12px"
            :data="fieldDetectionRateTableData"
            v-loading="loadingField"
            height="750px"
            @filter-change="offLineRateFilter"
            stripe
            border
            :header-cell-style="{ height: '38px', padding: '0px 0' }"
            :cell-style="{ padding: '3px', height: '30px' }"
            @row-dblclick="getDataOfRangeTestTable"
            @row-click="tableClickHandle"
          >
            <el-table-column
              prop="fieldNameZH"
              show-overflow-tooltip
              align="center"
              label="数据项"
            ></el-table-column>
            <el-table-column
              prop="attributeCompletenessRateStr"
              min-width="120"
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
              min-width="130"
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
              min-width="130"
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
              min-width="130"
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
              min-width="90"
              align="center"
              label="非法值率(%)"
            ></el-table-column>
            <el-table-column
              prop="hitRateStr"
              min-width="90"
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
      </div>
    </transition>
    <transition name="el-zoom-in-top">
      <div
        style="width: 100%; border-top: 1px solid rgba(236, 238, 245, 0.8)"
        v-if="tableSwitch"
      >
        <div class="offline-search">
          <SearchInput
            v-on:inputVal="searchTableData"
            style="padding: 0"
            :placeholder="placeholder"
            ref="searchInput"
          ></SearchInput>
        </div>
        <div class="data-detection-table">
          <el-table
            style="width: 100%; height: 600px; font-size: 12px"
            :data="fieldDetectionTableData"
            v-loading="loadingField"
            height="750px"
            @filter-change="offLineNumberFilter"
            :cell-style="{ padding: '3px', height: '30px' }"
            :header-cell-style="{ height: '38px', padding: '0px 0' }"
            @row-dblclick="getDataOfRangeTestTable"
            stripe
            border
          >
            <el-table-column
              prop="fieldNameZH"
              show-overflow-tooltip
              align="center"
              label="数据项"
            ></el-table-column>
            <el-table-column
              prop="attributeCompletenessStr"
              min-width="120"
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
              min-width="120"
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
              min-width="120"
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
              min-width="120"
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
              label="非空值"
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
            >
              <template slot-scope="scope">
                <div slot="content">{{ scope.row.hitNumber }}</div>
              </template>
            </el-table-column>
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
            stripe
            @row-dblclick="getDataOfRangeTestTable"
          >
            <el-table-column
              prop="tableNameEN"
              show-overflow-tooltip
              align="center"
              label="检测表名"
            ></el-table-column>
            <el-table-column
              prop="fieldName
              ZH"
              show-overflow-tooltip
              align="center"
              label="检测字段名"
            ></el-table-column>
            <el-table-column
              prop="fieldID"
              align="center"
              label="元素编码"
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
</template>

<script>
//按需加载echarts
import echarts from '@/plugins/echarts.js'
import simpleToolTip from '@/components/commons/tooltip'
import { getPreDays } from '@/utils/validate.js'
import SimpleButton from '@/components/commons/simplebutton'
import SearchInput from '@/components/SearchInp'
import {
  historicalUniquenessCount,
  historicalPassRatio,
  uniquenessCountOfLastDetection,
  fieldDetection,
  fieldDetectionDetail,
  getNumberOfFieldDetection,
  getBusinessDetectionResults,
  getErrorData,
  judgeExpire,
} from '@/api/reporter'

//图标用到的主题颜色
const COLOR = ['#49d3a4', '#f47171', '#40beff', '#fab149']
export default {
  name: 'OffLineContent',
  props: {
    currentReportID: { type: String, required: true },
  },
  components: {
    'simple-button': SimpleButton,
    'simple-tooltip': simpleToolTip,
    SearchInput,
  },
  data() {
    return {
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
      loadingErrorData: false,
      errorData: [
        // {date:'2016-03-21',name:'王小虎',address:'杭州滨江区某地某时'}
      ],
      errorDataCols: [
        // {prop:"date",label:"日期"},
        // {prop:"name",label:"姓名"},
        // {prop:"address",label:"地址"}
      ],
      errorDataDialogVisiable: false,
      testData: [
        {
          businessMemo: '这是业务描述',
          errorNum: '这是错误条数',
          isError: '结果是否合理',
          errorData: '错误数据的查看，点这里',
        },
      ],
      businessDetectionResults: [],
      handleDictionaryValuesDialog: false,
      tableSwitch: false,
      reportID: this.currentReportID,
      echaerDate: getPreDays(5).join(','),
      selectDate: '',
      chartBar: '',
      //柱状图
      timeLineOfChartBar: [],
      dataUniqueList: [],
      mainKeyUniqueList: [],
      //表格数据
      uniqueTableData: [{ detailInfo: '-', keyUnique: '-', dataUnique: '-' }],
      chartLine: '',
      //表格数据
      rangeTestTableData: [],
      fieldDetectionRateTableData: [], //数据项检测:比率显示
      fieldDetectionTableData: [], //数据项检测:数字显示
      currentPage: 1,
      pageSize: 5,
      totalCount: 0,
      loadingBar: false,
      loadingUniq: false,
      loadingLine: false,
      loadingRange: false,
      loadingField: false,
      loadingBusinessDetectionResults: false,
      dictionaryValueList: [],
      tableNameEN: '',
    }
  },
  computed: {
    listenreportIDOff() {
      return this.$store.getters.reportIDOff
    },
  },
  mounted() {
    this.initEchart()
  },
  methods: {
    toDqcDirtyData() {
      let params = {
        reportId: this.reportID,
      }

      judgeExpire(params).then(() => {
        this.$router.push({
          name: 'dirtyData',
          query: params,
        })
      })
    },
    searchRateTableData(inputVal) {
      this.rateDetectionValue = inputVal
      this.getDataOfFieldDetection()
    },
    searchTableData(inputVal) {
      this.detectionValue = inputVal
      this.getDataNumberOfFieldDetection()
    },
    filterStatus(value, row) {
      return true
    },
    offLineRateFilter(filters) {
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
      this.getDataOfFieldDetection()
    },
    offLineNumberFilter(filters) {
      let row = null
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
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
      this.getDataNumberOfFieldDetection()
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

    showErrorDataDialog(row) {
      this.errorDataDialogVisiable = true
      this.loadingErrorData = true
      let params = {
          id: row.id,
        },
        _this = this
      getErrorData(params)
        .then((response) => {
          _this.errorDataCols = response.data.colNameList
          _this.errorData = response.data.data
          _this.loadingErrorData = false
        })
        .catch(() => {
          _this.loadingErrorData = false
        })
    },
    exportExcel() {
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
    handleDictionaryExport() {
      //字典导出
      // window.location.href = BaseUrl.regularExportUrl + '?fileType=' + this.regularForm.fileType ;
      this.exportExcel()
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
          fieldID: row.fieldID,
          dictionaryValues: e,
        }
        this.dictionaryValueList.push(newRow)
      })
    },
    clear() {
      this.reportID = ''
      this.forceUpdate('')
    },
    forceUpdate(reportID, tableNameEN) {
      if (reportID) this.reportID = reportID
      if (tableNameEN) this.tableNameEN = tableNameEN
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
      window.addEventListener('resize', () => {
        /*暂时删除  后面还要*/
        /*this.chartBar = echarts.init(this.$refs.chartBar)
              this.chartBar.resize()*/
        this.chartLine = echarts.init(this.$refs.chartLine)
        this.chartLine.resize()
      })

      //清空所有的数据
      echarts.init(this.$refs.chartLine).dispose() //没有数据，销毁
      this.initEmptyDataChartBar()
      this.initEmptyDataChartLine()
      this.initEmptyDataOfUniqueTable()
      this.uniqueTableData = []
      this.rangeTestTableData = []
      this.fieldDetectionRateTableData = []
      this.businessDetectionResults = []

      if (this.reportID) {
        //
        this.getDataOfChartBar()
        this.getDataOfUniqueTable()
        this.getDataOfFieldDetection() /*数据项检测(数据率显示)*/
        this.getDataNumberOfFieldDetection() /*数据项检测(数据条数)*/
        this.initBusinessDetectionResults()
      }
    },

    initBusinessDetectionResults() {
      //获取业务问题检测结果
      let _this = this
      let params = {
        reportID: _this.reportID,
      }
      _this.loadingBusinessDetectionResults = true
      getBusinessDetectionResults(params)
        .then((response) => {
          _this.loadingBusinessDetectionResults = false
          _this.businessDetectionResults = response.data
        })
        .catch(() => {
          _this.loadingBusinessDetectionResults = false
        })
    },
    initEmptyDataOfUniqueTable() {},
    initEmptyDataChartBar() {
      this.drawBar(getPreDays(5), [0, 0, 0, 0, 0], [0, 0, 0, 0, 0])
    },
    initEmptyDataChartLine() {
      //历史合格率
      this.drawLine(
        getPreDays(5),
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0]
      )
    },
    /** 获取检测信息柱状图数据*/
    getDataOfChartBar() {
      let _this = this
      let params = {
        // dateStrList:_this.echaerDate,
        reportID: _this.reportID,
      }
      _this.loadingBar = true
      return new Promise((resolve, reject) => {
        historicalUniquenessCount(params)
          .then((response) => {
            _this.loadingBar = false
            //实际情况需要加判断

            let list = respinse.data
            _this.timeLineOfChartBar = Object.keys(list)
            _this.dataUniqueList = []
            _this.mainKeyUniqueList = []
            Object.values(list).forEach((e) => {
              let dataUnq = {
                value: e.fieldUniqueness,
                id: e.reportID,
              }
              let primarykey = {
                value: e.primaykeyUniqueness,
                id: e.reportID,
              }
              _this.dataUniqueList.push(dataUnq)
              _this.mainKeyUniqueList.push(primarykey)
            })
            _this.drawBar(
              _this.timeLineOfChartBar,
              _this.mainKeyUniqueList,
              _this.dataUniqueList
            )
            _this.clickBarHandle()
          })
          .catch((error) => {
            _this.loadingBar = false
            reject(error)
          })
      })
    },
    /**
     * 绘制检测信息柱状图
     * @timeLine 时间数组
     * @listOfMainKey 主键唯一
     * @listOfData 数据唯一
     */
    drawBar(timeLine = [], listOfMainKey = [], listOfData = []) {
      //实例化echarts对象
      this.chartBar = echarts.init(document.getElementById('chartBar'))
      this.chartBar.off('click')
      this.chartBar.setOption({
        grid: {
          x: '10%',
          y: '15%',
          x2: '15%',
          y2: '25%',
        },
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            let html = ''
            html += params[0].name
            params.forEach((item, index) => {
              html +=
                `<div>` +
                `<b style=width:10px;height:10px;border-radius:50%;display:inline-block;margin-right:6px;background:` +
                item.color +
                `></b>` +
                item.seriesName +
                '：' +
                `<span>` +
                item.value +
                `%` +
                `</span></div>`
            })
            return html
          },
        },
        legend: {
          data: ['主键唯一', '数据唯一'],
          right: '40px',
          top: '0',
        },
        calculable: true,
        xAxis: [
          {
            type: 'category',
            data: timeLine,
          },
        ],
        yAxis: [
          {
            type: 'value',
            splitLine: {
              lineStyle: {
                type: 'dashed',
              },
            },
          },
        ],
        series: [
          {
            name: '主键唯一',
            type: 'bar',
            data: listOfMainKey,
            itemStyle: {
              color: function () {
                return COLOR[0]
              },
              barBorderRadius: [4, 4, 0, 0],
            },
            barWidth: 18,
          },
          {
            name: '数据唯一',
            type: 'bar',
            data: listOfData,
            itemStyle: {
              color: function () {
                return COLOR[1]
              },
              barBorderRadius: [4, 4, 0, 0],
            },
            barWidth: 18,
          },
        ],
      })
    },

    // 柱子单击事件
    clickBarHandle() {
      let _this = this
      this.chartBar.on('click', function (params) {
        //发起后台请求，将reportID传递到后台，修改主键唯一性表格的内容
        _this.getDataOfUniqueTable(params.data.id)
      })
    },
    /**
     * 获取检测信息表格数据
     */
    getDataOfUniqueTable(reportID) {
      let _this = this
      console.log('reportID', reportID)
      let params = {
        reportID: reportID ? reportID : _this.reportID,
      }
      console.log('params:', params)
      _this.loadingUniq = true
      uniquenessCountOfLastDetection(params)
        .then((response) => {
          _this.loadingUniq = false
          let list = response.data
          _this.uniqueTableData = [
            {
              detailInfo: '检测开始时间',
              keyUnique: list['primaykeyUniqueness']['beginTime'],
              dataUnique: list['fieldUniqueness']['beginTime'],
            },
            {
              detailInfo: '检测结束时间',
              keyUnique: list['primaykeyUniqueness']['endTime'],
              dataUnique: list['fieldUniqueness']['endTime'],
            },
            {
              detailInfo: '检测数据条数',
              keyUnique: list['primaykeyUniqueness']['recordNumber'],
              dataUnique: list['fieldUniqueness']['recordNumber'],
            },
            {
              detailInfo: '错误数据条数',
              keyUnique: list['primaykeyUniqueness']['errorNumber'],
              dataUnique: list['fieldUniqueness']['errorNumber'],
            },
            {
              detailInfo: '正常百分比',
              keyUnique: list['primaykeyUniqueness']['percentOfPass'],
              dataUnique: list['fieldUniqueness']['percentOfPass'],
            },
          ]
        })
        .catch((error) => {
          _this.loadingUniq = false
          reject(error)
        })
    },

    /**
     * 获取历史合格率折线图数据
     */
    getDataOfChartLine(fieldNameEN) {
      let _this = this
      let params = {
        fieldNameEN: fieldNameEN,
        reportID: _this.reportID,
      }
      _this.loadingLine = true
      historicalPassRatio(params)
        .then((response) => {
          _this.loadingLine = false
          //实际情况需要加判断
          let list = response.data
          let timeLineOfChartLine = [],
            attributeCompletion = [],
            formatValidity = [],
            logicValidity = [],
            rangeValidity = [],
            nullRate = [],
            illegalRate = []
          timeLineOfChartLine = Object.keys(list)

          attributeCompletion = Object.values(list).map(
            (item) => item.attributeCompleteness
          )
          formatValidity = Object.values(list).map(
            (item) => item.formatValidity
          )
          logicValidity = Object.values(list).map((item) => item.logicValidity)
          rangeValidity = Object.values(list).map((item) => item.rangeValidity)
          nullRate = Object.values(list).map((item) => item.nullRate)
          illegalRate = Object.values(list).map((item) => item.illegalRate)

          _this.drawLine(
            timeLineOfChartLine,
            attributeCompletion,
            formatValidity,
            logicValidity,
            rangeValidity,
            nullRate,
            illegalRate
          )
        })
        .catch((error) => {
          _this.loadingLine = false
          reject(error)
        })
    },
    /**
     * 绘制历史合格率折线图
     */
    drawLine(
      timeLine = [],
      attributeCompletion = [],
      formatValidity = [],
      logicValidity = [],
      rangeValidity = [],
      nullValue = [],
      illegalValue = []
    ) {
      //实例化echarts对象
      //this.chartLine = echarts.init(document.getElementById('chartLine'))
      this.chartLine = echarts.init(this.$refs.chartLine)

      this.chartLine.setOption({
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          x: '10%',
          y: '25%',
          x2: '15%',
          y2: '10%',
          x3: '10%',
        },
        legend: {
          data: ['值域', '逻辑', '格式', '属性', '非空', '非法值'],
          top: '0',
          right: '80',
        },

        calculable: true,
        xAxis: [
          {
            // boundaryGap: ['2%', '2%'],
            boundaryGap: false,
            type: 'category',
            data: timeLine,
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
              length: 4,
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
            data: logicValidity,
            itemStyle: {
              color: COLOR[0],
            },
            symbol: 'circle',
          },
          {
            name: '逻辑',
            type: 'line',
            data: rangeValidity,
            itemStyle: {
              color: COLOR[1],
            },
            symbol: 'circle',
          },
          {
            name: '格式',
            type: 'line',
            data: formatValidity,
            itemStyle: {
              color: COLOR[2],
            },
            symbol: 'circle',
          },
          {
            name: '属性',
            type: 'line',
            data: attributeCompletion,
            itemStyle: {
              color: COLOR[3],
            },
            symbol: 'circle',
          },
          {
            name: '非空',
            type: 'line',
            data: nullValue,
            itemStyle: {
              color: COLOR[4],
            },
            symbol: 'circle',
          },
          {
            name: '非法值',
            type: 'line',
            data: illegalValue,
            itemStyle: {
              color: COLOR[5],
            },
            symbol: 'circle',
          },
        ],
      })
    },

    /**
     * 字段检测详情表格
     */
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
            //实际情况需要加判断
            _this.loadingRange = false
            _this.rangeTestTableData = [...response.data]
            resolve(response)
          })
          .catch((error) => {
            _this.loadingRange = false
            reject(error)
          })
      })
    },

    //数据项检测结果表格每行单击
    tableClickHandle(row) {
      this.currentFieldName = row.fieldNameZH
      this.getDataOfChartLine(row.fieldNameEN)
    },

    /**
     * 获取数据项(字段)检测-表格数据:数据率显示
     */
    getDataOfFieldDetection(param) {
      let _this = this
      let params = {
        reportID: _this.reportID,
        currentPage: this.currentPage,
        pageSize: this.pageSize,
        formatValidityRateStr: this.formatValidityRateStr,
        attributeCompletenessRateStr: this.attributeCompletenessRateStr,
        logicValidityRateStr: this.logicValidityRateStr,
        rangeValidityRateStr: this.rangeValidityRateStr,
        searchValue: this.rateDetectionValue,
      }
      _this.loadingField = true
      fieldDetection(params)
        .then((response) => {
          _this.loadingField = false
          _this.fieldDetectionRateTableData = response.data
          console.log(
            '_this.fieldDetectionRateTableData:',
            _this.fieldDetectionRateTableData
          )
          _this.totalCount = response.data.total
          resolve(response)
        })
        .catch(() => {
          _this.loadingField = false
        })
    },
    /**
     * 获取数据项(字段)检测-表格数据
     */
    getDataNumberOfFieldDetection(param) {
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
    /*分页*/
    handleSizeChange(val) {
      let _this = this
      _this.pageSize = val
      _this.getDataOfFieldDetection()
    },
    handleCurrentChange(val) {
      let _this = this
      _this.currentPage = val
      _this.getDataOfFieldDetection()
    },
    /**
     * 唯一性表头样式
     */
    getTitleClass({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0 && columnIndex === 2) {
        return 'bge7effe'
      } else {
        return 'bgWhite'
      }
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
$font-family-base: 'Microsoft YaHei';
$key-color: #303133;
$value-color: #606266;

%flex-row {
  display: flex;
  flex-direction: row;
}
%flex-column {
  display: flex;
  flex-direction: column;
}
.btn-group {
  border-radius: 2px;
  @include transitionBorder;
  border: 1px solid #2ba1f5;
}
.offline-content {
  .detection-information {
    @extend %flex-row;
    width: 100%;
    position: relative;
    &.border-bottom {
      border-bottom: 0px solid #d0d1d6;
    }
    .blue-point {
      position: absolute;
      width: 15px;
      height: 15px;
      background: #3267d5;
      left: -2px;
      top: -15px;
    }
    .char-wrap {
      width: 50%;
      height: 330px;
      padding: 0 10px 10px;
      .char-cont {
        width: 100%;
        height: 300px;
      }
    }

    .detection-table {
      width: 50%;
      @extend %flex-column;
      align-items: center;
      .rangeTest-table::before {
        background: transparent;
      }
    }
  }
  .item-title {
    font-size: 14px;
    font-family: $font-family-base;
    color: $key-color;
    font-weight: 400;
    text-align: center;
  }
  .data-detection-table {
    @extend %flex-row;
    width: 100%;
    margin-top: 15px;
    margin-bottom: 30px;
    position: relative;
  }
}
.offline-search {
  margin-top: 15px;
  display: inline-block;
}
</style>

<style lang="scss">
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
