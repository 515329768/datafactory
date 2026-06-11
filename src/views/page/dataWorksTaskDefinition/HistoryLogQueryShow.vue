<template>
  <div class="content">
    <el-card class="box-card">
      <template #header><div class="clearfix">
        <!-- <div class="currentPage" >
                      <el-breadcrumb separator=">">
                          <el-breadcrumb-item :to="{ path: '/dataSynchronizationReport' }">数据同步报表</el-breadcrumb-item>
                          <el-breadcrumb-item>【{{queryParams.nodeName}}】历史日志查询结果</el-breadcrumb-item>
                      </el-breadcrumb>
                  </div> -->
        <el-button
          size="small"
          class="search-btn"
          @click="openExportSetting()"
        >
          导出
        </el-button>
      </div></template>
      <div class="cont-menu">
        <div class="cont-table">
          <el-table
            stripe
            border
            ref="multipleTable"
            tooltip-effect="light"
            size="small"
            max-height="700"
            class="table-detail"
            v-loading="loading"
            :data="tableData"
            :height="tableHeight - 120"
            :default-sort="{ prop: 'beginRunningTime', order: 'descending' }"
            @sort-change="sortChangeTable"
            :header-cell-style="{ height: '38px', padding: '0px 0' }"
            :cell-style="{ height: '30px', padding: '3px 0' }"
          >
            <el-table-column
              prop="rowNumber"
              align="center"
              label="序号"
              width="80"
            >
            </el-table-column>
            <el-table-column
              prop="nodeName"
              align="center"
              label="工作流节点名称"
              width="110"
            >
            </el-table-column>
            <el-table-column
              prop="sourceTableName"
              align="center"
              label="源表名"
              width="80"
            >
            </el-table-column>
            <el-table-column
              prop="sourceType"
              align="center"
              label="源表存储位置"
              width="110"
            >
            </el-table-column>
            <el-table-column
              prop="sourceTableProject"
              align="center"
              label="源表所在库"
              width="100"
            >
            </el-table-column>
            <el-table-column
              prop="targetTableName"
              align="center"
              label="目标表名"
              width="120"
            >
            </el-table-column>
            <el-table-column
              prop="targetType"
              align="center"
              label="目标表存储位置"
              width="120"
            >
            </el-table-column>
            <el-table-column
              prop="targetTableProject"
              align="center"
              label="目标表所在库"
              width="120"
            >
            </el-table-column>
            <el-table-column
              prop="createTime"
              align="center"
              label="任务创建时刻"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="beginRunningTime"
              align="center"
              label="任务启动时刻"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="finishTime"
              align="center"
              label="任务结束时刻"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="taskTotalTime"
              align="center"
              label="任务运行耗时"
              width="140"
            >
            </el-table-column>
            <el-table-column
              prop="taskAverageTraffic"
              align="center"
              label="任务平均流量"
              width="100"
            >
            </el-table-column>
            <el-table-column
              prop="recordWritingSpeed"
              align="center"
              label="任务写入速度"
              width="100"
            >
            </el-table-column>
            <el-table-column
              prop="readRecords"
              align="center"
              label="读出记录总数"
              width="140"
              sortable
            >
            </el-table-column>
            <el-table-column
              prop="readFailureRecords"
              align="center"
              label="读写失败总数"
              width="120"
            >
            </el-table-column>
            <el-table-column
              prop="writeRecords"
              align="center"
              label="写入成功总数"
              width="140"
              sortable
            >
            </el-table-column>
          </el-table>
          <div style="text-align: right; padding: 10px 0">
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              :current-page="tablePaginationParameter.currentPage"
              :page-sizes="[5, 10, 30, 50]"
              :page-size="tablePaginationParameter.pageSize"
              layout="total, sizes, prev, pager, next, jumper"
              :total="tablePaginationParameter.totalCount"
            >
            </el-pagination>
          </div>
        </div>
      </div>
    </el-card>
    <div class="dialog-common">
      <el-dialog
        :title="form.title"
        v-model="exportDialogFormVisible"
        :close-on-click-modal="false"
        style="width: 700px; margin: 0px auto"
      >
        <el-form :model="form" ref="exportSettingForm" size="small">
          <el-form-item label="文件格式:" prop="fileType">
            <el-radio-group v-model="form.fileType">
              <el-row
                ><el-radio :label="1">xls</el-radio
                ><el-radio :label="2">csv</el-radio
                ><el-radio :label="3">doc</el-radio></el-row
              >
            </el-radio-group>
          </el-form-item>
        </el-form>
        <template #footer><div class="dialog-footer">
          <el-button size="small" type="primary" @click="exportList"
            >导 出</el-button
          >
          <el-button size="small" @click="cancelDialog">取 消</el-button>
        </div></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  queryHistoryTaskLog,
  exportHistoryTaskTable,
} from '@/api/dataSynchronizationReport'
export default {
  name: 'history-log-query-show',
  data() {
    return {
      exportDialogFormVisible: false,
      form: {
        fileType: 1,
        title: '',
      },
      queryParams: {
        taskOpenDateHistory: '',
        taskEndDateHistory: '',
        nodeName: '',
        nodeId: '',
      },
      loading: false,
      // 表格中的相关参数
      tableParameter: {
        column: 'beginRunningTime',
        order: 'desc',
      },
      tableData: [],
      tablePaginationParameter: {
        currentPage: 1,
        pageSize: 5,
        totalCount: 0,
      },
    }
  },
  methods: {
    openExportSetting() {
      let _this = this
      _this.exportDialogFormVisible = true
      _this.form.title = '历史日志同步报表导出设置'
      _this.form.fileType = 1
    },
    exportList() {
      let params = {
        nodeId: this.queryParams.nodeId,
        taskOpenDate: this.queryParams.taskOpenDateHistory,
        taskEndDate: this.queryParams.taskEndDateHistory,
        reacquireFlag: false,
        type: this.form.fileType,
      }
      this.$message.info('开始导出数据')
      return new Promise((resolve, reject) => {
        exportHistoryTaskTable(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/json;charset=utf-8',
            })
            console.log(blob)
            let fileName
            if (this.form.fileType === 1) {
              fileName = this.queryParams.nodeName + '历史日志查询结果.xls'
            }
            if (this.form.fileType === 2) {
              fileName = this.queryParams.nodeName + '历史日志查询结果.csv'
            }
            if (this.form.fileType === 3) {
              fileName = this.queryParams.nodeName + '历史日志查询结果.doc'
            }
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.cancelDialog()
          })
          .catch((error) => {
            reject(error)
            this.$message.error('导出数据报错')
          })
      })
    },
    cancelDialog() {
      this.exportDialogFormVisible = false
    },
    queryParamsUrl() {
      let queryParam = sessionStorage.getItem('queryHistoryLog')
      // 如果从session中没有获取到 queryHistoryLog 这个查询参数 表示不是从同步报表中跳转的置空
      // 不从接口中重新获取数据
      if (queryParam != null) {
        let queryParamJson = JSON.parse(queryParam)
        this.$message.info(
          '开始查询同步节点【' + queryParamJson.nodeName + '】的历史数据'
        )
        this.queryParams.nodeName = queryParamJson.nodeName
        this.queryParams.nodeId = queryParamJson.nodeId
        this.queryParams.taskOpenDateHistory =
          queryParamJson.taskOpenDateHistory
        this.queryParams.taskEndDateHistory = queryParamJson.taskEndDateHistory
        this.queryHistoryTable(true)
        // 赋值之后清除session的相关值
        sessionStorage.removeItem('queryHistoryLog')
      } else {
        this.queryHistoryTable(false)
        // this.$message.error("session里面的参数为空，没有指定具体的同步节点来查询历史数据");
      }
    },
    // 查询表之类的 reacquireFlag：为true表示需要从阿里接口中获取对应的数据 为false表示不需要，只需要获取表里面存储的数据
    queryHistoryTable(reacquireFlag) {
      let tableParamQuery = {
        nodeId: this.queryParams.nodeId,
        taskOpenDate: this.queryParams.taskOpenDateHistory,
        taskEndDate: this.queryParams.taskEndDateHistory,
        reacquireFlag: reacquireFlag,
        pageNum: this.tablePaginationParameter.currentPage,
        pageSize: this.tablePaginationParameter.pageSize,
        sortName: this.tableParameter.column,
        sortBy: this.tableParameter.order,
        nodeName: this.queryParams.nodeName,
      }
      this.loading = true
      queryHistoryTaskLog(tableParamQuery)
        .then((response) => {
          this.tableData = response.data.rows
          this.tablePaginationParameter.totalCount = response.data.total
          this.tableData.forEach((item, index) => {
            item.rowNumber =
              (this.tablePaginationParameter.currentPage - 1) *
                this.tablePaginationParameter.pageSize +
              1 +
              index
          })
          this.tableData.sort(function (a, b) {
            let va1 = a.rowNumber
            let va2 = b.rowNumber
            return va2 - va1
          })

          this.loading = false
        })
        .catch(() => {
          this.loading = false
          this.tableData = []
          this.tablePaginationParameter.totalCount = 0
        })
    },
    //-----------------分页插件会用到的方法 --------------------------
    // 每页大小改变之后的效果
    handleSizeChange(val) {
      this.tablePaginationParameter.pageSize = val
      this.queryHistoryTable(false)
    },
    // 第几页发生改变之后的效果
    handleCurrentChange(val) {
      this.tablePaginationParameter.currentPage = val
      this.queryHistoryTable(false)
    },
    // 监听表格的排序方法
    sortChangeTable(data) {
      let column = data.prop
      // ascending descending null
      let order = data.order
      this.tableParameter.column = column
      if (order === 'ascending') {
        this.tableParameter.order = 'asc'
      } else if (order === 'descending') {
        this.tableParameter.order = 'desc'
      } else {
        this.tableParameter.column = ''
        this.tableParameter.order = ''
      }
      // 重新获取表格中的数据
      this.queryParamsUrl()
    },
    //-----------------分页插件会用到的方法 --------------------------
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.box-card {
  box-shadow: none;
  padding: 0;
  border: 0;
  border-radius: 0;
}
.content {
  height: 100%;
  background-color: #fff;
  width: 100%;
  padding: 15px;
  .search-btn {
    height: 30px;
    border-radius: 2px;
    border-color: $mainColor;
    color: $mainColor;
    white-space: nowrap;
    background-color: white;
    font-size: 14px;
    width: 70px;
    &:hover {
      @include transitionBg;
    }
  }
}
span {
  margin-left: 5px;
  font-size: 15px;
}
.pageAddressOne {
  padding-left: 5px;
  font-size: 15px;
}
</style>

<style lang="scss">
.el-card__header {
  padding: 0;
  border: 0;
  height: 40px;
}
.el-card__body {
  padding: 0;
}
</style>
