<template>
  <div style="margin-top: 10px">
    <el-row class="completeness">
      <label
        class="el-form-item__label"
        style="margin-left: 0px; font-size: 14px; color: #303133; float: none"
      >
        <span style="font-size: 20px">●</span>
        字段有效性预览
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
        ref="tableAvai"
        size="mini"
        v-loading="loadingavai"
        tooltip-effect="light"
        :data="fieldListtableData"
        border
        class="my-table resize-table table-detail"
        @cell-click="selectAttributeCompletion"
      >
        <el-table-column
          align="center"
          prop="seq"
          label="序号"
        ></el-table-column>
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
          prop="fieldId"
          label="数据元内部标识符"
          min-width="150"
          show-overflow-tooltip
        />
        <el-table-column align="center" width="130px" prop="primaryKey">
          <template slot="header" slot-scope="scope">主键唯一性</template>
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.primaryKey" />
          </template>
        </el-table-column>

        <el-table-column align="center" width="150px" prop="fieldUniqueness">
          <template slot="header" slot-scope="scope">
            <el-checkbox
              v-model="fieldUniquenessSelectAll"
              @change="selectAllFieldUniqueness"
            />
            数据唯一性检测
          </template>
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.fieldUniqueness" />
          </template>
        </el-table-column>

        <el-table-column
          align="center"
          width="130px"
          prop="attributeCompletion"
        >
          <template slot="header" slot-scope="scope">
            <el-checkbox
              v-model="attributeCompletionSelectAll"
              @change="selectAllCompletion"
            />
            属性完整性
          </template>
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.attributeCompletion" />
          </template>
        </el-table-column>
        <el-table-column
          align="center"
          prop="regularName"
          label="元素检测规则"
          width="200px"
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

        <!-- 各个格式 -->
        <el-table-column
          prop="formatValidity"
          align="center"
          min-width="120"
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
                style="
                  overflow: hidden;
                  white-space: nowrap;
                  width: 100%;
                  display: inline-block;
                  text-overflow: ellipsis;
                "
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
          show-overflow-tooltip
          align="center"
          min-width="120"
          label="值域有效性"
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
                style="
                  overflow: hidden;
                  white-space: nowrap;
                  width: 100%;
                  display: inline-block;
                  text-overflow: ellipsis;
                "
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
          show-overflow-tooltip
          align="center"
          min-width="120"
          label="逻辑有效性"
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
                style="
                  overflow: hidden;
                  white-space: nowrap;
                  width: 100%;
                  display: inline-block;
                  text-overflow: ellipsis;
                "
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
          align="center"
          width="150px"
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
                          <span>{{scope.row.codeValueTable}}</span>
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
    </el-row>
  </div>
</template>

<script>
import { regularNameList } from '@/api/config'
import {
  regularInfoList,
  regularNameByFieldInfo,
  getRegularInfoByName,
  getCodeValueList,
} from '@/api/rule'
import simpleToolTip from '@/components/commons/tooltip'
import SimpleSearch from '@/components/commons/simplesearch'
export default {
  name: 'validityConfig',
  props: {
    tableInfo: {
      type: Object,
      default: () => {
        return {
          fieldList: [],
        }
      },
      required: true,
    },
  },
  data() {
    return {
      loadingCodeValue: false,
      // primaryKeySelectAll:false,
      fieldList: this.tableInfo.fieldList,
      fieldUniquenessSelectAll: false,
      attributeCompletionSelectAll: false,
      primaryKey: '',
      ruleConfigId: '',
      //-------------------------接口--------------------------
      configList: [], //引用配置列表
      fieldNameList: [], //主键唯一列表
      regexList: [], // 有效性 检测规则名
      //---------------------------------------------------

      editData: {}, //关系完整性  要修改的对象
      idsComp: '', //关系完整性  所有的id集合，用于请求列表

      idkeyComp: 'id', //完整性 关键id  唯一
      idkeyAvai: 'seq', //完整性 关键id  唯一
      tableDataAvaiTemp: [],
      codeValueList: [],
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
      loadingRule: false,
      loadingsel: false,
      loadingavai: false,

      multSelection: [],
      multSelComp: [],
      multSelAvai: [],
      multSelAllComp: [], //所有选中的数据包含跨页数据
      multSelAllAvai: [], //所有选中的数据包含跨页数据
      checked: false,
      fieldListtableData: [], //前端分页完后的数据
      fieldFilterList: [],
    }
  },
  components: {
    'simple-tooltip': simpleToolTip,
    SimpleSearch,
  },
  mounted() {},
  watch: {},
  computed: {
    overflowHandle: function () {
      return window.innerHeight - 540 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 540 + 'px'
    },
  },
  methods: {
    fieldsSuggestion(queryString, cb) {
      let resultList = []
      if (queryString == '' || this.fieldList.length == 0) {
        cb(resultList)
      }
      this.fieldList.forEach((item, i) => {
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
      console.log(this.fieldFilterList)
    },
    rePagination(array) {
      this.pageAvai.currentPage = 1
      this.fieldListtableData = array.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      this.pageAvai.totalCount = array.length
    },
    codeValueClear() {
      this.$forceUpdate()
    },
    codeValueSuggestion(query) {
      this.loadingCodeValue = true
      let params = {
          sameId: '',
          searchValue: query,
        },
        _this = this

      return new Promise((resolve, reject) => {
        getCodeValueList(params)
          .then((response) => {
            _this.codeValueList = response.data
            _this.loadingCodeValue = false
          })
          .catch((error) => {
            _this.loadingCodeValue = false
            reject(error)
          })
      })
    },
    backFill(primaryKeyItem, dataAvailable) {
      this.fieldList = dataAvailable
      this.pageAvai.currentPage = 1
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      this.pageAvai.totalCount = this.fieldList.length
    },
    getParam(form) {
      form.fieldInfo = this.fieldList
    },
    clear() {
      //清空各个内容
      // this.primaryKey="";
      this.fieldList = []
      this.fieldListtableData = []
      this.attributeCompletionSelectAll = false
      this.fieldUniquenessSelectAll = false
    },
    selectAllCompletion() {
      this.fieldList.forEach((e) => {
        this.$set(e, 'attributeCompletion', this.attributeCompletionSelectAll)
      })
      this.$forceUpdate()
    },
    selectAllFieldUniqueness() {
      this.fieldList.forEach((e) => {
        this.$set(e, 'fieldUniqueness', this.fieldUniquenessSelectAll)
      })
      this.$forceUpdate()
    },
    forceUpdate(tableInfo, primaryKey) {
      //当主页面的数据发生变化时，需要进行页面的刷新
      this.tableInfo = tableInfo
      this.fieldList = tableInfo.fieldList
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
      if (column.property == 'fieldUniqueness') {
        //数据唯一性
        element.fieldUniqueness = element.fieldUniqueness
          ? !element.fieldUniqueness
          : true
      }
      if (column.property == 'attributeCompletion') {
        //属性完整性
        element.attributeCompletion = element.attributeCompletion
          ? !element.attributeCompletion
          : true
      }
      if (column.property == 'primaryKey') {
        //主键唯一性
        //true->false
        if (element.primaryKey) {
          element.primaryKey = false
        } else {
          //false->true
          this.fieldList.forEach((e) => {
            if (e != row) {
              e.primaryKey = false
            }
          })
          element.primaryKey = true
        }
      }
      this.$set(this.fieldList, element.seq - 1, element)
      this.$forceUpdate()
    },
    pagingFieldList(rawFieldList) {
      //将分页后的内容展示
      // this.tableDataAvai=rawFieldList;
      let index = 1
      rawFieldList.forEach((v) => {
        v.seq = index++
      })
      this.tableDataTempAvai = rawFieldList
      this.getAvailableData()
    },
    /*有效性 规则名*/
    handleRegex(query, row) {
      this.loadingRule = true
      let params = {
          currentValue: query,
          fieldNameEN: row.fieldNameEN,
          fieldID: '',
        },
        _this = this
      return new Promise((resolve, reject) => {
        regularNameByFieldInfo(params)
          .then((response) => {
            _this.regexList = response.data
            _this.loadingRule = false
          })
          .catch((error) => {
            _this.loadingRule = false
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
      //this.getAvailableData()
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
    },
    handleCurrentChangeAvai(val) {
      this.pageAvai.currentPage = val
      this.fieldListtableData = this.fieldList.slice(
        (this.pageAvai.currentPage - 1) * this.pageAvai.pageSize,
        this.pageAvai.currentPage * this.pageAvai.pageSize
      )
      //this.getAvailableData()
    },

    /*已选 完整性table的数据*/
    handleSelectionChange(val) {
      this.multSelComp = val
      this.changePageCoreRecordData('Comp')
    },

    /*有效性list 检测规则名*/
    ruleName(row) {
      if (row.regularName != '') {
        this.getRegularInfoList(row)
      } else {
        row.formatValidity = ''
        row.formatValidityMemo = ''
        row.logicValidity = ''
        row.logicValidityMemo = ''
        row.rangeValidity = ''
        row.rangeValidityMemo = ''
        row.codeValueTable = ''
        row.ruleConfigId = ''
        row.fieldID = ''
      }
    },
    getRegularInfoList(row) {
      let _this = this

      //let param = {
      //  value: row.regularName ? row.regularName :"",
      //}
      return new Promise((resolve, reject) => {
        getRegularInfoByName({ regularName: row.regularName }).then(
          (response) => {
            row.codeValueTable = response.data.codeValueTable
            row.formatValidity = response.data.formatValidity
            row.formatValidityMemo = response.data.formatValidityMemo
            row.logicValidity = response.data.logicValidity
            row.logicValidityMemo = response.data.logicValidityMemo
            row.rangeValidity = response.data.rangeValidity
            row.rangeValidityMemo = response.data.rangeValidityMemo
            row.ruleConfigId = response.data.ruleConfigId
            _this.$set(_this.fieldList, row.seq - 1, row)
          }
        )
      })
    },
    SJXTitleClass({ row, column, rowIndex, columnIndex }) {
      //数据项检测表头样式
      return 'SJXTitleClass'
    },
    SJXCellClass({ row, column, rowIndex, columnIndex }) {
      //数据项检测--单元格样式
      return 'SJXCellClass'
    },
  },
}
</script>

<style lang="scss">
.note-size {
  font-size: 16px;
}
.table-detail {
  border: solid 1px rgba(208, 211, 217, 0.5);
  height: calc(100% - 60px);
  width: 100%;
}
.cell-style {
  display: inline-block;
  max-height: 25px;
  overflow-y: auto;
  overflow-x: hidden;
}
.SJXTitleClass {
  border-right: 0px solid #d0d3d9 !important;
}
.SJXCellClass {
  border-right: 0px solid #d0d3d9 !important;
}
.el-card__body {
  padding-bottom: 0;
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
