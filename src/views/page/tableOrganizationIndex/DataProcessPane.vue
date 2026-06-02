<template>
  <div
    class="cont-table"
    :style="{ height: scrollerHeight, overflowY: 'auto' }"
    :tableType="tableType"
    :tableId="tableId"
    :tableNameEn="tableNameEn"
    :tableProject="tableProject"
  >
    <div class="title-box clearfix">
      <div style="float: left">
        <el-date-picker
          :shortcuts="pickerOptions && pickerOptions.shortcuts"
          :disabled-date="pickerOptions && pickerOptions.disabledDate"
          :cell-class-name="pickerOptions && pickerOptions.cellClassName"
          v-model="daterange"
          type="daterange"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          size="small"
          @change="dateTimeChanged"
          class="data-process-pane-date"
        ></el-date-picker>
      </div>
      <div style="float: left; margin: 0 10px">
        <el-select
          v-model="selectedValue"
          multiple
          size="small"
          clearable
          collapse-tags
          style="margin-left: 20px"
          placeholder="请选择"
          @change="selectChanged"
          @remove-tag="removeTag"
        >
          <el-option
            label="全部"
            value="myAll"
            @click.native="selectAll()"
          ></el-option>
          <el-option
            v-for="item in selectOptions"
            :key="item.codeId"
            :label="item.codeValue"
            :value="item.codeId"
          ></el-option>
        </el-select>
      </div>
      <div style="float: left; margin-right: 10px; margin-bottom: 15px">
        <div class="track-search">
          <div class="search-wrap">
            <el-autocomplete
              class="search-input"
              v-model="searchValue"
              :fetch-suggestions="querySearch"
              placeholder="请输入搜索内容"
              :prefix-icon="ElIconSearch"
              size="small"
              ref="inputBox"
              hide-loading
              @select="search(searchValue)"
            >
              <template slot-scope="{ item }">
                <div
                  :title="item.value"
                  :class="item.value === '清空历史搜索' ? 'clearStorage' : ''"
                >
                  {{ item.value }}
                </div>
              </template>
            </el-autocomplete>
            <el-button
              slot="append"
              size="small"
              type="primary"
              plain
              :icon="ElIconSearch"
              @click="search(searchValue)"
              style="margin-left: 10px"
              >搜索</el-button
            >
          </div>
        </div>
      </div>
    </div>
    <section
      v-if="
        processList.week == null &&
        processList.lastweek == null &&
        processList.month == null &&
        processList.longago == null
      "
    >
      <div class="nodata">暂无数据</div>
    </section>
    <section
      class="main-content"
      v-loading="onlineTableLoading"
      :style="{ height: conScrollerHeight }"
    >
      <div
        class="con-box"
        v-if="processList.week && processList.week.length > 0"
      >
        <div class="time-title">本周</div>
        <div class="week-list">
          <div
            class="list-item"
            v-for="(item, index) in processList.week"
            :key="index"
            @click="
              gotoDetailPage(
                item.moduleId,
                item.logTypeName,
                item.dataBaseType,
                item.dataId
              )
            "
          >
            <div class="circle"></div>
            <div class="list-item-box">
              <div class="con-top">
                <span>操作人员：{{ item.operator }}</span>
                <span>时间：{{ item.operateTime }}</span>
              </div>
              <div class="con-bottom">
                <span>
                  <img src="@/assets/image/process-icon-1.png" alt />人员单位：
                  <b>{{ item.dept }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-2.png" alt />操作模块：
                  <b>{{ item.logTypeName }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-3.png" alt />任务类型：
                  <b>{{ item.accessType }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-4.png" alt />任务名：
                  <b>{{ item.taskName }}</b>
                </span>
                <span style="width: 100%">
                  <img src="@/assets/image/process-icon-5.png" alt />详情：
                  <b class="detail-box">{{ item.digest }}</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="con-box con-gray"
        v-if="processList.lastweek && processList.lastweek.length > 0"
      >
        <div class="time-title">上周</div>
        <div class="week-list">
          <div
            class="list-item"
            v-for="(item, index) in processList.lastweek"
            :key="index"
            @click="
              gotoDetailPage(
                item.moduleId,
                item.logTypeName,
                item.dataBaseType,
                item.dataId
              )
            "
          >
            <div class="circle"></div>
            <div class="list-item-box">
              <div class="con-top">
                <span>操作人员：{{ item.operator }}</span>
                <span>时间：{{ item.operateTime }}</span>
              </div>
              <div class="con-bottom">
                <span>
                  <img src="@/assets/image/process-icon-1.png" alt />人员单位：
                  <b>{{ item.dept }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-2.png" alt />操作模块：
                  <b>{{ item.logTypeName }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-3.png" alt />任务类型：
                  <b>{{ item.accessType }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-4.png" alt />任务名：
                  <b>{{ item.taskName }}</b>
                </span>
                <span style="width: 100%">
                  <img src="@/assets/image/process-icon-5.png" alt />详情：
                  <b class="detail-box">{{ item.digest }}</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="con-box con-gray"
        v-if="processList.month && processList.month.length > 0"
      >
        <div class="time-title" style="left: 0">本月更早</div>
        <div class="week-list">
          <div
            class="list-item"
            v-for="(item, index) in processList.month"
            :key="index"
            @click="
              gotoDetailPage(
                item.moduleId,
                item.logTypeName,
                item.dataBaseType,
                item.dataId
              )
            "
          >
            <div class="circle"></div>
            <div class="list-item-box">
              <div class="con-top">
                <span>操作人员：{{ item.operator }}</span>
                <span>时间：{{ item.operateTime }}</span>
              </div>
              <div class="con-bottom">
                <span>
                  <img src="@/assets/image/process-icon-1.png" alt />人员单位：
                  <b>{{ item.dept }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-2.png" alt />操作模块：
                  <b>{{ item.logTypeName }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-3.png" alt />任务类型：
                  <b>{{ item.accessType }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-4.png" alt />任务名：
                  <b>{{ item.taskName }}</b>
                </span>
                <span style="width: 100%">
                  <img src="@/assets/image/process-icon-5.png" alt />详情：
                  <b class="detail-box">{{ item.digest }}</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        class="con-box con-gray"
        v-if="processList.longago && processList.longago.length > 0"
      >
        <div class="time-title">以前</div>
        <div class="week-list">
          <div
            class="list-item"
            v-for="(item, index) in processList.longago"
            :key="index"
            @click="
              gotoDetailPage(
                item.moduleId,
                item.logTypeName,
                item.dataBaseType,
                item.dataId
              )
            "
          >
            <div class="circle"></div>
            <div class="list-item-box">
              <div class="con-top">
                <span>操作人员：{{ item.operator }}</span>
                <span>时间：{{ item.operateTime }}</span>
              </div>
              <div class="con-bottom">
                <span>
                  <img src="@/assets/image/process-icon-1.png" alt />人员单位：
                  <b>{{ item.dept }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-2.png" alt />操作模块：
                  <b>{{ item.logTypeName }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-3.png" alt />任务类型：
                  <b>{{ item.accessType }}</b>
                </span>
                <span>
                  <img src="@/assets/image/process-icon-4.png" alt />任务名：
                  <b>{{ item.taskName }}</b>
                </span>
                <span style="width: 100%">
                  <img src="@/assets/image/process-icon-5.png" alt />详情：
                  <b class="detail-box">{{ item.digest }}</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  dateProcessDataNameSuggest,
  getProcessList,
  getProcessSelect,
} from '@/api/tableOrganization/organizationDetail'
import { parseTime } from '@/utils/index'
import { ElMessage as Message } from 'element-plus'
export default {
  data() {
    return {
      onlineTableLoading: false,
      selectOptions: [],
      daterange: [],
      pickerOptions: {
        shortcuts: [
          {
            text: '最近一周',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近一个月',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            },
          },
          {
            text: '最近三个月',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
              picker.$emit('pick', [start, end])
            },
          },
        ],
      },
      selectedValue: '',
      processList: {},
      searchValue: '',
      moduleId: 'all',
      startTime: '',
      endTime: '',
      historyStorage: [],
      allOptions: [],
      ElIconSearch,
    }
  },
  name: 'DataProcessPane',
  props: {
    tableId: String,
    tableType: String,
    tableNameEn: String,
    tableProject: String,
  },
  methods: {
    dateTimeChanged(value) {
      this.daterange = value
      if (value !== '' && value !== null && value.length > 1) {
        this.startTime = parseTime(
          this.daterange[0].getTime(),
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
        this.endTime = parseTime(
          this.daterange[1].getTime(),
          '{y}-{m}-{d} {h}:{i}:{s}'
        )
      } else {
        this.startTime = ''
        this.endTime = ''
      }
      this.getProcessList()
    },

    selectAll() {
      if (this.selectedValue.length < this.selectOptions.length) {
        this.selectedValue = []
        this.selectOptions.map((item) => {
          this.selectedValue.push(item.codeId)
        })
        this.selectedValue.unshift('myAll')
        this.moduleId = 'all'
        this.getProcessList()
      } else {
        this.selectedValue = []
      }
    },
    selectChanged(value) {
      let extendsAllOptions = []
      extendsAllOptions = JSON.parse(JSON.stringify(this.allOptions))
      if (value.sort().toString() == extendsAllOptions.sort().toString()) {
        this.selectedValue = extendsAllOptions
        this.selectedValue.unshift('myAll')
      } else {
        var index = this.selectedValue.indexOf('myAll')
        if (index > -1) {
          this.selectedValue.splice(index, 1)
        }
      }
      this.moduleId = value.join(',')
      if (this.moduleId == '') {
        this.moduleId = 'all'
      }
      console.log(this.selectedValue)
      this.getProcessList()
    },
    removeTag(val) {
      console.log(this.selectedValue)
      if (this.selectedValue.indexOf('myAll') != -1) {
        var index = this.selectedValue.indexOf('myAll')
        this.selectedValue.splice(index, 1)
      }
    },
    dataNameSuggestions(queryString) {
      var _this = this
      var tableInfo = ''
      if (
        _this.tableProject &&
        _this.tableProject !== '' &&
        _this.tableProject !== null
      ) {
        tableInfo = _this.tableProject + '.' + _this.tableNameEn
      }
      let params = {
        tableId: _this.tableId,
        dataBaseType: _this.tableType,
        tableNameEn: tableInfo,
        moduleId: _this.moduleId, // 下拉菜单
        searchValue: queryString, // 搜索内容
        startTime: _this.startTime, // 时间范围
        endTime: _this.endTime, // 时间范围
      }
      dateProcessDataNameSuggest(params).then((response) => {
        var resultArray = []
        response.data.forEach((element) => {
          var resultObj = {}
          resultObj.value = element
          resultArray.push(resultObj)
        })
        this.historyStorage = resultArray
      })
    },
    querySearch(queryString, cb) {
      // 调用 callback 返回建议列表的数据
      if (!queryString) {
        this.historyStorage = JSON.parse(localStorage.getItem('resultStorage'))
        if (this.historyStorage !== '' && this.historyStorage !== null) {
          if (this.historyStorage.length) {
            this.historyStorage.push({
              value: '清空历史搜索',
              index: this.historyStorage.length + 1,
            })
          }
        } else {
          this.historyStorage = []
        }
      } else {
      }
      cb(this.historyStorage)
    },
    search(value) {
      if (value !== '清空历史搜索') {
        this.searchValue = value
        if (value !== '') {
          this.setIntoStorage(this.searchValue)
        }
        this.getProcessList()
      } else {
        this.searchValue = ''
        this.getProcessList()
        this.delSearchStorage()
      }
    },
    delSearchStorage() {
      this.historyStorage = []
      localStorage.removeItem('resultStorage')
    },
    setIntoStorage(value) {
      var resultArray = []
      var resultObj = {}
      var resultStorage = ''
      resultObj.value = value
      resultArray.push(resultObj)
      if (JSON.parse(localStorage.getItem('resultStorage'))) {
        if (localStorage.getItem('resultStorage').indexOf(value) > -1) {
          return
        }
        if (JSON.parse(localStorage.getItem('resultStorage')).length >= 5) {
          let arr = JSON.parse(localStorage.getItem('resultStorage'))
          arr.pop()
          if (localStorage.getItem('resultStorage')) {
            localStorage.setItem('resultStorage', JSON.stringify(arr))
          }
        }
        localStorage.setItem(
          'resultStorage',
          JSON.stringify(
            resultArray.concat(
              JSON.parse(localStorage.getItem('resultStorage'))
            )
          )
        )
      } else {
        localStorage.setItem('resultStorage', JSON.stringify(resultArray))
      }
    },
    getProcessSelect() {
      return new Promise((resolve, reject) => {
        getProcessSelect()
          .then((response) => {
            response.data.forEach((element, index) => {
              if (element.codeId == 'all') {
                response.data.splice(index, 1)
              }
            })
            this.selectOptions = response.data
            var allOptions = []
            this.selectOptions.forEach((element) => {
              allOptions.push(element.codeId)
            })
            this.allOptions = allOptions
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getProcessList() {
      var _this = this
      var tableInfo = ''
      if (
        _this.tableProject &&
        _this.tableProject !== '' &&
        _this.tableProject !== null
      ) {
        tableInfo = _this.tableProject + '.' + _this.tableNameEn
      }
      let param = {
        tableId: _this.tableId,
        dataBaseType: _this.tableType,
        tableNameEn: tableInfo,
        moduleId: _this.moduleId, // 下拉菜单
        searchValue: _this.searchValue, // 搜索内容
        startTime: _this.startTime, // 时间范围
        endTime: _this.endTime, // 时间范围
      }
      _this.onlineTableLoading = true
      return new Promise((resolve, reject) => {
        getProcessList(param)
          .then((response) => {
            _this.processList = response.data

            _this.onlineTableLoading = false
          })
          .catch((error) => {
            _this.onlineTableLoading = false
            reject(error)
          })
      })
    },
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
    gotoDetailPage(moduleId, logTypeName, dbType, resourceId) {
      // var link = "";
      // if (moduleId == "SJTC") {
      //   //数据探查
      //   var tableId = this.tableProject + "." + this.tableNameEn;
      //   if (dbType == "ftp") {
      //     link =
      //       "/factorygateway/dataresource/DataResource/?isProcess=1&resourceId=" +
      //       resourceId +
      //       "&tableId=" +
      //       tableId +
      //       "&ftpFileName=1";
      //   } else {
      //     link =
      //       "/factorygateway/dataresource/DataResource/?isProcess=1&resourceId=" +
      //       resourceId +
      //       "&tableId=" +
      //       tableId;
      //   }
      // } else if (moduleId == "SJJR") {
      //   //数据接入
      //   link = "/factorygateway/etl/InceptCenter/jobManageCenterPage";
      // } else if (moduleId == "BZGL") {
      //   //标准管理
      //   link =
      //     "/governance/resourceManage?executeMethod=dataresource&dataId=1&tableId=1&centerID=1&jumpType=query&dataStandardTableId=" +
      //     this.tableId;
      // } else if (moduleId == "ZLJC") {
      //   //数据质检
      //   link = "/governance/reportTaskManagePage";
      // } else if (moduleId == "ZCGL") {
      //   //资产管理
      //   link = "/governance/tableOrganizationIndex/全部";
      // } else if (moduleId == "JCDJ") {
      //   //家产登记
      //   link = "/register/tableRegister";
      // } else {
      //   return false;
      // }
      // let hostVisit = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB;
      // window.open(
      //   hostVisit +
      //     "?src=" +
      //     encodeURIComponent(window.protocol + window.ipConfig.governaceIp + link) +
      //     "&title=" +
      //     logTypeName
      // );
    },
  },
  mounted() {
    this.getProcessSelect()
    this.getProcessList()
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 150 + 'px'
    },
    conScrollerHeight: function () {
      return window.innerHeight - 210 + 'px'
    },
  },
  watch: {
    searchValue(newVal, oldVal) {
      this.dataNameSuggestions(newVal)
      if (newVal == '') {
        this.searchValue = newVal
        this.getProcessList()
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-table {
  padding: 15px 0px 0px 0px;
  .main-content {
    border-top: 1px solid #eee;
    padding: 20px 0;
    position: relative;
    .con-box {
      border-left: 2px solid $mainColor;
      margin: 0 0 0 40px;
      .time-title {
        font-size: 12px;
        background: $mainColor;
        padding: 7px 20px;
        border-radius: 15px;
        display: inline-block;
        color: #fff;
        position: absolute;
        left: 10px;
      }
      .week-list {
        padding: 20px 0;
      }
      .list-item {
        margin-top: 10px;
        &:hover {
          // cursor: pointer;
        }
        .circle {
          width: 11px;
          height: 11px;
          border-radius: 50%;
          background: $mainColor;
          position: relative;
          left: -7px;
          top: 21px;
          &::after {
            content: '';
            width: 20px;
            height: 1px;
            background: $mainColor;
            position: absolute;
            top: 5px;
            left: 8px;
          }
        }
        .list-item-box {
          margin-left: 20px;
          width: 80%;
          .con-top {
            width: calc(100% - 28px);
            color: #303133;
            background: #e2f1ff;
            font-size: 14px;
            line-height: 36px;
            position: relative;
            &::after {
              width: 28px;
              height: 36px;
              content: '';
              background: url(@/assets/image/process-bg.png) center right
                no-repeat;
              position: absolute;
              right: -28px;
            }
            span {
              margin: 0 15px;
            }
          }
          .con-bottom {
            border: 1px solid $mainColor;
            padding: 10px 15px;
            margin-top: 10px;
            background: #ebf5ff;
            box-shadow: 0 2px 7px #dce0e4;
            span {
              width: 50%;
              font-size: 12px;
              color: #606266;
              line-height: 26px;
              display: inline-block;
              img {
                margin-right: 8px;
                vertical-align: text-bottom;
              }
              b {
                font-weight: normal;
                color: #303133;
                &.detail-box {
                  word-break: break-all;
                }
              }
            }
          }
        }
      }
    }
    .con-box.con-gray {
      border-left: 2px solid #dcdfe6;
      .time-title {
        background: #dcdfe6;
        color: #303133;
      }
      .list-item {
        .circle {
          background: #dcdfe6;
          &::after {
            background: #dcdfe6;
          }
        }
        .list-item-box {
          .con-top {
            background: #dcdfe6;
            &::after {
              background: url(@/assets/image/process-graybg.png) center right
                no-repeat;
            }
          }
          .con-bottom {
            border-color: #dcdfe6;
            background: #fafafa;
          }
        }
      }
    }
  }
}
.clearStorage {
  color: #c7c7c7;
  font-size: 13px;
  text-align: right;
}
.nodata {
  position: absolute;
  left: 50%;
  top: 50%;
  -webkit-transform: translate(-50%, -50%);
  transform: translate(-50%, -50%);
  color: #6f7180;
  font-size: 12px;
}
.search-input {
  width: 180px;
  /deep/ .el-input {
    input {
      height: 32px;
      line-height: 32px;
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
      position: relative;
    }
  }
}
</style>

<style lang="scss">
.title-box {
  .el-select {
    margin-left: 0 !important;
    vertical-align: middle;
  }
}
.el-autocomplete-suggestion li div {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.data-process-pane-date {
  .el-range-separator {
    padding: 0 14px;
  }
}
</style>
