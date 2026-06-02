<template>
  <div style="margin-top: 20px; margin-right: 20px">
    <el-row :gutter="20">
      <el-col :span="3" align="left">
        <div class="grid-content item_title">
          <el-checkbox v-model="recordCompletion"
            ><span style="color: #303133; font-size: 14px"
              >记录完整性</span
            ></el-checkbox
          >
          <simple-tooltip
            style="font-size: 12px; color: #303133; margin-left: 8px"
            message="数据读取前后记录数是否一致"
          ></simple-tooltip>
        </div>
      </el-col>
    </el-row>

    <label
      class="el-form-item__label"
      style="font-size: 14px; color: #303133; float: none"
    >
      <span style="font-size: 20px; color: #333">●</span>
      字段项有效性预览
      <simple-tooltip
        message="对于每个字段的值，配置合法的规则"
      ></simple-tooltip>
    </label>
    <div class="field-search mb-m">
      <simple-search
        @suggestions="fieldsSuggestion"
        placehodlerContent="请输入字段中/英文名或数据元内部标识符"
        @search="fieldSearch"
        @handleEnterKey="fieldSearch"
      ></simple-search>
    </div>
    <el-table
      border
      ref="configTable"
      size="small"
      v-loading="loadingavai"
      :data="fieldListtableData"
      class="my-table resize-table table-detail onlineTableClass"
      @cell-click="selectAttributeCompletion"
    >
      <el-table-column align="center" prop="seq" label="序号"></el-table-column>
      <el-table-column
        align="center"
        prop="fieldNameZh"
        label="中文字段名"
        min-width="100"
        show-overflow-tooltip
      />
      <el-table-column
        align="center"
        prop="fieldNameEn"
        label="英文字段名"
        min-width="100"
        show-overflow-tooltip
      />
      <el-table-column
        align="center"
        prop="fieldCode"
        label="数据元内部标识符"
        min-width="150"
      />

      <el-table-column
        align="center"
        prop="inceptRealTime"
        label="接入及时性"
        min-width="100"
      >
        <template slot-scope="scope">
          <el-checkbox
            v-model="scope.row.inceptRealTime"
            :disabled="scope.row.inceptRealTimeDis"
          ></el-checkbox>
        </template>
      </el-table-column>

      <el-table-column align="center" width="130px" prop="attributeCompletion">
        <template slot="header" slot-scope="scope">
          <el-checkbox
            v-model="attributeCompletionSelectAll"
            @change="selectAllCompletion"
          />
          属性完整性<simple-tooltip message="即非空的判断"></simple-tooltip>
        </template>
        <template slot-scope="scope">
          <el-checkbox v-model="scope.row.attributeCompletion"></el-checkbox>
        </template>
      </el-table-column>

      <el-table-column
        align="center"
        prop="regularName"
        label="元素检测规则"
        width="140px"
      >
        <template slot-scope="scope">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style="width: 75%"
            placeholder="请选择"
            v-model="scope.row.regularName"
            v-loading="loadingRule"
            :remote-method="
              (query) => {
                handleRegex(query, scope.row)
              }
            "
            @focus="handleRegex(scope.row.regularName, scope.row)"
            @change="ruleName(scope.row)"
          >
            <el-option
              v-for="(item, index) in regexList"
              :key="index"
              :label="item"
              :value="item"
            />
          </el-select>
        </template>
      </el-table-column>

      <el-table-column
        prop="formatValidity"
        align="center"
        label="格式有效性"
        min-width="120"
      >
        <template slot-scope="scope">
          <el-popover
            placement="top"
            width="400"
            trigger="hover"
            v-if="
              scope.row.formatValidity != '' && scope.row.formatValidity != '-'
            "
          >
            <el-input
              class="noborder-area"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 3 }"
              maxlength="512"
              placeholder="空内容"
              v-model="scope.row.formatValidity"
            />
            <el-input
              class="noborder-area"
              type="textarea"
              maxlength="512"
              :autosize="{ minRows: 2, maxRows: 3 }"
              placeholder="空内容"
              v-model="scope.row.formatValidityMemo"
            />
            <span
              style="overflow: hidden; white-space: nowrap"
              slot="reference"
              >{{ scope.row.formatValidity }}</span
            >
          </el-popover>
          <span v-else style="overflow: hidden; white-space: nowrap">{{
            scope.row.formatValidity
          }}</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="rangeValidity"
        align="center"
        label="值域有效性"
        min-width="120"
      >
        <template slot-scope="scope">
          <el-popover
            placement="top"
            width="400"
            trigger="hover"
            v-if="
              scope.row.rangeValidity != '' && scope.row.rangeValidity != '-'
            "
          >
            <el-input
              class="noborder-area"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 3 }"
              maxlength="512"
              placeholder="空内容"
              v-model="scope.row.rangeValidity"
            />
            <el-input
              class="noborder-area"
              type="textarea"
              maxlength="512"
              :autosize="{ minRows: 2, maxRows: 3 }"
              placeholder="空内容"
              v-model="scope.row.rangeValidityMemo"
            />

            <span
              style="overflow: hidden; white-space: nowrap"
              slot="reference"
              >{{ scope.row.rangeValidity }}</span
            >
          </el-popover>
          <span v-else style="overflow: hidden; white-space: nowrap">{{
            scope.row.rangeValidity
          }}</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="logicValidity"
        align="center"
        label="逻辑有效性"
        min-width="120"
      >
        <template slot-scope="scope">
          <el-popover
            placement="top"
            width="400"
            trigger="hover"
            v-if="
              scope.row.logicValidity != '' && scope.row.logicValidity != '-'
            "
          >
            <el-input
              class="noborder-area"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 3 }"
              maxlength="512"
              placeholder="空内容"
              v-model="scope.row.logicValidity"
            />
            <el-input
              class="noborder-area"
              type="textarea"
              maxlength="512"
              :autosize="{ minRows: 2, maxRows: 3 }"
              placeholder="空内容"
              v-model="scope.row.logicValidityMemo"
            />

            <span
              style="overflow: hidden; white-space: nowrap"
              slot="reference"
              >{{ scope.row.logicValidity }}</span
            >
          </el-popover>
          <span v-else style="overflow: hidden; white-space: nowrap">{{
            scope.row.logicValidity
          }}</span>
        </template>
      </el-table-column>

      <el-table-column
        prop="codeValueTable"
        :show-overflow-tooltip="true"
        align="center"
        label="码值表"
      >
        <template slot-scope="scope">
          <el-select
            filterable
            clearable
            remote
            reserve-keyword
            size="small"
            style=""
            placeholder="请选择"
            v-model="scope.row.codeValueTable"
            v-loading="loadingCodeValue"
            :remote-method="
              (query) => {
                codeValueSuggestion(query, scope.row)
              }
            "
            @focus="codeValueSuggestion(scope.row.codeValueTable, scope.row)"
            @clear="codeValueClear(scope.row)"
          >
            <el-option
              v-for="(item, index) in codeValueList"
              :key="item.key"
              :label="item.key"
              :value="item.key"
            >
              <span style="float: left">{{ item.key }}</span>
              <span style="float: right; color: #8492a6; font-size: 13px">{{
                item.valueStr
              }}</span>
            </el-option>
          </el-select>
        </template>

        <!-- <template slot-scope="scope">
                      <span >{{scope.row.codeValueTable}}</span>
                  </template> -->
      </el-table-column>
    </el-table>
    <div style="text-align: right; padding: 10px 0">
      <el-pagination
        @size-change="handleSizeChangeAvai"
        @current-change="handleCurrentChangeAvai"
        :current-page="pageAvai.currentPage"
        :page-sizes="pageAvai.pageSizes"
        :page-size="pageAvai.pageSize"
        :layout="pageAvai.layout"
        :total="pageAvai.totalCount"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import simpleToolTip from '@/components/commons/tooltip'
import {
  regularInfoList,
  regularNameByFieldInfo,
  getRegularInfoByName,
  getCodeValueList,
} from '@/api/rule'
import { regularNameList, addOnlineTask } from '@/api/config'
import SimpleSearch from '@/components/commons/simplesearch'

export default {
  name: 'onlineTaskConfig',
  components: {
    'simple-tooltip': simpleToolTip,
    SimpleSearch,
  },
  props: {
    tableInfo: {
      type: Object,
      default: () => {
        return {
          dwCenter: '',
          dataSource: '',
          schameName: '',
          tableNameEn: '',
        }
      },
      required: true,
    },
  },
  data() {
    return {
      codeValueList: [],
      loadingCodeValue: false,
      // inceptRealTimeSelectAll:"",
      attributeCompletionSelectAll: '',
      attributeCompletion: false,
      timeTypeValue: '',
      businessTime: '', //业务时间
      timeType: [
        //时间类型
        'yyyy/MM/dd HH:mm:ss',
        'yyyy-MM-dd HH:mm:ss',
        'yyyy/MM/dd HH:mm:ss.SSS',
        'yyyy-MM-dd HH:mm:ss.SSS',
        'yyyyMMddHHmmss',
        'yyyyMMddHHmmssSSS',
        'yyyy/MM/dd',
        'yyyy-MM-dd',
        'yyyyMMdd',
        'HH:mm:ss',
        'HHmmss',
        'TimeStamp(10)',
      ],
      selectInput: '',
      loadingRule: false,
      loadingavai: false,
      timeFormatList: [],
      fieldList: [],
      dataNameEN: '文件名',
      taskName: '测试任务',
      recordCompletion: false, //记录完整性
      currentDataSource: {
        //当前选中的数据源
        dataName: '', //数据源名称
        dataType: '', //数据源的类型
        dataId: '', //数据源ID
      },
      loadingObj: {
        //各个loading
        loadingsel: false,
        dwCenterLoading: false,
        ETLNodeloading: false,
        dataSourceLoading: false,
        schemaLoading: false,
        dataInfoLoading: false,
      },
      dataName: '', //数据名称
      updateRealTime: '',
      //-----------选项卡相关---------------
      configTabsValue: '', //当前的配置选项卡name
      //----------------------------------
      title: '',
      modelType: '1', //1抽样 2关联配置
      deleteVis: false, //关系完整性 删除
      operateHover: {
        //标记[重点关注],[查看报告],[执行检测]是否hover
        focusHover: false,
        viewReportHover: false,
        detectionHover: false,
      },
      regexList: [], // 有效性 检测规则名
      dialogFormVisible: false, //dialog
      formLabelWidth: '120px',
      editData: {}, //关系完整性  要修改的对象
      idsComp: '', //关系完整性  所有的id集合，用于请求列表
      idkeyComp: 'id', //完整性 关键id  唯一
      idkeyAvai: 'seq', //完整性 关键id  唯一

      tableDataAvaiTemp: [],
      tableDataTempAvai: [], //分页前的完整数据
      tableDataTempComp: [], //分页前的完整数据
      tableDataComp: [], //分页后的显示数据
      tableDataAvai: [], //分页后的显示数据
      pageComp: {
        currentPage: 1,
        pageSize: 30,
        pageSizes: [30, 50, 100],
        totalCount: 0,
        layout: 'total, sizes, prev, pager, next, jumper',
      },
      pageAvai: {
        currentPage: 1,
        pageSize: 30,
        pageSizes: [30, 50, 100],
        totalCount: 0,
        layout: 'total, sizes, prev, pager, next, jumper',
      },
      /*提交数据*/
      form: {
        //引用配置
        dataPrimayItem: [], //数据唯一性
        jobID: '', //ETL任务的任务id
        jobIDName: '', //ETL任务的任务id
        primaryKeyItem: '', //主键唯一性的字段名
        dataAvailable: [], //数据有效性表格
        dataRelationCompletion: [], //关系完整性表格
        sourceID: '', //源协议
        tableNameZH: '', //三级目录中的表名
        isFocusOn: false, //是否关注，0表示不关注，1表示关注
      },
      multSelection: [],
      multSelComp: [],
      multSelAvai: [],
      multSelAllComp: [], //所有选中的数据包含跨页数据
      multSelAllAvai: [], //所有选中的数据包含跨页数据
      fieldListtableData: [],
      fieldFilterList: [],
    }
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 500
    },
  },
  mounted() {},
  methods: {
    fieldsSuggestion(queryString, cb) {
      let resultList = []
      if (queryString == '' || this.fieldList.length == 0) {
        cb(resultList)
      }
      this.fieldList.forEach((item, i) => {
        if (item.fieldNameZh) {
          if (
            item.fieldNameEn.toUpperCase().indexOf(queryString.toUpperCase()) !=
              -1 ||
            item.fieldNameZh.indexOf(queryString) != -1
          ) {
            var temp = {
              key: item.fieldNameEn,
              value: item.fieldNameZh,
            }
            resultList.push(temp)
          }
        }
      })
      cb(resultList)
    },
    fieldSearch(val) {
      if (!val) {
        this.rePagination(this.fieldList)
      } else {
        this.fieldFilterList = this.fieldList.filter((item, i) => {
          if (val != null && val != '') {
            return item.fieldNameZh == val
          }
          return true
        })
        if (this.fieldFilterList.length < 1) {
          this.fieldFilterList = this.fieldList.filter((item, i) => {
            if (val != null && val != '') {
              return item.fieldNameEn == val
            }
            return true
          })
        }
        if (this.fieldFilterList.length < 1) {
          this.fieldFilterList = this.fieldList.filter((item, i) => {
            if (val != null && val != '') {
              return item.fieldId == val
            }
            return true
          })
        }
        this.rePagination(this.fieldFilterList)
      }
    },
    rePagination(array) {
      //  this.$forceUpdate();
      this.pageAvai.currentPage = 1
      this.fieldListtableData = array.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      this.pageAvai.totalCount = array.length
    },
    codeValueSuggestion(query, row) {
      this.loadingCodeValue = true
      let params = {
          sameId: '',
          searchValue: query,
        },
        _this = this

      getCodeValueList(params)
        .then((response) => {
          _this.codeValueList = response.data
          _this.loadingCodeValue = false
        })
        .catch(() => {
          _this.loadingCodeValue = false
        })
    },
    codeValueClear(row) {
      this.$forceUpdate()
    },
    backFill(onlineTask, fieldInfo) {
      this.recordCompletion = onlineTask.recordCompletion
      this.fieldList = fieldInfo
      this.initInceptRealTime()
      this.pageAvai.currentPage = 1
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      this.pageAvai.totalCount = this.fieldList.length
    },
    //初始化接入及时性
    initInceptRealTime() {
      var haveInceptRealTime = false
      this.fieldList.forEach((item, i) => {
        if (item.inceptRealTime) {
          haveInceptRealTime = true
        }
      })
      if (haveInceptRealTime) {
        this.fieldList.forEach((item, i) => {
          if (item.inceptRealTime) {
            item.inceptRealTimeDis = false
          } else {
            item.inceptRealTimeDis = true
          }
        })
      }
    },
    addOnlineTaskConfig(params) {
      ;(params.recordCompletion = this.recordCompletion), //记录完整性
        (params.dataAvailable = this.fieldList) //配置完成后的数据
    },
    selectAllCompletion() {
      //全选 or 全不选
      this.fieldList.forEach((e) => {
        e.attributeCompletion = this.attributeCompletionSelectAll //选中属性完整性
        this.$set(this.fieldListtableData, e.seq - 1, e)
      })
      this.pageAvai.currentPage = 1
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      this.pageAvai.totalCount = this.fieldList.length
    },
    // selectAllInceptRealTime(){
    //   this.fieldList.forEach(e => {
    //       e.inceptRealTime=this.inceptRealTimeSelectAll;
    //       this.$set(this.fieldListtableData,e.seq-1,e);
    //   })
    // },
    clear() {
      this.businessTime = ''
      this.timeTypeValue = ''
      this.recordCompletion = false
      // this.inceptRealTime=false;
      this.fieldList = []
      this.fieldListtableData = []
    },
    forceUpdate(tableInfo, recordCompletion) {
      this.recordCompletion = recordCompletion
      this.fieldList = tableInfo.fieldList
      this.initInceptRealTime()
      this.pageAvai.currentPage = 1
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      this.pageAvai.totalCount = this.fieldList.length
      this.$forceUpdate()
    },
    selectAttributeCompletion(row, column, cell, event) {
      if (event.target.tagName === 'INPUT') {
        return
      }
      let element
      this.fieldList.forEach((e) => {
        if (e == row) {
          element = e
        }
      })
      if (column.property == 'inceptRealTime') {
        //接入及时性只能选一个字段
        //true->false
        if (element.inceptRealTime) {
          this.fieldList.forEach((e) => {
            e.inceptRealTime = false
            e.inceptRealTimeDis = false
          })
        } else {
          //false->true
          this.fieldList.forEach((e) => {
            if (e != row) {
              e.inceptRealTimeDis = true
            }
          })
        }
        element.inceptRealTime = element.inceptRealTime
          ? !element.inceptRealTime
          : true
      }
      if (column.property == 'attributeCompletion') {
        //属性完整性
        element.attributeCompletion = element.attributeCompletion
          ? !element.attributeCompletion
          : true
      }
      this.$set(this.fieldList, element.seq - 1, element)
      this.$forceUpdate()
    },
    /*有效性list 检测规则名*/
    ruleName(row) {
      if (row.regularName != '') {
        this.getRegularInfoList(row)
      } else {
        row.ruleConfigID = ''
        row.formatValidity = ''
        row.formatValidityMemo = ''
        row.logicValidity = ''
        row.logicValidityMemo = ''
        row.rangeValidity = ''
        row.rangeValidityMemo = ''
        row.codeValueTable = ''
        row.fieldID = ''
      }
    },
    getRegularInfoList(row) {
      let _this = this
      getRegularInfoByName({ regularName: row.regularName }).then(
        (response) => {
          row.formatValidity = response.data.formatValidity
          row.formatValidityMemo = response.data.formatValidityMemo
          row.logicValidity = response.data.logicValidity
          row.logicValidityMemo = response.data.logicValidityMemo
          row.rangeValidity = response.data.rangeValidity
          row.rangeValidityMemo = response.data.rangeValidityMemo
          row.codeValueTable = response.data.codeValueTable
          row.ruleConfigID = response.data.ruleConfigID
          _this.$set(_this.fieldList, row.seq - 1, row)
        }
      )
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

        //通知完整性相关配置

        //this.reloadConfigInfo(node);//如果有改变，则需要通知各个组件做出相应的变化，右侧的配置信息需要reload
        //右侧信息reload,重新发送node节点信息
      }
    },
    clearETLConfig() {
      //清空ETL配置中的内容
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
    getBackFill() {
      if (JSON.parse(sessionStorage.getItem('editTask'))) {
        let params = {
          taskID: JSON.parse(sessionStorage.getItem('editTask')).id,
          type: JSON.parse(sessionStorage.getItem('editTask')).taskType,
        }
        return new Promise((resolve, reject) => {
          backFill(params)
            .then((response) => {
              let results = response.data
              this.form.jobIDName = results.ETLJobName
              this.form.jobID = results.eTLJobID
              this.form.primaryKeyItem = results.primaryKeyItem
              this.form.dataPrimayItem = results.dataPrimayItem.split(',')
              this.form.isFocusOn =
                String(results.isFocusOn) == 1 ? true : false
              this.tableDataTempComp = [...results.dataRelationCompletion]
              this.tableDataTempAvai = [...results.dataAvailable]
              this.fieldNameList = results.dataAvailable
              this.multSelAllAvai = results.dataAvailable.filter(
                (item) => item.attributeCompletion == 1
              )
              this.getAvailableData()
              this.getCompletionData()
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },

    focusOn() {
      this.form.isFocusOn = !this.form.isFocusOn
    },
    checkReporter() {
      if (
        JSON.parse(sessionStorage.getItem('editTask')) &&
        JSON.parse(sessionStorage.getItem('editTask')).reportLink == 1
      ) {
        this.$router.push({
          path: `/reportManage`,
        })
      } else {
        this.$message({
          message: '该任务暂无报告',
          type: 'warning',
        })
      }
    },

    /*引用配置*/
    handleConfig(query) {
      let _this = this
      if (query !== '') {
        _this.loadingsel = true
        let params = {
          currentValue: query,
          limit: '100',
        }
        return new Promise((resolve, reject) => {
          getSrcFieldName(params)
            .then((response) => {
              _this.loadingsel = false
              _this.configList = [...response.data]
              resolve(response)
            })
            .catch((error) => {
              _this.loadingsel = false
              reject(error)
            })
        })
      } else {
        _this.configList = []
      }
    },
    /*有效性 规则名*/
    handleRegex(query, row) {
      this.loadingRule = true
      console.log('handleRegexmquery:', query)
      console.log('handleRegex,row:', row)
      let params = {
          currentValue: query,
          fieldNameEN: row.fieldNameEN,
          fieldID: '', //预留位，仓库需要返回一个fieldID
        },
        _this = this
      regularNameByFieldInfo(params)
        .then((response) => {
          _this.loadingRule = false
          _this.regexList = response.data
        })
        .catch(() => {
          _this.loadingRule = false
        })
    },
    /*获取数据抽样下拉列表*/
    getETLJobList(query) {
      let _this = this
      if (query !== '') {
        _this.loadingsel = true
        let params = {
          currentValue: query, //"数据质量-table_mee表样例抽取",
          limit: 10,
          taskID: '',
        }
        return new Promise((resolve, reject) => {
          getETLJobList(params)
            .then((response) => {
              _this.loadingsel = false
              _this.etlJobList = [...response.data].map((item) => {
                return { ...item, needs: `${item.ETLJobName},${item.id}` }
              })
              resolve(response)
            })
            .catch((error) => {
              _this.loadingsel = false
              reject(error)
            })
        })
      } else {
        _this.etlJobList = []
      }
    },
    selectETLJobList(val) {
      this.tableDataTempComp = []
      this.tableDataTempAvai = []
      this.fieldNameList = []
      this.multSelAllAvai = []
      this.multSelAllComp = []
      // this.tableDataComp = []
      this.completenessDelete('all')
      this.tableDataAvai = []
      this.idsComp = ''
      this.form.primaryKeyItem = ''
      this.form.dataPrimayItem = []
      if (!val) {
        this.form.jobID = ''
        return
      } else {
        this.form.jobID = val.split(',')[1]
        this.form.jobIDName = val.split(',')[0]
        let params = {
          jobID: this.form.jobID,
        }
        return new Promise((resolve, reject) => {
          selectETLJob(params)
            .then((response) => {
              this.fieldNameList = response.data
              this.tableDataTempAvai = response.data.map((item, index) => {
                return {
                  ...item,
                  attributeCompletion: '0',
                  seq: index + 1,
                  formatValidity: '',
                  logicValidity: '',
                  rangeValidity: '',
                  ruleConfigID: '',
                  fieldID: '',
                }
              })
              this.getAvailableData()
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    /*抽样配置*/
    openSampling() {
      let _this = this
      _this.dialogFormVisible = true
      _this.title = '抽样配置'
      _this.modelType = '1'
    },
    /*或得完整性table list*/
    getAllRelatedCompletionByIDs() {
      let _this = this
      _this.tableDataComp = []

      let params = {
        ids: _this.idsComp.length > 0 ? _this.idsComp.join(',') : '',
      }
      _this.loadingcomp = true
      return new Promise((resolve, reject) => {
        getAllRelatedCompletionByIDs(params)
          .then((response) => {
            _this.loadingcomp = false

            _this.tableDataTempComp = [...response.data]
            this.getCompletionData()
            resolve(response)
          })
          .catch((error) => {
            _this.loadingcomp = false
            reject(error)
          })
      })
    },
    getCompletionData() {
      let _this = this
      _this.pageComp.totalCount = _this.tableDataTempComp.length
      _this.tableDataComp = _this.tableDataTempComp.slice(
        (_this.pageComp.currentPage - 1) * _this.pageComp.pageSize,
        _this.pageComp.currentPage * _this.pageComp.pageSize
      )
      _this.idsComp = _this.tableDataTempComp.map((item) => item.id)

      setTimeout(() => {
        _this.setSelectRow('Comp')
      }, 20)
    },
    /*关系完整性*/
    addRelation() {
      let _this = this
      if (_this.fieldNameList.length === 0) {
        _this.$message({
          message: '请先配置抽样数据',
          type: 'error',
        })
        return
      }
      _this.editData = {}
      _this.dialogFormVisible = true
      _this.title = '新增关联配置'
      _this.modelType = '2'
    },
    editRelation() {
      let _this = this
      if (_this.fieldNameList.length === 0) {
        _this.$message({
          message: '请先配置抽样数据',
          type: 'error',
        })
        return
      }
      _this.editData = {}
      if (_this.multSelAllComp.length === 1) {
        _this.dialogFormVisible = true
        _this.title = '修改关联配置'
        _this.modelType = '2'
        _this.editData = { ..._this.multSelAllComp[0] }
      } else {
        _this.$message({
          message: '请选择一条数据进行编辑',
          type: 'error',
        })
        return
      }
    },
    /*关系完整性删除*/
    completenessDelete(type) {
      let _this = this
      let idsDel = []
      if (type === 'part') {
        idsDel = _this.multSelAllComp.map((item) => item.id)
        if (_this.multSelAllComp.length == 0) {
          _this.$message({
            message: '请选择至少一条数据进行操作',
            type: 'error',
          })
        }
      } else {
        idsDel = _this.tableDataTempComp.map((item) => item.id)
      }

      let params = {
        ids: idsDel.join(','),
      }
      _this.deleteVis = false
      return new Promise((resolve, reject) => {
        deleteRelationCompletion(params)
          .then((response) => {
            for (let i = _this.idsComp.length - 1; i >= 0; i--) {
              for (let j = 0; j < idsDel.length; j++) {
                if (_this.idsComp[i]) {
                  if (_this.idsComp[i] == idsDel[j]) {
                    _this.idsComp.splice(i, 1)
                    continue
                  }
                }
              }
            }
            _this.getAllRelatedCompletionByIDs()
            // _this.$message({
            //   message: "删除成功",
            //   type: 'success'
            // });
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /*或得有效性table list*/
    getAvailableData() {
      let _this = this
      if (_this.tableDataTempAvai.length <= 0) {
        _this.tableDataAvai = []
        return
      }
      _this.pageAvai.totalCount = _this.tableDataTempAvai.length

      _this.tableDataAvai = _this.tableDataTempAvai.slice(
        (_this.pageAvai.currentPage - 1) * _this.pageAvai.pageSize,
        _this.pageAvai.currentPage * _this.pageAvai.pageSize
      )
      setTimeout(() => {
        _this.setSelectRow('Avai')
      }, 20)
    },
    cancelDialog() {
      let _this = this
      _this.dialogFormVisible = false
    },
    /*数据抽样 弹出框*/
    submitSampling(jobStartTime, formName) {
      let _this = this
      let params = {
        ..._this.$refs.samplingModel.form,
        jobStartTime: jobStartTime,
        firstLevel: sessionStorage.getItem('firstLevel'),
        secondLevel: sessionStorage.getItem('secondLevel'),
        dataResourceName: sessionStorage.getItem('dataResourceName'),
      }
      _this.$refs.samplingModel.$refs[formName].validate((valid) => {
        if (valid) {
          // this.loadingWrap = true
          return new Promise((resolve, reject) => {
            saveETLJob(params)
              .then((response) => {
                _this.$store.dispatch('getETLJobList', response.data)
                _this.$refs.samplingModel.$refs[formName].resetFields()
                _this.cancelDialog()
                _this.$message({
                  message: '配置成功',
                  type: 'success',
                })
                resolve(response)
              })
              .catch((error) => {
                reject(error)
              })
          })
        } else {
          return false
        }
      })
    },
    /*新增/修改 关系 弹出框*/
    submitRelate(formName) {
      let _this = this
      let params = { ..._this.$refs.relateModel.form }
      _this.$refs.relateModel.$refs[formName].validate((valid) => {
        if (!valid) {
          return false
        } //

        this.loadingWrap = true

        return new Promise((resolve, reject) => {
          addOrUpdateRelationCompletion(params)
            .then((response) => {
              _this.idsComp = [..._this.idsComp, response.data]
              _this.getAllRelatedCompletionByIDs()
              _this.cancelDialog()
              _this.$refs.relateModel.$refs[formName].resetFields()
              _this.$message({
                message: '操作成功',
                type: 'success',
              })
              _this.multSelAllComp = []
              this.loadingWrap = false

              resolve(response)
            })
            .catch((error) => {
              this.loadingWrap = false
              reject(error)
            })
        })
      })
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
    /*完整性分页*/
    handleCurrentChangeComp(val) {
      this.pageComp.currentPage = val
      this.getAllRelatedCompletionByIDs()
    },
    handleSizeChangeComp(val) {
      this.pageComp.pageSize = val
      this.getAllRelatedCompletionByIDs()
    },
    /*有效性性分页*/
    handleSizeChangeAvai(val) {
      this.pageAvai.pageSize = val
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      //this.getAvailableData()
    },
    handleCurrentChangeAvai(val) {
      this.pageAvai.currentPage = val
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      // this.getAvailableData()
    },

    /*已选 完整性table的数据*/
    handleSelectionChange(val) {
      this.multSelComp = val
      this.changePageCoreRecordData('Comp')
    },
    /*已选 有效性table的数据*/
    handleSelectionChangeAvai(val) {
      this.multSelAvai = val
      this.changePageCoreRecordData('Avai')
    },

    onSubmit(formName) {
      let _this = this
      _this.$refs[formName].validate((valid) => {
        if (!valid) {
          return
        }
        let tableDataParam = _this.tableDataTempAvai.map((item) => {
          return {
            ...item,
            attributeCompletion:
              _this.multSelAllAvai
                .map((ele) => ele.fieldNameEN)
                .indexOf(item.fieldNameEN) > -1
                ? 1
                : 0,
          }
        })
        let params = {
          ..._this.form,
          isFocusOn: _this.form.isFocusOn ? 1 : 0,
          dataPrimayItem: _this.form.dataPrimayItem.join(','),
          dataRelationCompletion: _this.tableDataTempComp,
          dataAvailable: tableDataParam,
          sourceID: sessionStorage.getItem('sourceID'),
          tableNameZH: sessionStorage.getItem('dataResourceName'),
          taskID: JSON.parse(sessionStorage.getItem('editTask'))
            ? JSON.parse(sessionStorage.getItem('editTask')).id
            : '',
        }
        _this.loadingWrap = true
        addOfflineTask(params)
          .then((response) => {
            _this.loadingWrap = false
            _this.$message({
              message: '保存成功',
              type: 'success',
            })
            _this.$router.push({
              path: `/reportTaskManagePage`,
            })
          })
          .catch((error) => {
            _this.loadingWrap = false
          })
      })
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

<style lang="scss">
.onlineTableClass {
  margin-right: 20px;
}
.el-tooltip__popper {
  max-width: 500px;
  line-height: 18px;
}
.field-search {
  .search-input {
    width: 233px;
  }
}
</style>
