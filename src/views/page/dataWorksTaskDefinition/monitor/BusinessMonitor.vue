<template>
  <div class="business-monitor">
    <div class="filter-container mb-m">
      <!-- <div class="header-title">筛选条件</div> -->
      <div class="filter-bar">
        <el-row type="flex" align="center" class="filter-line">
          <el-col :span="3" class="el-tabs">
            <div class="tab-label">
              <span>时间查询：</span>
            </div>
          </el-col>
          <el-col
            :span="21"
            id="tableInfoFill"
            ref="tableInfoFill"
            style="width: 86.5%"
          >
            <el-row>
              <el-col :span="3">
                <span class="fontstyle">执行时间范围：</span>
              </el-col>
              <el-col :span="21">
                <el-date-picker
                  :shortcuts="pickerOptions && pickerOptions.shortcuts"
                  :disabled-date="pickerOptions && pickerOptions.disabledDate"
                  :cell-class-name="
                    pickerOptions && pickerOptions.cellClassName
                  "
                  style="width: 396px"
                  v-model="executeDateList"
                  type="datetimerange"
                  size="small"
                  align="right"
                  unlink-panels
                  range-separator="~"
                  start-placeholder="开始时间"
                  end-placeholder="结束时间"
                >
                </el-date-picker>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
        <!--其他查询条件-->
        <div v-if="showOtherParamer">
          <el-collapse v-model="activeNames" style="border: none" accordion>
            <el-row type="flex" align="center" class="filter-line">
              <el-col :span="3" class="el-tabs">
                <div class="tab-label">
                  <span>其他查询：</span>
                </div>
              </el-col>
              <el-col
                :span="21"
                id="tableInfoFill2"
                ref="tableInfoFill"
                style="width: 86.5%"
              >
                <el-collapse-item name="1">
                  <!--执行时长-->
                  <el-row>
                    <el-col :span="3">
                      <span class="fontstyle">执行时长：</span>
                    </el-col>
                    <el-col :span="21">
                      <el-input-number
                        v-model="timeCostBegin"
                        size="mini"
                        :min="0"
                        style="width: 190px"
                        :max="timeCostEnd == null ? Infinity : timeCostEnd"
                        :controls="false"
                      ></el-input-number>
                      ~
                      <el-input-number
                        v-model="timeCostEnd"
                        size="mini"
                        :min="timeCostBegin"
                        style="width: 190px"
                        :controls="false"
                      ></el-input-number>
                      <span class="fontstyle" style="margin-left: 15px"
                        >秒</span
                      >
                    </el-col>
                  </el-row>
                  <!--cpu耗用-->
                  <el-row>
                    <el-col :span="3">
                      <span class="fontstyle">cpu耗用：</span>
                    </el-col>
                    <el-col :span="21">
                      <el-input-number
                        v-model="cpuCostBegin"
                        size="mini"
                        :min="0"
                        style="width: 190px"
                        :max="cpuCostEnd == null ? Infinity : cpuCostEnd"
                        :controls="false"
                      ></el-input-number
                      >~
                      <el-input-number
                        v-model="cpuCostEnd"
                        size="mini"
                        style="width: 190px"
                        :min="cpuCostBegin"
                        :controls="false"
                      ></el-input-number>
                      <span class="fontstyle" style="margin-left: 15px"
                        >Core*Min</span
                      >
                    </el-col>
                  </el-row>
                  <!--内存耗用-->
                  <el-row>
                    <el-col :span="3">
                      <span class="fontstyle">内存耗用：</span>
                    </el-col>
                    <el-col :span="21">
                      <el-input-number
                        v-model="memoryCostBegin"
                        size="mini"
                        :min="0"
                        style="width: 190px"
                        :max="memoryCostEnd == null ? Infinity : memoryCostEnd"
                        :controls="false"
                      ></el-input-number>
                      ~
                      <el-input-number
                        v-model="memoryCostEnd"
                        size="mini"
                        :min="memoryCostBegin"
                        style="width: 190px"
                        :controls="false"
                      ></el-input-number>
                      <span class="fontstyle" style="margin-left: 15px"
                        >GB*Min</span
                      >
                    </el-col>
                  </el-row>
                </el-collapse-item>
              </el-col>
            </el-row>
          </el-collapse>
        </div>
      </div>
      <!--收缩栏-->
      <div style="text-align: center">
        <span @click="extendClickShow($event.target)">
          <el-button v-if="extendShow" size="medium" type="text"
            >收起
            <el-icon style="transform: rotate(90deg)"
              ><el-icon-d-arrow-left /></el-icon
          ></el-button>
          <el-button v-else size="medium" type="text"
            >更多
            <el-icon style="transform: rotate(90deg)"
              ><el-icon-d-arrow-right /></el-icon
          ></el-button>
        </span>
      </div>
    </div>

    <!--搜索栏-->
    <div class="business-monitor-content">
      <el-row>
        <el-col :span="5">
          <el-input
            ref="searchContent"
            style="vertical-align: middle"
            v-model="searchContent"
            placeholder="输入工作流名称(业务流程)关键字"
            :prefix-icon="ElIconSearch"
            @keyup.enter.native="searchTask"
            size="small"
            clearable
          ></el-input>
        </el-col>
        <el-col :span="6">
          <div style="display: inline-block; margin-top: 0px; margin-left: 5px">
            <el-button
              plain
              :icon="ElIconSearch"
              size="small"
              @click="searchTask"
              >搜索</el-button
            >
            <el-button
              plain
              :icon="ElIconRefresh"
              size="small"
              @click="initPage"
              >重置</el-button
            >
          </div>
        </el-col>
      </el-row>
      <el-table
        class="table-lined"
        ref="multipleTable"
        tooltip-effect="light"
        v-loading="loading"
        :data="tableData"
        :height="extendShow ? 'calc(100vh - 515px)' : 'calc(100vh - 380px)'"
        border
        @sort-change="sortChangeTable"
      >
        <el-table-column
          prop="flowProject"
          align="center"
          show-overflow-tooltip
          label="项目名称"
          column-key="flowProject"
          sortable="custom"
          min-width="115"
        ></el-table-column>
        <el-table-column
          prop="flowName"
          align="center"
          show-overflow-tooltip
          label="业务流程名称"
          sortable="custom"
          min-width="130"
        ></el-table-column>
        <el-table-column
          prop="bizTime"
          align="center"
          show-overflow-tooltip
          label="任务业务时间"
          :formatter="formatDate"
          sortable="custom"
          min-width="130"
        ></el-table-column>
        <el-table-column
          prop="startTime"
          align="center"
          show-overflow-tooltip
          label="执行开始时间"
          :formatter="formatDate"
          sortable="custom"
          min-width="130"
        ></el-table-column>
        <el-table-column
          prop="endTime"
          align="center"
          show-overflow-tooltip
          label="执行结束时间"
          :formatter="formatDate"
          sortable="custom"
          min-width="130"
        ></el-table-column>
        <el-table-column
          prop="timeCost"
          align="center"
          show-overflow-tooltip
          label="执行时长(sec)"
          sortable="custom"
          min-width="135"
        ></el-table-column>
        <el-table-column
          prop="status"
          align="center"
          show-overflow-tooltip
          label="执行状态"
          column-key="status"
          sortable="custom"
          min-width="120"
        >
          <template #default="scope">
            <span v-if="scope.row.status === '失败'" style="color: red"
              >失败</span
            >
            <span v-else-if="scope.row.status === '成功'" style="color: green"
              >成功</span
            >
            <span v-else>{{ scope.row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="cpuCost"
          align="center"
          show-overflow-tooltip
          label="cpu峰值(Core*Min)"
          column-key="cpuCost"
          sortable="custom"
          min-width="180"
        >
        </el-table-column>
        <el-table-column
          prop="memoryCost"
          align="center"
          show-overflow-tooltip
          label="内存峰值(GB*Min)"
          column-key="memoryCost"
          sortable="custom"
          min-width="180"
        >
        </el-table-column>
        <!-- <el-table-column prop="" align="center" show-overflow-tooltip label="节点执行状态"
                                  min-width="115">
                      <template #default="scope">
                          <i @click="viewTask(scope.row)" title="详情" class="el-icon-view viewFormButton"></i>
                      </template>
                  </el-table-column> -->
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
      <div style="text-align: right; padding-top: 10px">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="tablePagination.currentPage"
          :page-sizes="[10, 20, 30, 50, 100]"
          :page-size="tablePagination.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="tablePagination.totalCount"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  DArrowLeft as ElIconDArrowLeft,
  DArrowRight as ElIconDArrowRight,
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import { parseTime } from '@/utils/index'
import SearchInput from '@/components/df-search-input/index'
import { getWorkflowInstanceTable } from '@/api/datawork/BusinessMonitor'
import headerTools from '@/components/df-common-header/header'
import SimpleButton from '@/components/df-commons/df-button'

export default {
  data() {
    return {
      activeNames: '1',
      // 存储查询到的数据
      tableData: [],
      // 查询条件的相关信息
      searchContent: '',
      flowName: '',
      executeDateList: undefined,
      startDate: undefined,
      endDate: undefined,
      timeCostBegin: undefined,
      timeCostEnd: undefined,
      cpuCostBegin: undefined,
      cpuCostEnd: undefined,
      memoryCostBegin: undefined,
      memoryCostEnd: undefined,
      loading: false,
      tablePagination: {
        currentPage: 1,
        pageSize: 20,
        totalCount: 0,
      },
      // 表格中的相关参数
      sortColumn: {
        column: null,
        order: null,
      },
      pickerOptions: {
        shortcuts: [
          {
            text: '昨天',
            onClick(picker) {
              const end = new Date(new Date().toLocaleDateString())
              const start = new Date(new Date().toLocaleDateString())
              start.setDate(start.getDate() - 1)
              end.setDate(end.getDate())
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '前天',
            onClick(picker) {
              const end = new Date(new Date().toLocaleDateString())
              const start = new Date(new Date().toLocaleDateString())
              start.setDate(start.getDate() - 2)
              end.setDate(end.getDate() - 1)
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
      // 是否显示高级条件标志
      showOtherParamer: false,
      // 收缩栏
      extendShow: false,
      ElIconSearch,
      ElIconRefresh,
    }
  },
  components: {
    'simple-button': SimpleButton,
    headerTools: headerTools,
    SearchInput,
    ElIconDArrowLeft,
    ElIconDArrowRight,
  },
  name: 'data-normal-report',
  created() {
    this.searchTask()
  },
  methods: {
    getImageUrl,
    formatDate(row, column) {
      let data = row[column.property]
      if (data == null) {
        return null
      }
      return parseTime(new Date(data), '{y}-{m}-{d} {h}:{i}:{s}')
    },
    viewTask(row) {
      this.$router.push({
        name: 'nodeMonitor',
        query: {
          taskIds: row.taskIds,
        },
      })
    },
    // 搜索按钮的点击事件，查询数据
    searchTask() {
      if (this.executeDateList) {
        this.startDate = parseTime(this.executeDateList[0])
        this.endDate = parseTime(this.executeDateList[1])
      } else {
        this.startDate = null
        this.endDate = null
      }

      let queryParams = {
        flowName: this.searchContent,
        startTime: this.startDate,
        endTime: this.endDate,
        cpuCostBegin: this.cpuCostBegin,
        cpuCostEnd: this.cpuCostEnd,
        memoryCostBegin: this.memoryCostBegin,
        memoryCostEnd: this.memoryCostEnd,
        timeCostBegin: this.timeCostBegin,
        timeCostEnd: this.timeCostEnd,
        pageNum: this.tablePagination.currentPage,
        pageSize: this.tablePagination.pageSize,
        sortName: this.sortColumn.column,
        sortBy: this.sortColumn.order,
      }
      this.loading = true
      getWorkflowInstanceTable(queryParams)
        .then((response) => {
          if (response.status === 1) {
            if (response.data) {
              let data = response.data
              this.tablePagination.totalCount = data.total
              this.tableData = data.records
            } else {
              this.tableData = []
              this.tablePagination.totalCount = 0
            }
          }
          this.loading = false
        })
        .catch(() => {
          this.initTableData()
          this.loading = false
        })
    },
    // 监听表格的排序方法
    sortChangeTable(data) {
      let column = data.prop
      // ascending descending null
      let order = data.order
      this.sortColumn.column = column
      if (order === 'ascending') {
        this.sortColumn.order = 'asc'
      } else if (order === 'descending') {
        this.sortColumn.order = 'desc'
      } else {
        this.sortColumn.column = ''
        this.sortColumn.order = ''
      }
      // 重新获取表格中的数据
      this.searchTask()
    },

    //-----------------分页插件会用到的方法 --------------------------
    // 每页大小改变之后的效果
    handleSizeChange(val) {
      this.tablePagination.pageSize = val
      this.searchTask()
    },
    // 第几页发生改变之后的效果
    handleCurrentChange(val) {
      this.tablePagination.currentPage = val
      this.searchTask()
    },
    //-----------------分页插件会用到的方法 --------------------------
    // 同步状态的格式化
    synchronizationStatusFormatter(row, column) {
      if (row[column.property] === 6) {
        return '运行成功'
      } else if (row[column.property] === 5) {
        return '运行失败'
      } else if (row[column.property] === 4) {
        return '运行中'
      } else if (row[column.property] === 3) {
        return '等待资源'
      } else if (row[column.property] === 2) {
        return '等待时间'
      } else if (row[column.property] === 1) {
        return '未运行'
      } else {
        return row[column.property]
      }
    },
    collapseClick(target) {
      if (this.activeNames === '1') {
        this.activeNames = '0'
        target.className = 'el-icon-arrow-down collapseicon'
      } else {
        this.activeNames = '1'
        target.className = 'el-icon-arrow-up collapseicon'
      }
    },
    // ---------------------
    initTableData() {
      this.tableData = []
      this.tablePagination.currentPage = 1
      this.tablePagination.pageSize = 10
      this.tablePagination.totalCount = 0
    },
    initPage() {
      // 查询条件的相关信息
      ;(this.flowName = ''),
        (this.searchContent = ''),
        (this.executeDateList = undefined),
        (this.startDate = undefined),
        (this.endDate = undefined),
        (this.timeCostBegin = undefined),
        (this.timeCostEnd = undefined),
        (this.cpuCostBegin = undefined),
        (this.cpuCostEnd = undefined),
        (this.memoryCostBegin = undefined),
        (this.memoryCostEnd = undefined)
      this.$refs.multipleTable.clearFilter()
      this.$refs.multipleTable.clearSort()
      this.searchTask()
    },
    // 收缩栏
    extendClickShow(arrow) {
      if (this.extendShow) {
        this.extendShow = false
        this.showOtherParamer
          ? (this.showOtherParamer = false)
          : (this.showOtherParamer = true)
      } else {
        this.extendShow = true
        this.showOtherParamer
          ? (this.showOtherParamer = false)
          : (this.showOtherParamer = true)
      }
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
.business-monitor {
  height: 100%;
  padding: 10px;
  background-color: #ebeef7;
}
.filter-container {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px 0 14px;
  .filter-bar {
    border: 1px solid #c3c8d3;
    .filter-line > .el-col-3 {
      border-right: 1px solid #c3c8d3;
      background-color: #efeff3;
    }
    .tab-label {
      position: relative;
      height: 100%;
      padding-right: 25px;
      color: #303133;
      font-size: 14px;
      span {
        position: absolute;
        top: 18px;
        right: 25px;
        transform: translateY(-50%);
      }
    }
    .filter-line > .el-col-21 {
      border-top: 1px solid rgb(220, 223, 230);
      padding: 5px 0;
    }
  }
  .filter-bar > div:nth-of-type(1) .el-col-21 {
    border-top: none !important;
  }
}
.business-monitor-content {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 10px 14px;
  .el-row {
    margin-bottom: 12px;
  }
}

.el-row + .el-row {
  padding-top: 10px;
}

:deep(.el-collapse-item__header){
  border: none;
  height: 0;
}
:deep(.el-collapse-item__arrow){
  display: none;
}
:deep(.el-collapse){
  border: none;
}
:deep(.el-collapse-item__wrap){
  border: none;
}
:deep(.el-collapse-item){
  border: none;
}
:deep(.el-collapse-item__content){
  padding-bottom: 10px;
}
</style>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.fontstyle {
  font-size: 13px;
  color: #606266;
  padding-left: 10px;
  line-height: 32px;
}

.collapseicon:hover {
  color: $mainColor;
  cursor: pointer;
}

.viewFormButton {
  vertical-align: middle;
  text-align: center;
  font-size: 16px;
  cursor: pointer;
  width: 100%;
  height: 100%;
  &:hover {
    color: $mainColor;
  }
}
</style>
