<template>
  <div class="process-box-main">
    <el-card
      class="box-card cardClass"
      style="padding: 15px"
      shadow="never"
      body-style="padding:0px;"
    >
      <div class="content-wrap">
        <div class="main-content">
          <div style="float: left; margin-bottom: 10px">
            <div class="track-search">
              <simple-search
                @suggestions="dataNameSuggestions"
                placehodlerContent="请输入任务名称关键字"
                @search="search"
                @handleEnterKey="search"
              ></simple-search>
            </div>
          </div>
          <div style="float: right">
            <el-button @click="exportDetectionAlarmList" size="small"
              >导出</el-button
            >
          </div>
          <div class="cont-table">
            <el-table
              class="my-table"
              border
              ref="exceptionTableProcess"
              :data="trackProcessDataList"
              tooltip-effect="light"
              size="small"
              height="calc(100% - 99px)"
              :highlight-current-row="isHightLight"
              v-loading="onlineTableLoading"
              @sort-change="sortChangeTable"
              @filter-change="trackFilterChange"
              @row-click="rowClickviewStatus"
              :class="{ isControlStyle: isControlStyle }"
            >
              <el-table-column
                prop="dataName"
                min-width="110"
                align="center"
                show-overflow-tooltip
                label="检测任务名称"
              ></el-table-column>
              <el-table-column
                min-width="120"
                prop="fieldNameZH"
                align="center"
                show-overflow-tooltip
                label="检测字段中文名"
              ></el-table-column>
              <el-table-column
                min-width="120"
                prop="fieldNameEN"
                align="center"
                show-overflow-tooltip
                label="检测字段英文名"
              ></el-table-column>
              <el-table-column
                prop="regularTypeZH"
                align="center"
                show-overflow-tooltip
                label="检测规则"
              ></el-table-column>
              <el-table-column
                min-width="110"
                prop="alarmNumber"
                align="center"
                show-overflow-tooltip
                label="待处理告警数"
              >
                <template slot-scope="scope">
                  <span
                    class="handler-btn"
                    @click="openWaitDailog(scope.row.id)"
                    >{{ scope.row.alarmNumber }}</span
                  >
                </template>
              </el-table-column>
              <el-table-column
                min-width="100"
                prop="percentOfPass"
                align="center"
                show-overflow-tooltip
                label="最新检测(%)"
              ></el-table-column>
              <el-table-column
                min-width="100"
                prop="alarmThreshold"
                align="center"
                show-overflow-tooltip
                label="告警阈值(%)"
              ></el-table-column>

              <el-table-column
                min-width="100"
                prop="handleSuggestZH"
                label="处理建议"
                show-overflow-tooltip
                :filters="filterAdvice"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="handleSuggestZH"
                align="center"
                width="120px"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.handleSuggestZH"
                    placeholder="请选择"
                    size="mini"
                    @change="selectTrigger(scope.row)"
                  >
                    <el-option
                      v-for="item in adviceOptions"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>

              <el-table-column
                prop="governProcessStatus"
                label="治理流程"
                show-overflow-tooltip
                align="center"
              >
                <template slot-scope="scope">
                  <span v-if="scope.row.handleSuggestZH == '无需治理'"
                    >治理</span
                  >
                  <span v-else-if="scope.row.handleSuggestZH == '未确认'"
                    >治理</span
                  >
                  <span
                    v-else-if="scope.row.handleSuggestZH == '需要治理'"
                    @click="viewForm(scope.row)"
                    class="handler-btn"
                    >治理</span
                  >
                  <span v-else>治理</span>
                </template>
              </el-table-column>

              <el-table-column
                min-width="100"
                prop="governStatus"
                label="治理状态"
                show-overflow-tooltip
                :filters="[
                  { text: '治理中', value: 'ING' },
                  { text: '治理完成', value: 'FINISHED' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="handleStatus"
                align="center"
              >
                <template slot-scope="scope">
                  <!-- <span v-if="scope.row.governStatus == 'UNCONFIRMED'">待治理</span> -->
                  <span v-if="scope.row.governStatus == 'ING'">治理中</span>
                  <span v-else-if="scope.row.governStatus == 'FINISHED'"
                    >治理完成</span
                  >
                  <span v-else-if="scope.row.governStatus == '-'">-</span>
                </template>
              </el-table-column>

              <el-table-column
                min-width="100"
                prop="method"
                label="治理方式"
                show-overflow-tooltip
                :filters="filterProcessMethods"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="method"
                align="center"
              >
                <template slot-scope="scope">
                  <span v-if="scope.row.method == 'FILTER'">过滤处理</span>
                  <span v-else-if="scope.row.method == 'PUTNULL'"
                    >置空处理</span
                  >
                  <span v-else-if="scope.row.method == 'BACKFILL'"
                    >回填处理</span
                  >
                  <span v-else-if="scope.row.method == 'REMOVEREPEAT'"
                    >去重处理</span
                  >
                  <span v-else-if="scope.row.method == 'FORMAT'">格式转换</span>
                  <span v-else-if="scope.row.method == 'OTHER'">其他</span>
                  <span v-else-if="scope.row.method == '-'">-</span>
                </template>
              </el-table-column>
              <el-table-column
                min-width="110"
                prop="governTime"
                align="center"
                show-overflow-tooltip
                label="复检时间"
                sortable="custom"
              ></el-table-column>

              <el-table-column
                min-width="120"
                prop="result"
                align="center"
                show-overflow-tooltip
                label="治理结果"
                sortable="custom"
                :filters="[
                  { text: '达标', value: 'PASS' },
                  { text: '未达标', value: 'MISS' },
                  { text: '未知', value: 'UNCONFIRMED' },
                ]"
                :filter-method="filterStatus"
                :filter-multiple="true"
                filter-placement="bottom-end"
                column-key="result"
              >
                <template slot-scope="scope">
                  <div
                    v-if="
                      scope.row.governStatus == 'ING' ||
                      scope.row.governStatus == 'FINISHED'
                    "
                  >
                    <span v-if="scope.row.result == 'PASS'">达标</span>
                    <span v-else-if="scope.row.result == 'MISS'">未达标</span>
                    <span v-else>未知</span>
                  </div>
                  <div v-else>
                    <span>{{ scope.row.result }}</span>
                  </div>
                </template>
              </el-table-column>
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
        </div>
      </div>
    </el-card>
    <div class="status-class" :class="{ isControlStyle: isControlStyle }">
      <el-dialog
        title="检测历史"
        :visible.sync="waitDialogVisible"
        top="0"
        :modal="false"
        center
        custom-class="status-dialog"
        :close-on-click-modal="isFixedDialog"
        :close-on-press-escape="isFixedDialog"
        :show-close="isFixedDialog"
        @close="closeStatusDialog"
      >
        <!-- <el-tooltip :content="'固定弹窗: ' + isFixedSwitchValue" placement="top">
            <el-switch
              active-color="#49d3a4"
              inactive-color="#ccc"
              active-value="是"
              inactive-value="否"
              v-model="isFixedSwitchValue"
              @change="setDialogIsFixed(isFixedSwitchValue)"
            ></el-switch>
          </el-tooltip>-->
        <div
          class="fixed-btn"
          @click="fixedHandle()"
          :class="{ fixd: fixed }"
        ></div>
        <el-select
          v-model="waitDefaultvalue"
          size="mini"
          placeholder="请选择"
          @change="waitSelectTrigger"
        >
          <el-option
            v-for="item in waitOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          ></el-option>
        </el-select>
        <el-button
          type="primary"
          size="small"
          class="clear-btn"
          @click="clearSelected"
          >清除</el-button
        >
        <div class="wait-list" v-loading="waitListLoading">
          <div class="wait-content">
            <div
              class="wait-list-item"
              v-for="(item, index) in waitList"
              :key="index"
              :class="{ isGray: item.clearAlarm }"
            >
              <div class="wait-list-item-con">
                <div style="position: relative; top: 14px">
                  <el-checkbox
                    v-model="isWaitChecked[index]"
                    :model-value="item.id"
                    @change="changeWait($event, index, item)"
                    :disabled="item.clearAlarm"
                  ></el-checkbox>
                </div>
                <div>
                  检测时间：
                  <span>{{ item.detectEndTimeStr }}</span>
                </div>
                <div>
                  检测值：
                  <span>{{ item.passRate }}%</span>
                  <i
                    style="color: #23b45d"
                    v-if="item.checkData > item.defaultData"
                    >↑</i
                  >
                  <i
                    style="color: #f47171"
                    v-else-if="item.checkData < item.defaultData"
                    >↓</i
                  >
                </div>
                <div style="margin-left: 27px">
                  告警时间：
                  <span>{{ item.alarmTimeStr }}</span>
                </div>
                <div>
                  阈值
                  <span>{{ item.threshold }}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import isEqual from 'lodash/isEqual'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import { ElMessage as Message } from 'element-plus'
import {
  exceptionTrackProcessDataNameSuggest,
  selectTriggerProcess,
  exceptionTrackProcessInfoList,
  exportTableTrackProcessInfo,
  getWaitList,
  getprocessAdvice,
  getprocessMethods,
  clearSelected,
  clearAllAlarmException,
} from '../../../api/exceptionTrackProcess'

export default {
  name: 'exceptionTrackProcess',
  components: {
    'simple-search': SimpleSearch,
  },
  data() {
    return {
      trackID: '',
      onlineTableLoading: false,
      waitListLoading: false,
      totalCount: 0,
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      handleAdvice: '',
      handleMethods: '',
      handleStatus: '',
      handleResult: '',
      currentInputVal: '',
      sortTableDict: {
        column: '',
        order: '',
      },
      trackProcessDataList: [],
      adviceOptions: [
        {
          label: '需要治理',
          value: 'NECESSARYGOVERN',
        },
        {
          label: '无需治理',
          value: 'UNNECESSARYGOVERN',
        },
        {
          label: '未确认',
          value: 'UNCONFIRMED',
        },
      ],
      filterAdvice: [],
      filterProcessMethods: [],
      waitOptions: [
        {
          value: '0',
          label: '异常',
        },
        {
          value: '1',
          label: '全部',
        },
      ],
      waitDefaultvalue: '0',
      formLabelWidth: '100px',
      waitDialogVisible: false,
      isFixedDialog: true,
      isFixedSwitchValue: '否',
      isControlStyle: false,
      isHightLight: false,
      statusId: '',
      isNecessary: false,
      waitList: [],
      exportForm: {
        fileType: '.xls',
      },
      exportParams: {},
      isWaitChecked: [false],
      allselectId: [],
      allselectIndex: [],
      fixed: false,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  mounted() {
    if (this.$route.query.id) {
      console.log('TrackID:', this.$route.query.id)
      this.trackID = this.$route.query.id
    }
    this.getprocessAdvice() // 获取处理建议
    this.getDetectionExceptionInfoList()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      if (this.$route.query.id) {
        console.log('TrackID:', this.$route.query.id)
        this.trackID = this.$route.query.id
      }
      this.getprocessAdvice() // 获取处理建议
      this.getDetectionExceptionInfoList()
    }
  },
  deactivated() {
    this.loadFlag = true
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
    changeWait(val, index, item) {
      if (val) {
        this.allselectId.push(item.id)
        this.allselectIndex.push(index)
      } else {
        if (this.allselectId.indexOf(item.id) !== -1) {
          let spliceIdIndex = this.allselectId.indexOf(item.id)
          this.allselectId.splice(spliceIdIndex, 1)
        }
        if (this.allselectIndex.indexOf(index) !== -1) {
          let spliceIndex = this.allselectIndex.indexOf(index)
          this.allselectIndex.splice(spliceIndex, 1)
        }
      }
    },
    // 清除选中的list
    clearSelected() {
      if (this.allselectId.length > 0) {
        let ids = this.allselectId.join(',')
        var params = {
          id: this.statusId,
          ids: ids,
          clear: true, //清除
        }
        clearSelected(params)
          .then((response) => {
            this.waitList.forEach((element) => {
              if (this.allselectId.indexOf(element.id) !== -1) {
                element.clearAlarm = true
                this.allselectIndex.forEach((e) => {
                  this.isWaitChecked[e] = false
                })
              }
            })
            this.getDetectionExceptionInfoList()
            this.allselectId = []
          })
          .catch((error) => {})
      } else {
        this.$message({
          message: '请选择至少一条数据进行操作',
          type: 'error',
        })
        return
      }
    },
    // 获取处理建议
    getprocessAdvice() {
      getprocessAdvice()
        .then((response) => {
          this.adviceOptions = response.data
          let clusterNameFilterdata = []
          let clusterNames = response.data
          if (clusterNames && clusterNames.length > 0) {
            for (let val of clusterNames.values()) {
              console.log('val:', val)
              if (val) {
                let dataMap = {}
                dataMap['text'] = val.label
                dataMap['value'] = val.value
                clusterNameFilterdata.push(dataMap)
              }
            }
          }
          this.filterAdvice = clusterNameFilterdata
        })
        .catch((error) => {
          this.adviceOptions = []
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
    // 获取治理方式
    getprocessMethods() {
      getprocessMethods()
        .then((response) => {
          resolve(response)
          let processFilterdata = []
          let processNames = response.data
          if (processNames && processNames.length > 0) {
            for (let val of processNames.values()) {
              if (val) {
                let dataMap = {}
                dataMap['text'] = val.label
                dataMap['value'] = val.value
                processFilterdata.push(dataMap)
              }
            }
          }
          this.filterProcessMethods = processFilterdata
        })
        .catch((error) => {
          reject(error)
        })
    },
    sortChangeTable(data) {
      console.log(data)
      // 点击的排序的字段
      let column = data.prop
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
      console.log('row:', row)
      // 处理建议
      if (row === 'handleSuggestZH') {
        this.handleAdvice = val
      } else if (row === 'method') {
        // 治理方式
        console.log('val:', val)
        this.handleMethods = val
      } else if (row === 'handleStatus') {
        // 治理状态
        this.handleStatus = val
      } else if (row === 'result') {
        // 治理结果
        this.handleResult = val
      }
      this.getDetectionExceptionInfoList()
    },
    filterStatus(value, row) {
      return true
    },
    dataNameSuggestions(queryString, cb) {
      console.log('dataNameSuggestions:', queryString)
      let params = {
        dataName: queryString,
        limit: '100',
      }
      exceptionTrackProcessDataNameSuggest(params)
        .then((response) => {
          cb(response.data)
        })
        .catch(() => {
          cb([])
        })
    },
    search(value) {
      this.currentInputVal = value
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
        name: 'trackProcessDetail',
        query: {
          id: row.id,
          trackName: row.dataName,
          trackPropCh: row.fieldNameZH,
          trackRules: row.regularTypeZH,
          trackPropEh: row.fieldNameEN,
        },
      })
    },
    selectTrigger(row) {
      //处理建议的选择
      if (row.handleSuggestZH == 'UNNECESSARY') {
        //当无需治理时，需要确认框
        this.$confirm('确定此条数据无需治理吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            //确定就是无需治理
            let params = {
              id: row.id,
              handleAdvice: 'UNNECESSARY',
            }
            selectTriggerProcess(params).then((response) => {
              this.clearAllAlarmException(row)
            })
          })
          .catch(() => {
            //取消，就是未确认
            let params = {
              id: row.id,
              handleAdvice: 'UNCONFIRMED',
            }
            selectTriggerProcess(params).then((response) => {
              this.getDetectionExceptionInfoList()
            })
          })
      } else {
        let params = {
          id: row.id,
          handleAdvice: row.handleSuggestZH,
        }
        selectTriggerProcess(params).then((response) => {
          this.getDetectionExceptionInfoList()
        })
      }
    },

    clearAllAlarmException(row) {
      //清除某个字段下所有的告警信息
      clearAllAlarmException({ id: row.id }).then((response) => {
        this.getDetectionExceptionInfoList() //重新获取列表
      })
    },

    getDetectionExceptionInfoList() {
      var _this = this
      let param = {
        id: _this.trackID, //汇总页面的记录ID
        currentPage: _this.currentPage, //当前页
        pageSize: _this.pageSize, //每页的大小
        handleAdvice: _this.handleAdvice, // 处理建议
        handleMethods: _this.handleMethods, // 处理方式
        handleStatus: _this.handleStatus, // 治理状态
        handleResult: _this.handleResult, // 治理结果
        searchValue: _this.currentInputVal ? _this.currentInputVal : '', //数据名称
        sortName: _this.sortTableDict.column, //排序字段
        sortOrder: _this.sortTableDict.order, //正倒序
      }
      console.log('param:', param)
      _this.onlineTableLoading = true
      exceptionTrackProcessInfoList(param)
        .then((response) => {
          let resultList = response.data.list
          resultList.forEach((element) => {
            if (element.handleSuggest === 'UNNECESSARY') {
              //NECESSARY
              element.method = '-'
              element.governStatus = '-'
              element.governTime = '-'
              element.result = '-'
            }
          })
          _this.trackProcessDataList = resultList
          if (_this.statusId !== '') {
            _this.trackProcessDataList.forEach((element) => {
              if (_this.statusId === element.id) {
                _this.$refs.exceptionTableProcess.setCurrentRow(element, true)
              }
            })
          }
          _this.totalCount = response.data.total
          this.getprocessMethods() // 获取治理方式

          _this.onlineTableLoading = false
        })
        .catch((error) => {
          _this.onlineTableLoading = false
        })
    },
    // 导出/csv
    exportDetectionAlarmList() {
      let _this = this
      _this.exportParams = {
        id: _this.trackID, //汇总表ID
        handleAdvice: _this.handleAdvice, // 处理建议
        handleMethods: _this.handleMethods, // 处理方式
        handleStatus: _this.handleStatus, // 治理状态
        dataName: _this.currentInputVal ? _this.currentInputVal : '', //数据名称
        sortName: _this.sortTableDict.column, //排序字段
        sortOrder: _this.sortTableDict.order, //正倒序
      }
      _this.exportParams.fileType = '.csv'
      return new Promise((resolve, reject) => {
        exportTableTrackProcessInfo(_this.exportParams)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '治理流程管理信息.csv'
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
    //单机每一行
    rowClickviewStatus(row) {
      if (this.isFixedDialog == false && this.waitDialogVisible == true) {
        this.statusId = row.id
        this.getWaitList()
      }
    },
    // 打开告警数弹窗
    openWaitDailog(id) {
      this.waitDialogVisible = true
      this.statusId = id
      this.isHightLight = true
      this.waitDefaultvalue = '0'
      this.getWaitList()
    },
    // 获取告警列表的接口
    getWaitList() {
      let params = {
          id: this.statusId,
          exception: this.waitDefaultvalue, //是全部还是异常
        },
        _this = this
      console.log('params:', params)
      this.waitListLoading = true
      getWaitList(params)
        .then((response) => {
          _this.waitList = response.data

          _this.waitListLoading = false
        })
        .catch((error) => {
          this.waitListLoading = false
        })
    },
    closeStatusDialog() {
      this.isHightLight = false
      this.statusId = ''
      this.waitDialogVisible = false
      this.isWaitChecked = []
      this.waitList = []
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
    waitSelectTrigger(val) {
      this.waitDefaultvalue = val
      this.getWaitList()
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.process-box-main {
  height: 100%;
  .fixed-btn {
    position: absolute;
    top: 10px;
    width: 20px;
    left: 20px;
    height: 20px;
    background-image: url(~@/assets/image/fix.png);
    background-size: 100%;
    cursor: pointer;
  }
  .fixed-btn.fixd {
    background-image: url(~@/assets/image/fixed.png);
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
    /*min-height: 700px;*/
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
            width: 61px;
            height: 28px;
            line-height: 28px;
            text-align: center;
            font-size: 14px;
            cursor: pointer;
            &.active {
              border-left: none;
            }
            &:hover {
              @include transitionBg;
            }
          }
        }
      }
      .cont-table {
        height: 100%;
        .task-table {
          border: 1px solid #d0d3d9;
        }
      }
    }
  }
  .cardClass {
    height: 100%;
    margin: 0 !important;
    border: 0;
    border-radius: 0;
    :deep(.el-card__body){
      height: 100%;
    }
  }
  .edit {
    color: $mainColor;
    cursor: pointer;
  }
  .handler-btn {
    color: $mainColor;
    cursor: pointer;
    font-weight: 700;
    width: 100%;
    height: 100%;
    display: inline-block;
  }
  .wait-list {
    margin-top: 55px;
    overflow: auto;
    height: calc(100% - 100px);
  }
  .wait-list-item {
    padding: 10px 5px;
    border-bottom: 1px dashed #ccc;
  }
  .isGray {
    background: #f5f7fa;
  }
  .wait-list-item .wait-list-item-con div {
    display: inline-block;
    padding: 5px 6px;
  }
  .wait-list-item .wait-list-item-con div i {
    font-weight: 700;
    font-size: 18px;
  }
}
</style>

<style>
.process-box-main .status-class {
  position: absolute;
  top: 0;
  right: 0;
  width: 380px;
}
.process-box-main .status-class .el-dialog__wrapper {
  height: calc(100% - 200px);
  overflow: visible;
  top: 140px;
}
.process-box-main .status-class .status-dialog {
  position: absolute;
  right: 0;
  top: 0;
  width: 380px;
  left: auto;
  min-width: 380px;
  height: 100%;
}
.process-box-main .status-class .status-dialog textarea {
  height: 200px;
}
.process-box-main .el-table.isControlStyle .el-table__row {
  cursor: pointer;
}
.process-box-main .status-class.isControlStyle .status-dialog {
  height: 100%;
}
.process-box-main
  .status-class
  .status-dialog
  .el-input--mini
  .el-input__inner {
  height: 30px;
  line-height: 30px;
  font-size: 13px;
}
.process-box-main .status-class.isControlStyle .el-dialog__wrapper {
  width: 380px;
  left: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  height: calc(100% - 90px);
  overflow: hidden;
}
.process-box-main .status-class .el-switch {
  position: absolute;
  top: 9px;
  left: 12px;
}
.process-box-main .status-class .el-select {
  width: 95px;
  position: absolute;
  top: 53px;
  left: 20px;
}
.process-box-main .status-class .clear-btn {
  position: absolute;
  top: 53px;
  right: 20px;
}
.process-box-main .status-class .el-dialog--center .el-dialog__body {
  padding: 0;
  height: 100%;
  font-size: 13px;
}
.process-box-main .el-table__body tr.current-row td {
  background: rgba(64, 158, 255, 0.3) !important;
}
.process-box-main .dialog-fade-enter-active .el-dialog.status-dialog {
  animation: anim-open 0.3s;
}
.process-box-main .dialog-fade-leave-active .el-dialog.status-dialog {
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
</style>
