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
        placeholder="请输入工作流名称关键字"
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
      <template #special_oper><el-table-column align="center" label="操作">
        <template #default="scope">
          <div class="blue-box">
            <span class="pointer-box" @click="goToWorkFlow(scope.row)"
              >运行监控</span
            >
          </div>
        </template>
      </el-table-column></template>
    </df-base-table>
  </div>
</template>

<script>
import SearchInput from '@/components/df-search-input'
import baseTable from '@/components/df-base-table/index'
import { impactAnalysisDownload } from '@/api/dataBloodline'
export default {
  name: 'WorkFlowTable',
  props: {
    workFlowInformation: {
      type: Array,
      default: () => [],
    },
    total: {
      type: Number,
      default: () => 0,
    },
    workflowProjectFilter: {
      type: Array,
      default: () => [],
    },
    impactTableName: {
      type: String,
      default: () => '',
    },
    dataBaseType: {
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
      AliVersion: window.AliVersion,
      columns: [
        {
          show: false,
          prop: 'flowId',
          label: '工作流id',
        },
        {
          show: true,
          prop: 'flowType',
          label: '运行平台',
          sortable: true,
          columnKey: 'flowProject',
        },
        {
          show: true,
          prop: 'flowProject',
          label: '项目空间',
          sortable: true,
          columnKey: 'flowProject',
        },
        {
          show: true,
          prop: 'flowName',
          label: '工作流名',
          sortable: true,
        },
        // {
        //   show: true,
        //   prop: "flowNodeName",
        //   label: "节点名",
        //   sortable: true,
        // },
      ],

      tableData: this.workFlowInformation,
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
  methods: {
    inputVal(val) {
      let searchVal = val.trim()
      this.searchVal = searchVal
      if (searchVal !== '') {
        let tableData = []
        if (this.fliterTableData.length == 0) {
          tableData = this.workFlowInformation
        } else {
          tableData = this.fliterTableData
        }
        tableData = tableData.filter(
          (item) => item.workFlowName.indexOf(searchVal) > -1
        )
        this.tableData = tableData
      } else {
        let tableData = []
        if (this.fliterTableData.length == 0) {
          tableData = this.workFlowInformation
        } else {
          tableData = this.fliterTableData
        }
        this.tableData = tableData
      }
      this.pager.pageNo = 1
      //  this.pager.limit = 20;
      this.pager.total = this.tableData.length
    },
    impactAnalysisDownload() {
      let _this = this
      _this.exportParams = {
        tableName: _this.impactTableName, //tableName
        dataType: 'workflowinformation', // 要导出的数据类型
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

            fileName = '工作流详细信息.xlsx'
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
      let tableData = this.workFlowInformation
      let filters = this.workflowProjectFilter
      for (let key in filter) {
        filters[key] = filter[key]
      }
      if (Array.isArray(filters.projectName)) {
        if (filters.projectName.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.projectName.indexOf(item.projectName) > -1
          )
        }
      }
      this.fliterTableData = tableData
      if (this.searchVal !== '') {
        tableData = tableData.filter(
          (item) => item.workFlowName.indexOf(this.searchVal) > -1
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
    goToWorkFlow(row) {
      this.$router.push({
        name: 'businessMonitor',
        query: {
          flowName: row.flowName,
        },
      })
    },
    goClumnBlood(row) {
      const dataGovernaceWeb =
        window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB
      window.open(
        dataGovernaceWeb +
          '?src=' +
          encodeURIComponent(
            window.protocol +
              window.apiHostSetting.governaceWarWeb +
              '/datagovernance/datagov/modelrelationship?projectName=' +
              row.projectName +
              '&flowName=' +
              row.workFlowName
          ) +
          '&title=模型血缘',
        '_blank'
      )
    },
    clearSearch() {
      this.$refs.search.inputVal = ''
      this.searchVal = ''
      this.fliterTableData = []
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 440
    },
  },
  watch: {
    total(newVal, oldVal) {
      this.pager.total = newVal
    },
    workFlowInformation(newVal, oldVal) {
      this.tableData = newVal
      this.pager.total = this.tableData.length
      this.pager.pageNo = 1
      // this.pager.limit = 20;
      this.clearSearch()
      // this.$refs.myTable.clearAllCondition();
    },
    fliterTableData(newVal, oldVal) {
      this.tableData = this.tableData
      this.pager.pageNo = 1
      // this.pager.limit = 20;
      this.pager.total = this.tableData.length
    },
    workflowProjectFilter(newVal, oldVal) {
      this.workflowProjectFilter = newVal
      this.columns.forEach((element) => {
        if (element.prop == 'projectName') {
          element.filters = this.workflowProjectFilter
        }
      })
    },
    impactTableName(newVal, oldVal) {
      this.impactTableName = newVal
    },
    dataBaseType(newVal, oldVal) {
      this.dataBaseType = newVal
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

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.search-table {
  .search-input {
    width: 206px;
  }
}
.blue-box {
  .pointer-box {
    cursor: pointer;
    color: $mainColor;
  }
}
</style>
