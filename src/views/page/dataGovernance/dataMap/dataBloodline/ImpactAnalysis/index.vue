<template>
  <div class="content-wrap">
    <el-button
      type="primary"
      size="small"
      style="position: absolute; right: 15px; top: 10px"
      @click="exportFn"
      >下载</el-button
    >

    <div class="title">
      <span style="width: 30%; margin-left: 10px" :title="impactTableNameCh"
        >中文名：{{ impactTableNameCh }}</span
      >
      <span style="width: 30%">表英文名：{{ impactTableName }}</span>
      <span style="width: 30%">协议编码：{{ impactProtocal }}</span>
    </div>

    <div class="card-box">
      <div class="card-content">
        <div style="font-weight: 700; margin-bottom: 8px; color: #444">
          影响分析概览
        </div>
        <div class="item">
          <p>
            上游层级：<span class="my-blue"
              >{{ impactOverview.sourceLevelNum }} 层</span
            >
          </p>
          <p>
            下游层级：<span class="my-blue"
              >{{ impactOverview.targetLevelNum }} 层</span
            >
          </p>
          <p>
            涉及工作流：<span class="my-blue"
              >{{ impactOverview.workflowNum }} 个</span
            >
          </p>
          <p>
            涉及应用系统：<span class="my-blue"
              >{{ impactOverview.appNum }} 个</span
            >
          </p>
        </div>
        <div class="item">
          <p>
            上游表：&emsp;<span class="my-blue"
              >{{ impactOverview.sourceTables }} 个</span
            >
          </p>
          <p>
            下游表：&emsp;<span class="my-blue"
              >{{ impactOverview.targetTables }}个</span
            >
          </p>
        </div>
      </div>
    </div>
    <div class="content-box">
      <el-tabs v-model="activename" @tab-click="handleClick">
        <el-tab-pane label="上游表" name="first" :lazy="true">
          <UpAndDownTable
            :impactTableData="sourceImpactTables"
            :total="sourceImpactTableTotal"
            :levelsFilter="sourceLevelFilter"
            :projectNameFilter="sourceProjectFilter"
            :stageFilter="sourceStageFilters"
            :impactTableName="impactTableName"
            :tableStream="'upstreamtable'"
          />
        </el-tab-pane>
        <el-tab-pane label="下游表" name="second" :lazy="true">
          <UpAndDownTable
            :impactTableData="targetImpactTables"
            :total="targetImpactTableTotal"
            :levelsFilter="targetLevelsFilter"
            :projectNameFilter="targetProjectFilter"
            :stageFilter="targetStageFilter"
            :impactTableName="impactTableName"
            :tableStream="'downStreamTable'"
            :loading="loading"
          />
        </el-tab-pane>
        <el-tab-pane label="工作流" name="third" :lazy="true">
          <WorkFlowTable
            :workFlowInformation="workFlowInfo"
            :total="workFlowInfoTotal"
            :workflowProjectFilter="workflowProjectFilter"
            :impactTableName="impactTableName"
            :dataBaseType="dataBaseType"
          />
        </el-tab-pane>
        <el-tab-pane label="应用系统" name="forth" :lazy="true">
          <ApplicationSystemTable
            :applicationBloodline="impactAppVos"
            :total="impactAppVoTotal"
            :applicationNameFilter="appNameFilter"
            :impactTableName="impactTableName"
          />
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import UpAndDownTable from './components/UpAndDownTable'
import WorkFlowTable from './components/WorkFlowTable'
import ApplicationSystemTable from './components/ApplicationSystemTable'
import {
  getImpactAnalysis,
  exportImpactAnalyseExcel,
} from '@/api/dataBloodline'

export default {
  name: 'ImpactAnalysis',
  components: {
    UpAndDownTable,
    WorkFlowTable,
    ApplicationSystemTable,
  },
  data() {
    return {
      activename: 'second',
      impactTableName: '',
      impactTableNameCh: '',
      impactProtocal: '',
      impactOverview: {},
      sourceImpactTables: [],
      sourceImpactTableTotal: 0,
      sourceLevelFilter: [],
      sourceProjectFilter: [],
      sourceStageFilters: [],
      targetImpactTables: [],
      targetImpactTableTotal: 0,
      targetLevelsFilter: [],
      targetProjectFilter: [],
      targetStageFilter: [],
      impactAppVoTotal: 0,
      workFlowInfo: [],
      workFlowInfoTotal: 0,
      workflowProjectFilter: [],
      impactAppVos: [],
      appNameFilter: [],
      dataBaseType: '',
      loading: false,
    }
  },
  activated() {
    this.initParmas()
  },
  methods: {
    exportImpactAnalyseExcelFn() {
      return new Promise((resolve, reject) => {
        exportImpactAnalyseExcel({
          nodeId: this.$route.query.nodeId, //tableName
        })
          .then((response) => {
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName

            fileName = '影响分析.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    exportFn() {
      this.$confirm('确定要下载吗？', '提示', {
        confirmButtonText: '下载',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.exportImpactAnalyseExcelFn()
        })
        .catch((action) => {
          this.$message({
            type: 'info',
            message: '已取消下载',
          })
        })
    },
    initParmas() {
      let nodeId = this.$route.query.nodeId
      this.getImpactAnalysis(nodeId)
    },
    handleClick(tab) {},
    getImpactAnalysis(nodeIdVal) {
      let _this = this
      let params = {
        nodeId: nodeIdVal,
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        getImpactAnalysis(params)
          .then((response) => {
            this.impactTableName = response.data.tableNameEN
            this.impactTableNameCh = response.data.tableNameCN
            this.impactProtocal = response.data.protocal
            //上游表
            this.impactOverview = response.data.impactOverview
            this.sourceImpactTables = response.data.sourceImpactTables
            this.sourceImpactTableTotal = this.sourceImpactTables.length
            //上游层级
            let sourceLevelFilter = []
            if (response.data.sourceLevelFilters.length > 0) {
              response.data.sourceLevelFilters.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                sourceLevelFilter.push(obj)
              })
              this.sourceLevelFilter = sourceLevelFilter
            }
            //上游表空间
            let sourceProjectFilter = []
            if (response.data.sourceProjectFilters.length > 0) {
              response.data.sourceProjectFilters.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                sourceProjectFilter.push(obj)
              })
              this.sourceProjectFilter = sourceProjectFilter
            }
            //上游阶段
            let sourceStageFilters = []
            if (response.data.sourceStageFilters.length > 0) {
              response.data.sourceStageFilters.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                sourceStageFilters.push(obj)
              })
              this.sourceStageFilters = sourceStageFilters
            } else {
              this.sourceStageFilters = []
            }

            //下游表
            this.targetImpactTables = response.data.targetImpactTables
            this.targetImpactTableTotal = this.targetImpactTables.length
            //下游层级
            let targetLevelsFilter = []
            if (response.data.targetLevelFilters.length > 0) {
              response.data.targetLevelFilters.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                targetLevelsFilter.push(obj)
              })
              this.targetLevelsFilter = targetLevelsFilter
            }
            //下游空间
            let targetProjectFilter = []
            if (response.data.targetProjectFilters.length > 0) {
              response.data.targetProjectFilters.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                targetProjectFilter.push(obj)
              })
              this.targetProjectFilter = targetProjectFilter
            }
            //下游层级
            let targetStageFilter = []
            if (response.data.targetStageFilter.length > 0) {
              response.data.targetStageFilter.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                targetStageFilter.push(obj)
              })
              this.targetStageFilter = targetStageFilter
            }

            this.workFlowInfo = response.data.workFlowInfo
            this.workFlowInfoTotal = this.workFlowInfo.length

            //应用
            this.impactAppVos = response.data.impactApps
            this.impactAppVoTotal = this.impactAppVos.length
            //应用名过滤
            let appNameFilter = []
            if (response.data.appNameFilter.length > 0) {
              response.data.appNameFilter.forEach((item, index) => {
                let obj = {}
                obj.text = item
                obj.value = item
                appNameFilter.push(obj)
              })
              this.appNameFilter = appNameFilter
            }
          })
          .catch((error) => {
            reject(error)
          })
          .finally(() => {
            this.loading = false
          })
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
  watch: {},
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
/deep/ .el-tabs__nav-wrap::after {
  background-color: #e0e0e9;
}
.content-wrap {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  padding: 15px;
  .title {
    font-size: 14px;

    span {
      display: inline-block;
      width: 48%;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
  }
  .card-box {
    width: 100%;
    display: flex;
    font-size: 14px;
    color: #606266;
    margin: 10px 0 15px 0;
    .card-content {
      width: 100%;
      padding: 5px 10px;
      border: 1px solid #f0f0f1;
      cursor: default;
      .item {
        width: 100%;
        padding: 5px 0;
        padding-left: 20px;
        p {
          width: 25%;
          margin: 0;
          display: inline-block;
          span {
            width: 64px;
            display: inline-block;
          }
        }
        .my-blue {
          color: $mainColor;
        }
      }
    }
  }
}
</style>
