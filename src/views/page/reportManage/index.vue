<template>
  <div class="report-manage" v-loading="loadingWrp">
    <div class="cont-menu" :style="jmpStyle">
      <div class="search-box">
        <el-input
          placeholder="请输入内容"
          size="small"
          clearable
          style="width: 210px"
          :prefix-icon="ElIconSearch"
          v-model.trim="filterText"
          @keyup.enter.native="searchTreeData"
        >
        </el-input>
      </div>
      <div class="cont-tab" style="border-right: 1px">
        <div style="width: 100%">
          <el-select
            v-model="taskReportType"
            value-key="value"
            size="small"
            @change="taskReportChange"
          >
            <el-option
              v-for="item in taskReportTypeArray"
              :key="item.$index"
              :value="item.value"
              :label="item.label"
            />
          </el-select>
          <span style="margin-right: 10px; float: right" class="hoverClass">
            <i
              class="iconfont refresh-icon"
              title="刷新"
              @click="initSearchTree()"
              >&#xe62d;</i
            >
          </span>
        </div>
        <el-tree
          ref="tree"
          class="custom-tree"
          :data="data2"
          :style="{ height: windowHeight, overflow: 'auto' }"
          node-key="label"
          :props="defaultProps"
          default-expand-all
          :filter-node-method="filterNode"
          :highlight-current="true"
          @node-click="handleNodeClick"
        >
          <template #default="{ node }">
            <div class="tree-content">
            <img
              v-if="node.level == 1"
              src="@/assets/image/icon-datacenter.png"
              alt=""
              class="img-icon"
            />
            <span
              :class="['tree-text', node.level == 2 ? 'second-text' : '']"
              >{{ node.label }}</span
            >
            </div>
          </template>
        </el-tree>
      </div>
    </div>

    <div class="main-content-wrap" :style="jmpStyle1">
      <!--离线、实时按钮-->
      <!--<div class="btn-group">-->
      <!--<el-button :class="isOffLine ? 'handle-btn active' : 'handle-btn'" size="small" @click="switchReporter('1')">离线</el-button>-->
      <!--<el-button :class="!isOffLine ? 'handle-btn active' : 'handle-btn'" size="small" @click="switchReporter('2')">实时</el-button>-->
      <!--</div>-->
      <div class="main-content">
        <div
          :class="
            reportType === 'reReport'
              ? 'sign rereport'
              : reportType === 'pass'
              ? 'sign reportpass'
              : reportType === 'miss'
              ? 'sign reportmiss'
              : 'sign'
          "
        ></div>
        <div>{{ taskTypeZH }}质 检 报 告</div>
        <div class="title">
          <h2>{{ taskTypeStr }}</h2>
          <p>检测报告生成时间：{{ selectDate }}</p>
        </div>
        <!--时间选择、按钮组-->
        <div class="handle-btn-group">
          <el-select
            v-model="selectDate"
            placeholder="请选择"
            size="small"
            style="margin-right: 17px; vertical-align: middle"
            @change="getReportDate(selectDate)"
          >
            <el-option
              v-for="item in historyReporterDate"
              :key="item"
              :label="item"
              :value="item"
            />
          </el-select>
          <!--<el-button v-show="isOffLine" type="primary" size="small" plain icon="el-icon-refresh" @click="handleReporter('reReport')">重检</el-button>-->
          <el-button
            type="success"
            size="small"
            plain
            :icon="ElIconCheck"
            @click="handleReporter('reportPass')"
            >合格</el-button
          >
          <el-button
            type="danger"
            size="small"
            plain
            :icon="ElIconClose"
            @click="handleReporter('reportMiss')"
            >不合格</el-button
          >
          <el-button
            type="reportSummary"
            size="small"
            plain
            :icon="ElIconClose"
            @click="toReportSummary"
            >报告汇总</el-button
          >
          <el-button size="small" @click="exportReport">导出报告</el-button>
        </div>
        <!--离线内容-->
        <div class="cont-content">
          <offLine
            v-show="isOffLine"
            :currentReportID="currentReportID"
            ref="offLineReport"
          ></offLine>
          <realTime
            v-show="!isOffLine"
            :currentReportID="currentReportID"
            ref="onLineReport"
          ></realTime>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  Check as ElIconCheck,
  Close as ElIconClose,
} from '@element-plus/icons'
import NavSearch from '../components/searchMenuDataquality/index'
import offLine from './components/offLine'
import realTime from './components/realTime'
import SimpleSearch from '@/components/df-commons/df-search'
import BaseUrl from '@/utils/baseUrl'
import {
  getReportID,
  // getReportIDByTaskID,
  getReportTimeByTableName,
  reReport,
  reportPass,
  reportMiss,
  reportStatus,
  initSearchTree,
  getReportTimeByTaskID,
  getNodeInfo,
} from '@/api/reporter'
export default {
  data() {
    return {
      taskReportType: 'all',
      taskReportTypeArray: [
        { label: '全部', value: 'all' },
        { label: '重点关注', value: 'focusOn' },
        { label: '非重点关注', value: 'unFocus' },
      ],
      taskTypeZH: '',
      taskTypeStr: '质检数据',
      isJump: false,
      currentReportID: '',
      data2: [],
      loadingWrp: false,
      selectDate: '',
      currentTask: {},
      reportType: '',
      historyReporterDate: [],
      tableNameZH: '表1',
      reportIDOff: '',
      reportIDIn: '',
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      filterText: '',
      //ORACLE、ODPS、FTP等
      type: '',
      ElIconSearch,
      ElIconCheck,
      ElIconClose,
    }
  },
  name: 'reportManageOffLinePage',
  components: {
    NavSearch,
    offLine,
    realTime,
    'simple-search': SimpleSearch,
  },
  computed: {
    windowHeight: function () {
      return window.innerHeight - 190 + 'px'
    },
    jmpStyle() {
      if (this.isJump) {
        return { display: 'none' }
      } else {
        return {}
      }
    },
    jmpStyle1() {
      if (this.isJump) {
        return { width: '100%' }
      } else {
        return {}
      }
    },
    listenReportDate() {
      return this.historyReporterDate
    },
    isOffLine() {
      if (this.type.toLowerCase() == 'online') {
        //实时
        return false
      } else {
        //离线
        return true
      }
    },
  },
  watch: {
    listenReportDate(val) {
      if (val.length === 0) {
        this.$store.state.common.reportIDOff = ''
        this.$store.state.common.reportIDIn = ''
      }
    },
    // filterText(val) {
    //     this.$refs.tree.filter(val);
    // }
  },
  mounted() {
    if (this.$route.query.taskReportType) {
      //
      this.taskReportType = this.$route.query.taskReportType
    }
    //初始化左边的树
    this.initSearchTree()

    if (
      this.$route.query.sourceID &&
      this.$route.query.jumpType &&
      this.$route.query.taskType
    ) {
      this.isJump = this.$route.query.jumpType = 'knowledgeBaseConfig'
        ? true
        : false
      let params = {
          sourceID: this.$route.query.sourceID,
          taskType: this.$route.query.taskType,
        },
        _this = this
      getNodeInfo(params).then((response) => {
        if (response.data.taskID) {
          let node = {
            taskID: response.data.taskID,
            taskType: _this.$route.query.taskType,
            sourceID: response.data.sourceID,
            tableNameEN: response.data.tableNameEN,
            dataName: response.data.dataName,
          }
          sessionStorage.setItem('reportLink', JSON.stringify(node))
        } else {
          if (this.$route.query.taskType == 'offline') {
            _this.$message.warning('当前数据暂无离线报告')
          } else {
            _this.$message.warning('当前数据暂无实时报告')
          }
        }
      })
    }
  },
  updated: function () {
    if (sessionStorage.getItem('reportLink')) {
      let row = JSON.parse(sessionStorage.getItem('reportLink'))
      let node = {
        id: row.taskID,
        parent: row.taskType == 'offline' ? '存储表检测任务' : '实时文件检测',
        sourceID: row.sourceID,
        tableNameEN: row.offlinetableName
          ? row.offlinetableName
          : row.onlinetableName,
        label: row.dataName,
      }

      //1、先将左边的树选中本任务信息
      this.$nextTick(function () {
        this.$refs.tree.setCurrentKey(row.dataName)
      })
      //2、加载右边的信息：时间信息，相当于node的点击事件
      this.handleNodeClick(node)
      //转换完之后需要删除session中保存的内容.
      sessionStorage.removeItem('reportLink')
    }
  },
  methods: {
    exportReport() {
      if (!this.currentReportID) {
        this.$message.warning('请先选择一个报告!')
        return
      }
      window.location.href =
        BaseUrl.exportReport + '?reportId=' + this.currentReportID
    },
    toReportSummary() {
      if (
        this.currentNode === undefined ||
        this.currentNode.id === undefined ||
        this.currentNode.id === '' ||
        this.currentNode.label === undefined ||
        this.currentNode.label === ''
      ) {
        this.$message.warning('请选择一个报告')
        return
      }
      let params = {
        taskID: this.currentNode.id,
        dataName: this.currentNode.label,
        reportId: this.currentReportID,
      }

      this.$router.push({
        name: 'reportSummary',
        query: params,
      })
    },
    taskReportChange(value) {
      let _this = this
      this.taskReportType = value
      this.initSearchTree()
    },
    handleNodeClick(data) {
      this.currentNode = data ? data : {} //保存当前点击
      if (data.label == '存储表检测任务' || data.label == '实时文件检测') {
        return
      }
      if (!this.currentNode || !this.currentNode.id) {
        this.$message.error('没有检测到TaskID，请确认是否配置此任务!')
        return
      }
      this.type = data && data.parent == '存储表检测任务' ? 'offline' : 'online'

      this.taskTypeZH = this.isOffLine ? '离 线 ' : '实 时 '
      this.taskTypeStr = this.currentNode.label

      let params = {
          taskID: this.currentNode.id,
        },
        _this = this
      getReportTimeByTaskID(params).then((response) => {
        if (response.data.length < 1) {
          //如果没有则需要清空报告
          _this.$message.warning('此任务暂时没有报告!')
          _this.selectDate = ''
          _this.$refs.offLineReport.clear()
        } else {
          //需要选择第一个
          _this.historyReporterDate = response.data
          _this.selectDate = _this.historyReporterDate[0]
          _this.getReportDate(_this.selectDate)
        }
      })
    },
    filterNode(value, data) {
      if (!value) return true
      return data.label.indexOf(value) !== -1
    },
    searchTreeData() {
      this.$refs.tree.filter(this.filterText)
    },
    initSearchTree() {
      let _this = this
      initSearchTree({ type: this.taskReportType }).then((response) => {
        _this.data2 = response.data
      })
    },

    /*通过历史时间获取reportID*/
    getReportID(sourceID, reportTime, type) {
      let _this = this
      let params = {
        taskID: this.currentNode.id,
        reportTime: reportTime,
      }
      getReportID(params).then((response) => {
        _this.reportID = response.data
      })
    },
    getReportDate(val) {
      //根据时间和taskID去获取报告
      if (!val) return
      let params = {
          taskID: this.currentNode.id,
          reportTime: val,
        },
        _this = this
      getReportID(params).then((response) => {
        _this.currentReportID = response.data.reportID
        if (_this.type.toLowerCase() == 'online') {
          _this.$refs.onLineReport.forceUpdate(
            response.data.reportID,
            this.currentNode.tableNameEN
          )
        } else {
          _this.$refs.offLineReport.forceUpdate(
            response.data.reportID,
            this.currentNode.tableNameEN
          )
        }
        _this.reportType = response.data.reportResult
      })
    },

    handleReporter(type) {
      if (!this.currentReportID) {
        this.$message.error('该任务下暂无报告，无法执行此操作')
        return
      }
      let _this = this
      let params = {
        reportID: this.currentReportID,
        type: type,
      }
      console.log('params:', params)
      return new Promise((resolve, reject) => {
        reportStatus(params)
          .then((response) => {
            if (type === 'reReport') {
              _this.reportType = 'reReport'
              sessionStorage.setItem('taskName', this.currentNode.label)
              _this.$router.push({
                name: 'reportTaskManage',
              })
            } else if (type === 'reportPass') {
              //如果已经是通过的，则需要取消此标志；“不合格”同理
              _this.reportType =
                _this.reportType === 'pass' ? 'unConfirm' : 'pass'
            } else if (type === 'reportMiss') {
              _this.reportType =
                _this.reportType === 'miss' ? 'unConfirm' : 'miss'
            } else {
              _this.reportType = 'unConfirm'
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.hoverClass {
  margin-top: 7px;
  color: $mainColor;
}
.hoverClass:hover {
  cursor: pointer;
}
.report-manage {
  display: flex;
  height: 100%;
  .main-content-wrap {
    width: calc(100% - 230px);
    height: 100%;
    overflow: scroll;
    .main-content {
      background: #fff;
      box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.2);
      position: relative;
      padding: 15px 15px 10px 10px;
      .sign {
        position: absolute;
        top: 30px;
        right: 120px;
        width: 120px;
        height: 120px;
        &.rereport {
          background: url('../../../assets/image/reinspection.png') no-repeat;
        }
        &.reportpass {
          background: url('../../../assets/image/qualified.png') no-repeat;
        }
        &.reportmiss {
          background: url('../../../assets/image/unqualified.png') no-repeat;
        }
      }
      .title {
        text-align: center;
        padding-top: 1px;
        padding-bottom: 10px;
        h2 {
          font-size: 32px;
        }
        p {
          font-size: 16px;
          color: #606266;
        }
      }
      .cont-content {
        border-top: 0px solid rgba(196, 198, 204, 0.8);
        margin-top: 15px;
      }
    }
  }
}
.cont-menu {
  width: 230px;
  height: 100%;
  padding-top: 26px;
  background: #fafbfc;
  .search-box {
    padding: 0 10px;
    width: 230px;
  }
  .cont-tab {
    height: calc(100% - 40px);
    position: relative;
    background: #fafbfc;
    margin-top: 5px;
    .el-select {
      width: 185px;
      margin-left: 10px;
    }
    .i-refresh {
      top: 9px;
      right: 10px;
      color: #909399;
      cursor: pointer;
      font-size: 18px;
    }
  }
  .custom-tree {
    height: calc(100% - 32px);
    padding-top: 5px;
    font-size: 14px;
  }
}
</style>
