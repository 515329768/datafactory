<template>
  <el-card
    class="billing-alarm-card"
    shadow="never"
    :style="{ height: scrollerHeight }"
  >
    <div class="content">
      <div class="modelTitle">对账详情</div>
      <div>
        <div style="">
          <el-form
            ref="form"
            :model="queryForm"
            label-width="90px"
            size="small"
          >
            <el-row>
              <el-col :span="4">
                <el-form-item label="包序号">
                  <el-input v-model="queryForm.dataNo" clearable></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item label="接入任务名称">
                  <el-input v-model="queryForm.dataName" clearable></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item label="推送节点">
                  <el-input v-model="queryForm.macAddress" clearable></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="时间：">
                  <el-date-picker
                    :shortcuts="pickerStartTime && pickerStartTime.shortcuts"
                    :disabled-date="
                      pickerStartTime && pickerStartTime.disabledDate
                    "
                    :cell-class-name="
                      pickerStartTime && pickerStartTime.cellClassName
                    "
                    class="datePicker"
                    size="small"
                    v-model="queryForm.startTime"
                    type="date"
                    placeholder="起始时间"
                    value-format="yyyy-MM-dd"
                  >
                  </el-date-picker>
                  <span> ~ </span>
                  <el-date-picker
                    :shortcuts="pickerEndTime && pickerEndTime.shortcuts"
                    :disabled-date="pickerEndTime && pickerEndTime.disabledDate"
                    :cell-class-name="
                      pickerEndTime && pickerEndTime.cellClassName
                    "
                    class="datePicker"
                    size="small"
                    v-model="queryForm.endTime"
                    type="date"
                    placeholder="截止时间"
                    value-format="yyyy-MM-dd"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item>
                  <el-button
                    size="small"
                    class="handler-button"
                    @click="queryList()"
                    style="outline: 0"
                    type="primary"
                    >查询</el-button
                  >
                  <el-button
                    size="small"
                    class="handler-button"
                    @click="exportList()"
                    style="outline: 0"
                    >导出</el-button
                  >
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>

        <div style="height: calc(100vh - 132px)">
          <SynTable
            ref="statisticsTable"
            :data="accessBillListData"
            v-loading="loading"
            @filter-change="filterChangeTable"
            :row-class-name="tableRowClass"
            highlight-current-row
            :header-cell-style="{ height: '38px', padding: '0px 0' }"
            :cell-style="{ height: '30px', padding: '3px 0' }"
            @sort-change="sortChangeTable"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :pager="pageDetail"
            :columns="cols"
          >
            <template slot-scope="scope" slot="row-status">
              <el-icon style="font-size: 16px; color: green"
                ><el-icon-check
              /></el-icon>
              <el-icon style="font-size: 16px; color: red"
                ><el-icon-close
              /></el-icon>
            </template>
          </SynTable>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import { Check as ElIconCheck, Close as ElIconClose } from '@element-plus/icons'
import {
  getDataReconciliationDetailList,
  exportDataReconciliationDetailList,
} from '@/api/accessDataBilling'
import { ElMessage as Message } from 'element-plus'
import { parseTime } from '@/utils/index'

export default {
  components: {
    ElIconCheck,
    ElIconClose,
  },
  name: 'accessBillList',
  data() {
    return {
      filteredStatus: '',
      queryForm: {
        dataNo: '',
        dataName: '',
        startTime: '',
        endTime: '',
        dataTime: '',
        macAddress: '',
        taskNode: '',
      },
      loading: false,
      accessBillListData: [],
      pageDetail: {
        pageNo: 1,
        limit: 20,
        total: 0,
        sizes: [10, 20, 30, 50, 100],
      },
      sortTableDict: {
        column: '',
        order: '',
      },
      searchFlag: true,
      cols: [
        {
          prop: 'dataNo',
          label: '包序号',
        },

        {
          prop: 'dataName',
          label: '接入任务名称',
          'min-width': 120,
          'show-overflow-tooltip': true,
        },

        {
          prop: 'dataTime',
          label: '时间',
          'min-width': 120,
          'show-overflow-tooltip': true,
          sortable: 'custom',
        },
        {
          prop: 'macAddress',
          label: '推送节点(MAC地址)',
          'min-width': 120,
          'show-overflow-tooltip': true,
        },
        {
          prop: 'sendNum',
          label: '分发记录数(万)',
          'min-width': 100,
          'show-overflow-tooltip': true,
          sortable: 'custom',
        },
        {
          prop: 'sendSize',
          label: '分发物理量(M)',
          'min-width': 100,
          'show-overflow-tooltip': true,
          sortable: 'custom',
        },
        {
          prop: 'receiveNum',
          label: '接收记录数(万)',
          'min-width': 100,
          'show-overflow-tooltip': true,
          sortable: 'custom',
        },
        {
          prop: 'receiveSize',
          label: '接收物理量(M)',
          'min-width': 100,
          'show-overflow-tooltip': true,
          sortable: 'custom',
        },

        {
          prop: 'status',
          'column-key': 'status',
          label: '状态',
          filters: [
            { text: '正常', value: '正常' },
            { text: '异常', value: '异常' },
          ],
          'filter-multiple': true,
          'filter-method': this.filteredStatus,
        },
      ],
    }
  },
  mounted() {
    this.initDatePicker()
    this.queryForm.dataName = this.$route.query.dataName
    if (this.queryForm.dataName) {
      this.queryForm.dataTime = this.$route.query.dataTime
      this.queryForm.taskNode = this.$route.query.macAddress
      this.queryForm.endTime = ''
      this.searchFlag = false
      this.queryList()
    }
  },
  methods: {
    // 截止时间初始化
    initDatePicker() {
      let today = new Date()
      let timeToday = parseTime(today, '{y}-{m}-{d}')
      this.queryForm.endTime = timeToday
    },
    // 查询数据
    queryList() {
      let _this = this
      _this.loading = true
      if (_this.searchFlag) {
        _this.queryForm.dataTime = ''
      }
      let params = {
        ..._this.queryForm,
        status: _this.filteredStatus,
        sortName: _this.sortTableDict.column
          ? _this.sortTableDict.column
          : 'dataTime',
        sortOrder: _this.sortTableDict.order
          ? _this.sortTableDict.order
          : 'desc',
        pageNum: _this.pageDetail.pageNo,
        pageSize: _this.pageDetail.limit,
      }
      return new Promise((resolve, reject) => {
        getDataReconciliationDetailList(params)
          .then((response) => {
            resolve(response)
            _this.loading = false
            _this.pageDetail.total = response.data.total
            _this.accessBillListData = response.data.rows
            _this.queryForm.taskNode = ''
            _this.searchFlag = true
          })
          .catch((error) => {
            _this.loading = false
            _this.initTable()
            reject('数据对账详情查询接口报错' + error)
          })
      })
    },
    // 导出EXCEL
    exportList() {
      let _this = this
      let params = {
        ..._this.queryForm,
        chainRatio: _this.filterChainRatio,
        sortName: _this.sortTableDict.column
          ? _this.sortTableDict.column
          : 'dataTime',
        sortOrder: _this.sortTableDict.order
          ? _this.sortTableDict.order
          : 'desc',
        pageNum: _this.pageDetail.pageNo,
        pageSize: _this.pageDetail.limit,
      }
      return new Promise((resolve, reject) => {
        //需去设置方法的第四个参数为"arraybuffer"
        exportDataReconciliationDetailList(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据对账详情.xls'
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
    // 过滤
    filterStatus(value, row) {
      return true
    },
    // 改变页面大小处理
    handleSizeChange(val) {
      this.pageDetail.limit = val
      this.queryList()
    },
    // 翻页处理
    handleCurrentChange(val) {
      this.pageDetail.pageNo = val
      this.queryList()
    },
    // 初始化表格
    initTable() {
      this.accessBillListData = []
      this.pageDetail.total = 0
      this.pageDetail.pageNo = 1
      this.pageDetail.limit = 20
    },
    // 表头的字段筛选
    filterChangeTable(filters) {
      //  字段的 column-index
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
      // 项目名称
      if (row == 'status') {
        this.filteredStatus = val
      }
      this.queryList()
    },
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    // 提示信息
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
    // 行样式
    tableRowClass({ row, rowIndex }) {
      if (rowIndex % 2 !== 0) {
        return 'bgf8f9fc'
      } else {
        return ''
      }
    },
    // 时间选择
    dataTimeChanged() {
      this.queryList()
    },
    // 过滤
    filterStatus(value, row) {
      return true
    },
    // 排序
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      if (column.indexOf('Str') != -1) {
        this.sortTableDict.column = column.replace('Str', '')
      } else {
        this.sortTableDict.column = column
      }
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.column = ''
        this.sortTableDict.order = ''
      }
      // 重新获取表格中的数据
      this.queryList()
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    pickerStartTime: function () {
      let _this = this
      return {
        disabledDate: (time) => {
          if (_this.queryForm.endTime) {
            let endTime = _this.queryForm.endTime.replace(/-/g, '/')
            return time.getTime() > new Date(endTime)
          }
        },
      }
    },
    pickerEndTime: function () {
      let _this = this
      return {
        disabledDate: (time) => {
          if (_this.queryForm.startTime) {
            let startTime = _this.queryForm.startTime.replace(/-/g, '/')
            return time.getTime() < new Date(startTime)
          }
        },
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/sass-variables.scss';
.billing-alarm-card {
  padding: 12px 20px 0px;
  border: 0;
  border-radius: 0;
  .el-date-editor.el-input {
    width: 200px;
  }
}

.handler-button {
  width: 70px;
  height: 30px;
  border-radius: 2px;
  border-color: $mainColor;
  color: $mainColor;
  white-space: nowrap;
  background-color: white;
  font-size: 13px;
  display: inline-block;
  vertical-align: top;
  &:hover {
    outline: 0;
    @include transitionBg;
  }
}
/deep/ .el-table__body tr.current-row > td {
  background-color: #edf7ff !important;
}
/deep/ tr.el-table__row:hover > td {
  background-color: rgb(238, 238, 238) !important;
}
/deep/ tr.el-table__row.bgf8f9fc {
  background-color: #f8f9fc;
}
</style>

<style lang="scss">
@import 'src/styles/sass-variables.scss';
.billing-alarm-card .el-card__body {
  padding: 0;
}
.billing-alarm-card .el-form-item--small.el-form-item {
  margin-bottom: 12px;
}
.el-table .cell {
  white-space: pre-line;
}
.billing-alarm-card .el-form-item--small .el-form-item__content {
  height: 30px;
}
</style>
