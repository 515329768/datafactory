<template>
  <div>
    <el-card
      class="box-card cardClass"
      :style="{ height: scrollerHeight }"
      body-style="padding:0px;"
      shadow="never"
    >
      <div class="content-wrap">
        <div class="main-content">
          <div class="cont-menu mb-m">
            <el-form ref="form" :model="form" label-width="66px" size="small">
              <el-row>
                <el-col :span="4">
                  <el-form-item label="操作类型">
                    <el-select
                      v-model="form.operationType"
                      placeholder="请选择操作类型"
                      clearable
                    >
                      <el-option
                        v-for="item in operationTypeData"
                        :key="item"
                        :label="item"
                        :value="item"
                      >
                      </el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="4">
                  <el-form-item label="流程名称">
                    <el-input v-model="form.process_name_"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="4">
                  <el-form-item label="事务名称">
                    <el-input v-model="form.affairName"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="开始时间">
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
                      v-model="form.startTime"
                      type="date"
                      placeholder="起始日期"
                      value-format="yyyy-MM-dd"
                    >
                    </el-date-picker>
                    <span> ~ </span>
                    <el-date-picker
                      :shortcuts="pickerEndTime && pickerEndTime.shortcuts"
                      :disabled-date="
                        pickerEndTime && pickerEndTime.disabledDate
                      "
                      :cell-class-name="
                        pickerEndTime && pickerEndTime.cellClassName
                      "
                      class="datePicker"
                      size="small"
                      v-model="form.endTime"
                      type="date"
                      placeholder="截止日期"
                      value-format="yyyy-MM-dd"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="4" style="margin-left: -20px">
                  <el-button size="small" class="search-btn" @click="queryList">
                    查询
                  </el-button>
                  <el-button
                    size="small"
                    class="search-btn"
                    @click="resetQuery"
                  >
                    重置
                  </el-button>
                </el-col>
              </el-row>
            </el-form>
          </div>
          <div class="cont-table">
            <el-table
              stripe
              border
              ref="doingAffairTable"
              :data="tableData"
              tooltip-effect="light"
              size="small"
              :height="tableHeight"
              :header-cell-style="{ height: '38px', padding: '0px 0' }"
              :cell-style="{ height: '30px', padding: '3px 0' }"
              v-loading="loading"
              @sort-change="sortChangeTable"
              @filter-change="filterChange"
            >
              <el-table-column
                prop="operationType"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="操作类型"
                sortable="custom"
              >
                <template slot-scope="scope">
                  <span>{{
                    handleOperationType(scope.row.operationType)
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="affairname"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="事务名称"
                width="350"
                sortable="custom"
              >
                <template slot-scope="scope">
                  <span class="my-pointer" @click="viewAffairInfo(scope.row)">{{
                    scope.row.affairname
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="name_"
                align="center"
                min-width="110"
                show-overflow-tooltip
                label="参与环节"
                :filters="nameFilter"
                column-key="name_"
                sortable="custom"
              />
              <el-table-column
                prop="create_time_"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="创建时间"
                sortable="custom"
              />
              <el-table-column
                prop="process_name_"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="流程名称"
                sortable="custom"
              />
              <el-table-column
                prop="startusername"
                align="center"
                min-width="100"
                show-overflow-tooltip
                label="发起人"
                :filters="startUserNameFilter"
                column-key="startusername"
                sortable="custom"
              />
              <el-table-column
                prop="start_organ_name"
                align="center"
                min-width="110"
                show-overflow-tooltip
                label="发起部门"
                :filters="startOrganNameFilter"
                column-key="start_organ_name"
                sortable="custom"
              />
              <el-table-column
                prop="status"
                align="center"
                show-overflow-tooltip
                label="状态"
                width="100"
                sortable="custom"
                column-key="status"
                :filters="[
                  { text: '已办', value: '1' },
                  { text: '挂起', value: '2' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
              >
                <template slot-scope="scope">
                  <span v-if="scope.row.suspension_state_ == '2'">挂起</span>
                  <span v-else>已办</span>
                </template>
              </el-table-column>
              <el-table-column
                prop="executeStatus"
                align="center"
                show-overflow-tooltip
                label="执行结果"
                width="120"
                sortable="custom"
                column-key="executeStatus"
                :filters="[
                  { text: '成功', value: '成功' },
                  { text: '失败', value: '失败' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
              />
              <el-table-column label="操作" width="120" align="center">
                <template slot-scope="scope">
                  <i
                    class="icon-callback"
                    @click="handleCallback(scope.row)"
                    title="召回"
                  ></i>
                  <i
                    class="icon-track"
                    @click="handleTrack(scope.row)"
                    title="流程跟踪"
                  ></i>
                  <i
                    v-if="scope.row.executeStatus == '失败'"
                    class="icon-view"
                    @click="handleView(scope.row)"
                    title="执行结果详情查看"
                  ></i>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
              style="text-align: right; margin: 10px 0"
              :current-page="currentPage"
              :page-size="pageSize"
              :page-sizes="pageSizes"
              :total="totalCount"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
        </div>
      </div>
      <!--流程跟踪弹框-->
      <el-dialog
        class="trackDialog"
        :title="trackTitle"
        :visible.sync="trackDialogVisible"
        :close-on-click-modal="false"
      >
        <div id="approveIframe" v-if="trackUrl">
          <iframe
            :src="trackUrl"
            frameborder="0"
            style="width: 800px; margin: 0px auto; height: 600px"
          ></iframe>
        </div>
      </el-dialog>
      <!--执行结果详情弹框-->
      <el-dialog
        class="viewDialog"
        :title="viewTitle"
        :visible.sync="viewDialogVisible"
        :close-on-click-modal="false"
        @close="closeViewDialog"
      >
        <el-form
          :model="resultForm"
          ref="resultForm"
          label-width="100px"
          size="small"
        >
          <el-form-item label="执行结果：" prop="executeStatus">
            <el-input
              v-model="resultForm.executeStatus"
              disabled="disabled"
            ></el-input>
          </el-form-item>
          <el-form-item label="执行结果详情：" prop="executeMessage">
            <el-input
              type="textarea"
              v-model="resultForm.executeMessage"
              rows="10"
              disabled="disabled"
            ></el-input>
          </el-form-item>
        </el-form>
      </el-dialog>
    </el-card>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import {
  getOperationTypeData,
  getDoneAffairList,
  callbackAffair,
} from '@/api/approvalCenter'

export default {
  components: {},
  name: 'doingAffairList',
  data() {
    return {
      loading: false,
      totalCount: 0,
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      sortName: '',
      sortOrder: '',
      name: '',
      startUserName: '',
      startOrganName: '',
      status: '',
      executeStatus: '',
      form: {
        operationType: '',
        process_name_: '',
        affairName: '',
        startTime: '',
        endTime: '',
      },
      resultForm: {
        executeStatus: '',
        executeMessage: '',
      },
      userId: '',
      userName: '',
      nameFilter: [],
      startUserNameFilter: [],
      startOrganNameFilter: [],
      operationTypeData: [],
      tableData: [],
      allDataList: [],
      trackTitle: '流程跟踪',
      viewTitle: '执行结果详情',
      trackDialogVisible: false,
      viewDialogVisible: false,
      trackUrl: '',
    }
  },
  created() {
    sessionStorage.setItem('pageIndex', 'done')
    this.userId = sessionStorage.getItem('userId')
    this.userName = sessionStorage.getItem('userName')
    this.getOperationTypeData()
  },
  methods: {
    // 操作类型获取
    getOperationTypeData() {
      let _this = this
      getOperationTypeData()
        .then((response) => {
          _this.operationTypeData = response.data
          _this.queryList()
        })
        .catch((error) => {})
    },
    // 操作类型处理
    handleOperationType(operationType) {
      let operationTypeHandled = ''
      for (let i = 0; i < this.operationTypeData.length; i++) {
        if (operationType.indexOf(this.operationTypeData[i]) != -1) {
          operationTypeHandled = this.operationTypeData[i]
          break
        }
      }
      return operationTypeHandled
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
    // 表格初始化
    initPagination() {
      this.currentPage = 1
      this.pageSize = 20
      this.totalCount = 0
      this.tableData = []
      this.allDataList = []
    },
    // 清除排序效果
    clearSort() {
      let sortThs = document.getElementsByClassName('is-sortable')
      if (sortThs && sortThs.length > 0) {
        for (let i = 0; i < sortThs.length; i++) {
          if (sortThs[i].classList.contains('ascending')) {
            sortThs[i].classList.remove('ascending')
          }
          if (sortThs[i].classList.contains('descending')) {
            sortThs[i].classList.remove('descending')
          }
        }
      }
    },
    // 查询操作
    queryList() {
      let _this = this
      let query = {
        ..._this.form,
        name: _this.name,
        startUserName: _this.startUserName,
        startOrganName: _this.startOrganName,
        status: _this.status,
        executeStatus: _this.executeStatus,
        userId: _this.userId,
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        getDoneAffairList(JSON.stringify(query))
          .then((response) => {
            resolve(response)
            _this.loading = false

            let obj = response.data

            _this.allDataList = obj.rows
            _this.currentPage = 1
            _this.allDataList.sort(function (a, b) {
              return new Date(b.create_time_) - new Date(a.create_time_)
            })
            _this.tableData = _this.allDataList.slice(
              (_this.currentPage - 1) * _this.pageSize,
              _this.currentPage * _this.pageSize
            )
            _this.totalCount = _this.allDataList.length
            _this.nameFilter = _this.handleSetData(obj.nameSet)
            _this.startUserNameFilter = _this.handleSetData(
              obj.startUserNameSet
            )
            _this.startOrganNameFilter = _this.handleSetData(
              obj.startOrganNameSet
            )
            _this.clearSort()
          })
          .catch((error) => {
            reject(error)
            _this.initPagination()
            _this.loading = false
          })
      })
    },
    // 过滤项处理
    handleSetData(setData) {
      let filterData = []
      if (setData && setData.length > 0) {
        for (let val of setData.values()) {
          if (val) {
            let dataMap = {}
            dataMap['text'] = val
            dataMap['value'] = val
            filterData.push(dataMap)
          }
        }
      }
      return filterData
    },
    // 重置查询条件
    resetQuery() {
      this.form = {}
    },
    // 每页展示条数选择
    handleSizeChange(val) {
      this.pageSize = val
      this.tableData = this.allDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    // 分页
    handleCurrentChange(val) {
      this.currentPage = val
      this.tableData = this.allDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    // 排序
    sortChangeTable(data) {
      console.log(data)
      let _this = this
      _this.sortListData(_this.allDataList, data.prop, data.order)
      this.tableData = this.allDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    sortListData(list, key, order) {
      if (key == 'create_time_') {
        list.sort(function (a, b) {
          if (order === 'ascending') {
            return new Date(a.create_time_) - new Date(b.create_time_)
          } else if (order === 'descending') {
            return new Date(b.create_time_) - new Date(a.create_time_)
          } else {
            return 0
          }
        })
      } else {
        list.sort(function (a, b) {
          if (order === 'ascending') {
            return a[key] ? a[key].localeCompare(b[key]) : b[key] ? -1 : 0
          } else if (order === 'descending') {
            return b[key] ? b[key].localeCompare(a[key]) : a[key] ? -1 : 0
          } else {
            return 0
          }
        })
      }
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
    // 表格筛选触发事件
    filterChange(filters) {
      let _this = this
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
      if (row == 'name_') {
        _this.name = val
      } else if (row == 'startusername') {
        _this.startUserName = val
      } else if (row == 'start_organ_name') {
        _this.startOrganName = val
      } else if (row == 'status') {
        _this.status = val
      } else if (row == 'executeStatus') {
        _this.executeStatus = val
      }
      _this.queryList()
    },
    // 过滤
    filterStatus(value, row) {
      return true
    },
    // 查看事务
    viewAffairInfo(row) {
      var censor_url_ = row.censor_url_ + '&wfType=1'
      window.location.href = censor_url_
    },
    // 召回处理
    handleCallback(row) {
      let _this = this
      _this
        .$confirm('该流程将退回至自己办理环节，确认召回吗？', '召回提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        .then(() => {
          let param = {
            proc_inst_id_: row.proc_inst_id_,
            task_def_key_: row.task_def_key_,
            user_id: _this.userId,
            sys_id_: row.sys_id_,
          }
          _this.loading = true
          return new Promise((resolve, reject) => {
            callbackAffair(JSON.stringify(param))
              .then((response) => {
                _this.loading = false
                _this.sendMessage(response.msg, 'success')

                _this.queryList()
                resolve(response)
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 流程跟踪处理
    handleTrack(row) {
      this.trackUrl =
        '/SynWF/wf/jsp/pageProcess.jsp?processDefinitionId=' +
        row.proc_def_id_ +
        '&processInstanceId=' +
        row.proc_inst_id_
      this.trackDialogVisible = true
    },
    // 执行结果详情
    handleView(row) {
      this.viewDialogVisible = true
      this.resultForm = {
        executeStatus: row.executeStatus,
        executeMessage: row.executeMessage,
      }
    },
    // 执行结果详情弹框关闭
    closeViewDialog() {
      this.viewDialogVisible = false
      this.$refs['resultForm'].resetFields()
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 125 + 'px'
    },
    pickerStartTime: function () {
      let _this = this
      return {
        disabledDate: (time) => {
          if (_this.form.endTime) {
            let endTime = _this.form.endTime.replace(/-/g, '/')
            return time.getTime() > new Date(endTime)
          }
        },
      }
    },
    pickerEndTime: function () {
      let _this = this
      return {
        disabledDate: (time) => {
          if (_this.form.startTime) {
            let startTime = _this.form.startTime.replace(/-/g, '/')
            return time.getTime() < new Date(startTime)
          }
        },
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.content-wrap {
  display: flex;
  flex-direction: row;
  height: 100%;

  .main-content {
    width: 100%;
    background-color: #fff;

    .cont-menu {
      width: 100%;
      display: flex;
      justify-content: space-between;
      padding: 0 2px;
      .search-btn {
        height: 30px;
        margin-left: 5px;
        width: 70px;
        border-color: $mainColor;
        color: $mainColor;
        white-space: nowrap;
        background-color: white;
        font-size: 13px;
        &:hover {
          @include transitionBg;
        }
      }
      .el-date-editor.el-input,
      .el-date-editor.el-input__inner {
        width: 45%;
      }

      .el-form-item--small.el-form-item {
        margin-bottom: 0px;
      }
    }

    .cont-table {
      .icon-callback {
        cursor: pointer;
        display: inline-block;
        vertical-align: middle;
        text-align: center;
        color: transparent;
        width: 20px;
        height: 14px;
        background: url(../../../assets/image/icon-callback.png) no-repeat
          center;
      }

      .icon-view {
        cursor: pointer;
        display: inline-block;
        vertical-align: middle;
        text-align: center;
        color: transparent;
        width: 20px;
        height: 14px;
        background: url(../../../assets/image/icon-view.png) no-repeat center;
      }

      .icon-track {
        cursor: pointer;
        display: inline-block;
        vertical-align: middle;
        text-align: center;
        color: transparent;
        width: 20px;
        height: 14px;
        background: url(../../../assets/image/icon-track.png) no-repeat center;
      }
    }
  }
}

.cardClass {
  margin: 15px 15px;
  border: 0;
}
.my-pointer {
  color: $mainColor;
  cursor: pointer;
}
</style>

<style>
.trackDialog .el-dialog {
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
  min-width: 800px;
}

.trackDialog .el-dialog__body {
  flex: 1;
  overflow-y: auto;
  padding: 0 !important;
}

.viewDialog .el-dialog {
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
  min-width: 800px;
}

.viewDialog .el-input.is-disabled .el-input__inner,
.viewDialog .el-textarea.is-disabled .el-textarea__inner {
  background-color: #fff;
  color: #606266;
  cursor: default;
  resize: none;
}

.cont-menu .el-form-item__label {
  padding: 0 5px 0 0;
}
.cont-menu .el-input--small .el-input__inner {
  height: 30px;
  line-height: 30px;
  vertical-align: top;
}
</style>
