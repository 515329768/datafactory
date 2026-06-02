<template>
  <el-card class="box-card cardClass rule-config-page-box" shadow="never">
    <div class="content">
      <div class="cont-menu-rule">
        <simple-search
          @suggestions="dataNameSuggestions"
          placehodlerContent="请输入规则名称"
          @search="search"
          @handleEnterKey="search"
        ></simple-search>
        <div>
          <el-button size="small" @click="addRulelab">新增</el-button>
          <el-button size="small" @click="beforeDelete">删除</el-button>
          <el-button
            size="small"
            @click="openExportDialog"
            style="margin-right: 10px"
            >导出</el-button
          >
          <simple-button
            buttonValue="导入"
            buttonType="importBut"
            :uploadUrl="uploadAction"
            @fileUploadSuccess="fileUploadSuccess"
          ></simple-button>
        </div>
      </div>

      <div class="cont-table">
        <el-table
          class="my-table table-detail"
          ref="multipleTable"
          tooltip-effect="light"
          v-loading="loading"
          :data="regularListData"
          @filter-change="filterTaskTypeChange"
          @sort-change="sortChangeTable"
          :height="tableHeight"
          border
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" align="center"></el-table-column>
          <el-table-column
            min-width="120"
            prop="regularName"
            align="center"
            sortable="custom"
            label="规则名称"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="wordName"
            columnKey="wordName"
            :filters="[
              { text: '空', value: 'null' },
              { text: '非空', value: 'notNull' },
            ]"
            align="center"
            label="中文语义名称"
          >
          </el-table-column>
          <el-table-column align="center" label="规则">
            <!-- 各个格式 -->
            <el-table-column
              prop="formatValidity"
              align="center"
              label="格式有效性"
            >
              <template slot-scope="scope">
                <el-popover
                  placement="top"
                  width="400"
                  trigger="hover"
                  v-if="
                    scope.row.formatValidity != '' &&
                    scope.row.formatValidity != '-'
                  "
                >
                  <div class="tips-div">{{ scope.row.formatValidity }}</div>
                  <div class="tips-div">{{ scope.row.formatValidityMemo }}</div>
                  <div slot="reference">
                    <span
                      style="
                        overflow: hidden;
                        white-space: nowrap;
                        width: 100%;
                        display: inline-block;
                        text-overflow: ellipsis;
                      "
                      >{{ scope.row.formatValidity }}</span
                    >
                  </div>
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
            >
              <template slot-scope="scope">
                <el-popover
                  placement="top"
                  width="400"
                  trigger="hover"
                  v-if="
                    scope.row.rangeValidity != '' &&
                    scope.row.rangeValidity != '-'
                  "
                >
                  <div class="tips-div">{{ scope.row.rangeValidity }}</div>
                  <div class="tips-div">{{ scope.row.rangeValidityMemo }}</div>
                  <div slot="reference">
                    <span
                      style="
                        overflow: hidden;
                        white-space: nowrap;
                        width: 100%;
                        display: inline-block;
                        text-overflow: ellipsis;
                      "
                      >{{ scope.row.rangeValidity }}</span
                    >
                  </div>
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
            >
              <template slot-scope="scope">
                <el-popover
                  placement="top"
                  width="400"
                  trigger="hover"
                  v-if="
                    scope.row.logicValidity != '' &&
                    scope.row.logicValidity != '-'
                  "
                >
                  <div class="tips-div">{{ scope.row.logicValidity }}</div>
                  <div class="tips-div">{{ scope.row.logicValidityMemo }}</div>
                  <div slot="reference">
                    <span
                      style="
                        overflow: hidden;
                        white-space: nowrap;
                        width: 100%;
                        display: inline-block;
                        text-overflow: ellipsis;
                      "
                      >{{ scope.row.logicValidity }}</span
                    >
                  </div>
                </el-popover>
                <span v-else style="overflow: hidden; white-space: nowrap">{{
                  scope.row.logicValidity
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="codeValueTable"
              show-overflow-tooltip
              align="center"
              label="码值表"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.codeValueTable }}</span>
              </template>
            </el-table-column>
          </el-table-column>
          <el-table-column
            min-width="120"
            prop="linkNum"
            align="center"
            label="关联数据个数"
            sortable="custom"
          >
            <template slot-scope="scope">
              <span
                class="relevancy"
                v-if="scope.row.linkNum > 0"
                @click="linkTask(scope.row)"
                >{{ scope.row.linkNum }}</span
              >
              <span v-else>{{ scope.row.linkNum }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="80" align="center">
            <template slot-scope="scope">
              <el-icon class="relevancy"><el-icon-edit /></el-icon>
              <el-icon class="relevancy" style="margin-left: 10px"
                ><el-icon-delete
              /></el-icon>
            </template>
          </el-table-column>
        </el-table>
        <div style="text-align: right; padding: 10px 0 0 0">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="[10, 20, 30, 50, 100]"
            :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="totalCount"
          ></el-pagination>
        </div>
      </div>

      <!--弹出框-->
      <div class="my-dialog rule-dialog-box">
        <el-dialog
          top="30px"
          :title="title"
          :visible.sync="dialogFormVisible"
          @close="closeDialog('ruleLabForm')"
          :close-on-click-modal="false"
          style="width: 700px; margin: 0px auto"
        >
          <el-form
            :style="{
              maxHeight: dialogHeight,
              overflowY: 'auto',
            }"
            :model="form"
            ref="ruleLabForm"
            size="small"
            :rules="formRules"
          >
            <el-form-item
              label="规则ID"
              :label-width="formLabelWidth"
              prop="ruleConfigId"
              v-if="false"
            />
            <el-form-item
              label="规则名称"
              maxlength="256"
              :label-width="formLabelWidth"
              prop="regularName"
            >
              <el-input
                v-model="form.regularName"
                placeholder="请输入内容"
                style="width: 510px"
              />
              <div v-if="notice" style="font-size: 12px; color: #f56c6c">
                此规则名已经存在,请修改规则名称
              </div>
            </el-form-item>
            <el-form-item
              label="中文语义名称"
              :label-width="formLabelWidth"
              prop="wordName"
            >
              <el-select
                v-model="form.wordName"
                value-key="wordName"
                filterable
                clearable
                placeholder="请选择中文语义名称"
                remote
                :remote-method="remoteMethodCH"
                @focus="remoteMethodCH(form.wordName)"
                :loading="loading1"
                style="width: 510px"
                @change="semanticsNameCHChange"
              >
                <el-option
                  v-for="(item, index) in semanticsNameCHList"
                  :key="index"
                  :label="item.wordname"
                  :value="item.sameid"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="关联码表元素ID"
              :label-width="formLabelWidth"
              prop="codeValueTable"
            >
              <el-select
                v-model="form.codeValueTable"
                clearable
                value-key="codeValueTable"
                filterable
                placeholder="请选择关联码表元素ID"
                :loading="loading2"
                style="width: 510px"
                remote
                :remote-method="remoteMethodCode"
                @focus="remoteMethodCode(form.codeValueTable)"
              >
                <el-option
                  v-for="(item, index) in codeValueList"
                  :key="index"
                  :label="item.key + '(' + item.valueStr + ')'"
                  :value="item.key + '(' + item.valueStr + ')'"
                >
                  <span style="float: left">{{ item.key }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{
                    item.valueStr
                  }}</span>
                </el-option>
              </el-select>
            </el-form-item>

            <el-table
              border
              stripe
              :data="form.assessData"
              tooltip-effect="light"
              size="small"
              style="width: 100%"
            >
              <el-table-column
                prop="assessName"
                label="评估要求"
                align="center"
                width="100px"
              />
              <el-table-column prop="rule" label="检测规则" align="center">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'assessData.' + scope.$index + '.rule'"
                    :rules="formRules.rule"
                  >
                    <el-input
                      class="noborder-area"
                      type="textarea"
                      :autosize="{ minRows: 2, maxRows: 3 }"
                      maxlength="512"
                      placeholder="请填写检测规则"
                      v-model="scope.row.rule"
                    />
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column prop="rulememo" label="描述" align="center">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'assessData.' + scope.$index + '.rulememo'"
                    :rules="formRules.rulememo"
                  >
                    <el-input
                      class="noborder-area"
                      type="textarea"
                      maxlength="512"
                      :autosize="{ minRows: 2, maxRows: 3 }"
                      placeholder="请填写规则描述"
                      v-model="scope.row.rulememo"
                    ></el-input>
                  </el-form-item>
                </template>
              </el-table-column>
            </el-table>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button
              class="footer-btn-submit"
              :disabled="saveDisabled"
              type="primary"
              @click="submit('ruleLabForm')"
              >保 存</el-button
            >
          </div>
        </el-dialog>
      </div>
    </div>
  </el-card>
</template>

<script>
import { Edit as ElIconEdit, Delete as ElIconDelete } from '@element-plus/icons'
import simpleToolTip from '@/components/commons/tooltip'
import SearchInp from '@/components/SearchInp'
import BaseUrl from '@/utils/baseUrl'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import XLSX from 'xlsx'

import {
  regularInfoList,
  addOrModifyRegular,
  deleteRegular,
  getSemantemeName,
  regularNameList,
  getCodeValueList,
  getFieldIDList,
  checkRegularName,
  updateRelateTask,
} from '@/api/rule'

export default {
  components: {
    SearchInp: SearchInp,
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    'simple-tooltip': simpleToolTip,
    ElIconEdit,
    ElIconDelete,
  },
  name: 'detectionRuleManagement',
  props: ['refresh'],
  data() {
    var checkCodeValueTableDisable = (rule, value, callback) => {
      let checkResult
      if (value == '-' || value == '' || value == null || value == undefined) {
        checkResult = false
        if (
          this.form.assessData[0].rule == '-' ||
          this.form.assessData[0].rule == '' ||
          this.form.assessData[0].rule == null ||
          this.form.assessData[0].rule == undefined
        ) {
          if (
            this.form.assessData[1].rule == '-' ||
            this.form.assessData[1].rule == '' ||
            this.form.assessData[1].rule == null ||
            this.form.assessData[1].rule == undefined
          ) {
            if (
              this.form.assessData[2].rule == '-' ||
              this.form.assessData[2].rule == '' ||
              this.form.assessData[2].rule == null ||
              this.form.assessData[2].rule == undefined
            ) {
              checkResult = true
            }
          }
        }
        if (checkResult) {
          callback(new Error('关联码表元素ID和有效性设置二选一'))
          return
        }
      } else {
        checkResult = true
        if (
          this.form.assessData[0].rule == '-' ||
          this.form.assessData[0].rule == '' ||
          this.form.assessData[0].rule == null ||
          this.form.assessData[0].rule == undefined
        ) {
          if (
            this.form.assessData[1].rule == '-' ||
            this.form.assessData[1].rule == '' ||
            this.form.assessData[1].rule == null ||
            this.form.assessData[1].rule == undefined
          ) {
            if (
              this.form.assessData[2].rule == '-' ||
              this.form.assessData[2].rule == '' ||
              this.form.assessData[2].rule == null ||
              this.form.assessData[2].rule == undefined
            ) {
              checkResult = false
            }
          }
        }
        if (checkResult) {
          callback(new Error('关联码表元素ID和有效性设置二选一'))
          return
        }
      }
      callback()
    }
    return {
      currentRegularName: '',
      saveDisabled: false,
      notice: false,
      currentInputVal: '',
      filterCondition: {
        filterLinked: '0,1',
      },
      formLabelWidth: '110px',
      labelPosition: '',
      form: {
        codeValueTable: '',
        regularName: '',
        wordName: '',
        sameId: '',
        assessData: [],
      },
      codeValueList: [],
      assessData: [],
      loading: false,
      loading1: false,
      loading2: false,
      deleteVis: false,
      editData: {},
      dialogFormVisible: false,
      title: '',
      regularListData: [],
      multipleSelection: [], //选中的数据
      formRules: {
        regularName: [
          { required: true, message: '请输入规则名', trigger: 'blur' },
        ],
        wordName: [
          { required: true, message: '请选择中文语义名称', trigger: 'change' },
        ],
        rule: [{ required: false, message: '请输入检测规则', trigger: 'blur' }],
        rulememo: [
          { required: false, message: '请输入规则描述', trigger: 'blur' },
        ],
        codeValueTable: [
          {
            required: false,
            validator: checkCodeValueTableDisable,
            trigger: 'blur',
          },
        ],
      },
      currentPage: 1,
      pageSize: 20,
      totalCount: 0,
      inputVal: '', //搜索内容
      semanticsNameCHList: [], //语义名称内容
      fieldNameIDList: [],
      searchList: [],
      tableData: [
        { index: '0', nickName: '沙滩搁浅我们的旧时光', name: '小明' },
        { index: '1', nickName: '女人天生高贵', name: '小红' },
        { index: '2', nickName: '海是彩色的灰尘', name: '小兰' },
      ],
      regularForm: {
        fileType: '.xls',
      },
      sortTableDict: {
        column: '',
        order: '',
      },
      // sameIdFilter: "",
      uploadAction: BaseUrl.regularImportUrl,
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 80 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 260 + 'px'
    },
    dialogHeight: function () {
      return window.innerHeight - 190 + 'px'
    },
  },
  mounted() {
    if (this.$route.query.filterLinked) {
      this.filterCondition.filterLinked = this.$route.query.filterLinked
    }
    let fieldID, jumpType
    if (
      (fieldID = this.$route.query.fieldId) &&
      (jumpType = this.$route.query.jumpType) &&
      jumpType == 'metadata'
    ) {
      this.currentInputVal = fieldID
      this.search(fieldID)
    } else if (this.$route.query.regularName) {
      this.search(this.$route.query.regularName)
    } else {
      this.search('')
    }
    // this.getSemanticsNameAdvice();
    this.initAssessData()
    // sessionStorage.clear();
  },
  watch: {
    'form.regularName': {
      handler(nv, ov) {
        this.notice = false
        let _this = this
        checkRegularName({ regularName: nv })
          .then((response) => {
            if (_this.title == '修改') {
              //如果是修改的话，要对一下名称
              if (nv == this.currentRegularName) {
                _this.notice = false
                _this.saveDisabled = false
              } else {
                _this.notice = response.data
                _this.saveDisabled = response.data
              }
            } else {
              _this.notice = response.data
              _this.saveDisabled = response.data
            }
          })
          .catch(() => {})
      },
      deep: true,
    },
  },
  methods: {
    sortChangeTable(data) {
      console.log(data)
      //点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sortTableDict.column = column
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.column = ''
        this.sortTableDict.order = ''
      }
      this.search(this.currentInputVal)
    },
    fileUploadSuccess(response) {
      let _this = this
      let list = response.data
      if (list.length == 0) {
      } else {
        require.ensure([], () => {
          const {
            export_json_to_excel,
            // } = require("../../../plugins/Export2Excel");
          } = require('@/plugins/Export2Excel')
          const tHeader = [
            '规则名',
            '中文语义名称',
            '格式有效性',
            '格式有效性说明',
            '值域有效性',
            '值域有效性说明',
            '逻辑有效性',
            '逻辑有效性说明',
            '码值表',
            '备注',
          ]
          const filterVal = [
            'regularName',
            'wordName',
            'formatValidity',
            'formatValidityMemo',
            'rangeValidity',
            'rangeValidityMemo',
            'logicValidity',
            'logicValidityMemo',
            'codeValueTable',
            'memo',
          ]
          const data = _this.formatJson(filterVal, list)
          export_json_to_excel(tHeader, data, '导入失败的数据')
        })
      }

      this.search(this.currentInputVal)
    },

    formatJson(filterVal, jsonData) {
      return jsonData.map((v) => filterVal.map((j) => v[j]))
    },
    filterTaskTypeChange(filters) {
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
      if (Array.isArray(filters.wordName)) {
        this.sameIdFilter = filters.wordName.join(',')
      }
      // if (row === "wordName") {
      //   this.sameIdFilter = val;
      // }
      this.search(this.currentInputVal)
    },
    transformArrayToStr(array) {
      //将数据转换成字符串，中间用逗号隔开
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    dataNameSuggestions(queryString, cb) {
      let params = {
        currentValue: queryString,
        limit: '100',
      }
      regularNameList(params).then((response) => {
        cb(response.data)
      })
    },
    semanticsNameCHChange(value) {
      this.form.sameId = value
      if (value) {
        if (this.form.regularName == '') {
          this.semanticsNameCHList.forEach((element) => {
            if (element.sameid == value) {
              this.form.regularName = element.wordname
              this.form.wordName = element.wordname
            }
          })
          this.$nextTick(() => {
            this.$refs.ruleLabForm.clearValidate('regularName')
          })
        }
      }
    },
    getSemanticsNameAdvice() {
      getSemantemeName()
        .then((response) => {
          let clusterNames = response.data
          let clusterNameFilterdata = []
          if (clusterNames && clusterNames.length > 0) {
            for (let val of clusterNames.values()) {
              if (val) {
                let dataMap = {}
                dataMap['text'] = val.wordname
                dataMap['value'] = val.sameid
                clusterNameFilterdata.push(dataMap)
              }
            }
          }
          this.semanticsNameAdvice = clusterNameFilterdata
        })
        .catch((error) => {})
    },
    remoteMethodCH(query) {
      let _this = this
      _this.loading1 = true
      let params = {
        searchValue: query,
      }
      getSemantemeName(params)
        .then((response) => {
          _this.loading1 = false
          _this.semanticsNameCHList = response.data
        })
        .catch(() => {
          _this.loading1 = false
        })
    },

    remoteMethodCode(value) {
      //获取元素码值ID
      let _this = this
      _this.loading2 = true
      var sameId = ''
      if (_this.form.sameId) {
        sameId = _this.form.sameId
      }
      let params = {
        sameId: sameId,
        searchValue: value,
      }
      getCodeValueList(params)
        .then((response) => {
          _this.loading2 = false
          _this.codeValueList = [...response.data]
        })
        .catch((error) => {
          _this.loading2 = false
        })
    },
    openExportDialog() {
      var ids = this.multipleSelection
        .map((item) => item.ruleConfigId)
        .join(',')
      window.location.href =
        BaseUrl.regularExportUrl +
        '?fileType=.xls&searchValue=' +
        this.currentInputVal +
        '&ids=' +
        ids
    },
    initAssessData() {
      this.assessData = [
        {
          assessName: '格式有效性',
          rule: '',
          rulememo: '',
        },
        {
          assessName: '值域有效性',
          rule: '',
          rulememo: '',
        },
        {
          assessName: '逻辑有效性',
          rule: '',
          rulememo: '',
        },
      ]
      this.$set(this.form, 'assessData', this.assessData)
    },
    addRulelab() {
      this.editData = {}
      this.form = {
        codeValueTable: '',
        regularName: '',
        fieldNameZH: '',
        fieldID: '',
        memo: '',
        id: '',
        assessData: [],
      }
      this.initAssessData()
      if (!this.title == '') {
        this.$refs.ruleLabForm.resetFields()
      }
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs.ruleLabForm.clearValidate('wordName')
      })
      this.title = '新增'
    },
    handleOneRowEdit(rowData) {
      this.dialogFormVisible = true
      this.$nextTick(() => {
        this.$refs.ruleLabForm.clearValidate('wordName')
      })
      this.title = '修改'
      this.modelType = '2'
      this.form = rowData
      this.currentRegularName = rowData.regularName
      let tabledata = [
        {
          assessName: '格式有效性',
          rule: rowData.formatValidity,
          rulememo: rowData.formatValidityMemo,
        },
        {
          assessName: '值域有效性',
          rule: rowData.rangeValidity,
          rulememo: rowData.rangeValidityMemo,
        },
        {
          assessName: '逻辑有效性',
          rule: rowData.logicValidity,
          rulememo: rowData.logicValidityMemo,
        },
      ]
      this.$set(this.form, 'assessData', tabledata)
    },
    submit(formName) {
      let _this = this
      _this.$refs[formName].validate((valid) => {
        if (valid) {
          _this.form.formatValidity = _this.form.assessData[0].rule
          _this.form.rangeValidity = _this.form.assessData[1].rule
          _this.form.logicValidity = _this.form.assessData[2].rule

          _this.form.formatValidityMemo = _this.form.assessData[0].rulememo
          _this.form.rangeValidityMemo = _this.form.assessData[1].rulememo
          _this.form.logicValidityMemo = _this.form.assessData[2].rulememo
          let params = { ..._this.form, fieldNameZH: _this.form.fieldNameZH }
          return new Promise((resolve, reject) => {
            addOrModifyRegular(params)
              .then((response) => {
                _this.$refs[formName].resetFields()
                _this.search(_this.currentInputVal)
                if (_this.title == '修改') {
                  //如果是修改则需要将修改的内容应用于相关的任务
                  this.$confirm('将修改信息应用于全部的表?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning',
                  })
                    .then(() => {
                      _this.updateRelateTask(params) //更改全部关联的任务
                      _this.$message.success('操作成功')
                    })
                    .catch(() => {
                      _this.$message.success('已取消应用')
                      _this.$message.success('操作成功')
                    })
                }
                _this.dialogFormVisible = false
                this.title = ''
                this.currentRegularName = ''
              })
              .catch((error) => {
                _this.dialogFormVisible = false
                reject(error)
              })
          })
        }
      })
    },
    updateRelateTask(form) {
      updateRelateTask(form).then((response) => {
        this.$message.success('修改成功!')
      })
    },
    deleteOneRowHandle(rowData) {
      this.$confirm('是否确定删除这条内容?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let _this = this
          _this.deleteVis = false
          _this.loading = true
          let ids = rowData.ruleConfigId
          deleteRegular(ids)
            .then((response) => {
              _this.loading = false
              _this.$message({
                message: '删除成功',
                type: 'success',
              })
              _this.search(_this.currentInputVal)
            })
            .catch((error) => {
              _this.loading = false
            })
        })
        .catch(() => {
          this.$message.success('已取删除')
        })
    },
    /**/
    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.manageDelete()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },

    /*删除*/
    manageDelete() {
      let _this = this
      _this.deleteVis = false
      _this.loading = true
      let ids = _this.multipleSelection
        .map((item) => item.ruleConfigId)
        .join(',')
      deleteRegular(ids)
        .then(() => {
          _this.loading = false
          _this.$message.success('删除成功')
          _this.search(this.currentInputVal)
        })
        .catch((error) => {
          _this.loading = false
          reject(error)
        })
    },
    // 获取当前table内容
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    /*关联任务*/
    linkTask(row) {
      sessionStorage.setItem('ruleConfigID', row.ruleConfigId)
      this.$router.push({
        name: 'reportTaskManage',
      })
    },
    /*分页*/
    handleSizeChange(val) {
      this.pageSize = val
      this.search(this.currentInputVal)
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.search(this.currentInputVal)
    },
    search(inputVal) {
      this.currentInputVal = inputVal
      let params = {
          currentPage: this.currentPage,
          pageSize: this.pageSize,
          value: inputVal,
          sortName: this.sortTableDict.column, //排序字段
          sortOrder: this.sortTableDict.order, //正倒序
          sameIdFilter: this.sameIdFilter,
          filterLinked: this.filterCondition.filterLinked,
        },
        _this = this
      _this.loading = true
      return new Promise((resolve, reject) => {
        regularInfoList(params)
          .then((response) => {
            _this.regularListData = [...response.data.list]
            _this.totalCount = response.data.total
            _this.currentPage = _this.currentPage

            _this.loading = false
            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
    closeDialog(formName) {
      this.$refs[formName].resetFields()
      this.dialogFormVisible = false
      this.initAssessData()
      this.search(this.currentInputVal)
      this.title = ''
      this.currentRegularName = ''
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cardClass {
  margin: 15px 0px;
  border: 0;
  border-radius: 0;
}

.content {
  height: 100%;
  background-color: #fff;
  box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.2);
  .cont-menu-rule {
    width: 100%;
    display: flex;
    justify-content: space-between;
    .btn-group {
      border-radius: 2px;
      border: 1px solid $mainColor;
    }
  }
  .cont-table {
    height: calc(100% - 70px);
    margin-top: 10px;
    .table-detail {
      height: calc(100% - 60px);
      .cell-style {
        display: inline-block;
        max-height: 25px;
        overflow-y: auto;
        overflow-x: hidden;
      }
      .relevancy {
        cursor: pointer;
        &:hover {
          color: $mainColor;
        }
      }
    }
    .notice {
      background: #000;
      opacity: 0.3;
    }
  }
}
</style>

<style lang="scss">
.noborder-area {
  .el-textarea__inner {
    border: none;
  }
}
.cont-table .el-table div.cell {
  line-height: 18px;
}
.el-card__body {
  padding: 0;
}
.el-tooltip__popper {
  max-width: 500px;
  line-height: 18px;
}

.tips-div {
  border: 1px solid #dcdfe6;
  padding: 5px;
  border-radius: 4px;
}
</style>

<style>
.rule-config-page-box.cardClass {
  padding: 0;
  margin: 15px 0px 0 0;
}
</style>
