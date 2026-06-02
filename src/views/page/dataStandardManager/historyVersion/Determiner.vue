<template>
  <div class="determiner-div">
    <div class="stucture-search mb-m">
      <div style="width: 80px; display: inline-block">
        <span class="lineWidthSpan">小版本:</span>
      </div>
      <div class="date-div">
        <el-date-picker
          :shortcuts="pickerOptions && pickerOptions.shortcuts"
          :disabled-date="pickerOptions && pickerOptions.disabledDate"
          :cell-class-name="pickerOptions && pickerOptions.cellClassName"
          v-model="searchTime"
          size="small"
          style="width: 370px; margin-right: 10px"
          type="daterange"
          align="right"
          unlink-panels
          range-separator="至"
          start-placeholder="起始日期"
          end-placeholder="截止日期"
          @change="dateChanged"
        ></el-date-picker>
      </div>
      <simple-search
        ref="simpleSearch"
        isSingleBtn
        @suggestions="determinerSuggestions"
        placehodlerContent="请输入限定词关键字"
        @search="search"
        @handleEnterKey="search"
        :disabled="disabledQuery"
      ></simple-search>
    </div>

    <!--限定词表格-->
    <div class="table-div">
      <baseTable
        :frontPagination="true"
        ref="myTable"
        border
        style="width: 100%"
        :columns="columns"
        :data="tableDataList"
        :pager="pager"
        :loading="loading"
        @rowClick="rowClick"
        @handleSelectionChange="handleSelectionChange"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @filterChange="filterChange"
        @sortChangeTable="sortChangeTable"
        @textClickHandle="textClickHandle"
        :disabled-query="disabledQuery"
      >
        <el-table-column
          slot="special_oper"
          fixed="right"
          align="center"
          label="操作"
          min-width="90"
        >
          <template slot-scope="scope">
            <div class="blue-box">
              <span
                title="查看"
                class="pointer-box"
                @click="dialogShowChange(scope.row)"
              >
                <i
                  :class="[
                    'el-icon-view',
                    'operation-icon',
                    'my-icon',
                    {
                      'cursor-pointer': !disabledQuery,
                      'cursor-not-allow': disabledQuery,
                    },
                  ]"
                  title="查看限定词信息"
                  style="font-size: 16px"
                />
              </span>
            </div>
          </template>
        </el-table-column>
      </baseTable>
    </div>

    <!--限定词对话框-->
    <div class="my-dialog">
      <el-dialog
        :title="fieldDeterminerTitle"
        :visible.sync="fieldDeterminerDialogVisible"
        :close-on-click-modal="false"
        width="800px"
        @close="closeDeterminerDialog"
      >
        <div
          :style="{
            maxHeight: scrollerHeight,
            overflowY: 'auto',
            padding: '20px 15px 0 15px',
          }"
          ref="dialogDiv"
        >
          <el-form
            :model="determinerForm"
            :rules="determinerRules"
            ref="determinerForm"
            size="small"
            class="dialog-form"
            label-width="120px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="中文名称：" prop="dchinseName">
                  <el-input
                    disabled
                    v-model="determinerForm.dchinseName"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="标识符：" prop="dname">
                  <el-input
                    disabled
                    v-model="determinerForm.dname"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="内部标识符：" prop="determinerId">
                  <el-input
                    disabled
                    v-model="determinerForm.determinerId"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="提交机构：" prop="regOrg">
                  <el-input
                    disabled
                    v-model="determinerForm.regOrg"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="提交日期：" prop="onDate">
                  <el-input
                    disabled
                    v-model="determinerForm.onDate"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="制作厂商：" prop="facturer">
                  <el-input
                    disabled
                    v-model="determinerForm.facturer"
                    clearable
                    value-key="facturer"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="修订人：" prop="author">
                  <el-input
                    disabled
                    v-model="determinerForm.author"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="发布日期：" prop="onDate">
                  <el-input
                    disabled
                    v-model="determinerForm.onDate"
                    clearable
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="部标标准：" prop="determinerTypeNum">
                  <el-radio-group
                    v-model="determinerForm.determinerTypeNum"
                    disabled
                  >
                    <el-radio :label="1">是</el-radio>
                    <el-radio :label="0">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="限定词描述：" prop="memo">
                  <el-input
                    type="textarea"
                    v-model="determinerForm.memo"
                    disabled
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import baseTable from '@/components/baseTable/index'
import SearchInput from '@/components/SearchInp'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import {
  getDeterminerTableData,
  getHistoryVersionFilterObject,
  getOldDeterminer,
} from '@/api/dataStandardManager/historyVersionInfo'
export default {
  name: 'Determiner',
  components: {
    baseTable: baseTable,
    SearchInput,
    SimpleSearch,
  },
  data() {
    return {
      fieldDeterminerTitle: '查看限定词',
      fieldDeterminerDialogVisible: false,
      determinerForm: {
        dchinseName: '',
        dname: '',
        determinerId: '',
        versions: '',
        regOrg: '',
        onDate: '',
        facturer: '',
        author: '',
        determinerTypeNum: 1,
        memo: '',
      },
      determinerRules: {
        dchinseName: [
          { required: true, message: '请输入中文名称', trigger: 'blur' },
        ],
        dname: [
          {
            required: true,
            message: '请输入中文名称,回填标识符',
            trigger: 'blur',
          },
        ],
        determinerId: [
          { required: true, message: '请输入内部标识符', trigger: 'blur' },
        ],
        versions: [
          { required: true, message: '请输入版本号', trigger: 'blur' },
        ],
        regOrg: [
          { required: true, message: '请输入提交机构', trigger: 'blur' },
        ],
        facturer: [
          { required: true, message: '请输入制作厂商', trigger: 'blur' },
        ],
        determinerTypeNum: [
          { required: true, message: '请选择部标标准', trigger: 'change' },
        ],
        author: [{ required: true, message: '请输入修订人', trigger: 'blur' }],
      },
      // 限定词数据列
      columns: [
        {
          show: true,
          prop: 'dchineseName',
          label: '限定词名称',
          sortable: 'custom',
          minWidth: '120',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'version',
          label: '小版本号',
          sortable: 'custom',
          minWidth: '100',
          align: 'left',
        },
        {
          show: true,
          prop: 'versions',
          label: '大版本号',
          sortable: 'custom',
          columnKey: 'versions',
          minWidth: '100',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'updateTime',
          label: '修订时间',
          sortable: 'custom',
          minWidth: '130',
          align: 'left',
        },
        {
          show: true,
          prop: 'author',
          label: '修订人',
          sortable: 'custom',
          columnKey: 'author',
          minWidth: '100',
          filters: [],
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '修订内容',
          minWidth: '180',
          align: 'left',
        },
      ],
      // 表格分页
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [1, 15, 20, 30],
        total: 0,
      },
      loading: false,
      tableDataList: [], // 表格数据列表
      placeholder: '请输入限定词名称',
      // 日期控件
      pickerOptions: {
        shortcuts: [
          {
            text: '一周内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 7)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '一月内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 30)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '半年内',
            onClick(picker) {
              const start = new Date()
              const end = new Date()
              start.setTime(end.getTime() - 3600 * 1000 * 24 * 180)
              end.setTime(end.getTime())
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
      searchTime: '', // 数据最后更新时间
      searchTimeBegin: '', // 数据最后更新时间起始值
      searchTimeEnd: '', // 数据最后更新时间结束值
      searchText: '',
      versionsList: [], // 大版本号的筛选
      authorList: [], // 修订人的筛选
    }
  },
  created() {},
  mounted() {
    this.initPage()
  },
  methods: {
    initPage() {
      this.initData()
    },
    initData() {
      this.initParm()
      this.getAllSourceTableData()
      this.getHistoryVersionFilterObject()
    },
    //查看按钮
    dialogShowChange(row) {
      if (this.disabledQuery) {
        return
      }
      this.fieldDeterminerDialogVisible = true
      this.fieldDeterminerTitle = '查看限定词'
      this.getTableInfo(row)
    },
    // 初始化参数值、
    initParm() {
      // this.storgaeSizeBegin = undefined;
      // this.storgaeSizeEnd = undefined;
    },
    // 初始化表格数据-数据信息
    getAllSourceTableData() {
      this.loading = true
      let param = {
        searchText: this.searchText,
        startTimeText: this.searchTimeBegin,
        endTimeText: this.searchTimeEnd,
        // 大版本号的 filter列表
        versionsList: this.versionsList,
        // 修订人的 filter列表
        authorList: this.authorList,
        sort: this.sortName,
        sortOrder: this.sortBy,
      }
      getDeterminerTableData(param)
        .then((response) => {
          this.loading = false
          this.pager.total = response.data.length
          this.tableDataList = response.data || []
        })
        .catch((error) => {
          this.loading = false
        })
    },
    // 获取过滤项
    getHistoryVersionFilterObject() {
      let param = {
        table: 'determinerField',
      }
      getHistoryVersionFilterObject(param)
        .then((response) => {
          this.columns.forEach((element) => {
            if (element.columnKey) {
              if (element.columnKey == 'versions') {
                element.filters = response.data && response.data.versionsList
              } else if (element.columnKey == 'author') {
                element.filters = response.data && response.data.authorList
              }
            }
          })
        })
        .catch((error) => {})
    },
    // 表格过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 大版本列表
      if (row === 'versions') {
        this.versionsList = filters.versions
      }
      // 修订人列表
      else if (row === 'author') {
        this.authorList = filters.author
      }
      this.getAllSourceTableData()
    },
    // 点击的排序的字段
    sortChangeTable(result) {
      let column = result.prop
      let order = result.order
      this.sortName = column
      this.sortBy = order
      this.getAllSourceTableData()
    },
    // 点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.pager.pageNo = val
      // this.getAllSourceTableData();
    },
    // 每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pager.limit = size
      // this.getAllSourceTableData();
    },
    // 改变后的日期
    dateChanged() {
      // 小版本号日期
      if (
        this.searchTime === null ||
        this.searchTime[0] === '' ||
        this.searchTime[0] == null
      ) {
        this.searchTimeBegin = ''
      } else {
        // this.searchTimeBegin = parseTime(this.searchTime[0],'{y}-{m}-{d} {h}:{i}:{s}');
        this.searchTimeBegin = parseTime(this.searchTime[0], '{y}{m}{d}')
      }
      if (
        this.searchTime === null ||
        this.searchTime[1] === '' ||
        this.searchTime[1] == null
      ) {
        this.searchTimeEnd = ''
      } else {
        // this.searchTimeEnd = parseTime(this.searchTime[1],'{y}-{m}-{d} {h}:{i}:{s}');
        this.searchTimeEnd = parseTime(this.searchTime[1], '{y}{m}{d}')
      }
    },
    messageBox() {
      this.$alert('一键更新完成', '提示', {
        confirmButtonText: '确定',
      })
    },
    // 选中
    selectAll(selection) {
      this.selectedRow = selection
    },
    rowClick(rowIndex, rowData, column) {
      if (rowIndex) {
        this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)
        return
      }
    },
    handleSelectionChange(row) {
      this.selectedRow = row
    },
    textClickHandle() {},
    // 查询
    search(inputVal) {
      this.searchText = inputVal
      this.getAllSourceTableData()
    },
    determinerSuggestions(queryString, cb) {
      let resultList = []
      if (queryString == '' || this.tableDataList.length == 0) {
        cb(resultList)
      }
      this.tableDataList.forEach((item, i) => {
        if (item.dchineseName.indexOf(queryString) != -1) {
          var temp = {
            key: item.dchineseName,
            value: item.dchineseName,
          }
          resultList.push(temp)
        }
      })
      cb(resultList)
    },
    closeDeterminerDialog() {
      this.fieldDeterminerDialogVisible = false
      this.$refs.dialogDiv.scrollTop = 0
      this.$refs['determinerForm'].resetFields()
    },
    /** 对话框内容回填 */
    getTableInfo(param) {
      getOldDeterminer(param).then((response) => {
        this.determinerForm = response.data
      })
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 301 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 245
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据标准'] || []
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  watch: {},
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.determiner-div {
  margin-top: 10px;
  .search-wrap {
    width: 270px;
    padding: 0px 0px 0px 10px;
  }
  .cont-table {
    margin-top: 10px;
  }
  .stucture-search {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    float: left;
    .search-wrap {
      padding: 0px;
    }
  }
  .lineWidthSpan {
    /*margin-bottom: 15px;*/
    margin-left: 20px;
    margin-right: 10px;
    font-size: 14px;
    float: right;
  }
  .date-div {
    display: inline-block;
  }
  .blue-box {
    .pointer-box {
      padding: 0 5px;
      cursor: pointer;
      img {
        width: 16px;
        vertical-align: middle;
      }
    }

    .operation-icon {
      padding: 0 3px;
      font-size: 18px;
      cursor: not-allowed;
      color: #ddd;
    }
  }
  .search-groups {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
