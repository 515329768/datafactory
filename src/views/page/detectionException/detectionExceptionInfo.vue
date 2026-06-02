<template>
  <el-card
    class="box-card cardClass"
    shadow="never"
    body-style="padding:0px;"
    style="padding: 15px"
  >
    <div class="content-wrap">
      <div class="main-content">
        <div style="float: left">
          <el-form
            :inline="true"
            ref="form"
            style="
              display: inline-block;
              vertical-align: top;
              height: 32px;
              margin-bottom: 10px;
            "
            :model="queryForm"
            size="small"
          >
            <el-form-item label="检测日期">
              <el-date-picker
                :shortcuts="pickerOptions && pickerOptions.shortcuts"
                :disabled-date="pickerOptions && pickerOptions.disabledDate"
                :cell-class-name="pickerOptions && pickerOptions.cellClassName"
                style="width: 350px"
                v-model="queryForm.dataTime"
                type="daterange"
                size="small"
                align="right"
                clearable
                unlink-panels
                range-separator="~"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              >
              </el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-select
                v-model="taskType"
                placehodler=""
                @change="handleTaskTypeChange"
              >
                <el-option
                  v-for="item in taskTypeList"
                  :key="item.value"
                  :label="item.type"
                  :value="item.type"
                />
              </el-select>
            </el-form-item>
          </el-form>

          <simple-search
            style="display: inline-block"
            isSingleBtn
            @suggestions="dataNameSuggestions"
            placehodlerContent="请输入任务名称关键字"
            @handleSelect=""
            @search="search"
            @handleEnterKey="search"
          ></simple-search>
        </div>
        <div style="float: right">
          <el-button @click="onExport" plain size="small">导出</el-button>
        </div>
        <div v-if="taskType == '文件检测'">
          <!-- :style="{overflow:'auto',height:tableHeight}"  :max-height="tableHeight" -->
          <el-table
            class="my-table"
            ref="onlineTable"
            :data="onlineDataList"
            border
            tooltip-effect="light"
            key="onlineTable"
            :height="tableHeight - 220"
            v-loading="onlineTableLoading"
          >
            <el-table-column
              v-if="false"
              prop="tableNameEN"
              align="center"
              label="表中文名"
            />
            <el-table-column
              v-if="false"
              prop="sourceID"
              align="center"
              label="源协议ID"
            />
            <el-table-column
              v-if="false"
              prop="taskType"
              align="center"
              label="任务类型"
            />
            <el-table-column
              v-if="false"
              prop="taskID"
              align="center"
              label="任务ID"
            />
            <el-table-column
              v-if="false"
              prop="dataSourceType"
              align="center"
              label="数据库类型"
            />

            <el-table-column
              prop="dataName"
              :show-overflow-tooltip="true"
              align="center"
              min-width="110"
              label="检测任务名称"
            >
              <template slot-scope="scope">
                <i @click="linkToTaskConfig(scope.row)" class="dataNameClass">{{
                  scope.row.dataName
                }}</i>
              </template>
            </el-table-column>
            <el-table-column
              prop="recordCompletion"
              align="center"
              min-width="125"
              label="记录完整性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.recordCompletion"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>
            <el-table-column
              prop="inceptRealTime"
              align="center"
              min-width="125"
              label="接入及时性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.inceptRealTime"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>
            <el-table-column
              prop="attributeCompleteness"
              align="center"
              min-width="125"
              label="属性完整性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.attributeCompleteness"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>
            <el-table-column
              prop="rangeValidity"
              align="center"
              min-width="125"
              label="值域有效性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.rangeValidity"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="formatValidity"
              align="center"
              min-width="125"
              label="格式有效性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.formatValidity"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="logicValidity"
              align="center"
              min-width="125"
              label="逻辑有效性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.logicValidity"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="reportID"
              align="center"
              label="报告链接"
              width="150px"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon class="checkTask active"><el-icon-view /></el-icon>
                <el-icon class="checkTask"><el-icon-view /></el-icon>
              </template>
            </el-table-column>

            <el-table-column
              prop="reportCreateTimeStr"
              align="center"
              label="最新报告时间"
              width="160px"
              show-overflow-tooltip
            />
            <el-table-column
              prop="hadAlarm"
              align="center"
              label="推送运维告警"
              width="160px"
              show-overflow-tooltip
            />
          </el-table>
          <el-pagination
            @size-change="handleOnlineSizeChange"
            @current-change="handleOnlineCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="onlinePageDetail.currentPage"
            :page-size="onlinePageDetail.pageSize"
            :page-sizes="onlinePageDetail.sizes"
            :total="onlinePageDetail.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>

        <div v-else>
          <!-- :style="{overflow:'auto',height:tableHeight}" :max-height="tableHeight" -->
          <el-table
            class="my-table"
            ref="offlineTable"
            :data="offlineDataList"
            tooltip-effect="light"
            key="offlineTable"
            :height="tableHeight - 220"
            border
            v-loading="offlineTableLoading"
          >
            <!--需要有不显示的列-->
            <el-table-column
              v-if="false"
              prop="tableNameEN"
              align="center"
              label="表中文名"
            />
            <el-table-column
              v-if="false"
              prop="sourceID"
              align="center"
              label="源协议ID"
            />
            <el-table-column
              v-if="false"
              prop="taskType"
              align="center"
              label="任务类型"
            />
            <el-table-column
              v-if="false"
              prop="taskID"
              align="center"
              label="任务ID"
            />
            <el-table-column
              v-if="false"
              prop="dataSourceType"
              align="center"
              label="数据库类型"
            />

            <el-table-column
              :show-overflow-tooltip="true"
              min-width="110"
              prop="dataName"
              align="center"
              label="检测任务名称"
            >
              <template slot-scope="scope">
                <i @click="linkToTaskConfig(scope.row)" class="dataNameClass">{{
                  scope.row.dataName
                }}</i>
              </template>
            </el-table-column>
            <el-table-column
              prop="fieldUniqueness"
              align="center"
              min-width="120"
              label="数据唯一性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.fieldUniqueness"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>
            <el-table-column
              prop="primaykeyUniqueness"
              min-width="120"
              align="center"
              label="主键唯一性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.primaykeyUniqueness"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="attributeCompleteness"
              min-width="120"
              align="center"
              label="属性完整性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.attributeCompleteness"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="rangeValidity"
              align="center"
              min-width="120"
              label="值域有效性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.rangeValidity"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="formatValidity"
              align="center"
              min-width="120"
              label="格式有效性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.formatValidity"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="logicValidity"
              align="center"
              min-width="120"
              label="逻辑有效性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.logicValidity"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="businessRationality"
              min-width="120"
              align="center"
              label="业务合理性异常"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon v-if="scope.row.businessRationality"><el-icon-check /></el-icon>
                <i v-else> - </i>
              </template>
            </el-table-column>

            <el-table-column
              prop="reportID"
              align="center"
              label="报告链接"
              width="150px"
              show-overflow-tooltip
            >
              <template slot-scope="scope">
                <el-icon class="checkTask active"><el-icon-view /></el-icon>
                <el-icon class="checkTask"><el-icon-view /></el-icon>
              </template>
            </el-table-column>
            <el-table-column
              prop="reportCreateTimeStr"
              align="center"
              label="最新报告时间"
              width="160px"
              show-overflow-tooltip
            />
            <el-table-column
              prop="hadAlarm"
              align="center"
              label="推送运维告警"
              width="150px"
              show-overflow-tooltip
            />
          </el-table>
          <el-pagination
            @size-change="handleOfflineSizeChange"
            @current-change="handleOfflineCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="offlinePageDetail.currentPage"
            :page-size="offlinePageDetail.pageSize"
            :page-sizes="offlinePageDetail.sizes"
            :total="offlinePageDetail.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
        <div class="my-dialog">
          <el-dialog
            title="导出设置"
            :visible.sync="exportDialogVisible"
            :modal-append-to-body="false"
            :close-on-click-modal="false"
            style="width: 700px; margin: 0px auto"
          >
            <el-form :model="form" ref="exportSettingForm" size="small">
              <el-form-item
                label="文件格式:"
                :label-width="formLabelWidth"
                prop="fileType"
              >
                <el-radio-group v-model="form.fileType">
                  <el-row>
                    <el-radio label="1">xls</el-radio>
                    <el-radio label="2">csv</el-radio>
                    <!--<el-radio label="3">doc</el-radio>-->
                  </el-row>
                </el-radio-group>
              </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
              <el-button
                class="footer-btn-submit"
                type="primary"
                @click="exportDetectionAlarmList"
                >导 出
              </el-button>
              <el-button class="footer-btn" @click="cancelDialog"
                >取 消</el-button
              >
            </div>
          </el-dialog>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import { Check as ElIconCheck, View as ElIconView } from '@element-plus/icons'
import NavSearch from '../components/searchMenuDataquality/treeData'
import SearchInput from '@/components/SearchInpDataquality'
import InceptTree from '../components/searchMenuDataquality/inceptTree'
import { parseTime } from '@/utils/index'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import {
  detectionExceptionInfoList,
  exportDetectionAlarmContent,
  detectionExceptionDataNameSuggest,
} from '../../../api/detectionException'
import { dataResourceList } from '@/api/task'

export default {
  components: {
    NavSearch,
    InceptTree,
    SearchInput,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconCheck,
    ElIconView,
  },
  name: 'detetionExceptionInfo',
  data() {
    return {
      taskType: '文件检测',
      //-------------------------------------------实时任务--------------------------------------------
      onlineDataList: [],
      onlineTableLoading: false,
      onlinePageDetail: {
        total: 0,
        sizes: [10, 20, 30, 50, 100],
        currentPage: 1,
        pageSize: 20,
      },

      //-----------------------------------------end of 实时任务--------------------------------------------

      //-----------------------------------------------离线任务-----------------------------------------------
      offlineDataList: [],
      offlineTableLoading: false,
      offlinePageDetail: {
        total: 0,
        sizes: [10, 20, 30, 50, 100],
        currentPage: 1,
        pageSize: 20,
      },

      //-------------------------------------------end of 离线任务-----------------------------------------------

      //-------------------------------commons----------------------------------------
      taskTypeList: [
        { type: '文件检测', value: 'online' },
        { type: '表检测', value: 'offline' },
      ],
      currentInputVal: '',
      //--------------------------end of commons--------------------------------------
      exportDialogVisible: false,
      detectionExceptionData: [],
      formLabelWidth: '100px',
      activeName: 'organization', //tab
      dialogFormVisible: false, //dialog
      loading: false, //table loading
      loading3: false, //搜索框
      addVis: false,
      inputVal: '',
      searchList: [],
      searchValue: '',
      multipleSelection: [],
      queryForm: {
        dataTime: [
          new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
          new Date(new Date().getTime() - 24 * 60 * 60 * 1000),
        ], //前一天
        dataName: '',
        currentInputVal: '',
      },
      form: {
        fileType: 1,
      },
      exportParams: {},
      pickerOptions: {
        disabledDate: (date) => {
          return date.getTime() > new Date()
        },
      },
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight
    },
    clickNum() {
      return this.$store.getters.num
    },
  },
  mounted() {
    this.getDetectionExceptionInfoList()
  },
  methods: {
    linkToTaskConfig(row) {
      let params = {
        taskID: row.taskID,
        operateType: 'update',
        reportLink: row.reportLink,
        dataSourceType: row.dataSourceType,
      }
      console.log('跳转前的数据:', params)
      this.$router.push({
        name: 'realTime',
        query: params,
      })
    },
    dataNameSuggestions(queryString, cb) {
      //queryString查询的字符串，cb：回调函数
      //此时需要页面上所有的参数来建议任务名称
      //let params={
      //    currentValue: queryString,
      //    type:this.taskType==='文件检测' ? "online" : "offline",
      //    limit: '100'
      //}
      //console.log("dataNameSuggestions:",queryString);
      let _this = this,
        currentPage = 1,
        pageSize = 20,
        taskType
      if (this.taskType == '文件检测') {
        taskType = 'online'
      } else {
        taskType = 'offline'
      }
      let params = {
        currentPage: currentPage,
        pageSize: pageSize,
        type: taskType,
        dataName: queryString,
        startDate: this.queryForm.dataTime ? this.queryForm.dataTime[0] : '',
        endDate: this.queryForm.dataTime ? this.queryForm.dataTime[1] : '',
      }

      detectionExceptionDataNameSuggest(params)
        .then((response) => {
          cb(response.data)
        })
        .catch(() => {
          cb([])
        })
    },
    search(value) {
      console.log('查找:', value)
      this.currentInputVal = value
      this.getDetectionExceptionInfoList()
    },
    handleOfflineSizeChange(val) {
      this.offlinePageDetail.pageSize = val
      this.getDetectionExceptionInfoList()
    },
    handleOfflineCurrentChange(val) {
      this.offlinePageDetail.currentPage = val
      this.getDetectionExceptionInfoList()
    },
    handleTaskTypeChange(value) {
      console.log('handleTaskTypeChange:', value)
      this.taskType = value
      //this.getDetectionExceptionInfoList();
    },
    linkReporter(row) {
      sessionStorage.setItem('reportLink', JSON.stringify(row))
      this.$router.push({
        name: 'reportManage',
      })
    },
    // 改变页面大小处理
    handleOnlineSizeChange(val) {
      this.onlinePageDetail.pageSize = val
      this.getDetectionExceptionInfoList()
    },
    // 翻页处理
    handleOnlineCurrentChange(val) {
      this.onlinePageDetail.currentPage = val
      this.getDetectionExceptionInfoList()
    },
    rowClick(row) {
      let obj = new Object()
      obj.id = row.id
      obj.taskType = row.taskType
      sessionStorage.setItem('editTask', JSON.stringify(obj))
      this.$router.push({
        name: 'reportManage',
      })
    },
    onExport() {
      let _this = this
      _this.exportDialogVisible = true
      _this.form.fileType = '1'
    },
    getDetectionExceptionInfoList() {
      let _this = this,
        currentPage,
        pageSize,
        taskType
      if (this.taskType == '文件检测') {
        currentPage = this.onlinePageDetail.currentPage
        pageSize = this.onlinePageDetail.pageSize
        taskType = 'online'
        _this.onlineTableLoading = true
      } else {
        currentPage = this.offlinePageDetail.currentPage
        pageSize = this.offlinePageDetail.pageSize
        taskType = 'offline'
        _this.offlineTableLoading = true
      }

      let param = {
        currentPage: currentPage,
        pageSize: pageSize,
        type: taskType,
        dataName: this.currentInputVal,
        startDate: this.queryForm.dataTime ? this.queryForm.dataTime[0] : '',
        endDate: this.queryForm.dataTime ? this.queryForm.dataTime[1] : '',
      }

      detectionExceptionInfoList(param)
        .then((response) => {
          if (_this.taskType == '文件检测') {
            _this.onlineDataList = response.data.list
            _this.onlinePageDetail.total = response.data.total
            _this.onlineTableLoading = false
          } else {
            _this.offlineDataList = response.data.list
            _this.offlinePageDetail.total = response.data.total
            _this.offlineTableLoading = false
          }
        })
        .catch(() => {
          _this.offlineTableLoading = false
          _this.onlineTableLoading = false
        })
    },
    // 改变页面大小处理
    handleSizeChange(val) {
      this.pageDetail.limit = val
      this.getDetectionExceptionInfoList()
    },
    // 翻页处理
    handleCurrentChange(val) {
      this.pageDetail.pageNo = val
      this.getDetectionExceptionInfoList()
    },
    // 取消导出设置弹框
    cancelDialog() {
      let _this = this
      _this.exportDialogVisible = false
    },
    // 导出doc/xls/csv
    exportDetectionAlarmList() {
      let _this = this,
        taskType
      _this.exportParams.fileType = _this.form.fileType

      if (this.taskType == '文件检测') {
        taskType = 'online'
      } else {
        taskType = 'offline'
      }
      let params = {
        type: taskType,
        dataName: this.currentInputVal,
        startDate: this.queryForm.dataTime ? this.queryForm.dataTime[0] : '',
        endDate: this.queryForm.dataTime ? this.queryForm.dataTime[1] : '',
        fileType: this.form.fileType,
      }

      return new Promise((resolve, reject) => {
        exportDetectionAlarmContent(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            console.log(blob)
            let fileName
            if (_this.form.fileType === '1') {
              fileName = '质量检测异常告警信息.xls'
            }
            if (_this.form.fileType === '2') {
              fileName = '质量检测异常告警信息.csv'
            }
            if (_this.form.fileType === '3') {
              fileName = '质量检测异常告警信息.doc'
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
    changeTab() {
      console.log('changeTab')
      if (this.activeName === 'organization') {
        this.$refs.organizationTree.handleTab(this.activeName, '', 'clear')
      } else {
        this.$refs.originTree.handleTab(this.activeName, '', 'clear')
      }
    },
    updateTreeTable(data, node, tabType) {
      this.$refs.searchInp.inputVal = ''
    },
    refreshTreeData() {
      console.log('----refreshTreeData----')
      this.searchValue = ''
      let linkTaskId = sessionStorage.getItem('linkTaskId')
      if (linkTaskId) {
        //如果是规则连接进来的，则需要展示所有有关的任务
        this.getDetectionExceptionInfoListByReularID(1, 1000, linkTaskId)
        sessionStorage.removeItem('linkTaskId')
      } else {
        this.getDetectionExceptionInfoList(1, 20, '')
      }
    },
    getDetectionExceptionInfoListByReularID() {},
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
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
    }

    .cont-table {
      .task-table {
        border: 1px solid #d0d3d9;
      }
    }
  }
}
.cardClass {
  margin: 0;
  border: 0;
  border-radius: 0;
}
.checkTask {
  vertical-align: middle;
  text-align: center;
  font-size: 16px;
  color: #606266;
  width: 100%;
  height: 100%;
  &.active {
    cursor: pointer;
    color: $mainColor;
  }
}
</style>
