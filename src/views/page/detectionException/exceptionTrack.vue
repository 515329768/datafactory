<template>
  <div>
    <el-card
      class="box-card cardClass"
      shadow="never"
      style="padding: 15px"
      body-style="padding:0px;"
    >
      <div class="content-wrap">
        <div class="main-content">
          <div style="float: left; margin-bottom: 10px">
            <div class="track-search">
              <simple-search
                @suggestions="dataNameSuggestions"
                placehodlerContent="请输入数据名称关键字"
                @search="search"
                @handleEnterKey="search"
              ></simple-search>
            </div>
          </div>
          <div style="float: right">
            <el-button @click="onExport" size="small">导出</el-button>
          </div>
          <div class="cont-table">
            <!-- :style="{overflow:'auto',height:tableHeight}"  :max-height="tableHeight" -->
            <el-table
              class="table-lined"
              border
              ref="exceptionTable"
              :data="onlineDataList"
              tooltip-effect="light"
              size="small"
              :height="tableHeight"
              :highlight-current-row="isHightLight"
              v-loading="onlineTableLoading"
              @sort-change="sortChangeTable"
              @filter-change="trackFilterChange"
              @row-click="rowClickviewStatus"
              :class="{ isControlStyle: isControlStyle }"
            >
              <!-- <el-table-column type="selection" align="center" :selectable="checkSelectable"> </el-table-column> -->
              <el-table-column
                min-width="110"
                prop="dataName"
                align="center"
                show-overflow-tooltip
                label="数据名称"
                sortable="custom"
              ></el-table-column>

              <el-table-column
                min-width="100"
                prop="type"
                label="检测类型"
                show-overflow-tooltip
                :filters="[
                  { text: '离线表', value: 'offline' },
                  { text: '实时文件', value: 'online' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="type"
                align="center"
              >
                <template #default="scope">
                  <span v-if="scope.row.type == 'offline'">离线表</span>
                  <span v-else-if="scope.row.type == 'online'">实时状态</span>
                </template>
              </el-table-column>
              <el-table-column
                min-width="100"
                prop="tableNameEN"
                align="center"
                show-overflow-tooltip
                label="表名"
                sortable="custom"
              ></el-table-column>
              <el-table-column
                min-width="120"
                prop="fieldsNumber"
                align="center"
                show-overflow-tooltip
                label="数据项数"
                sortable="custom"
              ></el-table-column>

              <el-table-column
                min-width="130"
                prop="detectFieldsNumber"
                align="center"
                show-overflow-tooltip
                label="检测数据项数"
                sortable="custom"
              />
              <el-table-column
                min-width="120"
                prop="detectNormNumber"
                align="center"
                show-overflow-tooltip
                label="检测指标数"
                sortable="custom"
              />

              <el-table-column
                min-width="120"
                prop="errorFieldsNumber"
                align="center"
                show-overflow-tooltip
                label="发现问题数"
                sortable="custom"
              />

              <el-table-column
                min-width="130"
                prop="unHandleNumber"
                align="center"
                show-overflow-tooltip
                label="待处理问题数"
                sortable="custom"
              />

              <el-table-column
                min-width="120"
                prop="governProcessStatus"
                label="治理流程状态"
                show-overflow-tooltip
                :filters="[
                  { text: '待治理', value: 'UNCONFIRMED' },
                  { text: '治理中', value: 'ING' },
                  { text: '治理完成', value: 'FINISHED' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="governProcessStatus"
                align="center"
              >
                <template #default="scope">
                  <span v-if="scope.row.governProcessStatus == 'UNCONFIRMED'"
                    >待治理</span
                  >
                  <span v-else-if="scope.row.governProcessStatus == 'ING'"
                    >治理中</span
                  >
                  <span v-else-if="scope.row.governProcessStatus == 'FINISHED'"
                    >治理完成</span
                  >
                </template>
              </el-table-column>

              <el-table-column
                min-width="120"
                prop="auditStatus"
                align="center"
                show-overflow-tooltip
                label="审核状态"
                :filters="[
                  { text: '通过', value: 'PASS' },
                  { text: '不通过', value: 'MISS' },
                  { text: '未审核', value: 'UNCONFIRMED' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="auditStatus"
              >
                <template #default="scope">
                  <span v-if="scope.row.governProcessStatus === 'ING'">
                    <span v-if="scope.row.auditStatus == 'PASS'">通过</span>
                    <span v-else-if="scope.row.auditStatus == 'MISS'"
                      >不通过</span
                    >
                    <span v-else>未审核</span>
                  </span>
                  <span v-else>
                    <span
                      v-if="scope.row.auditStatus == 'PASS'"
                      class="view-status-btn"
                      @click="viewTrackStatus(scope.row.id)"
                      >通过</span
                    >
                    <span
                      v-else-if="scope.row.auditStatus == 'MISS'"
                      class="view-status-btn"
                      @click="viewTrackStatus(scope.row.id)"
                      >不通过</span
                    >
                    <span
                      v-else
                      class="view-status-btn"
                      @click="viewTrackStatus(scope.row.id)"
                      >未审核</span
                    >
                  </span>
                </template>
              </el-table-column>

              <el-table-column
                prop
                min-width="80"
                align="center"
                label="治理跟踪"
              >
                <template #default="scope">
                  <el-icon class="viewFormButton"><el-icon-view /></el-icon>
                </template>
              </el-table-column>
              <el-table-column
                min-width="160"
                prop="lastDetectTimeStr"
                align="center"
                show-overflow-tooltip
                label="最新检测日期"
                sortable="custom"
              ></el-table-column>
            </el-table>
            <el-pagination
              @size-change="handleOnlineSizeChange"
              @current-change="handleOnlineCurrentChange"
              style="text-align: right; margin: 10px 0 15px 0"
              :current-page="currentPage"
              :page-size="pageSize"
              :page-sizes="pageSizes"
              :total="totalCount"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
          <div class="dialog-common">
            <el-dialog
              title="导出设置"
              v-model="exportDialogVisible"
              :modal-append-to-body="false"
              :close-on-click-modal="false"
              style="width: 700px; margin: 0px auto"
            >
              <el-form :model="exportForm" ref="exportSettingForm" size="small">
                <el-form-item
                  label="文件格式:"
                  :label-width="formLabelWidth"
                  prop="fileType"
                >
                  <el-radio-group v-model="exportForm.fileType">
                    <el-row>
                      <el-radio label=".xls"
                        >xlsx(EXCEL2007及以上版本可正常显示)</el-radio
                      >
                      <el-radio label=".csv">csv</el-radio>
                      <!--<el-radio label=".doc">doc</el-radio>-->
                    </el-row>
                  </el-radio-group>
                </el-form-item>
              </el-form>
              <template #footer><div class="dialog-footer">
                <el-button
                  class="footer-btn-submit"
                  type="primary"
                  @click="exportDetectionAlarmList"
                  >导 出</el-button
                >
                <el-button class="footer-btn" @click="cancelDialog"
                  >取 消</el-button
                >
              </div></template>
            </el-dialog>
          </div>
        </div>
      </div>
    </el-card>
    <div
      class="status-class"
      :style="{ height: scrollerHeight }"
      :class="{ isControlStyle: isControlStyle }"
    >
      <el-dialog
        title="审核"
        v-model="statusDialogVisible"
        top="0"
        :modal="false"
        center
        custom-class="status-dialog"
        :close-on-click-modal="isFixedDialog"
        :close-on-press-escape="isFixedDialog"
        :show-close="isFixedDialog"
        @close="closeStatusDialog"
      >
        <el-form
          :model="auditForm"
          :rules="auditRules"
          ref="auditForm"
          label-width="90px"
          class="demo-ruleForm"
          size="small"
        >
          <el-form-item label="审核人" prop="personInfo">
            <el-input v-model="auditForm.personInfo"></el-input>
          </el-form-item>
          <el-form-item label="审核时间" prop="time">
            <el-date-picker
              v-model="auditForm.time"
              type="datetime"
              placeholder="选择日期时间"
              value-format="yyyy-MM-dd HH:mm:ss"
            ></el-date-picker>
          </el-form-item>
          <el-form-item label="原因" prop="reason" style="height: 200px">
            <el-input type="textarea" v-model="auditForm.reason"></el-input>
          </el-form-item>
        </el-form>
        <!-- <el-tooltip :content="'固定审核弹窗: ' + isFixedSwitchValue" placement="top">
            <el-switch
              active-color="#49d3a4"
              inactive-color="#ccc"
              active-value="是"
              inactive-value="否"
              v-model="isFixedSwitchValue"
              @change="setDialogIsFixed(isFixedSwitchValue)"
            ></el-switch>
          </el-tooltip>-->
        <template #footer><span class="dialog-footer">
          <el-button
            type="primary"
            @click="submitStatusInfo('auditForm', 'PASS')"
            >通过</el-button
          >
          <el-button
            type="primary"
            @click="submitStatusInfo('auditForm', 'MISS')"
            >不通过</el-button
          >
        </span></template>
        <div
          class="fixed-btn"
          @click="fixedHandle()"
          :class="{ fixd: fixed }"
        ></div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { View as ElIconView } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import { ElMessage as Message } from 'element-plus'
import {
  exceptionTrackInfoList,
  exportTableTrackInfo,
  exceptionTrackDataNameSuggest,
  getTrackInfo,
  saveOrUpdateAudit,
} from '../../../api/exceptionTrackProcess'

export default {
  components: {
    'simple-search': SimpleSearch,
    ElIconView,
  },
  name: 'exceptionTrack',
  data() {
    return {
      onlineTableLoading: false,
      totalCount: 0,
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      trackType: '',
      trackStatus: '',
      dataTrackStatus: '',
      currentInputVal: '',
      sortTableDict: {
        column: '',
        order: '',
      },
      onlineDataList: [],
      exportDialogVisible: false,
      statusDialogVisible: false,
      isFixedDialog: true,
      isFixedSwitchValue: '否',
      isControlStyle: false,
      isHightLight: false,
      statusId: '',
      formLabelWidth: '100px',
      exportForm: {
        fileType: '.xls',
      },
      exportParams: {},
      auditForm: {
        personInfo: '',
        time: '',
        reason: '',
      },
      auditRules: {
        personInfo: [
          { required: true, message: '请输入审核人', trigger: 'blur' },
        ],
        time: [
          {
            required: true,
            message: '请选择审核时间',
            trigger: 'blur',
          },
        ],
        reason: [{ required: true, message: '请填写原因', trigger: 'blur' }],
      },
      fixed: false,
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 220 + 'px'
    },
  },
  mounted() {
    this.init()
    this.getDetectionExceptionInfoList()
  },
  methods: {
    fixedHandle() {
      this.fixed = !this.fixed
      if (this.fixed) {
        this.isFixedDialog = false
        this.isControlStyle = true
      } else {
        this.isFixedDialog = true
        this.isControlStyle = false
      }
    },
    //单机每一行
    rowClickviewStatus(row) {
      if (this.isFixedDialog == false && this.statusDialogVisible == true) {
        if (row.governProcessStatus === 'ING') {
        } else {
          this.statusId = row.id
          this.getTrackStatus()
        }
      }
    },
    // 点击查看状态
    viewTrackStatus(id) {
      this.statusDialogVisible = true
      this.statusId = id
      this.isHightLight = true
      this.getTrackStatus()
    },
    // 获取审核状态的接口
    getTrackStatus() {
      let params = {
          id: this.statusId,
        },
        _this = this
      getTrackInfo(params)
        .then((response) => {
          if (response.data !== null) {
            _this.auditForm.personInfo = response.data.personInfo //审核人
            _this.auditForm.time = response.data.timeStr //审核日期
            _this.auditForm.reason = response.data.reason //原因
          } else {
            _this.auditForm.personInfo = '' //审核人
            _this.auditForm.time = '' //审核日期
            _this.auditForm.reason = '' //原因
          }
        })
        .catch(() => {
          _this.auditForm.personInfo = '' //审核人
          _this.auditForm.time = '' //审核日期
          _this.auditForm.reason = '' //原因
        })
    },
    async init() {
      this.initDatePicker()
    },
    // 初始化日期
    initDatePicker() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}')
      this.auditForm.time = timeToday
    },
    sortChangeTable(data) {
      console.log(data)
      // 点击的排序的字段
      let column = data.prop
      if (column == 'lastDetectTimeStr') {
        column = 'lastDetectTime'
      }
      let order = data.order
      this.sortTableDict.column = column
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.column = ''
        this.sortTableDict.order = ''
      }
      // 重新获取表格中的数据
      this.getDetectionExceptionInfoList()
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
    trackFilterChange(filters) {
      // 表格筛选条件发生改变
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
      // 检测类型
      if (row === 'type') {
        this.trackType = val
      } else if (row === 'governProcessStatus') {
        // 检测状态
        this.trackStatus = val
      } else if (row === 'auditStatus') {
        // 审核状态
        this.dataTrackStatus = val
      }
      this.getDetectionExceptionInfoList()
    },
    filterStatus(value, row) {
      return true
    },
    dataNameSuggestions(queryString, cb) {
      let params = {
        dataName: queryString,
        limit: '100',
      }
      exceptionTrackDataNameSuggest(params)
        .then((response) => {
          cb(response.data)
        })
        .catch(() => {
          cb([])
        })
    },
    search(value) {
      console.log('searchValue:', value)
      this.currentInputVal = value
      this.currentPage = 1 //当前页
      this.getDetectionExceptionInfoList()
    },
    // 改变页面数量处理
    handleOnlineSizeChange(val) {
      this.pageSize = val
      this.getDetectionExceptionInfoList()
    },
    // 翻页处理
    handleOnlineCurrentChange(val) {
      this.currentPage = val
      this.getDetectionExceptionInfoList()
    },
    // 查看操作
    viewForm(row) {
      this.$router.push({
        name: 'exceptionTrackProcess',
        query: {
          id: row.id,
        },
      })
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
    onExport() {
      let _this = this
      _this.exportDialogVisible = true
      _this.exportForm.fileType = '.xls'
    },
    getDetectionExceptionInfoList() {
      var _this = this
      let param = {
        currentPage: _this.currentPage, //当前页
        pageSize: _this.pageSize, //每页的大小
        trackType: _this.trackType, // 检测类型
        trackStatus: _this.trackStatus, // 治理状态
        auditStatus: _this.dataTrackStatus, //审核状态
        searchValue: _this.currentInputVal ? _this.currentInputVal : '', //数据名称
        sortName: _this.sortTableDict.column
          ? _this.sortTableDict.column
          : 'unHandleNumber', //排序字段
        sortOrder: _this.sortTableDict.order
          ? _this.sortTableDict.order
          : 'desc', //正倒序
      }
      _this.onlineTableLoading = true
      exceptionTrackInfoList(param)
        .then((response) => {
          _this.onlineDataList = response.data.list
          _this.totalCount = response.data.total

          _this.onlineTableLoading = false
        })
        .catch((error) => {
          _this.onlineTableLoading = false
        })
    },
    // 取消导出设置弹框
    cancelDialog() {
      let _this = this
      _this.exportDialogVisible = false
    },
    // 导出doc/xls/csv
    exportDetectionAlarmList() {
      let _this = this
      _this.exportParams = {
        trackType: _this.trackType, // 检测类型
        trackStatus: _this.trackStatus, // 治理状态
        dataName: _this.currentInputVal ? _this.currentInputVal : '', //数据名称
        sortName: _this.sortTableDict.column, //排序字段
        sortOrder: _this.sortTableDict.order, //正倒序
        fileType: _this.exportForm.fileType, //文件类型
      }
      _this.exportParams.fileType = _this.exportForm.fileType
      return new Promise((resolve, reject) => {
        exportTableTrackInfo(_this.exportParams)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            console.log(blob)
            let fileName
            if (_this.exportForm.fileType === '.xls') {
              fileName = '检测问题跟踪信息.xls'
            }
            if (_this.exportForm.fileType === '.csv') {
              fileName = '检测问题跟踪信息.csv'
            }
            if (_this.exportForm.fileType === '.doc') {
              fileName = '检测问题跟踪信息.doc'
            }
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            _this.cancelDialog()
          })
          .catch((error) => {
            reject(error)
            _this.cancelDialog()
          })
      })
    },
    //提交审批信息
    submitStatusInfo(formName, type) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let param = {
              personInfo: this.$refs[formName].model.personInfo,
              reason: this.$refs[formName].model.reason,
              timeStr: parseTime(
                this.$refs[formName].model.time,
                '{y}-{m}-{d} {h}:{i}:{s}'
              ),
              status: type,
              exceptionTrackID: this.statusId,
            },
            _this = this
          return new Promise((resolve, reject) => {
            saveOrUpdateAudit(param)
              .then((response) => {
                _this.sendMessage(response.message, 'success')
                this.getDetectionExceptionInfoList()
              })
              .catch((error) => {
                reject(error)
              })
          })
        } else {
          return false
        }
      })
    },
    //  固定弹窗n
    setDialogIsFixed(status) {
      if (status == '是') {
        this.isFixedDialog = false
        this.isControlStyle = true
      } else {
        this.isFixedDialog = true
        this.isControlStyle = false
      }
    },
    closeStatusDialog() {
      this.isHightLight = false
      this.statusDialogVisible = false
      this.$refs['auditForm'].resetFields()
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.fixed-btn {
  position: absolute;
  top: 10px;
  width: 20px;
  left: 20px;
  height: 20px;
  background-image: url(@/assets/image/fix.png);
  background-size: 100%;
  cursor: pointer;
}
.fixed-btn.fixd {
  background-image: url(@/assets/image/fixed.png);
}
.dataNameClass {
  color: $mainColor;
  font-style: normal;
}
.dataNameClass:hover {
  cursor: pointer;
}
.billing-alarm-card {
  margin: 15px 15px 0px 15px;
  width: 98%;
}

.content-wrap {
  display: flex;
  flex-direction: row;
  height: 100%;
  .main-content {
    width: 100%;
    background-color: #fff;
    .exception-btn-and-search {
      margin-bottom: 15px;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      .btn-group {
        border-radius: 2px;
        border: 1px solid $mainColor;
        .handle-btn {
          display: inline-block;
          width: 70px;
          height: 28px;
          line-height: 28px;
          text-align: center;
          font-size: 14px;
          cursor: pointer;
          border-left: 1px solid $mainColor;
          &.active {
            border-left: none;
          }
          &:hover {
            @include transitionBg;
          }
        }
      }
    }
  }
}
.cardClass {
  border: 0;
  margin: 0 !important;
  border-radius: 0;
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

.view-status-btn {
  color: $mainColor;
  cursor: pointer;
  font-weight: 700;
  width: 100%;
  height: 100%;
  display: inline-block;
}
</style>

<style>
.status-class {
  position: absolute;
}
.status-class .status-dialog {
  position: absolute;
  right: 0;
  top: 0;
  width: 350px;
  left: auto;
  min-width: 350px;
  height: calc(100% - 90px);
}
.status-class .el-dialog__wrapper {
  overflow: visible;
  top: 140px;
}
.status-class .status-dialog textarea {
  height: 200px;
}
.el-table.isControlStyle .el-table__row {
  cursor: pointer;
}
.status-class.isControlStyle .status-dialog {
  height: 100%;
}
.status-class.isControlStyle .el-dialog__wrapper {
  width: 350px;
  left: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  height: calc(100% - 90px);
}
.status-class .el-switch {
  position: absolute;
  top: 9px;
  left: 12px;
}
.dialog-fade-enter-active .el-dialog.status-dialog {
  animation: anim-open 0.3s;
}
.dialog-fade-leave-active .el-dialog.status-dialog {
  animation: anim-close 0.3s;
}
.el-time-panel {
  left: -26px;
}

.el-date-editor.el-input,
.el-date-editor.el-input__inner {
  width: 210px;
}

@keyframes anim-open {
  0% {
    transform: translate3d(100%, 0, 0);
    opacity: 0;
  }
  100% {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
}

@keyframes anim-close {
  0% {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
  100% {
    transform: translate3d(100%, 0, 0);
    opacity: 0;
  }
}
</style>
