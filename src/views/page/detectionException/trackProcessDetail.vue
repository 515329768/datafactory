<template>
  <div :class="{ isSetWidth: isSetWidth }">
    <el-card
      class="box-card cardClass"
      :style="{ height: scrollerHeight }"
      body-style="padding:0px;"
      shadow="never"
    >
      <div class="content-wrap">
        <div class="main-content">
          <h3 class="title">治理对象</h3>
          <div class="info-list">
            <div class="info-list-item">
              <span>
                <i>检测任务：</i>
                <b>{{ this.trackName }}</b>
              </span>
            </div>
            <div class="info-list-item">
              <span>
                <i>数据项：</i>
                <b>{{ this.trackPropName }}</b>
              </span>
            </div>
            <div class="info-list-item">
              <span>
                <i>检测规则：</i>
                <b>{{ this.trackRules }}</b>
              </span>
            </div>
            <div class="info-list-item">
              <el-button
                size="small"
                type="primary"
                @click="submitProcess('process', '')"
                :disabled="processBtnStatus"
                >发起治理</el-button
              >
              <el-button
                size="small"
                type="primary"
                @click="overProcess()"
                :disabled="endProcessBtnStatus"
                >结束治理</el-button
              >
            </div>
          </div>
          <div
            class="bootom-box"
            v-loading="onlineTableLoading"
            v-if="historyProcessList.length > 0"
          >
            <h3 class="title">治理历程</h3>
            <div class="process-btn">
              <el-button
                size="small"
                type="primary"
                @click="submitProcess('work', historyProcessList[0].id)"
                :disabled="workBtnStatus"
                >新增作业</el-button
              >
              <el-button
                size="small"
                type="primary"
                @click="setWorkToEnd()"
                :disabled="endWorkBtnStatus"
                >结束作业</el-button
              >
            </div>
            <div class="process-box">
              <el-collapse v-model="activeNames">
                <div
                  class="process-list"
                  v-for="(item, index) in historyProcessList"
                  :key="index"
                >
                  <el-collapse-item title :name="index">
                    <template slot="title">
                      <div class="time-line">
                        <h6>{{ historyProcessList.length - index }}</h6>
                        <span>{{ item.startTimeStr }}</span> ~
                        <span>{{ item.endTimeStr }}</span>
                        <div class="line"></div>
                      </div>
                    </template>

                    <div
                      class="process-list-item"
                      v-for="(subitem, subindex) in item.governProcessList"
                      :key="subindex"
                      @click="
                        writeDataToFrom(
                          subitem,
                          '',
                          index + '' + subindex,
                          historyProcessList[0].id
                        )
                      "
                      :class="{
                        listactive: currentId === index + '' + subindex,
                      }"
                    >
                      <div class="process-title">{{ subitem.methodZH }}</div>
                      <div class="process-list-item-box">
                        <div class="process-left">
                          <el-card shadow="never">
                            <div class="left-item">
                              开始时间：
                              <span :title="subitem.startTimeStr">{{
                                subitem.startTimeStr
                              }}</span>
                            </div>

                            <div class="left-item">
                              是否逾期：
                              <span>{{
                                subitem.Overdue == 1 ? '是' : '否'
                              }}</span>
                            </div>

                            <br />
                            <div class="left-item">
                              治理方式：
                              <span v-if="subitem.way == 'offline'">线下</span>
                              <span v-else>线上</span>
                            </div>

                            <div class="left-item">
                              治理措施：
                              <span :title="subitem.methodZH">{{
                                subitem.methodZH
                              }}</span>
                            </div>
                            <br />
                            <div class="left-item">
                              实施人：
                              <span :title="subitem.personInfo">{{
                                subitem.personInfo
                              }}</span>
                            </div>
                            <div class="left-item">
                              治理过程：
                              <span
                                class="summary"
                                :title="subitem.governSummary"
                                >{{ subitem.governSummary }}</span
                              >
                            </div>
                            <br />
                          </el-card>
                        </div>

                        <div class="process-center">
                          <el-icon
                            v-if="subitem.status == 'FINISHED'"
                            style="color: #49d3a4"
                            ><el-icon-success
                          /></el-icon>
                          <i v-else-if="subitem.status == 'ING'">
                            <img src="~@/assets/image/wait.png" alt />
                          </i>
                          <p
                            style="color: #606266"
                            v-if="subitem.status == 'FINISHED'"
                          >
                            作业结束
                          </p>
                          <p
                            style="color: #606266"
                            v-else-if="subitem.status == 'ING'"
                          >
                            <span v-if="subitem.way == 'offline'">线下</span>
                            <span v-else>线上</span>
                            治理中...
                          </p>
                          <div class="arrow"></div>
                        </div>

                        <div class="process-right">
                          <div v-if="subitem.status !== 'ING'">
                            <el-card shadow="never">
                              <div class="right-item">
                                复检时间：
                                <span :title="subitem.governTimeStr">{{
                                  subitem.governTimeStr
                                }}</span>
                              </div>
                              <div class="right-item">
                                预计完成时间：
                                <span :title="subitem.finishTimeStr">{{
                                  subitem.finishTimeStr
                                }}</span>
                              </div>
                              <br />
                              <div class="right-item">
                                治理前检测结果：
                                <span :title="subitem.lastDetectResult"
                                  >{{ subitem.lastDetectResult }}%</span
                                >
                              </div>
                              <div class="right-item">
                                治理后检测结果：
                                <span>{{ subitem.thisDetectResult }}%</span>
                                <span
                                  v-if="
                                    subitem.thisDetectResult > subitem.threshold
                                  "
                                  style="color: rgb(0, 204, 0)"
                                  class="isarrow"
                                  >↑</span
                                >
                                <span
                                  v-else-if="
                                    subitem.thisDetectResult < subitem.threshold
                                  "
                                  style="color: red"
                                  class="isarrow"
                                  >↓</span
                                >
                              </div>
                              <br />
                              <div class="right-item">
                                治理检测阈值：
                                <span>{{ subitem.threshold }}%</span>
                              </div>
                              <div class="right-item">
                                治理结果：
                                <span v-if="subitem.result == 'PASS'"
                                  >达标</span
                                >
                                <span v-else-if="subitem.result == 'MISS'"
                                  >未达标</span
                                >
                                <span v-else>未知</span>
                              </div>
                              <img
                                src="~@/assets/image/exception.png"
                                alt
                                v-if="subitem.result == 'PASS'"
                                class="exception-icon"
                              />
                              <img
                                src="~@/assets/image/unexception.png"
                                alt
                                v-else-if="subitem.result == 'MISS'"
                                class="exception-icon"
                              />
                              <img
                                src="~@/assets/image/unkown.png"
                                alt
                                v-else
                                class="exception-icon"
                              />
                            </el-card>
                          </div>
                          <div v-else>
                            <el-card
                              shadow="never"
                              v-if="
                                subitem.result == null || subitem.result == ''
                              "
                            >
                              <div class="wait-icon">
                                <img src="~@/assets/image/wait.gif" alt />
                              </div>
                            </el-card>
                            <el-card shadow="never" v-else>
                              <div class="right-item">
                                复检时间：
                                <span>{{ subitem.governTimeStr }}</span>
                              </div>
                              <div class="right-item">
                                预计完成时间：
                                <span>{{ subitem.finishTimeStr }}</span>
                              </div>
                              <br />
                              <div class="right-item">
                                治理前检测结果：
                                <span>{{ subitem.lastDetectResult }}%</span>
                              </div>
                              <div class="right-item">
                                治理后检测结果：
                                <span>{{ subitem.thisDetectResult }}%</span>
                                <span
                                  v-if="
                                    subitem.thisDetectResult > subitem.threshold
                                  "
                                  style="color: rgb(0, 204, 0)"
                                  class="isarrow"
                                  >↑</span
                                >
                                <span
                                  v-else-if="
                                    subitem.thisDetectResult < subitem.threshold
                                  "
                                  style="color: red"
                                  class="isarrow"
                                  >↓</span
                                >
                              </div>
                              <br />
                              <div class="right-item">
                                治理检测阈值：
                                <span>{{ subitem.threshold }}%</span>
                              </div>
                              <div class="right-item">
                                治理结果：
                                <span v-if="subitem.result == 'PASS'"
                                  >达标</span
                                >
                                <span v-else-if="subitem.result == 'MISS'"
                                  >未达标</span
                                >
                                <span v-else>未知</span>
                              </div>
                              <img
                                src="~@/assets/image/exception.png"
                                alt
                                v-if="subitem.result == 'PASS'"
                                class="exception-icon"
                              />
                              <img
                                src="~@/assets/image/unexception.png"
                                alt
                                v-if="subitem.result == 'MISS'"
                                class="exception-icon"
                              />
                              <img
                                src="~@/assets/image/unkown.png"
                                alt
                                v-else
                                class="exception-icon"
                              />
                            </el-card>
                          </div>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>
                </div>
              </el-collapse>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <div
      class="status-class-detail"
      :class="{ isControlStyle: isControlStyle }"
    >
      <el-dialog
        :title="dialogTitle"
        :visible.sync="newDialogVisible"
        top="0"
        :modal="false"
        custom-class="status-dialog"
        :close-on-click-modal="false"
        :close-on-press-escape="true"
        :show-close="true"
        @close="closeSaveDialog"
      >
        <div class="form-box">
          <el-form
            :model="detailForm"
            :rules="formRules"
            ref="detailForm"
            label-width="80px"
            class="detail-form"
            size="small"
          >
            <div class="control-input">
              <el-form-item label="实施人" prop="donePerson">
                <el-input v-model="detailForm.donePerson"></el-input>
              </el-form-item>
              <el-form-item label="预计完成" prop="processDate">
                <el-date-picker
                  :shortcuts="pickerOptions && pickerOptions.shortcuts"
                  :disabled-date="pickerOptions && pickerOptions.disabledDate"
                  :cell-class-name="
                    pickerOptions && pickerOptions.cellClassName
                  "
                  v-model="detailForm.processDate"
                  type="datetime"
                  placeholder="选择日期时间"
                  value-format="yyyy-MM-dd HH:mm:ss"
                ></el-date-picker>
              </el-form-item>
              <el-form-item label="治理措施" prop="processMethods">
                <el-select
                  v-model="detailForm.processMethods"
                  clearable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in processMethodsOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>

              <el-form-item label="治理方式" prop="processWay">
                <el-radio-group v-model="detailForm.processWay">
                  <el-radio label="online" disabled>线上</el-radio>
                  <el-radio label="offline">线下</el-radio>
                </el-radio-group>
              </el-form-item>
            </div>
            <el-form-item label="治理过程" prop="processMove">
              <el-input
                type="textarea"
                v-model="detailForm.processMove"
              ></el-input>
            </el-form-item>
            <el-form-item size="small">
              <el-button @click="cancelSaveDialog">取消</el-button>
              <el-button
                type="primary"
                @click="saveTrackFormData('detailForm')"
                :disabled="saveBtnStatus"
                >保存</el-button
              >
            </el-form-item>
          </el-form>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { CircleCheck as ElIconSuccess } from '@element-plus/icons'
import isEqual from 'lodash/isEqual'
import { parseTime } from '@/utils/index'
import { ElMessage as Message } from 'element-plus'
import {
  getprocessMethods,
  getHistoryProcessList,
  saveTrackFormData,
  overProcessHandler,
  overWorkHandler,
  clearAllAlarmException,
} from '../../../api/exceptionTrackProcess'
export default {
  components: {
    ElIconSuccess,
  },
  name: 'trackProcessDetail',
  data() {
    return {
      trackName: '',
      trackPropCh: '',
      trackRules: '',
      trackPropEh: '',
      trackPropName: '',
      newDialogVisible: false,
      isControlStyle: false,
      isSetWidth: false,
      historyProcessId: '',
      detailForm: {
        donePerson: '',
        processDate: '',
        processMethods: '',
        processMove: '',
        processWay: 'offline',
      },
      formRules: {
        donePerson: [
          { required: true, message: '请输入实施人', trigger: 'blur' },
        ],
        processDate: [
          {
            required: true,
            message: '请选择治理时间',
            trigger: 'change',
          },
        ],
        processMethods: [
          { required: true, message: '请选择治理方式', trigger: 'change' },
        ],
        processMove: [
          { required: true, message: '请填写治理过程', trigger: 'blur' },
        ],
      },
      pickerOptions: {
        disabledDate: (time) => {
          return time < new Date()
        },
      },
      processMethodsOptions: [
        {
          value: 0,
          label: '过滤处理',
        },
        {
          value: 1,
          label: '置空处理',
        },
        {
          value: 2,
          label: '回填处理',
        },
        {
          value: 3,
          label: '去重处理',
        },
        {
          value: 4,
          label: '格式转换处理',
        },
        {
          value: 5,
          label: '其他处理',
        },
      ],
      historyProcessList: [],
      workBtnStatus: false,
      processBtnStatus: false,
      onlineTableLoading: false,
      saveType: '',
      overProcessId: '',
      overWorkId: '',
      endProcessBtnStatus: true,
      endWorkBtnStatus: true,
      saveFlag: false,
      currentId: '',
      dialogTitle: '新建治理作业',
      activeNames: [0],
      saveBtnStatus: false,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 150 + 'px'
    },
  },
  methods: {
    async init() {
      this.initDatePicker()
    },
    // 初始化日期
    initDatePicker() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}')
      this.detailForm.processDate = timeToday
    },
    // 初始化地址栏带过来的参数
    initParseFromPramas() {
      this.trackName = this.$route.query.trackName
      this.trackPropCh = this.$route.query.trackPropCh
      this.trackRules = this.$route.query.trackRules
      this.historyProcessId = this.$route.query.id
      this.trackPropEh = this.$route.query.trackPropEh
      this.trackPropName = this.trackPropCh
      if (
        this.trackPropCh == '' ||
        this.trackPropCh == null ||
        this.trackPropCh == undefined
      ) {
        this.trackPropName = this.trackPropEh
      }
    },
    // 发起治理流程
    submitProcess(type, currentProcessID) {
      this.dialogTitle = '新建治理作业'
      this.newDialogVisible = true
      this.isSetWidth = true
      this.isControlStyle = true
      this.detailForm.donePerson = ''
      this.detailForm.processMethods = ''
      this.detailForm.processMove = ''
      this.saveType = type
      this.currentProcessID = currentProcessID
      this.saveBtnStatus = false
      this.init()
    },
    // 结束治理过程
    overProcess() {
      this.$confirm('是否确认结束本次治理?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          // 调取结束本次治理接口
          let param = {
            historyProcessId: this.overProcessId,
          }
          overProcessHandler(param)
            .then(() => {
              this.$message({ type: 'success', message: '确认成功!' })
              this.clearAllAlarmException()
            })
            .catch(() => {})
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消成功',
          })
        })
    },
    clearAllAlarmException() {
      console.log('结束的id:', this.historyProcessId)
      return new Promise((resolve, reject) => {
        clearAllAlarmException({ id: this.historyProcessId }).then(
          (response) => {
            this.getHistoryProcessList() //重新获取列表
          }
        )
      })
    },
    // 结束作业
    setWorkToEnd() {
      this.$confirm('是否确认结束作业?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          // 调取结束作业接口
          let param = {
            workID: this.overWorkId,
          }
          overWorkHandler(param)
            .then((response) => {
              this.$message({
                type: 'success',
                message: '确认成功!',
              })
              this.getHistoryProcessList()
            })
            .catch((error) => {})
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '取消成功',
          })
        })
    },
    closeStatusDialog() {
      this.newDialogVisible = false
      this.isSetWidth = false
      this.isControlStyle = false
    },
    //  保存
    saveTrackFormData(formName) {
      if (this.saveFlag == false) {
        this.saveFlag = true
        this.$refs[formName].validate((valid) => {
          if (valid) {
            let param = {
              historyProcessId: this.historyProcessId,
              workID: this.currentProcessID,
              donePerson: this.$refs[formName].model.donePerson,
              method: this.$refs[formName].model.processMethods,
              finishTimeStr: parseTime(
                this.$refs[formName].model.processDate,
                '{y}-{m}-{d} {h}:{i}:{s}'
              ),
              governSummary: this.$refs[formName].model.processMove,
              way: this.$refs[formName].model.processWay,
              type: this.saveType, //process or work
            }
            console.log('param:', param)
            return new Promise((resolve, reject) => {
              saveTrackFormData(param)
                .then((response) => {
                  this.$message({
                    type: 'success',
                    message: '保存成功!',
                  })
                  this.saveFlag = false
                  this.newDialogVisible = false
                  this.isSetWidth = false
                  this.currentId = ''
                  this.$refs['detailForm'].resetFields()
                  this.getHistoryProcessList()
                })
                .catch((error) => {
                  this.saveFlag = false
                  reject(error)
                })
            })
          } else {
            console.log('error submit!!')
            return false
          }
        })
      }
    },
    // 点击回填数据
    writeDataToFrom(item, type, index, currentProcessID) {
      var _this = this
      _this.newDialogVisible = true
      _this.isControlStyle = true
      _this.isSetWidth = true
      _this.detailForm.donePerson = item.personInfo
      _this.detailForm.processDate = item.finishTimeStr
      _this.detailForm.processMethods = item.method
      _this.detailForm.processMove = item.governSummary
      if (this.historyProcessList[0].status == 'ING') {
        if (this.historyProcessList[0].governProcessList[0].status == 'ING') {
          this.saveBtnStatus = true
          type = ''
        } else {
          this.saveBtnStatus = false
          type = 'work'
          this.currentProcessID = currentProcessID
        }
      } else {
        if (this.historyProcessList[0].governProcessList[0].status == 'ING') {
          this.saveBtnStatus = true
          type = ''
        } else {
          this.saveBtnStatus = false
          type = 'process'
        }
      }
      _this.saveType = type
      console.log(type)
      _this.currentId = index
      _this.dialogTitle = '查看治理作业'
    },
    // 取消发起治理流程弹框
    cancelSaveDialog() {
      let _this = this
      if (
        _this.$refs['detailForm'].model.donePerson !== '' ||
        _this.$refs['detailForm'].model.processMethods !== '' ||
        _this.$refs['detailForm'].model.processMove !== ''
      ) {
        _this
          .$confirm('取消后录入信息丢失, 是否继续?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
          .then(() => {
            _this.$message({
              type: 'success',
              message: '取消成功!',
            })
            _this.newDialogVisible = false
            _this.isSetWidth = false
            _this.currentId = ''
            _this.$refs['detailForm'].resetFields()
          })
          .catch(() => {
            _this.$message({
              type: 'info',
              message: '已取消操作',
            })
          })
      } else {
        _this.newDialogVisible = false
        _this.isSetWidth = false
        _this.$refs['detailForm'].resetFields()
      }
    },
    closeSaveDialog() {
      this.$refs['detailForm'].resetFields()
      this.isSetWidth = false
      this.currentId = ''
    },
    // 获取治理方式
    getprocessMethods() {
      getprocessMethods()
        .then((response) => {
          this.processMethodsOptions = response.data
        })
        .catch((error) => {
          this.processMethodsOptions = []
        })
    },

    // 改变按钮disabled的状态
    setProcessBtnStatus() {
      if (this.historyProcessList[0].status == 'ING') {
        this.endProcessBtnStatus = false
        this.endWorkBtnStatus = false
        this.processBtnStatus = true
        this.workBtnStatus = true
      } else {
        if (this.historyProcessList[0].governProcessList[0].status == 'ING') {
          this.endProcessBtnStatus = true
          this.endWorkBtnStatus = false
          this.processBtnStatus = true
          this.workBtnStatus = true
        } else {
          this.endProcessBtnStatus = true
          this.endWorkBtnStatus = true
          this.processBtnStatus = false
          this.workBtnStatus = true
        }
      }
      if (this.historyProcessList[0].governProcessList[0].status == 'ING') {
        this.endProcessBtnStatus = false
        this.endWorkBtnStatus = false
        this.processBtnStatus = true
        this.workBtnStatus = true
      } else {
        if (this.historyProcessList[0].status == 'ING') {
          this.endProcessBtnStatus = false
          this.endWorkBtnStatus = true
          this.processBtnStatus = true
          this.workBtnStatus = false
        } else {
          this.endProcessBtnStatus = true
          this.endWorkBtnStatus = true
          this.processBtnStatus = false
          this.workBtnStatus = true
        }
      }
    },
    // 获取历史历程
    getHistoryProcessList() {
      var _this = this
      let param = {
        historyProcessId: _this.historyProcessId,
      }
      _this.onlineTableLoading = true
      getHistoryProcessList(param)
        .then((response) => {
          _this.historyProcessList = response.data
          _this.onlineTableLoading = false
          if (_this.historyProcessList.length > 0) {
            this.overProcessId = _this.historyProcessList[0].id
            this.overWorkId =
              _this.historyProcessList[0].governProcessList[0].id
            this.setProcessBtnStatus()
          }
        })
        .catch((error) => {
          _this.onlineTableLoading = false
          reject(error)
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
  },
  mounted() {
    this.init()
    this.getHistoryProcessList()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  created() {
    this.initParseFromPramas()
    this.getprocessMethods()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.initParseFromPramas()
      this.getprocessMethods()
      this.init()
      this.getHistoryProcessList()
    }
  },
  deactivated() {
    this.loadFlag = true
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
    .info-list {
      padding: 0px 0 10px 10px;
      font-size: 14px;
      color: #606266;
      .info-list-item {
        width: 50%;
        padding: 5px;
        display: inline-block;
        span {
          height: 32px;
          line-height: 32px;
          display: flex;
          i {
            font-style: normal;
          }
          b {
            width: 250px;
            font-weight: normal;
            border: 1px solid #dcdfe6;
            display: inline-block;
            border-radius: 4px;
            height: 32px;
            line-height: 32px;
            padding-left: 10px;
          }
        }
      }
    }
  }
}
.cardClass {
  margin: 0;
  overflow: auto;
  border: 0;
  padding: 15px;
}
.form-box {
  padding: 22px 30px 4px 30px;
}

h3.title {
  font-size: 14px;
  margin-left: 20px;
  margin: 0 0 5px 0;
  font-weight: normal;
}
.process-btn {
  width: 100%;
  text-align: right;
  border-top: 1px solid #eee;
  padding-top: 20px;
  padding: 10px 20px 0 20px;
}
.process-list {
  width: 100%;
  .time-line {
    width: 100%;
    color: $mainColor;
    h6 {
      border: 2px solid $mainColor;
      border-radius: 50%;
      width: 30px;
      height: 30px;
      text-align: center;
      line-height: 28px;
      color: $mainColor;
      display: inline-block;
      margin: 0 10px 0 0;
      font-size: 15px;
    }
    span {
      font-size: 14px;
      font-weight: 700;
    }
    .line {
      border-bottom: 1px solid #dad9d9;
      margin-left: 17px;
      margin-top: -11px;
    }
  }
  .process-list-item:hover {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  }
  .process-list-item {
    margin: 10px 0px;
    border: 1px solid #eeeeee;
    .process-title {
      background: #ebedf2;
      color: #585858;
      font-size: 14px;
      padding-left: 13px;
      line-height: 30px;
    }
    .process-list-item-box {
      display: flex;
      align-items: center;
      position: relative;
      .process-left {
        width: 41%;
        div.left-item {
          width: 50%;
          padding: 2px 0px 2px 0;
          display: inline-block;
          font-size: 13px;
          color: #606266;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
        div.left-item.summary {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          width: 100%;
          display: inline-block;
        }
      }
      .process-center {
        border-left: 1px solid #eee;
        border-right: 1px solid #eee;
        width: 125px;
        margin-left: 10px;
        text-align: center;
        i {
          font-size: 24px;
        }
        p {
          font-size: 12px;
          margin: -3px 0;
        }
        .arrow {
          width: 61px;
          height: 13px;
          background: url(~@/assets/image/arrow.png);
          display: inline-block;
        }
      }
      .process-right {
        width: 41%;
        div.right-item {
          width: 50%;
          padding: 2px 0px 2px 0;
          display: inline-block;
          font-size: 13px;
          color: #606266;
          overflow: hidden;
          white-space: nowrap;
          text-overflow: ellipsis;
          .isarrow {
            font-weight: 700;
            font-size: 18px;
          }
        }
      }
    }
  }

  .listactive .process-title {
    color: #fff;
    background-color: #00c2de;
  }
  .process-list-item:hover {
    cursor: pointer;
  }
  .exception-icon {
    position: absolute;
    bottom: -6px;
    right: -1px;
    width: 80px;
  }
  .wait-icon {
    text-align: center;
  }
  .wait-icon img {
    width: 70px;
    margin-top: 5px;
  }
}
</style>

<style>
.process-box .el-collapse {
  border: 0;
}
.process-box .el-collapse-item__wrap {
  border: 0;
}
.process-box .el-collapse-item__header {
  border: 0;
}
.process-box .el-collapse-item__arrow {
  margin-right: 20px;
}
.process-box .el-collapse-item__content {
  padding-bottom: 15px;
}
.isSetWidth .el-card__body {
  width: 74%;
}
.el-card {
  border: 0;
}
.process-left .el-card {
  border: 0;
}
.process-right .el-card {
  min-height: 100px;
  border: 0;
}
.process-left .el-card .el-card__body {
  width: 100%;
  padding: 0 10px;
}
.process-right .el-card .el-card__body {
  width: 100%;
  padding: 10px 10px;
}
.detail-form .el-form-item input {
  width: 230px;
}
.detail-form .el-form-item textarea {
  height: 130px;
}
.detail-form .el-form-item__label {
  font-weight: normal;
}
.status-class-detail {
  position: absolute;
  top: 0;
  right: 0;
  width: 400px;
}
.status-class-detail .el-dialog__wrapper {
  height: calc(100% - 110px);
  overflow: visible;
}
.status-class-detail .status-dialog {
  position: absolute;
  right: 0;
  top: 0;
  width: 400px;
  left: auto;
  min-width: 400px;
  height: 100%;
}
.status-class-detail.isControlStyle .status-dialog {
  height: 100%;
}
.status-class-detail.isControlStyle .el-dialog__wrapper {
  width: 400px;
  left: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  height: calc(100% - 210px);
  overflow: hidden;
  top: 140px;
}
.status-class-detail .el-dialog--center .el-dialog__body {
  padding: 0;
  height: 100%;
}
.el-table__body tr.current-row td {
  background: rgba(64, 158, 255, 0.3) !important;
}
.dialog-fade-enter-active .el-dialog.status-dialog {
  animation: anim-open 0.3s;
}
.dialog-fade-leave-active .el-dialog.status-dialog {
  animation: anim-close 0.3s;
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
@media screen and (max-width: 1800px) {
  .isSetWidth .el-card__body {
    width: 70%;
  }
}
@media screen and (max-width: 1600px) {
  .isSetWidth .el-card__body {
    width: 68%;
  }
}
@media screen and (max-width: 1500px) {
  .isSetWidth .el-card__body {
    width: 68%;
  }
}
@media screen and (max-width: 1400px) {
  .isSetWidth .el-card__body {
    width: 65%;
  }
}
</style>
