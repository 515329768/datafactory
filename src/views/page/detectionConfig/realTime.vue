<template>
  <el-card class="cardClass realtime-box" shadow="never">
    <!-- 总div -->
    <div style="width: 100%; height: 100%; margin-right: 10px">
      <div v-loading style="margin-left: 10px; width: 100%; position: relative">
        <div>
          <div style="float: left; width: 73%">
            <span class="modelTitle">检测目标</span>
          </div>
          <div class="tab-type">
            <el-button size="small" @click="closeTab">取消</el-button>
            <el-button
              size="small"
              v-loading.fullscreen.lock="fullscreenLoading"
              @click="addTaskConfig"
              >保存</el-button
            >
          </div>
        </div>
        <el-form
          :rules="baseInfoRule"
          label-width="150px"
          style="width: 70%"
          :model="baseInfoForm"
          ref="baseInfoForm"
        >
          <el-form-item label="任务名称:" prop="taskName">
            <el-input
              class="baseInfoFormItemClass"
              placeholder="请输入任务名称"
              v-model="baseInfoForm.taskName"
              size="small"
            ></el-input>
          </el-form-item>

          <el-form-item label="数据中心:" prop="dwCenter.centerId">
            <el-select
              filterable
              clearable
              size="small"
              class="baseInfoFormItemClass"
              v-model="baseInfoForm.dwCenter"
              value-key="centerId"
              :loading="loadingObj.dwCenterLoading"
              @focus="dwCenterFocus"
              @change="dwCenterChange"
            >
              <el-option
                v-for="(item, index) in dwCenterList"
                :key="item.centerId"
                :label="
                  item.remark == 1
                    ? item.centerName + '(本地仓)'
                    : item.centerName
                "
                :value="item"
              >
                <span style="float: left">{{ item.centerName }}</span>
                <span
                  v-if="item.remark == 1"
                  style="float: right; color: #8492a6; font-size: 13px"
                  >本地仓</span
                >
              </el-option>
            </el-select>
            <simple-tooltip message="数据仓库中定义的数据中心"></simple-tooltip>
          </el-form-item>

          <el-form-item label="数据源:" prop="dataSource.resId">
            <el-select
              filterable
              clearable
              size="small"
              placeholder="即数据仓库中定义的名称"
              @clear="clearDataSource"
              class="baseInfoFormItemClass"
              v-model="baseInfoForm.dataSource"
              :loading="loadingObj.dataSourceLoading"
              value-key="resId"
              @change="changeDataSource"
              @focus="getDataSourceByCenterId"
            >
              <el-option
                v-for="(item, index) in dataSourceList"
                :key="item.index"
                :label="item.resName + '(' + item.resType + ')'"
                :value="item"
              >
                <span style="float: left">{{ item.resName }}</span>
                <span style="float: right; color: #8492a6; font-size: 13px">{{
                  item.resType
                }}</span>
              </el-option>
            </el-select>
            <simple-tooltip message="即仓库名称"></simple-tooltip>
          </el-form-item>

          <el-form-item v-show="!taskType" :label="getSchemaName" prop="schema">
            <el-select
              filterable
              clearable
              size="small"
              class="baseInfoFormItemClass"
              @clear="clearProjectName"
              placeholder="如ORACLE数据库中的用户名、ODPS数据库中的项目名等"
              v-model="baseInfoForm.schema"
              value-key="dataId"
              :loading="loadingObj.schemaLoading"
              @focus="schemaFocus"
              @change="clearProjectName"
            >
              <el-option
                v-for="(item, index) in schemaList"
                :key="item.index"
                :label="item"
                :value="item"
              ></el-option>
            </el-select>
            <simple-tooltip
              message="如ORACLE数据库中的用户名、ODPS数据库中的项目名等"
            ></simple-tooltip>
          </el-form-item>

          <el-form-item
            :label="getDataNameEN"
            prop="tableInfo.tableNameEN"
            v-if="!taskType"
          >
            <el-select
              filterable
              clearable
              size="small"
              class="baseInfoFormItemClass"
              placeholder="请选择表英文名"
              v-model="baseInfoForm.tableInfo"
              value-key="tableNameEN"
              @clear="clearProjectName"
              :loading="loadingObj.tableNameLoading"
              remote
              :remote-method="tableNameENFocus"
              @focus="tableNameENFocus"
              @change="changeTableNameEN"
            >
              <!--  -->
              <el-option
                v-for="(item, index) in tableNameList"
                :key="item.tableId"
                :label="item.tableNameEN"
                :value="item"
              ></el-option>
            </el-select>
            <simple-tooltip message="表英文名称"></simple-tooltip>
          </el-form-item>

          <el-form-item
            label="文件夹名称"
            prop="tableInfo.tableNameEN"
            v-if="taskType"
          >
            <el-select
              filterable
              clearable
              size="small"
              class="baseInfoFormItemClass"
              placeholder="请选择表英文名"
              v-model="baseInfoForm.tableInfo"
              value-key="tableNameEN"
              @clear="clearProjectName"
              :loading="loadingObj.tableNameLoading"
              remote
              :remote-method="tableNameENFocus"
              @focus="tableNameENFocus"
              @change="changeTableNameEN"
            >
              <el-option
                v-for="(item, index) in tableNameList"
                :key="item.tableId"
                :label="item.tableNameEN"
                :value="item"
              ></el-option>
            </el-select>
            <simple-tooltip message="文件路径"></simple-tooltip>
          </el-form-item>
          <el-form-item label="匹配预配规则:" prop="tableDataName.value">
            <el-select
              ref="tableDataNameRef"
              filterable
              clearable
              remote
              size="small"
              class="baseInfoFormItemClass"
              v-model="baseInfoForm.tableDataName"
              value-key="value"
              :loading="loadingObj.tableDataNameLoading"
              :remote-method="tableDataNameFocus"
              @clear="clearTableDataName"
              @focus="tableDataNameFocus"
              @change="tableDataNameChange"
              :disabled="tableDataVisiable"
            >
              <el-option
                v-for="(item, index) in tableDataNameList"
                :key="index"
                :label="item.value"
                :value="item"
              ></el-option>
            </el-select>
            <simple-tooltip
              message="在知识库中已经配置好的数据"
            ></simple-tooltip>
          </el-form-item>

          <el-form-item label="是否保留异常错误数据:" prop="dirtyData">
            <el-radio-group v-model="dirtyDataSave">
              <el-radio :label="true">是</el-radio>
              <el-radio :label="false">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
        <div style="width: 38%; position: absolute; right: 20px; top: 25px">
          <img
            v-if="taskType"
            style="width: 100%"
            src="../../../assets/image/dataquality/online_flow.png"
          />
          <img
            style="width: 100%"
            v-if="!taskType"
            src="../../../assets/image/dataquality/offline_flow.png"
          />
        </div>

        <div style="margin: 0px 0px 10px; width: 100%; float: left">
          <div>
            <span class="modelTitle">检测规则</span>
          </div>
        </div>
        <div class="mark1">
          <el-collapse-transition>
            <div v-show="taskType" class="mark2">
              <online-task-config
                :tableInfo="baseInfoForm.tableInfo"
                ref="onlineTaskConfig"
              /><!-- 实时任务的配置 -->
            </div>
          </el-collapse-transition>

          <!-- 总div -->
          <el-collapse-transition>
            <div v-show="!taskType" style="width: 100%">
              <el-tabs
                v-model="configTabsValue"
                style="overflow: hidden; width: 100%"
              >
                <el-tab-pane label="任务调度设置" name="ETLConfigTab">
                  <sampling-model
                    :tableInfo="baseInfoForm.tableInfo"
                    ref="samplingModel"
                  />
                </el-tab-pane>

                <el-tab-pane label="检测规则设置" name="validityConfigTab">
                  <validity-config
                    :tableInfo="baseInfoForm.tableInfo"
                    ref="validityConfig"
                  />
                </el-tab-pane>

                <!-- <el-tab-pane label="业务合理性设置" name="completelyConfigTab" >
                  <completely-config :tableInfo="baseInfoForm.tableInfo" :taskID="taskID" ref="completelyConfig" />
                </el-tab-pane> -->
              </el-tabs>
            </div>
          </el-collapse-transition>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import isEqual from 'lodash/isEqual'
import simpleToolTip from '@/components/commons/tooltip'
import onlineTaskConfig from './components/onlineTaskConfig'
import ETLConfig from '../components/taskConfig/localTaskConfig/ETLTaskConfig'
import validityConfig from '../components/taskConfig/localTaskConfig/validityConfig'
import completelyConfig from '../components/taskConfig/localTaskConfig/completelyConfig'
import {
  getFields,
  getDwCenter,
  getDataSourceByCenterId,
  getTableNameByCondition,
  getSchemaByResourceId,
  backFill,
  addOfflineTask,
  addOnlineTask,
  getDataInfoById,
  getTaskInfoByTableId,
} from '@/api/config'
import SimpleButton from '@/components/commons/simplebutton'
import { dataNameQualitySuggestions } from '@/api/dataQualityKnowledge'
import { setTimeout } from 'timers'

export default {
  name: 'DetectionConfig-offline',
  components: {
    'simple-button': SimpleButton,
    'online-task-config': onlineTaskConfig,
    'completely-config': completelyConfig,
    'simple-tooltip': simpleToolTip,
    'sampling-model': ETLConfig, //抽取任务设置'sampling-model':ETLConfig,//抽取任务设置
    'validity-config': validityConfig, //字段有效性设置
  },
  data() {
    return {
      tableDataNameTemp: '',
      tableDataVisiable: false,
      userId: '',
      userName: '',
      lowRule: {
        lower: [{}],
      },
      FTPData: [
        {
          value: 'no data',
          label: '没有可选数据',
        },
      ],
      fullscreenLoading: false,
      alarmNotice: false,
      //========================================后端用途====================================
      operateType: '', //操作类型：update or add
      taskID: '', //本次配置的ID，默认生成一个

      //========================================前端用途====================================
      gutter: 20,
      label: 4,
      inputSpan: 16,
      taskType: true,
      detectType: 'file', //file or db
      //-----------temp------------------
      configTabsValue: 'ETLConfigTab',
      tableInfo: {
        //表的基本信息
        id: '',
        tableName: '',
        fieldList: [], //字段列表
        testField: '',
        recentRecord: '', //sourceID
      },
      //----------------------------------
      baseInfoForm: {
        taskName: '',
        tableInfo: {
          //表的基本信息
          id: '',
          tableName: '',
          fieldList: [], //字段列表
          testField: '',
          recentRecord: '', //协议编码
          tableNameEN: '',
          tableId: '',
          FTPPath: [],
        },
        dataSource: {
          //当前选中的数据源
          resName: '', //数据源名称
          resType: 'FTP', //数据源的类型
          resId: '', //数据源ID
        },
        dwCenter: {
          //当前选中的数据中心
          centerId: '', //
          centerName: '', //
        },
        tableDataName: {
          key: '',
          value: '',
        },
        schema: '',
      },
      loadingObj: {
        //各个loading
        loadingsel: false,
        dwCenterLoading: false,
        ETLNodeloading: false,
        dataSourceLoading: false,
        tableNameLoading: false,
        schemaLoading: false,
        dataInfoLoading: false,
        tableDataNameLoading: false,
      },
      operateHover: {
        //标记[重点关注],[查看报告],[执行检测]是否hover
        saveHover: false,
      },
      ETLConfigForm: {
        //抽取任务配置的表单
        // testAttribute:"",
      },
      validityConfigForm: {
        //字段有效性表单
        // testAttribute:"",
      },
      completelyConfigForm: {
        //完整性设置的表单
        // testAttribute:"",
      },
      tableNameEnTemp: '', //临时记录表中文名
      //--------------------------列表---------------------
      dwCenterList: [], //数据中心列表
      tableNameList: [], //英文表名的列表，包含项目名，pro.tableName
      dataSourceList: [], //存储位置的列表
      schemaList: [], //存储库名称列表
      tableDataNameList: [], // 数据名称列表
      dirtyDataSave: false,
      //----------------------------------------------------
      baseInfoRule: {
        taskName: [
          { required: true, message: '请填写任务名称', trigger: 'blur' },
        ],
        'dwCenter.centerId': [
          { required: true, message: '请选择数据中心', trigger: 'blur' },
        ],
        'dataSource.resId': [
          { required: true, message: '请选择数据源', trigger: 'blur' },
        ],
        'tableInfo.tableNameEN': [
          { required: true, message: '请选择表英文名/文件夹', trigger: 'blur' },
        ],
        // "tableDataName.value": [
        //   { required: true, message: "请选择数据名称", trigger: "blur" },
        // ]
      },
      offlineConfigs: [
        {
          id: 1,
          text: '主键唯一性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'normal',
          exceptionAlarmType: 'primaykey_uniqueness',
        },
        {
          id: 2,
          text: '数据唯一性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'normal',
          exceptionAlarmType: 'field_uniqueness',
        },
        {
          id: 3,
          text: '属性完整性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'normal',
          exceptionAlarmType: 'attribute_completeness',
        },
      ],
      onlineConfigs: [
        {
          id: 1,
          text: '记录完整性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'normal',
          exceptionAlarmType: 'Record_completion',
        },
        {
          id: 2,
          text: '接入及时性检测异常告警，延时超过',
          lower: '',
          upper: '',
          checked: false,
          type: 'realtime',
          exceptionAlarmType: 'Incept_real_time',
        },
        {
          id: 3,
          text: '属性完整性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'normal',
          exceptionAlarmType: 'attribute_completeness',
        },
      ],
      exceptionConfigs: [
        {
          id: 8,
          text: '数据项值域有效性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'exception',
          exceptionAlarmType: 'range_validity',
        },
        {
          id: 9,
          text: '数据项格式有效性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'exception',
          exceptionAlarmType: 'format_validity',
        },
        {
          id: 10,
          text: '数据项逻辑合理性检测结果异常告警，告警阈值：违规记录数>=',
          lower: '',
          upper: '',
          checked: false,
          type: 'exception',
          exceptionAlarmType: 'logic_validity',
        },
      ],
      primaryKey: '',
      inceptRealTime: '',
      businessTime: '',
      timeTypeValue: '',
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
    innerScrollerHeight: function () {
      return window.innerHeight - 250 + 'px'
    },

    tableHeight: function () {
      return window.innerHeight - 250 + 'px'
    },

    getSchemaName() {
      //根据存储位置，来显示 项目名称、文件夹名称或其他
      if (
        this.baseInfoForm.dataSource.resType == 'ODPS' ||
        this.baseInfoForm.dataSource.resType == 'ADS' ||
        this.baseInfoForm.dataSource.resType == 'ORACLE' ||
        this.baseInfoForm.dataSource.resType == 'HIVE'
      ) {
        this.taskType = false
        return '项目名称:'
      }
      if (this.baseInfoForm.dataSource.resType == 'FTP') {
        this.taskType = true
        return '文件夹名称:'
      }
      this.taskType = true
      return '文件夹名称:'
    },
    getDataNameEN() {
      //根据存储位置，来显示 文件名、表名或其他
      if (
        this.baseInfoForm.dataSource.resType == 'ODPS' ||
        this.baseInfoForm.dataSource.resType == 'ADS' ||
        this.baseInfoForm.dataSource.resType == 'ORACLE' ||
        this.baseInfoForm.dataSource.resType == 'HIVE'
      ) {
        return '表名'
      }
      if (this.baseInfoForm.dataSource.resType == 'FTP') {
        return '文件夹名称:'
      }
      return '文件夹名称:'
    },
  },
  mounted() {
    this.initPageBaseInfo()
    this.initBackFillInfo()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.initPageBaseInfo()
      this.initBackFillInfo()
    }
  },
  deactivated() {
    this.loadFlag = true
  },

  methods: {
    initBackFillInfo() {
      this.operateType = this.$route.query.operateType
      let taskID = (this.taskID = this.$route.query.taskID)

      if (this.operateType == 'update') {
        //回填信息,并且将此操作改为更新
        let params = {
            taskID: taskID,
            type: this.$route.query.dataSourceType,
          },
          _this = this
        backFill(params).then((response) => {
          if (_this.$route.query.dataSourceType == 'FTP') {
            //实时任务的渲染，使用一个type标识
            _this.onlineTaskBackFill(response.data, _this)
          } else {
            //离线任务的渲染
            _this.offlineTaskBackFill(response.data, _this)
          }
        })
      } else {
        //根据tableId获取所有的信息
        if (
          this.$route.query.jumpType &&
          this.$route.query.jumpType == 'knowledgeBaseConfig'
        ) {
          var type =
            this.$route.query.types != null &&
            this.$route.query.types instanceof Array
              ? this.$route.query.types.map((item) => item).join(',')
              : this.$route.query.types
          if (type) {
            this.getTaskInfoByTableId(this.$route.query.tableId, type)
          }
        }
      }
    },
    initPageBaseInfo() {
      if (
        sessionStorage.getItem('userName') == undefined ||
        sessionStorage.getItem('userName') == null
      ) {
        this.userName = ''
      } else {
        this.userName = sessionStorage.getItem('userName')
      }
      console.log('userName:' + this.userName)
      if (
        sessionStorage.getItem('userId') == undefined ||
        sessionStorage.getItem('userId') == null
      ) {
        this.userId = ''
      } else {
        this.userId = sessionStorage.getItem('userId')
      }
      console.log('userId:' + this.userId)
    },

    getTaskInfoByTableId(tableId, types) {
      let _this = this
      getTaskInfoByTableId({
        tableId: tableId,
        types: types,
      }).then((response) => {
        _this.taskID = response.data.taskID
        if (types.indexOf('ODPS') != -1 || types.indexOf('HIVE') != -1) {
          _this.offlineTaskBackFill(response.data, _this)
        } else {
          _this.onlineTaskBackFill(response.data, _this)
        }
      })
    },
    clearTableDataName() {
      this.clearFieldList()
      this.clearTaskName(this.tableDataNameTemp)
      this.tableDataNameTemp = ''
    },
    changeFTPPath(value) {
      //当修改ftp路径的时候，需要更改字段信息
      if (value.length == 0) {
        return
      }
      let ftpPath = this.transforPathToStr(value)
      let params = {
          tableId: ftpPath,
          dataId: this.baseInfoForm.dataSource.resId,
        },
        _this = this

      getFields(params).then((response) => {
        _this.loadingObj.ETLNodeloading = false

        _this.baseInfoForm.tableInfo.fieldList = response.data
        _this.baseInfoForm.tableInfo.fieldList.forEach((e) => {
          if (e.ruleConfig != null && e.ruleConfig != undefined) {
            e.codeValueTable = e.ruleConfig.codeValueTable
            e.formatValidityMemo = e.ruleConfig.formatValidityMemo
            e.logicValidityMemo = e.ruleConfig.logicValidityMemo
            e.rangeValidityMemo = e.ruleConfig.rangeValidityMemo
            e.regularName = e.ruleConfig.regularName
            e.formatValidity = e.ruleConfig.formatValidity
            e.logicValidity = e.ruleConfig.logicValidity
            e.rangeValidity = e.ruleConfig.rangeValidity
          }
        })

        //调整好本页的字段信息:tableInfo
        _this.baseInfoForm.tableInfo.dwCenter = JSON.stringify(
          _this.baseInfoForm.dwCenter
        )
        _this.baseInfoForm.tableInfo.dataSource = JSON.stringify(
          _this.baseInfoForm.dataSource
        )
        _this.baseInfoForm.tableInfo.schameName = _this.baseInfoForm.schameName
        _this.$refs.onlineTaskConfig.forceUpdate(_this.baseInfoForm.tableInfo)
      })
    },

    dwCenterChange() {
      this.baseInfoForm.dataSource = ''
      this.changeDataSource()
    },
    uuid() {
      var s = []
      var hexDigits = '0123456789abcdef'
      for (var i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
      }
      s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = '-'

      var uuid = s.join('')
      this.text = uuid
    },
    clear() {
      this.reportID = ''
    },
    offlineTaskBackFill(result) {
      this.baseInfoForm.dwCenter = JSON.parse(result.dwCenter)
      this.baseInfoForm.dataSource = JSON.parse(result.dataSource)
      this.dwCenterList.push(this.baseInfoForm.dwCenter)
      this.dataSourceList.push(this.baseInfoForm.dataSource)
      console.log(this.dwCenterList)
      console.log(this.dataSourceList)
      var tableDataName = {
        key: result.dataCommonConfigId,
        value: result.dataCommonConfigName,
      }
      this.baseInfoForm.tableDataName = tableDataName
      this.tableDataNameList.push(this.baseInfoForm.tableDataName)
      this.baseInfoForm.schema = result.schemaName
      this.baseInfoForm.taskName = result.dataName
      //表名,表协议
      let tableInfo1 = {
        id: result.id,
        tableNameEN: result.tableNameEN,
        tableName: result.dataName,
        recentRecord: result.sourceID,
        tableId: result.tableID,
      }
      this.baseInfoForm.tableInfo = tableInfo1
      this.tableNameList.push(tableInfo1)
      let fieldList = result.dataAvailable
      this.primaryKey = result.primaryKeyItem
      this.dirtyDataSave = result.dirtyDataSave
      this.baseInfoForm.tableInfo.fieldList = fieldList
      this.$refs.samplingModel.backFill(
        result.ETLConfig,
        result.dataAvailable,
        this.baseInfoForm.dataSource,
        this.baseInfoForm.tableInfo
      ) //抽取任务设置
      this.$refs.validityConfig.backFill(
        result.primaryKeyItem,
        result.dataAvailable
      ) //字段有效性
    },

    transforPathStrToArray(pathStr) {
      //将路径字符串转换成数组
      let array = pathStr.split('/')
      array.splice(0, 1)
      return array
    },
    onlineTaskBackFill(params, _this) {
      let fieldInfo = params.dataAvailable,
        onlineTask = params.onlineTask
      //填充数据中心等
      //将json字符串转换成对象:回填时不知道为什么回填一个对象还不行，需要填充对应的list
      _this.baseInfoForm.dwCenter = JSON.parse(onlineTask.dwCenter)
      _this.baseInfoForm.dataSource = JSON.parse(onlineTask.dataSource)
      _this.dwCenterList.push(this.baseInfoForm.dwCenter)
      _this.dataSourceList.push(this.baseInfoForm.dataSource)
      var tableDataName = {
        key: onlineTask.dataCommonConfigId,
        value: onlineTask.dataCommonConfigName,
      }
      this.baseInfoForm.tableDataName = tableDataName
      this.tableDataNameList.push(this.baseInfoForm.tableDataName)
      _this.baseInfoForm.schema = onlineTask.schemaName
      _this.FTPData = onlineTask.pathData
      _this.dirtyDataSave = onlineTask.dirtyDataSave
      let tableInfo1 = {
        id: onlineTask.taskID,
        tableName: onlineTask.dataName,
        fieldList: fieldInfo, //字段列表
        recentRecord: onlineTask.sourceID, //sourceID
        tableNameEN: onlineTask.tableNameEN,
        tableId: onlineTask.tableID,
      }
      _this.baseInfoForm.tableInfo = tableInfo1
      _this.tableNameList.push(_this.baseInfoForm.tableInfo)
      _this.baseInfoForm.taskName = onlineTask.dataName
      //同时要调用子组件，要调用实时任务的子组件进行回填
      _this.$refs.onlineTaskConfig.backFill(onlineTask, fieldInfo)
    },
    transforPathToStr(array) {
      if (array.length == 0) {
        return ''
      }
      let ftpPath = ''
      array.forEach((e) => {
        ftpPath += '/' + e
      })
      return ftpPath
    },
    // 取消（关闭此tab页）
    closeTab() {
      this.$confirm('取消会放弃已编辑内容, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          setTimeout(() => {
            this.$bus.$emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },
    addTaskConfig() {
      let baseInfoFormValidate = false
      this.$refs.baseInfoForm.validate((valid) => {
        if (!valid) {
          this.$message.error('请填写必填项!')
          return false
        } else {
          baseInfoFormValidate = true
          return true
        }
      })
      if (!baseInfoFormValidate) return
      if (this.baseInfoForm.dataSource.resType == 'FTP') {
        // 暂时实时任务只有ftp
        this.fullscreenLoading = true
        let params = {
            taskBaseInfo: {
              operateType: this.operateType,
              dwCenter: JSON.stringify(this.baseInfoForm.dwCenter),
              dataSource: JSON.stringify(this.baseInfoForm.dataSource),
              schemaName: this.baseInfoForm.schema,
              dataName: this.baseInfoForm.taskName, //任务名称
              sourceID: this.baseInfoForm.tableInfo.recentRecord,
              type: this.baseInfoForm.dataSource.resType, //存储位置类型，单独将类型提出来，更好做判断
              dataCommonConfigId: this.baseInfoForm.tableDataName.key, //数据名称
              dataCommonConfigName: this.baseInfoForm.tableDataName.value, //数据名称
              tableNameEN: this.baseInfoForm.tableInfo.tableNameEN,
              tableID: this.baseInfoForm.tableInfo.tableId,
              dirtyDataSave: this.dirtyDataSave,
              taskID: this.taskID, //如果为新增，则前端生成一个，否则为rowid
              userId: this.userId,
              userName: this.userName,
            },
            userId: this.userId,
          },
          _this = this
        this.$refs.onlineTaskConfig.addOnlineTaskConfig(params)
        addOnlineTask(params)
          .then((response) => {
            _this.fullscreenLoading = false
            _this.$message.success('添加任务成功!')
            this.$router.push({ path: `/reportTaskManagePage` })
          })
          .catch(() => {
            _this.fullscreenLoading = false
          })
      } else {
        //离线
        //从子组件中获取配置
        let validate = this.$refs.samplingModel.getParam(this.ETLConfigForm)
        if (!validate) return
        this.fullscreenLoading = true

        this.$refs.validityConfig.getParam(this.validityConfigForm)
        // this.$refs.completelyConfig.getParam(this.completelyConfigForm);
        let param = {
            taskBaseInfo: {
              operateType: this.operateType,
              dwCenter: JSON.stringify(this.baseInfoForm.dwCenter),
              dataSource: JSON.stringify(this.baseInfoForm.dataSource),
              schemaName: this.baseInfoForm.schema,
              dataName: this.baseInfoForm.taskName, //任务名称
              dataCommonConfigId: this.baseInfoForm.tableDataName.key, //数据名称
              dataCommonConfigName: this.baseInfoForm.tableDataName.value, //数据名称
              sourceID: this.baseInfoForm.tableInfo.recentRecord,
              type: this.baseInfoForm.dataSource.resType, //存储位置类型，单独将类型提出来，更好做判断
              tableNameEN: this.baseInfoForm.tableInfo.tableNameEN,
              tableID: this.baseInfoForm.tableInfo.tableId,
              dirtyDataSave: this.dirtyDataSave,
              taskID: this.taskID, //如果为新增，则前端生成一个，否则为rowid
              userId: this.userId,
              userName: this.userName,
            },
            userId: this.userId,
            etlConfig: this.ETLConfigForm,
            validityConfig: this.validityConfigForm,
            businessConfigIds: this.completelyConfigForm.businessConfigIds,
          },
          _this = this
        addOfflineTask(param)
          .then(() => {
            if (this.operateType == 'update') {
              _this.$message.success('更新任务成功')
            } else {
              _this.$message.success('添加任务成功')
            }
            _this.fullscreenLoading = false
            setTimeout(() => {
              //关闭弹出页
              this.$bus.$emit('closeSelectedTag', this.$route)
            }, 100)
          })
          .catch((error) => {
            _this.fullscreenLoading = false
          })
      }
    },

    clearDataSource() {
      this.baseInfoForm.tableInfo.tableName = ''
      this.baseInfoForm.schema = ''
      this.baseInfoForm.tableDataName = ''
      this.baseInfoForm.tableInfo = {
        //表的基本信息
        id: '',
        tableName: '',
        fieldList: [], //字段列表
        testField: '',
        recentRecord: '', //协议编码
        tableNameEN: '',
        tableId: '',
        FTPPath: [],
      } //清空表
      this.clearTableNameEn()
    },
    changeDataSource() {
      if (this.baseInfoForm.dataSource) {
        this.baseInfoForm.dataSource.resType = this.baseInfoForm.dataSource
          .resType
          ? this.baseInfoForm.dataSource.resType.toUpperCase()
          : ''
      }
      this.clearDataSource()
      this.$refs.samplingModel.updateDataSource(this.baseInfoForm.dataSource)
    },
    clearProjectName() {
      this.baseInfoForm.tableInfo = {
        //表的基本信息
        id: '',
        tableName: '',
        fieldList: [], //字段列表
        testField: '',
        recentRecord: '', //协议编码
        tableNameEN: '',
        tableId: '',
        FTPPath: [],
      } //清空表
      this.clearTableNameEn()
    },
    clearTableNameEn() {
      this.clearTaskName(this.tableNameEnTemp)
      this.clearTableDataName()
      this.tableNameEnTemp = ''
      this.baseInfoForm.tableDataName = {}
      //清空ftp的路径
      this.FTPData = [
        {
          value: 'no data',
          label: '没有可选数据',
        },
      ]
      this.$refs.samplingModel.clear(this.baseInfoForm.dataSource)
      this.$refs.validityConfig.clear()
      this.$refs.onlineTaskConfig.clear()
      this.tableDataVisiable = false
    },
    addTaskName(taskName) {
      console.log('taskName:', taskName)

      if (!this.baseInfoForm.taskName && taskName) {
        this.baseInfoForm.taskName = taskName
      } else {
        if (
          this.tableNameEnTemp &&
          this.baseInfoForm.taskName.indexOf(this.tableNameEnTemp) != -1
        ) {
          return
        }
        if (this.baseInfoForm.taskName.indexOf(taskName) == -1 && taskName) {
          this.baseInfoForm.taskName =
            this.baseInfoForm.taskName + '-' + taskName
        }
      }
    },
    //从当前任务名中删除taskName
    clearTaskName(taskNameStr) {
      if (taskNameStr) {
        this.baseInfoForm.taskName = this.baseInfoForm.taskName.replace(
          '-' + taskNameStr,
          ''
        )
      }
      this.baseInfoForm.taskName = this.baseInfoForm.taskName.replace(
        taskNameStr,
        ''
      )
    },
    changeTableNameEN(tableInfo) {
      if (tableInfo == '') {
        return
      }
      //获取表字段信息
      if (
        this.baseInfoForm.tableInfo == undefined ||
        this.baseInfoForm.tableInfo == ''
      ) {
        //如果选择了空表名，则需要各个组件进行清空
        return
      }
      let params = {
        tableId: this.baseInfoForm.tableInfo.tableId,
        dataId: this.baseInfoForm.dataSource.resId,
      }
      let _this = this
      this.addTaskName(tableInfo.tableName)
      this.tableNameEnTemp = tableInfo.tableName
      getFields(params).then((response) => {
        _this.loadingObj.ETLNodeloading = false
        _this.baseInfoForm.tableInfo.fieldList = response.data
        _this.baseInfoForm.tableInfo.fieldList.forEach((e) => {
          if (e.ruleConfig != null && e.ruleConfig != undefined) {
            e.codeValueTable = e.ruleConfig.codeValueTable
            e.formatValidityMemo = e.ruleConfig.formatValidityMemo
            e.logicValidityMemo = e.ruleConfig.logicValidityMemo
            e.rangeValidityMemo = e.ruleConfig.rangeValidityMemo
            e.regularName = e.ruleConfig.regularName
            e.formatValidity = e.ruleConfig.formatValidity
            e.logicValidity = e.ruleConfig.logicValidity
            e.rangeValidity = e.ruleConfig.rangeValidity
          }
        })
        //删除tableNameList，不存多余的数据
        this.tableNameList.splice(0, this.tableNameList.length)
        //调整好本页的字段信息:tableInfo
        _this.baseInfoForm.tableInfo.dwCenter = JSON.stringify(
          _this.baseInfoForm.dwCenter
        )
        _this.baseInfoForm.tableInfo.dataSource = JSON.stringify(
          _this.baseInfoForm.dataSource
        )
        _this.baseInfoForm.tableInfo.schameName = _this.baseInfoForm.schameName
        //更新各个组件信息
        _this.$refs.samplingModel.forceUpdate(_this.baseInfoForm.tableInfo)
        _this.$refs.validityConfig.forceUpdate(_this.baseInfoForm.tableInfo, '')
        _this.$refs.onlineTaskConfig.forceUpdate(
          _this.baseInfoForm.tableInfo,
          false,
          false,
          '',
          ''
        )
        _this.tableDataNameFocus(_this.baseInfoForm.tableInfo.tableNameEN, true)
      })
    },
    tableNameENFocus(row) {
      let inputValue = ''
      if (typeof row == 'string') {
        inputValue = row
      }

      let params = {
          resourceId: this.baseInfoForm.dataSource.resId,
          schema: this.baseInfoForm.schema,
          taskType: this.baseInfoForm.dataSource.resType,
          currentVal: inputValue,
        },
        _this = this
      this.loadingObj.tableNameLoading = true
      getTableNameByCondition(params).then((response) => {
        if (this.baseInfoForm.dataSource.resType == 'FTP') {
          _this.tableNameList = response.data
        } else {
          _this.tableNameList = response.data
        }
        this.loadingObj.tableNameLoading = false
      })
    },
    schemaFocus() {
      if (!this.baseInfoForm.dwCenter.centerId) {
        this.$message.error('请先选择 [数据所属数据中心] ')
        return
      }
      if (!this.baseInfoForm.dataSource.resType) {
        this.$message.error('请先选择 [数据存储位置] ')
        return
      }
      let params = {
          resourceId: this.baseInfoForm.dataSource.resId,
        },
        _this = this
      _this.loadingObj.schemaLoading = true
      getSchemaByResourceId(params).then((response) => {
        //需要有空数据时显示一些提示信息
        _this.schemaList = response.data

        _this.loadingObj.schemaLoading = false
      })
    },
    dwCenterFocus() {
      //请求，获取数据中心列表
      let _this = this //绑定this
      _this.loadingObj.dwCenterLoading = true
      let params = {
        centerName: '',
      }
      getDwCenter(params).then((response) => {
        //需要有空数据时显示一些提示信息
        _this.dwCenterList = response.data

        _this.loadingObj.dwCenterLoading = false
      })
    },
    tableDataNameFocus(row, isTableSelect = false) {
      //请求，获取数据名称列表
      if (!this.baseInfoForm.dwCenter.centerId) {
        this.$message.error('请先选择 [数据所属数据中心] ')
        return
      }
      let inputValue = ''
      if (typeof row == 'string') {
        inputValue = row
      }
      let _this = this //绑定this
      _this.loadingObj.tableDataNameLoading = true
      let params = {
        searchValue: inputValue,
        isTableSelect: isTableSelect,
      }
      dataNameQualitySuggestions(params).then((response) => {
        //需要有空数据时显示一些提示信息
        if (response.data.length == 1) {
          _this.tableDataNameList = response.data
          this.$nextTick(() => {
            _this.baseInfoForm.tableDataName = {
              key: response.data[0].key,
              value: response.data[0].value,
            }
            _this.tableDataNameChange(_this.baseInfoForm.tableDataName)
            if (isTableSelect) {
              _this.tableDataVisiable = true
            } else {
              _this.tableDataVisiable = false
            }
          })
        } else {
          _this.baseInfoForm.tableDataName = {
            key: '',
            value: '',
          }
          _this.tableDataVisiable = false
          _this.tableDataNameList = response.data
        }
        _this.loadingObj.tableDataNameLoading = false
      })
    },
    clearFieldList() {
      this.baseInfoForm.tableInfo.fieldList.forEach((element) => {
        element.fieldId = ''
        element.attributeCompletion = false
        element.regularName = ''
        element.ruleConfigId = ''
        element.formatValidity = ''
        element.formatValidityMemo = ''
        element.rangeValidity = ''
        element.rangeValidityMemo = ''
        element.logicValidity = ''
        element.logicValidityMemo = ''
        element.codeValueTable = ''
        element.inceptRealTime = false
        element.fieldUniqueness = false
        element.primaryKey = false
      })
      //列表清空后，需要调用子组件同步显示
      if (this.baseInfoForm.dataSource.resType == 'FTP') {
        this.$refs.onlineTaskConfig.forceUpdate(this.baseInfoForm.tableInfo)
      } else {
        this.$refs.validityConfig.forceUpdate(this.baseInfoForm.tableInfo, '')
      }
    },
    tableDataNameChange(obj) {
      console.log(obj)
      let dataCommonConfigId = ''
      if (obj == '') {
        dataCommonConfigId = ''
        return
      } else {
        dataCommonConfigId = obj.key
      }
      let _this = this //绑定this
      let params = {
        dataCommonConfigId: dataCommonConfigId,
      }
      this.addTaskName(obj.value)
      this.tableDataNameTemp = obj.value
      getDataInfoById(params).then((response) => {
        var result = response.data
        if (result == null || result.length == 0) {
          if (this.baseInfoForm.dataSource.resType == 'FTP') {
            this.clearFieldList()
          } else {
            this.clearFieldList()
            // this.$refs.samplingModel.clear(this.baseInfoForm.dataSource);
          }
        } else {
          if (this.baseInfoForm.dataSource.resType == 'FTP') {
            this.businessTime = ''
            this.timeTypeValue = ''
            this.clearFieldList()
            this.baseInfoForm.tableInfo.fieldList.forEach((element) => {
              result.detectValiditys.forEach((e) => {
                if (
                  element.fieldNameEn.toUpperCase() ==
                  e.fieldNameEn.toUpperCase()
                ) {
                  element.fieldId = e.fieldId
                  element.attributeCompletion = e.attributeCompletion
                  element.regularName = e.regularName
                  element.ruleConfigId = e.ruleConfigId
                  element.formatValidity = e.formatValidity
                  element.formatValidityMemo = e.formatValidityMemo
                  element.rangeValidity = e.rangeValidity
                  element.rangeValidityMemo = e.rangeValidityMemo
                  element.logicValidity = e.logicValidity
                  element.logicValidityMemo = e.logicValidityMemo
                  element.codeValueTable = e.codeValueTable
                  if (
                    result.inceptRealTimeFieldNameEn &&
                    result.inceptRealTimeFieldNameEn.toUpperCase() ==
                      e.fieldNameEn.toUpperCase()
                  ) {
                    element.inceptRealTime = true
                  }
                }
              })
            })

            this.$refs.onlineTaskConfig.forceUpdate(
              this.baseInfoForm.tableInfo,
              result.recordCompletion
            )
          } else {
            this.clearFieldList()
            this.baseInfoForm.tableInfo.fieldList.forEach((element) => {
              result.detectValiditys.forEach((e) => {
                if (
                  element.fieldNameEn.toUpperCase() ==
                  e.fieldNameEn.toUpperCase()
                ) {
                  element.fieldId = e.fieldId
                  element.attributeCompletion = e.attributeCompletion
                  element.regularName = e.regularName
                  element.ruleConfigId = e.ruleConfigId
                  element.formatValidity = e.formatValidity
                  element.formatValidityMemo = e.formatValidityMemo
                  element.rangeValidity = e.rangeValidity
                  element.rangeValidityMemo = e.rangeValidityMemo
                  element.logicValidity = e.logicValidity
                  element.logicValidityMemo = e.logicValidityMemo
                  element.codeValueTable = e.codeValueTable
                  element.fieldUniqueness = e.fieldUniqueness
                  if (
                    result.primaryKey &&
                    result.primaryKey.toUpperCase() ===
                      e.fieldNameEn.toUpperCase()
                  ) {
                    element.primaryKey = true
                  }
                }
              })
            })
            this.$refs.validityConfig.forceUpdate(
              this.baseInfoForm.tableInfo,
              this.primaryKey
            )
          }
        }
      })
    },
    getDataSourceByCenterId() {
      //获取当前的dwCenter
      if (!this.baseInfoForm.dwCenter.centerId) {
        this.$message.error('请先选择 [数据所属数据中心] ')
        return
      }
      let params = {
          centerId: this.baseInfoForm.dwCenter.centerId,
        },
        _this = this
      this.loadingObj.dataSourceLoading = true
      getDataSourceByCenterId(params)
        .then((response) => {
          //需要有空数据时显示一些提示信息
          _this.dataSourceList = response.data
          this.loadingObj.dataSourceLoading = false
        })
        .catch(() => {})
    },
    checkcurrentNode() {
      if (!this.currentNode.originNode) return false
      if (this.currentNode.originNode.data.sourceID) {
        return true
      }
      return false
    },
    getCurrentNode(node) {
      //子组件调用，当node改变时，需要
      if (!node) return {}
      if (this.currentNode != node) {
        this.currentNode.originNode = node

        //清空右边，
        this.configTabsValue = ''

        //解析node节点
        this.analyzeNode(node, this.currentNode.nodeInfo) //在node中增加一个nodeInfo节点

        //清空已有配置
        //通知ETL的相关配置，将当前节点修改掉
        this.$refs.samplingModel.changeCurrentNode(this.currentNode)
        //通知有效性相关配置
      }
    },
    analyzeNode(node, nodeInfo) {
      //解析节点
      //提取其一级分类，二级分类，sourceID等关键信息
      if (node.level == 0) {
        return
      }
      switch (node.level) {
        case 1:
          nodeInfo.firstLevel = node.label
          break
        case 2:
          nodeInfo.secondLevel = node.label
          break
        case 3:
          nodeInfo.thirdLevel = node.label
          nodeInfo.sourceID = node.data.sourceID
          break
      }
      if (node.parent) {
        this.analyzeNode(node.parent, nodeInfo)
      }
    },

    //记忆选择
    setSelectRow(type) {
      if (!this[`multSelAll${type}`] || this[`multSelAll${type}`].length <= 0) {
        return
      }
      let idkey = this[`idkey${type}`]
      let selectAllIds = []
      let that = this
      this[`multSelAll${type}`].forEach((row) => {
        selectAllIds.push(row[idkey])
      })

      this.$refs[`table${type}`].clearSelection()
      for (var i = 0; i < this[`tableData${type}`].length; i++) {
        if (selectAllIds.indexOf(this[`tableData${type}`][i][idkey]) >= 0) {
          this.$refs[`table${type}`].toggleRowSelection(
            this[`tableData${type}`][i],
            true
          )
        }
      }
    },

    changePageCoreRecordData(type) {
      let idkey = this[`idkey${type}`]
      let _this = this
      if (this[`multSelAll${type}`].length <= 0) {
        this[`multSelAll${type}`] = this[`multSel${type}`]
        return
      }

      //总选择里面的key集合
      let selectAllIds = []
      this[`multSelAll${type}`].forEach((row) => {
        selectAllIds.push(row[idkey])
      })
      //当前页选中的id
      let selectIds = []
      this[`multSel${type}`].forEach((row) => {
        selectIds.push(row[idkey])
        if (selectAllIds.indexOf(row[idkey]) < 0) {
          _this[`multSelAll${type}`].push(row)
        }
      })

      let noSelectIds = []
      this[`tableDataTemp${type}`].forEach((row) => {
        if (selectIds.indexOf(row[idkey]) < 0) {
          noSelectIds.push(row[idkey])
        }
      })
      noSelectIds.forEach((id) => {
        if (selectAllIds.indexOf(id) >= 0) {
          for (let i = 0; i < _this[`multSelAll${type}`].length; i++) {
            if (_this[`multSelAll${type}`][i][idkey] == id) {
              //如果选中有未被选择的，删除
              _this[`multSelAll${type}`].splice(i, 1)
              break
            }
          }
        }
      })
    },

    tableRowClass({ row, rowIndex }) {
      if (rowIndex % 2 !== 0) {
        return 'bge7effe'
      } else {
        return ''
      }
    },
    SJXTitleClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXTitleClass'
    },
    SJXCellClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXCellClass'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.baseInfoFormItemClass {
  width: 500px;
  margin-right: 10px;
  line-height: 28px;
}
.tab-type {
  float: right;
  font-size: 14px;
  margin-top: 5px;
  color: #666;
  margin-right: 20px;
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.SJXTitleClass {
  border-right: 0 solid #d0d3d9 !important;
}
.SJXCellClass {
  border-right: 0 solid #d0d3d9 !important;
}
.realtime-box {
  margin: 0 !important;
  .el-tabs__header {
    margin-left: -15px;
  }
  .el-form-item {
    margin-bottom: 12px;
  }
  .el-card__body {
    padding: 0;
  }
}
.cardClass {
  padding: 15px;
  overflow: auto;
  border: 0;
}
</style>
