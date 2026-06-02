<template>
  <div class="dateset-base-div">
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
        placehodlerContent="请输入数据集关键字"
        @search="search"
        @handleEnterKey="search"
        :disabled="disabledQuery"
      ></simple-search>
    </div>

    <!--数据集表格-->
    <div class="table-div">
      <baseTable
        :frontPagination="true"
        ref="myTable"
        border
        style="width: 100%; overflow-y: auto"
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
              <span title="查看" @click="goToProcess(scope.row)">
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
                  title="查看数据集信息"
                  style="font-size: 16px"
                />
              </span>
            </div>
          </template>
        </el-table-column>
      </baseTable>
    </div>
  </div>
</template>

<script>
import baseTable from '@/components/baseTable/index'
import SearchInput from '@/components/SearchInp'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import {
  getDataSetTableData,
  getHistoryVersionFilterObject,
  getOldObject,
} from '@/api/dataStandardManager/historyVersionInfo'
export default {
  name: 'DataSet',
  components: {
    baseTable: baseTable,
    SearchInput,
    SimpleSearch,
  },
  data() {
    return {
      // 数据集数据列
      columns: [
        {
          show: true,
          prop: 'objectName',
          label: '数据集名称',
          sortable: 'custom',
          minWidth: '120',
          fixed: 'left',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableName',
          label: '数据集英文表名',
          sortable: 'custom',
          minWidth: '150',
          align: 'left',
        },
        {
          show: true,
          prop: 'version',
          label: '小版本号',
          sortable: 'custom',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'versions',
          label: '大版本号',
          sortable: 'custom',
          columnKey: 'versions',
          minWidth: '120',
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
      placeholder: '请输入数据集名称',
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
      searchText: '', // 搜索框输入值
      versionsList: [],
      authorList: [],

      /*跳转数据定义相关*/
      searchCode: '', // 搜索栏里的输入
      timeValue: 'updateTimeType', // 更新时间类型
      updaterFilter: [], // 最后修改人
      definitionListData: [], //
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
      this.getAllSourceTableData()
      this.getHistoryVersionFilterObject()
    },
    // 初始化表格数据-涉及应用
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
      return new Promise((resolve, reject) => {
        getDataSetTableData(param)
          .then((response) => {
            this.loading = false
            this.pager.total = response.data.length
            this.tableDataList = response.data
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.pager.pageNo = val
      console.log('点击的页数:' + val)
    },
    // 每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pager.limit = size
      console.log('每页的条数:' + size)
    },
    // 获取过滤项
    getHistoryVersionFilterObject() {
      let param = {
        table: 'object',
      }
      return new Promise((resolve, reject) => {
        getHistoryVersionFilterObject(param)
          .then((response) => {
            resolve(response)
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
          .catch((error) => {
            reject(error)
          })
      })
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
        this.searchTimeBegin = parseTime(this.searchTime[0], '{y}{m}{d}')
      }
      if (
        this.searchTime === null ||
        this.searchTime[1] === '' ||
        this.searchTime[1] == null
      ) {
        this.searchTimeEnd = ''
      } else {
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
    rowClick(rowIndex) {
      if (rowIndex) {
        this.$refs.myTable.$children[0].toggleRowSelection(rowIndex)
        return
      }
    },
    handleSelectionChange(row) {
      this.selectedRow = row
      console.log('select-group-change', row)
      console.log('row.lentth:' + this.selectedRow.length)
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
        if (item.objectName.indexOf(queryString) != -1) {
          var temp = {
            key: item.objectName,
            value: item.objectName,
          }
          resultList.push(temp)
        }
      })
      cb(resultList)
    },
    // 查看
    goToProcess(row) {
      if (this.disabledQuery) {
        return
      }
      this.searchCode = row.objectName
      this.updaterFilter.push(row.author)
      this.getOldObject(row)
      this.updaterFilter = []
    },

    /*数据集跳转相关*/
    // 查询数据
    getOldObject(row) {
      return new Promise((resolve, reject) => {
        getOldObject(row)
          .then((response) => {
            this.definitionListData = response.data.objectPojoTable
            this.goToStandard(this.definitionListData)
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 跳转数据定义
    goToStandard(row) {
      this.$router.push({
        name: 'resourceManage',
        query: {
          executeMethod: 'query',
          tableId: row.tableId,
          form: 'historyVersionInfo',
        },
      })
    },
  },
  computed: {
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

.dateset-base-div {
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
}
</style>
