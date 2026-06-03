<template>
  <div class="sampling ETLClass">
    <el-form
      :rules="ETLFormRules"
      ref="ETLForm"
      label-width="150px"
      :model="ETLForm"
    >
      <el-form-item
        label="质检节点:"
        size="small"
        class="ETLFormItemClass"
        prop="ETLNode"
      >
        <el-select
          filterable
          clearable
          size="small"
          style="width: 100%"
          placeholder="请输入内容"
          v-model="ETLForm.ETLNode"
          :loading="loadingObj.ETLNodeloading"
          @focus="nodesFocus()"
        >
          <el-option
            v-for="(item, index) in nodesList"
            :key="index"
            :label="item.nodeInstanceId"
            :value="item.nodeInstanceId"
          ></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="任务执行周期:" prop="executeMode.type">
        <el-radio-group
          v-model="ETLForm.executeMode.type"
          style="margin-top: 12px"
          @change="executeModeTypeChange"
        >
          <el-col>
            <el-radio label="immediate">立即执行,只执行一次</el-radio>
          </el-col>
          <el-col style="margin-top: 10px">
            <el-radio label="cron">
              定时定期：
              <el-time-select
                :start="
                  { start: '00:00', step: '00:15', end: '24:00' } &&
                  { start: '00:00', step: '00:15', end: '24:00' }.start
                "
                :end="
                  { start: '00:00', step: '00:15', end: '24:00' } &&
                  { start: '00:00', step: '00:15', end: '24:00' }.end
                "
                :step="
                  { start: '00:00', step: '00:15', end: '24:00' } &&
                  { start: '00:00', step: '00:15', end: '24:00' }.step
                "
                :min-time="
                  { start: '00:00', step: '00:15', end: '24:00' } &&
                  { start: '00:00', step: '00:15', end: '24:00' }.minTime
                "
                :max-time="
                  { start: '00:00', step: '00:15', end: '24:00' } &&
                  { start: '00:00', step: '00:15', end: '24:00' }.maxTime
                "
                size="small"
                :clearable="false"
                v-model="ETLForm.executeMode.time"
                placeholder="选择时间"
              ></el-time-select
              >后检测，间隔
              <el-input
                v-model="ETLForm.executeMode.cycleNumber"
                size="small"
                style="width: 50px"
                maxlength="2"
              />
              <el-select
                v-model="ETLForm.executeMode.cycleUnit"
                size="small"
                placeholder="请选择周期单位"
                style="width: 140px; margin-left: 10px"
              >
                <el-option
                  v-for="(item, index) in cycleUnitList"
                  :key="index"
                  :label="item"
                  :value="item"
                ></el-option> </el-select
              >执行一次
            </el-radio>
          </el-col>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="检测范围:" prop="dataScale.type">
        <el-radio-group
          v-model="ETLForm.dataScale.type"
          style="margin-top: 12px"
        >
          <el-col>
            <el-radio label="all" :disabled="allFieldDisabled"
              >全表检测</el-radio
            >
          </el-col>
          <el-col style="margin-top: 10px">
            <el-radio
              label="increment"
              :disabled="partitionFieldDisabled"
              style="margin-right: 10px"
              >增量检测，增量分区字段</el-radio
            >
            <el-select
              size="small"
              :disabled="partitionFieldDisabled"
              v-model="ETLForm.dataScale.fieldName"
              :loading="loadingObj.ETLNodeloading"
              placeholder="请选择增量分区字段"
              @focus="focusFieldName"
            >
              <el-option
                v-for="(item, index) in partitionFieldList"
                :key="index"
                :label="item.fieldNameEn"
                :value="item.fieldNameEn"
              />
            </el-select>
            <div style="position: absolute; left: 411px; top: 46px">
              <el-popover placement="right" width="320" trigger="hover">
                <div>默认对当前的前一天分区数据进行检测</div>
                <el-icon style="font-size: 16px"><el-icon-question /></el-icon>
              </el-popover>
            </div>
          </el-col>
          <el-col style="margin-top: 10px">
            <el-radio
              label="section"
              :disabled="areaValueDisabled"
              style="margin-right: 10px"
            >
              区间数据检测，分区字段
              <el-select
                size="small"
                :disabled="areaValueDisabled"
                v-model="ETLForm.dataScale.areaFieldName"
                placeholder="请选择区间分区字段"
              >
                <el-option
                  v-for="(item, index) in partitionFieldList"
                  :key="index"
                  :label="item.fieldNameEn"
                  :value="item.fieldNameEn"
                />
              </el-select>
              日期范围
              <el-date-picker
                :shortcuts="pickerOptions && pickerOptions.shortcuts"
                :disabled-date="pickerOptions && pickerOptions.disabledDate"
                :cell-class-name="pickerOptions && pickerOptions.cellClassName"
                v-model="ETLForm.dataScale.dateRange"
                type="daterange"
                align="right"
                range-separator="——"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                size="small"
                :disabled="areaValueDisabled"
              ></el-date-picker>
            </el-radio>
          </el-col>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="比例:" prop="sample">
        <!-- <el-select reserve-keyword size="small" style="width:265px;" placeholder="请输入内容" v-model="ETLForm.sample" :loading="loadingObj.loadingsel" > -->
        <!--  <el-option v-for="item in ETLForm.samplingData" :key="item" :label="item" :value="item"></el-option> -->
        <!-- </el-select> -->
        <el-input
          v-model="ETLForm.sample"
          style="width: 265px"
          placeholder="请输入比例"
          :disabled="sampleDisabled"
        />‱
      </el-form-item>

      <el-form-item label="数据抽样条件:" prop="sqlCondition">
        <el-input
          :disabled="sqlConditionDisable"
          v-model="ETLForm.sqlCondition"
          type="textarea"
          style="width: 800px"
        ></el-input>
        <simple-tooltip
          message="输入格式为查询SQL中Where后的SQL语句"
        ></simple-tooltip>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  getAllNodes,
  getAllDataReSource,
  fieldNameList,
  // saveETLJob,
  getDwCenter,
  getDataSourceByCenterId,
  getTableNameByCondition,
  getSchemaByResourceId,
} from '@/api/config'
import simpleToolTip from '@/components/commons/tooltip'
import { parseTime } from '@/utils/index'
export default {
  components: {
    'simple-tooltip': simpleToolTip,
    ElIconQuestion,
  },
  name: 'ETLConfig',
  props: {
    tableInfo: {
      type: Object,
      default: () => {
        return {
          fieldList: [],
          dataSource: {
            dataType: '',
          },
        }
      },
      required: true,
    },
  },
  wacth: {
    tableInfo: function (value) {
      this.tableInfo = value
    },
  },
  computed: {
    ETLConfigHeight: function () {
      console.log('window.innerHeight:', window.innerHeight)
      return window.innerHeight - 450 + 'px'
    },
  },
  data() {
    var validateTime = (rule, value, callback) => {
      if (value === 2 && !this.date) {
        callback(new Error('请选择时间'))
      } else {
        callback()
      }
    }
    var validateTableName = (rule, value, callback) => {
      if (!this.dataSourceName || !this.dataSourceName) {
        callback(new Error('请先选择来源信息'))
      } else {
        callback()
      }
    }
    return {
      sqlConditionDisable: false,
      partitionFieldDisabled: false,
      areaValueDisabled: false,
      allFieldDisabled: false,
      currentDataSoucues: '',
      currentTableNameEN: '',
      sampleDisabled: false,
      ETLFormRules: {
        ETLNode: [
          { required: true, message: '请选择ETL的抽取节点', trigger: 'blur' },
        ],
        'executeMode.type': [
          { required: true, message: '请填写执行周期', trigger: 'blur' },
        ],
        'dataScale.type': [
          { required: true, message: '请填写执行范围', trigger: 'blur' },
        ],
        sample: [
          { required: true, message: '请填写抽样比例', trigger: 'blur' },
        ],
        sqlCondition: [
          { required: false, message: 'sql条件语句', trigger: 'blur' },
        ],
      },
      ETLForm: {
        ETLNode: '',
        executeMode: {
          cycleNumber: '',
          type: 'immediate',
          time: '',
          cycleUnit: '日',
        },
        dataScale: {
          type: 'increment',
          fieldName: '',
          areaFieldName: '',
          dateRange: [],
        },
        sqlCondition: '',
        sample: '1',
        samplingData: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      },
      cycleUnitList: ['月', '日'],
      fieldList: this.tableInfo.fieldList,
      partitionFieldList: [], //分区字段列表
      currentNode: {}, //当前被选中的节点
      loadingObj: {
        //各个loading
        loadingsel: false,
        ETLNodeloading: false,
        dataSourceLoading: false,
        schemaLoading: false,
        dataInfoLoading: false,
      },
      //------------列表-------------
      nodesList: [], //ETL节点的列表
      samplingData: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
    }
  },
  mounted() {},
  methods: {
    backFill(etlConfig, dataAvailable, dataSource, tableInfo) {
      if (etlConfig != '' && etlConfig != null) {
        this.ETLForm.ETLNode = etlConfig.etlNode
        this.nodesList.push(etlConfig.etlNode)
        this.currentTableNameEN = tableInfo.tableNameEN
        let mode = {
          cycleNumber:
            etlConfig.executeModeType == 'cron'
              ? etlConfig.executeModeCycleNumber
              : '',
          type: etlConfig.executeModeType, //类型,立即或定时
          time:
            etlConfig.executeModeType == 'cron'
              ? etlConfig.executeModeTime
              : '', //如果是定时调度，则需要填写时间
          cycleUnit:
            etlConfig.executeModeType == 'cron'
              ? etlConfig.executeModeCycleUnit
              : '',
        }
        this.ETLForm.executeMode = mode
        this.fieldList = dataAvailable
        dataAvailable.forEach((e) => {
          if (
            e.isPartition != '' &&
            e.isPartition != null &&
            e.isPartition != 'null'
          ) {
            let arrayList = []
            arrayList.push(e)
            this.partitionFieldList = arrayList
            this.ETLForm.dataScale.fieldName =
              this.partitionFieldList[0].fieldNameEn
            this.ETLForm.dataScale.areaFieldName =
              this.partitionFieldList[0].fieldNameEn
          }
        })
        if (this.partitionFieldList.length == 0) {
          this.partitionFieldList = dataAvailable
        }
        let scale = {
          type: etlConfig.dataScaleType,
          fieldName: etlConfig.dataScaleFieldName,
          areaFieldName: etlConfig.dataScaleFieldName,
          dateRange: [],
        }
        this.ETLForm.dataScale = scale
        this.ETLForm.dataScale.areaFieldName = etlConfig.dataScaleFieldName
        this.ETLForm.sqlCondition = etlConfig.sqlCondition
        this.ETLForm.sample = etlConfig.sampleRatio
        if (
          etlConfig.sectionTimeLower !== null &&
          etlConfig.sectionTimeUpper !== null &&
          etlConfig.sectionTimeLower !== '' &&
          etlConfig.sectionTimeUpper !== '' &&
          etlConfig.sectionTimeLower !== 'undefined' &&
          etlConfig.sectionTimeUpper !== 'undefined'
        ) {
          this.ETLForm.dataScale.dateRange.push(etlConfig.sectionTimeLower)
          this.ETLForm.dataScale.dateRange.push(etlConfig.sectionTimeUpper)
        }
        this.currentDataSoucues = dataSource.dataType
        if (dataSource.dataType == 'ORACLE') {
          this.partitionFieldDisabled = true
          this.areaValueDisabled = true
          this.sqlConditionDisable = false
          this.sampleDisabled = true
        } else if (
          dataSource.dataType == 'ODPS' ||
          dataSource.dataType == 'HIVE'
        ) {
          this.sqlConditionDisable = true
          this.sampleDisabled = false
          if (etlConfig.executeModeType == 'immediate') {
            this.areaValueDisabled = false
            this.partitionFieldDisabled = false
            this.allFieldDisabled = false
          } else {
            this.areaValueDisabled = true
            this.partitionFieldDisabled = false
            this.allFieldDisabled = false
          }
        }
      }
    },
    getParam(form) {
      let validate = false
      this.$refs.ETLForm.validate((valid) => {
        if (!valid) {
          this.$message.error('请填写必填项')
          return false
        } else {
          validate = true
        }
      })
      if (!validate) {
        return false
      }

      form.etlNode = this.ETLForm.ETLNode
      form.executeModeType = this.ETLForm.executeMode.type
      if (this.ETLForm.executeMode.type == 'cron') {
        //复杂表达式
        form.executeModeTime = this.ETLForm.executeMode.time
        form.executeModeCycleNumber = this.ETLForm.executeMode.cycleNumber
        form.executeModeCycleUnit = this.ETLForm.executeMode.cycleUnit
      }

      // form.executeModeWeekDay = this.executeMode.weekDay;
      form.dataScaleType = this.ETLForm.dataScale.type //检测数据规模
      if (this.ETLForm.dataScale.type == 'increment') {
        form.dataScaleFieldName = this.ETLForm.dataScale.fieldName
      } else if (this.ETLForm.dataScale.type == 'section') {
        form.dataScaleFieldName = this.ETLForm.dataScale.areaFieldName
        if (
          this.ETLForm.dataScale.dateRange &&
          this.ETLForm.dataScale.dateRange[0] &&
          this.ETLForm.dataScale.dateRange[1]
        ) {
          form.sectionTimeLowerStr = parseTime(
            this.ETLForm.dataScale.dateRange[0]
          )
          form.sectionTimeUpperStr = parseTime(
            this.ETLForm.dataScale.dateRange[1]
          )
        } else {
          this.$message.error('请填写日期范围!')
          return false
        }
      } else {
        form.dataScaleFieldName = ''
      }

      form.sqlCondition = this.ETLForm.sqlCondition
      form.sampleRatio = this.ETLForm.sample
      return true
    },
    forceUpdate(tableInfo) {
      //当主页面的数据发生变化时，需要进行页面的刷新
      this.tableInfo = tableInfo
      console.log(this.tableInfo)
      this.currentTableNameEN = this.tableInfo.tableNameEN
      this.fieldList = tableInfo.fieldList
      this.tableInfo.dataSource = JSON.parse(tableInfo.dataSource)

      //如果是oracle，则检测范围是全表检测并且不能选分区字段
      if (this.tableInfo.dataSource.dataType == 'ORACLE') {
        this.ETLForm.dataScale.type = 'all'
        this.allFieldDisabled = false
        this.partitionFieldDisabled = true
        this.areaValueDisabled = true
        this.sqlConditionDisable = false
      } else {
        //构造分区字段列表
        this.fieldList.forEach((e) => {
          if (
            e.isPartition != '' &&
            e.isPartition != null &&
            e.isPartition != 'null'
          ) {
            this.ETLForm.dataScale.type = 'increment'
            let arrayList = []
            arrayList.push(e)
            this.partitionFieldList = arrayList
            this.ETLForm.dataScale.fieldName =
              this.partitionFieldList[0].fieldNameEn
            this.ETLForm.dataScale.areaFieldName =
              this.partitionFieldList[0].fieldNameEn
            this.allFieldDisabled = true
            this.partitionFieldDisabled = false
            this.areaValueDisabled = false
          } else {
            this.ETLForm.dataScale.type = 'all'
            this.allFieldDisabled = false
            this.partitionFieldDisabled = true
            this.areaValueDisabled = true
          }
        })
        if (this.partitionFieldList.length == 0) {
          this.partitionFieldList = tableInfo.fieldList
        }
        this.ETLForm.sqlCondition = ''
        this.sqlConditionDisable = true //条件输入框
      }
      this.$forceUpdate()
    },
    updateDataSource(dataSource) {
      this.currentDataSoucues = dataSource.dataType
      if (dataSource.dataType == 'ORACLE') {
        this.ETLForm.sqlCondition = ''
        this.sqlConditionDisable = false
        this.partitionFieldDisabled = true
        this.areaValueDisabled = true
        this.sampleDisabled = true
      } else if (
        dataSource.dataType == 'ODPS' ||
        dataSource.dataType == 'HIVE'
      ) {
        this.ETLForm.sqlCondition = ''
        this.sqlConditionDisable = true
        this.partitionFieldDisabled = false
        this.areaValueDisabled = false
        this.sampleDisabled = false
      }
    },

    clear(dataSource) {
      this.currentTableNameEN = ''
      if (dataSource.dataType == 'ORACLE') {
        this.partitionFieldDisabled = true
        this.allFieldDisabled = false
        this.areaValueDisabled = true
        this.ETLForm.dataScale.type = 'all'
        this.sampleDisabled = true
      } else {
        this.partitionFieldDisabled = false
        this.allFieldDisabled = false
        this.areaValueDisabled = false
        this.ETLForm.dataScale.type = 'all'
        this.sampleDisabled = false
      }
      //清空各个内容,恢复默认设置
      this.partitionFieldList = []
      this.ETLForm.ETLNode = ''
      this.ETLForm.executeMode = {
        cycleNumber: '',
        type: 'immediate',
        time: '',
        cycleUnit: '日',
      }
      this.ETLForm.dataScale = {
        type: 'all',
        fieldName: '',
      }
      this.ETLForm.sqlCondition = ''
      this.ETLForm.sample = '50'
    },

    focusFieldName() {},
    setListData(handlerInterface, params, list, loading) {
      return new Promise(() => {
        handlerInterface(params).then((response) => {
          //需要有空数据时显示一些提示信息
          loading = false
          list = response.data
        })
      })
    },
    nodesFocus() {
      this.loadingObj.ETLNodeloading = true
      let params = {}
      return new Promise(() => {
        getAllNodes(params).then((response) => {
          this.loadingObj.ETLNodeloading = false
          this.nodesList = [...response.data]
        })
      })
    },
    dataSourceNameFocus() {
      let _this = this
      this.loadingObj.schemaLoading = true
      let params = {}
      return new Promise(() => {
        getAllDataReSource(params).then((response) => {
          _this.loadingObj.schemaLoading = false
          _this.sourceList = response.data
        })
      })
    },
    executeModeTypeChange(value) {
      if (this.currentTableNameEN == '') {
        return false
      }
      if (this.currentDataSoucues == 'ORACLE') {
        this.allFieldDisabled = false
        this.partitionFieldDisabled = true
        this.areaValueDisabled = true
        this.sampleDisabled = true
      } else if (
        this.currentDataSoucues == 'ODPS' ||
        this.currentDataSoucues == 'HIVE'
      ) {
        this.fieldList.forEach((element) => {
          if (
            element.isPartition != '' &&
            element.isPartition != null &&
            element.isPartition != 'null'
          ) {
            this.allFieldDisabled = true
            if (value == 'immediate') {
              this.areaValueDisabled = false
              this.partitionFieldDisabled = false
            } else {
              this.partitionFieldDisabled = false
              this.areaValueDisabled = true
              if (this.ETLForm.dataScale.type == 'section') {
                this.ETLForm.dataScale.type = 'increment'
              }
            }
          } else {
            if (value == 'immediate') {
              this.areaValueDisabled = false
              this.partitionFieldDisabled = false
            } else {
              this.allFieldDisabled = false
              this.partitionFieldDisabled = true
              this.areaValueDisabled = true
              this.sampleDisabled = false
            }
          }
        })
      }
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.note-size {
  font-size: 12px;
}
.el-row {
  margin-bottom: 20px;
  &:last-child {
    margin-bottom: 0;
  }
}
.el-col {
  border-radius: 4px;
  .item_title {
    text-align: right;
  }
}
.ETLFormItemClass {
  width: 400px;
}
.grid-content {
  border-radius: 4px;
  min-height: 36px;
}
.ETLClass {
  margin-top: 10px;
}
</style>

<style>
.ETLClass .el-input--small .el-input__inner {
  vertical-align: middle;
}
</style>
