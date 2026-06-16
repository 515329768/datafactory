<template>
  <div class="content">
    <div style="display: inline-block">
      <!-- <el-button @click="onExport" class="handlerButton mb-m">导出</el-button> -->
    </div>
    <div
      style="float: right; margin-right: -10px; margin-bottom: 5px"
      class="search-table"
    >
      <df-search-input
        ref="search"
        @inputVal="inputVal"
        @onsubmit="inputVal"
        placeholder="请输入表英或中文名关键字"
      ></df-search-input>
    </div>
    <df-base-table
      ref="myTable"
      :columns="columns"
      :data="tableData"
      :pager="pager"
      :loading="loading"
      :height="tableHeight"
      :frontPagination="true"
      @handleSizeChange="handleSizeChange"
      @handleCurrentChange="handleCurrentChange"
      @filterChange="filterChange"
      @sortChangeTable="sortChangeTable"
      @textClickHandle="textClickHandle"
    >
    </df-base-table>
  </div>
</template>

<script>
import SearchInput from '@/components/df-search-input'
import baseTable from '@/components/df-base-table/index'
import { impactAnalysisDownload } from '@/api/dataBloodline'
export default {
  name: 'UpAndDownTable',
  props: {
    impactTableData: {
      type: Array,
      default: () => [],
    },
    total: {
      type: Number,
      default: () => 0,
    },
    levelsFilter: {
      type: Array,
      default: () => [],
    },
    projectNameFilter: {
      type: Array,
      default: () => [],
    },
    stageFilter: {
      type: Array,
      default: () => [],
    },
    impactTableName: {
      type: String,
      default: () => '',
    },
    tableStream: {
      type: String,
      default: () => 'downstreamtable',
    },
    loading: {
      type: Boolean,
      default: () => false,
    },
  },
  components: {
    SearchInput,
    baseTable,
  },
  data() {
    return {
      columns: [
        {
          show: true,
          prop: 'recNo',
          label: '序号',
          width: '60',
          columnKey: 'recNo',
        },
        {
          show: true,
          prop: 'levels',
          label: '层级',
          width: '90',
          sortable: true,
          filters: this.levelsFilter,
          columnKey: 'levels',
        },
        {
          show: true,
          prop: 'stage',
          label: '生产阶段',
          width: '120',
          sortable: true,
          filters: this.stageFilter,
          columnKey: 'stage',
        },
        {
          show: true,
          prop: 'resType',
          label: '平台类型',
          sortable: true,
          width: '120',
        },
        {
          show: true,
          prop: 'projectName',
          label: '项目名',
          width: '130',
          sortable: true,
          filters: this.projectNameFilter,
          columnKey: 'projectName',
        },
        {
          show: true,
          prop: 'tableEn',
          label: '英文名',
          sortable: true,
          width: '250',
        },
        {
          show: true,
          prop: 'tableCh',
          label: '中文名',
        },
        {
          show: true,
          prop: 'tableId',
          label: '协议编码',
        },
      ],
      tableData: this.impactTableData,
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50],
        total: this.total,
      },
      searchVal: '',
      fliterTableData: [],
    }
  },
  methods: {
    isBlank(val) {
      if (val === undefined || val === null || val.trim() === '') {
        return true
      } else {
        return false
      }
    },
    inputVal(val) {
      let searchVal = val.trim()
      this.searchVal = searchVal
      if (searchVal !== '') {
        let tableData = []
        if (this.fliterTableData.length == 0) {
          tableData = this.impactTableData
        } else {
          tableData = this.fliterTableData
        }
        tableData = tableData.filter(
          (item) =>
            (!this.isBlank(item.tableCh) &&
              item.tableCh.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.tableEn) &&
              item.tableEn.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.tableId) &&
              item.tableId.indexOf(searchVal) > -1)
        )
        this.tableData = tableData
      } else {
        let tableData = []
        if (this.fliterTableData.length == 0) {
          tableData = this.impactTableData
        } else {
          tableData = this.fliterTableData
        }
        this.tableData = tableData
      }
      this.pager.pageNo = 1
      // this.pager.limit = 20;
      this.pager.total = this.tableData.length
    },
    impactAnalysisDownload() {
      let _this = this
      _this.exportParams = {
        tableName: _this.impactTableName, //tableName
        dataType: _this.tableStream, // 要导出的数据类型
        dataList: _this.tableData, // 导出的数据
      }
      return new Promise((resolve, reject) => {
        impactAnalysisDownload(_this.exportParams)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            if (this.tableStream == 'upstreamtable') {
              fileName = '上游表详细信息.xlsx'
            } else {
              fileName = '下游表详细信息.xlsx'
            }
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    onExport() {
      this.$confirm('确定要导出吗？', '提示', {
        confirmButtonText: '导出',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.impactAnalysisDownload()
        })
        .catch((action) => {
          this.$message({
            type: 'info',
            message: '已取消导出',
          })
        })
    },
    filterChange(filter) {
      let tableData = this.impactTableData
      let filters = this.levelsFilter
      for (let key in filter) {
        filters[key] = filter[key]
      }
      if (Array.isArray(filters.levels)) {
        if (filters.levels.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.levels.indexOf(item.levels) > -1
          )
        }
      }
      if (Array.isArray(filters.projectName)) {
        if (filters.projectName.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.projectName.indexOf(item.projectName) > -1
          )
        }
      }
      if (Array.isArray(filters.stage)) {
        if (filters.stage.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.stage.indexOf(item.stage) > -1
          )
        }
      }
      this.fliterTableData = tableData
      if (this.searchVal !== '') {
        tableData = tableData.filter(
          (item) =>
            item.tableNameEn.indexOf(this.searchVal) > -1 ||
            item.tableNameCh.indexOf(this.searchVal) > -1
        )
      }

      this.tableData = tableData
      this.pager.pageNo = 1
      // this.pager.limit = 20;
      this.pager.total = tableData.length
    },
    sortListData(list, key, order) {
      if (key == 'levels') {
        list.sort(function (a, b) {
          if (order === 'asc') {
            return a[key] - b[key]
          } else if (order === 'desc') {
            return b[key] - a[key]
          } else {
            return 0
          }
        })
      } else {
        list.sort(function (a, b) {
          if (order === 'asc') {
            return a[key] ? a[key].localeCompare(b[key]) : b[key] ? -1 : 0
          } else if (order === 'desc') {
            return b[key] ? b[key].localeCompare(a[key]) : a[key] ? -1 : 0
          } else {
            return 0
          }
        })
      }
    },
    sortChangeTable(data) {
      let _this = this
      _this.sortListData(_this.tableData, data.prop, data.order)
    },
    //点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      console.log('点击的页数:' + val)
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      console.log('...handleSizeChange...size:' + size)
    },
    textClickHandle(column, row, prop) {
      this.$router.push({
        name: 'organizationDetail',
        query: {
          tableNameEn: row.tableNameEn,
          tableId: row.tableId,
          tableProject: row.projectName,
          tableType: row.dataBaseType,
          tableNameCh: row.tableNameCh,
          objectId: row.objectId,
        },
      })
    },
    clearSearch() {
      this.$refs.search.inputVal = ''
      this.searchVal = ''
      this.fliterTableData = []
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 380
    },
  },
  watch: {
    total(newVal, oldVal) {
      this.pager.total = newVal
    },
    impactTableData(newVal, oldVal) {
      this.tableData = newVal
      this.pager.total = this.tableData.length
      this.pager.pageNo = 1
      this.clearSearch()
    },
    fliterTableData(newVal, oldVal) {
      this.tableData = this.tableData
      this.pager.total = this.tableData.length
      this.pager.pageNo = 1
      // this.pager.limit = 20;
    },
    levelsFilter(newVal, oldVal) {
      this.levelsFilter = newVal
      this.columns.forEach((element) => {
        if (element.prop == 'levels') {
          element.filters = this.levelsFilter
        }
      })
    },
    stageFilter(newVal, oldVal) {
      this.stageFilter = newVal
      this.columns.forEach((element) => {
        if (element.prop == 'stage') {
          element.filters = this.stageFilter
        }
      })
    },
    projectNameFilter(newVal, oldVal) {
      this.projectNameFilter = newVal
      this.columns.forEach((element) => {
        if (element.prop == 'projectName') {
          element.filters = this.projectNameFilter
        }
      })
    },
    impactTableName(newVal, oldVal) {
      this.impactTableName = newVal
    },
    tableStream(newVal, oldVal) {
      this.tableStream = newVal
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.content {
  padding-top: 10px;
  .handlerButton {
    height: 30px;
    padding: 5px 5px;
    width: 70px;
    border: 1px solid $mainColor;
    color: $mainColor;
    border-radius: 2px;
    &:hover {
      @include transitionBg;
    }
  }
}
</style>
