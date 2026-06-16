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
        @inputVal="inputVal"
        @onsubmit="inputVal"
        ref="search"
        placeholder="请输入查询内容"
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
    >
    </df-base-table>
  </div>
</template>

<script>
import SearchInput from '@/components/df-search-input'
import baseTable from '@/components/df-base-table/index'
import { impactAnalysisDownload } from '@/api/dataBloodline'
export default {
  name: 'ApplicationSystemTable',
  props: {
    applicationBloodline: {
      type: Array,
      default: () => [],
    },
    total: {
      type: Number,
      default: () => 0,
    },
    applicationNameFilter: {
      type: Array,
      default: () => [],
    },
    impactTableName: {
      type: String,
      default: () => '',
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
          prop: 'appsName',
          label: '应用系统',
          sortable: true,
          filters: this.applicationNameFilter,
          columnKey: 'appsName',
        },
        {
          show: true,
          prop: 'module1',
          label: '一级模块',
          sortable: true,
        },
        {
          show: true,
          prop: 'module2',
          label: '二级模块',
          sortable: true,
        },
        {
          show: true,
          prop: 'module3',
          label: '三级模块',
          sortable: true,
        },
        {
          show: true,
          prop: 'tableNameCh',
          label: '中文表名',
          sortable: true,
        },
        {
          show: true,
          prop: 'tableNameEn',
          label: '英文表名',
          sortable: true,
        },
      ],
      tableData: this.applicationBloodline,
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50],
        total: this.total,
      },
      loading: false,
      searchVal: '',
      fliterTableData: [],
    }
  },
  mounted() {
    console.log(this.total)
  },
  methods: {
    goToApplicationBloodManage(row) {
      this.$router.push({
        name: 'applicationBloodManage',
        query: {},
      })
    },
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
          tableData = this.applicationBloodline
        } else {
          tableData = this.fliterTableData
        }
        tableData = tableData.filter(
          (item) =>
            (!this.isBlank(item.appsName) &&
              item.appsName.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.module1) &&
              item.module1.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.module2) &&
              item.module2.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.module3) &&
              item.module3.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.tableNameCh) &&
              item.tableNameCh.indexOf(searchVal) > -1) ||
            (!this.isBlank(item.tableNameEn) &&
              item.tableNameEn.indexOf(searchVal) > -1)
        )
        this.tableData = tableData
      } else {
        let tableData = []
        if (this.fliterTableData.length == 0) {
          tableData = this.applicationBloodline
        } else {
          tableData = this.fliterTableData
        }
        this.pager.pageNo = 1
        //this.pager.limit = 20;
        this.tableData = tableData
      }
      this.pager.total = this.tableData.length
    },
    impactAnalysisDownload() {
      let _this = this
      _this.exportParams = {
        tableName: _this.impactTableName, //tableName
        dataType: 'applicationbloodline', // 要导出的数据类型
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

            fileName = '应用系统详细信息.xlsx'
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
    filterChange(appNamefilter) {
      let tableData = this.applicationBloodline
      if (appNamefilter.appsName.length !== 0) {
        tableData = tableData.filter(
          (item) => appNamefilter.appsName.indexOf(item.appsName) > -1
        )
      }
      this.fliterTableData = tableData
      if (this.searchVal !== '') {
        tableData = tableData.filter(
          (item) =>
            item.appsName.indexOf(searchVal) > -1 ||
            item.module1.indexOf(searchVal) > -1 ||
            item.module2.indexOf(searchVal) > -1 ||
            item.module3.indexOf(searchVal) > -1 ||
            item.tableNameCh.indexOf(searchVal) > -1 ||
            item.tableNameEn.indexOf(searchVal) > -1
        )
      }
      this.pager.pageNo = 1
      this.tableData = tableData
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
    applicationBloodline(newVal, oldVal) {
      this.tableData = newVal
      this.pager.pageNo = 1
      //this.pager.limit = 20;
      this.pager.total = this.tableData.length
      this.clearSearch()
      // this.$refs.myTable.clearAllCondition();
    },
    fliterTableData(newVal, oldVal) {
      this.pager.pageNo = 1
      // this.pager.limit = 20;
      this.tableData = this.tableData
      this.pager.total = this.tableData.length
    },
    applicationNameFilter(newVal, oldVal) {
      this.applicationNameFilter = newVal
      this.columns.forEach((element) => {
        if (element.prop == 'applicationName') {
          element.filters = this.applicationNameFilter
        }
      })
    },
    impactTableName(newVal, oldVal) {
      this.impactTableName = newVal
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
    border-radius: 4px;
    &:hover {
      @include transitionBg;
    }
  }
}
</style>

<style lang="scss">
.search-table {
  .search-input {
    width: 206px;
  }
}
</style>
