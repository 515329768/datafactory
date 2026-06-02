<template>
  <el-container>
    <el-main>
      <div
        class="searchLineSpacing"
        style="margin-top: 5px; margin-bottom: 5px"
      >
        <el-row type="flex" align="center">
          <el-col :span="3" class="el-tabs">
            <div style="margin-left: 15px; height: 100%">
              <div
                class="el-tab-pane"
                id="tableInfoHead"
                ref="tableInfoHead"
                style="
                  text-align: center;
                  border-right: 1px solid #dcdfe6;
                  height: 100%;
                  position: relative;
                "
              >
                <div
                  style="
                    position: absolute;
                    left: 50%;
                    top: 50%;
                    -webkit-transform: translate(-50%, -50%);
                    font-size: 13px;
                  "
                >
                  时间查询
                </div>
              </div>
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
                <span class="fontstyle">执行开始时间：</span>
              </el-col>
              <el-col :span="21">
                <el-date-picker
                  :shortcuts="pickerOptions && pickerOptions.shortcuts"
                  :disabled-date="pickerOptions && pickerOptions.disabledDate"
                  :cell-class-name="
                    pickerOptions && pickerOptions.cellClassName
                  "
                  v-model="taskOpenDate"
                  style="width: 396px"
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
            <el-row>
              <el-col :span="3">
                <span class="fontstyle">执行结束时间：</span>
              </el-col>
              <el-col :span="21">
                <el-date-picker
                  :shortcuts="pickerOptions && pickerOptions.shortcuts"
                  :disabled-date="pickerOptions && pickerOptions.disabledDate"
                  :cell-class-name="
                    pickerOptions && pickerOptions.cellClassName
                  "
                  v-model="taskEndDate"
                  style="width: 396px"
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
      </div>
      <!--虚线-->
      <div class="dotted-line"></div>
      <!--其他查询条件-->
      <div v-show="showOtherParamer">
        <el-collapse
          v-model="activeNames"
          style="margin-top: 5px; border: none"
          accordion
        >
          <el-row type="flex" align="center">
            <el-col :span="3" class="el-tabs">
              <div style="margin-left: 15px; height: 100%">
                <div
                  class="el-tab-pane"
                  id="tableInfoHead2"
                  ref="tableInfoHead"
                  style="
                    text-align: center;
                    border-right: 1px solid #dcdfe6;
                    height: 100%;
                    position: relative;
                  "
                >
                  <div
                    style="
                      position: absolute;
                      left: 50%;
                      top: 50%;
                      -webkit-transform: translate(-50%, -50%);
                      font-size: 13px;
                    "
                  >
                    其他查询
                  </div>
                </div>
              </div>
            </el-col>
            <el-col
              :span="21"
              id="tableInfoFill2"
              ref="tableInfoFill"
              style="width: 86.5%"
              class="other-query"
            >
              <el-collapse-item name="1">
                <el-row style="margin-top: 10px">
                  <el-col :span="3">
                    <span class="fontstyle">执行时长：</span>
                  </el-col>
                  <el-col :span="21">
                    <el-input-number
                      v-model="runningTimeBegin"
                      size="mini"
                      :min="0"
                      style="width: 190px"
                      :max="runningTimeEnd == null ? Infinity : runningTimeEnd"
                      :controls="false"
                    ></el-input-number>
                    ~
                    <el-input-number
                      v-model="runningTimeEnd"
                      size="mini"
                      :min="runningTimeBegin"
                      style="width: 190px"
                      :controls="false"
                    ></el-input-number>
                    <span class="fontstyle" style="margin-left: 15px">秒</span>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="3">
                    <span class="fontstyle">输出记录：</span>
                  </el-col>
                  <el-col :span="21">
                    <el-input-number
                      v-model="outputRecordBegin"
                      size="mini"
                      :min="0"
                      style="width: 190px"
                      :max="
                        outputRecordEnd == null ? Infinity : outputRecordEnd
                      "
                      :controls="false"
                    ></el-input-number>
                    ~
                    <el-input-number
                      v-model="outputRecordEnd"
                      size="mini"
                      :min="outputRecordBegin"
                      style="width: 190px"
                      :controls="false"
                    ></el-input-number>
                    <span class="fontstyle" style="margin-left: 15px">条</span>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="3">
                    <span class="fontstyle">cpu耗用：</span>
                  </el-col>
                  <el-col :span="21">
                    <el-input-number
                      v-model="cpuConsumptionBegin"
                      size="mini"
                      :min="0"
                      style="width: 190px"
                      :max="
                        cpuConsumptionEnd == null ? Infinity : cpuConsumptionEnd
                      "
                      :controls="false"
                    ></el-input-number>
                    ~
                    <el-input-number
                      v-model="cpuConsumptionEnd"
                      size="mini"
                      style="width: 190px"
                      :min="cpuConsumptionBegin"
                      :controls="false"
                    ></el-input-number>
                    <span class="fontstyle" style="margin-left: 15px"
                      >Core*Min</span
                    >
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="3">
                    <span class="fontstyle">内存耗用：</span>
                  </el-col>
                  <el-col :span="21">
                    <el-input-number
                      v-model="memoryConsumptionBegin"
                      size="mini"
                      :min="0"
                      style="width: 190px"
                      :max="
                        memoryConsumptionEnd == null
                          ? Infinity
                          : memoryConsumptionEnd
                      "
                      :controls="false"
                    ></el-input-number>
                    ~
                    <el-input-number
                      v-model="memoryConsumptionEnd"
                      size="mini"
                      :min="memoryConsumptionBegin"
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

      <!--            <el-row style="text-align:center">-->
      <!--                <i class="el-icon-caret-top collapseicon" style="font-size: 40px;"-->
      <!--                   @click="collapseClick($event.target)"></i>-->
      <!--            </el-row>-->

      <!--虚线-->
      <div
        v-show="showOtherParamer"
        class="dotted-line"
        style="margin-top: 1px"
      ></div>
      <!--收缩栏-->
      <div v-show="true">
        <el-row type="flex" align="center">
          <el-col
            :span="24"
            style="
              text-align: center;
              width: 100%;
              font-size: 16px;
              color: #a6a6a6;
              margin-top: 4px;
            "
          >
            <div class="trapezoid">
              <a
                id="extendClick"
                style="transform: perspective(2em) rotateX(10deg)"
                class="el-icon-arrow-down"
                @click="extendClickShow($event.target)"
              >
                更多
              </a>
            </div>
          </el-col>
        </el-row>
      </div>

      <el-row class="mb-m">
        <el-col :span="5">
          <el-input
            ref="searchContent"
            style="vertical-align: middle"
            v-model="nodeNameInput"
            placeholder="请输入节点名称关键字"
            :prefix-icon="ElIconSearch"
            @keyup.enter.native="searchTask"
            size="small"
            clearable
          ></el-input>
        </el-col>
        <el-col :span="18">
          <div
            class="btn-groups"
            style="
              display: inline-block;
              margin-top: 0px;
              margin-left: 5px;
              width: 142px;
            "
          >
            <simple-button
              buttonValue="搜索"
              buttonType="defaultBut"
              @handleClick="searchTask"
              class="el-icon-search"
            >
            </simple-button>
            <simple-button
              buttonValue="重置"
              buttonType="defaultBut"
              @handleClick="initPage()"
            >
            </simple-button>
          </div>
        </el-col>
      </el-row>

      <el-dialog
        :title="inoutTableTitle"
        :visible.sync="inoutTableVisible"
        :close-on-click-modal="false"
        width="900px"
        class="high-dialog"
      >
        <el-table
          ref="inoutTable"
          tooltip-effect="light"
          size="small"
          class="table-detail"
          v-loading="inoutLoading"
          :data="inoutTableData"
          border
          stripe
          :header-cell-style="{ height: '38px', padding: '0px 0' }"
          :cell-style="{ height: '30px', padding: '3px 0' }"
        >
          <el-table-column
            ref="id"
            prop="id"
            align="center"
            show-overflow-tooltip
            label="执行作业"
          ></el-table-column>
          <el-table-column
            ref="inputTableName"
            prop="inputTableName"
            align="center"
            show-overflow-tooltip
            label="输入表"
          ></el-table-column>
          <el-table-column
            ref="inputNum"
            prop="inputNum"
            align="center"
            show-overflow-tooltip
            label="输入记录数"
          ></el-table-column>
          <el-table-column
            ref="outputTableName"
            prop="outputTableName"
            align="center"
            show-overflow-tooltip
            label="输出表"
          ></el-table-column>
          <el-table-column
            ref="outputNum"
            prop="outputNum"
            align="center"
            show-overflow-tooltip
            label="输出记录数"
          ></el-table-column>
        </el-table>
      </el-dialog>

      <el-row>
        <el-table
          ref="multipleTable"
          tooltip-effect="light"
          size="small"
          :height="scrollerHeight - 380"
          class="table-detail"
          v-loading="loading"
          :data="tableData"
          border
          stripe
          @sort-change="sortChangeTable"
          @filter-change="tableFilterChange"
          :header-cell-style="{ height: '38px', padding: '0px 0' }"
          :cell-style="{ height: '30px', padding: '3px 0' }"
        >
          <el-table-column
            prop="projectName"
            align="center"
            show-overflow-tooltip
            label="项目名称"
            :filters="tableFilterHeader.projectNameShowList"
            :filter-multiple="true"
            column-key="projectName"
            filter-placement="bottom-end"
            sortable
            min-width="110"
          ></el-table-column>
          <el-table-column
            prop="businessName"
            align="center"
            show-overflow-tooltip
            label="业务流程名称"
            :filters="tableFilterHeader.businessShowList"
            :filter-multiple="true"
            column-key="businessName"
            filter-placement="bottom-end"
            sortable
            min-width="130"
          ></el-table-column>
          <el-table-column
            prop="nodeName"
            align="center"
            show-overflow-tooltip
            label="节点名称"
            sortable
            min-width="110"
          ></el-table-column>
          <el-table-column
            prop="prgType"
            align="center"
            show-overflow-tooltip
            label="节点类型"
            :filters="tableFilterHeader.prgTypeShowList"
            :filter-multiple="true"
            column-key="prgType"
            filter-placement="bottom-end"
            sortable
            min-width="110"
          ></el-table-column>
          <el-table-column
            prop="startTime"
            align="center"
            show-overflow-tooltip
            label="执行开始时间"
            :formatter="formatDate"
            sortable
            min-width="130"
          ></el-table-column>
          <el-table-column
            prop="finishTime"
            align="center"
            show-overflow-tooltip
            label="执行结束时间"
            :formatter="formatDate"
            sortable
            min-width="130"
          ></el-table-column>
          <el-table-column
            prop="runningTime"
            align="center"
            show-overflow-tooltip
            label="执行时长(sec)"
            sortable
            min-width="130"
          ></el-table-column>
          <el-table-column
            prop="outTableNum"
            align="center"
            show-overflow-tooltip
            label="输出表个数"
            width="110px"
            sortable
          >
            <template slot-scope="scope">
              <span class="my-pointer" @click="viewInoutTable(scope.row)">{{
                scope.row.outTableNum
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="outRecordsNum"
            align="center"
            show-overflow-tooltip
            label="最后输出记录数"
            sortable
            min-width="130"
          ></el-table-column>
          <el-table-column
            prop="status"
            align="center"
            show-overflow-tooltip
            label="执行状态"
            column-key="status"
            :filters="tableFilterHeader.statusShowList"
            :filter-multiple="true"
            filter-placement="bottom-end"
            sortable
            min-width="110"
          >
            <template slot-scope="scope">
              <span v-if="scope.row.status === '运行失败'" style="color: red"
                >运行失败</span
              >
              <span v-if="scope.row.status !== '运行失败'">{{
                scope.row.status
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="cpuConsumption"
            align="center"
            show-overflow-tooltip
            label="峰值耗用cpu(Core*Min)"
            column-key="cpuConsumption"
            sortable
            min-width="210"
          >
          </el-table-column>
          <el-table-column
            prop="memoryConsumption"
            align="center"
            show-overflow-tooltip
            label="峰值耗用内存(GB*Min)"
            column-key="memoryConsumption"
            sortable
            min-width="200"
          >
          </el-table-column>
          <el-table-column
            prop=""
            align="center"
            show-overflow-tooltip
            label="执行日志"
            width="80px"
          >
            <template slot-scope="scope">
              <el-icon class="viewFormButton"><el-icon-view /></el-icon>
            </template>
          </el-table-column>
        </el-table>
        <div style="text-align: right; padding: 10px 0">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="tablePaginationParameter.currentPage"
            :page-sizes="[10, 20, 30, 50, 100]"
            :page-size="tablePaginationParameter.pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="tablePaginationParameter.totalCount"
          >
          </el-pagination>
        </div>
      </el-row>
    </el-main>
  </el-container>
</template>

<script>
import { View as ElIconView, Search as ElIconSearch } from '@element-plus/icons'
import { parseTime } from '@/utils/index'
import SearchInput from '@/components/SearchInp/index'
import { getTaskInOutRecord, getTaskInfo } from '@/api/datawork/TaskMonitor'
import SimpleButton from '@/components/commons/simplebutton'

export default {
  data() {
    return {
      activeNames: '1',
      // 存储查询到的数据
      tableData: [],
      inoutTableData: [],
      inoutTableTitle: '',
      inoutTableVisible: false,
      // 查询条件的相关信息
      nodeNameInput: undefined,
      taskOpenDate: undefined,
      taskOpenDateBegin: undefined,
      taskOpenDateEnd: undefined,
      taskEndDate: undefined,
      taskEndDateBegin: undefined,
      taskEndDateEnd: undefined,
      runningTimeBegin: undefined,
      runningTimeEnd: undefined,
      outputRecordBegin: undefined,
      outputRecordEnd: undefined,
      cpuConsumptionBegin: undefined,
      cpuConsumptionEnd: undefined,
      memoryConsumptionBegin: undefined,
      memoryConsumptionEnd: undefined,
      taskIds: undefined,
      loading: false,
      inoutLoading: false,
      tablePaginationParameter: {
        currentPage: 1,
        pageSize: 20,
        totalCount: 0,
      },
      // 表格中的相关参数
      tableParameter: {
        column: '',
        order: '',
      },
      // 表头筛选的的相关参数
      tableFilterHeader: {
        //筛选集合，
        projectNameFilterList: [],
        statusFilterList: [],
        businessNameFilterList: [],
        prgTypeFilterList: [],
        // 表头中查询到的样例列表
        projectNameShowList: [],
        statusShowList: [],
        prgTypeShowList: [],
        businessShowList: [],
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
      ElIconSearch,
    }
  },
  components: {
    'simple-button': SimpleButton,
    SearchInput,
    ElIconView,
  },
  name: 'data-normal-report',
  mounted() {
    this.init()
  },
  methods: {
    init() {
      this.taskIds = this.$route.query.taskIds
      this.searchTask()
    },
    initPage() {
      this.nodeNameInput = undefined
      this.taskOpenDate = undefined
      this.taskOpenDateBegin = undefined
      this.taskOpenDateEnd = undefined
      this.taskEndDate = undefined
      this.taskEndDateBegin = undefined
      this.taskEndDateEnd = undefined
      this.runningTimeBegin = undefined
      this.runningTimeEnd = undefined
      this.outputRecordBegin = undefined
      this.outputRecordEnd = undefined
      this.cpuConsumptionBegin = undefined
      this.cpuConsumptionEnd = undefined
      this.memoryConsumptionBegin = undefined
      this.memoryConsumptionEnd = undefined
      this.taskIds = undefined

      this.$refs.multipleTable.clearFilter()
      this.$refs.multipleTable.clearSort()
      this.searchTask()
    },
    formatDate(row, column) {
      let data = row[column.property]
      if (data == null) {
        return null
      }
      return parseTime(new Date(data), '{y}-{m}-{d} {h}:{i}:{s}')
    },
    viewLog(row) {
      this.$router.push({
        name: 'taskLog',
        query: {
          taskId: row.taskId,
        },
      })
      // let title;
      // if(row.nodeName){
      //     title = "【"+row.nodeName+"】执行日志";
      // } else {
      //     title = "执行日志";
      // }
    },
    viewInoutTable(row) {
      this.inoutLoading = true
      this.inoutTableVisible = true
      this.inoutTableTitle = '【' + row.nodeName + '】输入输出详情'
      return new Promise((resolve, reject) => {
        getTaskInOutRecord(row.taskId)
          .then((response) => {
            let pageValue = response.data
            if (pageValue === null) {
              this.inoutTableData = []
            } else {
              this.inoutTableData = pageValue
            }
            this.inoutTableVisible = true
            this.inoutLoading = false
            resolve(response)
          })
          .catch((error) => {
            this.inoutLoading = false
            this.inoutTableVisible = false
            reject(error)
          })
      })
    },
    // 搜索按钮的点击事件，查询数据
    searchTask() {
      if (this.taskOpenDate) {
        this.taskOpenDateBegin = parseTime(this.taskOpenDate[0])
        this.taskOpenDateEnd = parseTime(this.taskOpenDate[1])
      }
      if (this.taskEndDate) {
        this.taskEndDateBegin = parseTime(this.taskEndDate[0])
        this.taskEndDateEnd = parseTime(this.taskEndDate[1])
      }
      let queryParams = {
        taskIds: this.taskIds,
        input: this.nodeNameInput,
        taskOpenDate: this.taskOpenDate,
        taskEndDate: this.taskEndDate,
        taskOpenDateBegin: this.taskOpenDateBegin,
        taskOpenDateEnd: this.taskOpenDateEnd,
        taskEndDateBegin: this.taskEndDateBegin,
        taskEndDateEnd: this.taskEndDateEnd,
        outputRecordBegin: this.outputRecordBegin,
        outputRecordEnd: this.outputRecordEnd,
        runningTimeBegin: this.runningTimeBegin,
        runningTimeEnd: this.runningTimeEnd,
        cpuConsumptionBegin: this.cpuConsumptionBegin,
        cpuConsumptionEnd: this.cpuConsumptionEnd,
        memoryConsumptionBegin: this.memoryConsumptionBegin,
        memoryConsumptionEnd: this.memoryConsumptionEnd,
        projectNameFilterList: this.tableFilterHeader.projectNameFilterList,
        statusFilterList: this.tableFilterHeader.statusFilterList,
        prgTypeFilterList: this.tableFilterHeader.prgTypeFilterList,
        businessNameFilterList: this.tableFilterHeader.businessNameFilterList,
        pageNum: this.tablePaginationParameter.currentPage,
        pageSize: this.tablePaginationParameter.pageSize,
        sortName: this.tableParameter.column,
        sortBy: this.tableParameter.order,
      }
      this.loading = true
      getTaskInfo(queryParams)
        .then((response) => {
          let pageValue = response.data.pageInfoMap
          if (pageValue === null) {
            this.tableData = []
            this.tablePaginationParameter.totalCount = 0
          } else {
            this.tableData = pageValue.rows
            this.tableData.forEach((item, index) => {
              item.rowNumber =
                (this.tablePaginationParameter.currentPage - 1) *
                  this.tablePaginationParameter.pageSize +
                1 +
                index
            })
            this.tablePaginationParameter.totalCount = pageValue.total
          }
          this.tableFilterHeader.projectNameShowList =
            response.data.projectNameShowList
          this.tableFilterHeader.statusShowList = response.data.statusShowList
          this.tableFilterHeader.prgTypeShowList = response.data.prgTypeShowList
          this.tableFilterHeader.businessShowList =
            response.data.businessShowList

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
      this.searchTask()
    },
    // 收缩栏
    extendClickShow(arrow) {
      if (this.extendShow) {
        this.extendShow = false
        arrow.className = 'el-icon-arrow-down'
        arrow.text = ' 更多'
        this.showOtherParamer
          ? (this.showOtherParamer = false)
          : (this.showOtherParamer = true)
      } else {
        this.extendShow = true
        arrow.className = 'el-icon-arrow-up'
        arrow.text = ' 收起'
        this.showOtherParamer
          ? (this.showOtherParamer = false)
          : (this.showOtherParamer = true)
      }
    },

    //-----------------分页插件会用到的方法 --------------------------
    // 每页大小改变之后的效果
    handleSizeChange(val) {
      this.tablePaginationParameter.pageSize = val
      this.searchTask()
    },
    // 第几页发生改变之后的效果
    handleCurrentChange(val) {
      this.tablePaginationParameter.currentPage = val
      this.searchTask()
    },
    //-----------------分页插件会用到的方法 --------------------------
    // 表格的选择框条件改变后的触发事件
    tableFilterChange(filters) {
      //  字段的 column-index
      let rowName = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        rowName = i
        val = filters[i]
      }
      if (val != null) {
        if (val.length === 0) {
          val = null
        }
      }

      // 点击筛选之后的触发事件，重新存储筛选到的数据
      if (rowName === 'projectName') {
        this.tableFilterHeader.projectNameFilterList = val
      } else if (rowName === 'status') {
        this.tableFilterHeader.statusFilterList = val
      } else if (rowName === 'prgType') {
        this.tableFilterHeader.prgTypeFilterList = val
      } else if (rowName === 'businessName') {
        this.tableFilterHeader.businessNameFilterList = val
      } else {
        this.$message.error('表头字段：' + rowName + '没有做出筛选事件')
      }
      // 重新查询表的信息
      this.searchTask()
    },
    collapseClick(target) {
      if (this.activeNames === '1') {
        this.activeNames = '0'
        target.className = 'el-icon-caret-bottom collapseicon'
      } else {
        this.activeNames = '1'
        target.className = 'el-icon-caret-top collapseicon'
      }
    },
    // ---------------------
    initTableData() {
      this.tableData = []
      this.tablePaginationParameter.currentPage = 1
      this.tablePaginationParameter.pageSize = 10
      this.tablePaginationParameter.totalCount = 0
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
  },
}
</script>

<style scoped>
.other-query .el-collapse-item__content {
  padding-bottom: 10px;
}
/*收缩栏*/
.trapezoid {
  transform: perspective(2em) rotateX(-10deg);
  /*background-color: papayawhip;*/
  background-color: white;
  height: 20px;
  margin-top: -5px;
  width: 70px;
  /*border: 1px dashed rgb(220, 223, 230);*/
  border: 1px dashed rgb(220, 223, 230);
  border-top: none;
  margin-left: 48%;
  /*<!--box-shadow:0px -1px 2px papayawhip;-->*/
}
/*虚线*/
.dotted-line {
  border-bottom: 1px dashed #dcdfe6;
  /*margin-top: 10px;*/
}
/*搜索条件行间距*/
.searchLineSpacing {
  /*margin-top: 5px;*/
  font-size: 14px;
  .el-range-separator {
    margin-right: 5px;
  }
}

.el-row + .el-row {
  padding-top: 10px;
}

div >>> .el-collapse-item__header {
  border: none;
  height: 0;
}

div >>> .el-collapse-item__arrow {
  display: none;
}

div >>> .el-collapse {
  border: none;
}

div >>> .el-collapse-item__wrap {
  border: none;
}

div >>> .el-collapse-item {
  border: none;
}
</style>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';

.btn-groups {
  margin-left: 350px;
  margin-top: 5px;
  text-align: center;
  border: 1px solid $mainColor;
  height: 30px;
  width: 472px;

  .handle-btn {
    width: 70px;

    &:hover {
      @include transitionBg;
    }
  }
}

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
  color: $mainColor;
  width: 100%;
  height: 100%;
}

.my-pointer {
  color: $mainColor;
  cursor: pointer;
}
</style>
