<template>
  <div class="cont-wrap">
    <div class="cont-row">
      <el-row>
        <el-col :span="12">数据名称:{{ dataName }}</el-col>
        <el-col :span="12">入库表名:{{ tableNameEn }}</el-col>
      </el-row>
    </div>
    <div class="sample-title mb-m">错误样例数据</div>
    <div class="cont-table" style="calc(100vh - 550px)">
      <SynTable
        border
        stripe
        ref="errorDataTable"
        :data="tableData"
        tooltip-effect="light"
        size="small"
        style="width: 100%; overflow-y: auto"
        highlight-current-row
        :header-cell-style="{ height: '38px', padding: '0px 0' }"
        :cell-style="{ height: '30px', padding: '3px 0' }"
        :columns="headerList"
        :pager="pager"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      >
      </SynTable>
    </div>
  </div>
</template>

<script>
import { getReconciliationErrorData } from '@/api/billingAlarm'
import { ElMessage as Message } from 'element-plus'
export default {
  name: 'errorDataList',
  data() {
    return {
      dataName: '',
      tableNameEn: '',
      resourceId: '',
      headerList: [],
      errorDataList: [],
      tableData: [],
      pager: {
        currentPage: 1,
        pageSize: 20,
        pageSizes: [10, 20, 30, 50, 100],
        total: 0,
      },
    }
  },
  created() {
    this.getParam()
  },
  mounted() {
    this.getReconciliationErrorData()
  },
  methods: {
    // 获取跳转带过来的参数
    getParam() {
      let tableNameEn = this.$route.query.tableNameEn
      let dataName = this.$route.query.dataName
      let resourceId = this.$route.query.resourceId
      this.tableNameEn = tableNameEn
      this.dataName = dataName
      this.resourceId = resourceId
    },
    // 获取错误数据列表
    getReconciliationErrorData() {
      let _this = this
      let params = {
        resourceId: _this.resourceId,
        tableNameEn: _this.tableNameEn,
      }
      return new Promise((resolve, reject) => {
        getReconciliationErrorData(params)
          .then((response) => {
            resolve(response)
            if (null != response.data) {
              let result = response.data

              const arr = result.headers || []

              _this.headerList = arr.map((item) => {
                return {
                  ...item,
                  prop: item.fieldNo,
                  label: item.fieldName ? item.fieldName : '',
                }
              })

              _this.errorDataList = result.rows

              _this.pager.currentPage = 1
              _this.tableData = _this.errorDataList.slice(
                (_this.pager.currentPage - 1) * _this.pager.pageSize,
                _this.pager.currentPage * _this.pager.pageSize
              )
              _this.handleTableBodyData()
              _this.pager.total = result.total
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 提示消息
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
    // 表格数据处理
    handleTableBodyData() {
      let _this = this
      if (_this.tableData.length > 0) {
        let resultList = []
        _this.tableData.forEach((item, i) => {
          if (!item) {
            return
          }
          let itemList = item.split('\t')
          if (itemList.length == 0) {
            return
          }
          let temp = {}
          let limit =
            _this.headerList.length < itemList.length
              ? _this.headerList.length
              : itemList.length
          for (let k = 0; k < limit; k++) {
            temp[k + 1] = itemList[k]
          }
          resultList.push(temp)
        })
        _this.tableData = resultList
      }
    },
    // 分页
    handleSizeChange(val) {
      this.pager.pageSize = val

      this.tableData = this.errorDataList.slice(
        (this.pager.currentPage - 1) * val,
        this.pager.currentPage * val
      )
      this.handleTableBodyData()
    },
    // 翻页
    handleCurrentChange(val) {
      this.pager.currentPage = val
      this.tableData = this.errorDataList.slice(
        (val - 1) * this.pager.pageSize,
        val * this.pager.pageSize
      )
      this.handleTableBodyData()
    },
    // 表头处理
    labelHeader(h, { column }) {
      let l = column.label.length < 6 ? 6 : column.label.length
      let f = 16
      column.minWidth = f * l
      return h(
        'div',
        {
          class: 'table-head',
          style: {
            width: '100%',
            lineHeight: '23px',
            verticalAlign: 'middle',
            whiteSpace: 'normal',
          },
        },
        [column.label]
      )
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/sass-variables.scss';
.cont-wrap {
  padding: 15px 15px 0px 15px;
  .cont-row {
    font-weight: 700;
    margin: 20px 0px 30px 0px;
  }
  .sample-title {
    border-bottom: 1px solid rgb(238, 238, 238);
    padding-bottom: 5px;
  }
  .cont-table {
    width: 100%;
    background-color: #ffffff;
  }
}
</style>
