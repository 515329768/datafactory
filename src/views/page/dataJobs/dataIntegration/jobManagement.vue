<template>
  <div class="content-container job-management">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-date-picker
          v-model="timeRange"
          type="datetimerange"
          size="small"
          style="width: 340px"
          unlink-panels
          value-format="yyyy-MM-dd HH:mm:ss"
          range-separator="~"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        >
        </el-date-picker>
        <el-input
          v-model="tableNameInput"
          placeholder="模糊检索(作业名称)"
          size="small"
          clearable
          style="width: 165px"
        ></el-input>
        <el-button type="primary" :icon="ElIconSearch" size="small" @click="search">
          搜索
        </el-button>
      </div>
      <div class="btn-groups">
        <el-button size="small" plain @click="addJobClick">新增作业</el-button>
        <el-button plain size="small" @click="goRecycle()">回收站</el-button>
        <el-button plain size="small" @click="getJobData()">刷新</el-button>
        <el-button plain size="small" @click="handleExport()">导出</el-button>
        <el-upload
          accept=".job"
          :limit="1"
          ref="upload"
          :action="''"
          :before-upload="beforeUpload"
          :http-request="handleImport"
          :on-success="handleClearFiles"
          :show-file-list="false"
        >
          <el-button plain size="small">导入</el-button>
        </el-upload>
        <el-dropdown trigger="click" @command="handleBatch">
          <el-button plain size="small">
            批量操作<el-icon class="el-icon--right"
              ><el-icon-arrow-down
            /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="start">
                <el-button size="small" type="text">启 动</el-button>
              </el-dropdown-item>
              <el-dropdown-item command="stop">
                <el-button size="small" type="text">终 止</el-button>
              </el-dropdown-item>
              <el-dropdown-item command="pause">
                <el-button size="small" type="text">暂 停</el-button>
              </el-dropdown-item>
              <el-dropdown-item command="restore">
                <el-button size="small" type="text">恢 复</el-button>
              </el-dropdown-item>
              <el-dropdown-item command="init">
                <el-button size="small" type="text">初始化</el-button>
              </el-dropdown-item>
              <el-dropdown-item command="delete">
                <el-button size="small" type="text">删 除</el-button>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    <div class="list-table">
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="jobList"
        row-key="jobId"
        tooltip-effect="light"
        height="calc(100% - 104px)"
        v-loading="loading"
        style="width: 100%"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
      >
      <el-table-column fixed type="selection" width="40"></el-table-column>
      <el-table-column
        type="index"
        align="center"
        label="序号"
        width="50"
      ></el-table-column>
      <el-table-column
        prop="jobName"
        label="作业名称"
        show-overflow-tooltip
        align="left"
        min-width="120px"
      ></el-table-column>
      <el-table-column
        prop="taskType"
        column-key="taskType"
        :filters="rootPathFilter"
        :filter-method="filterMethod"
        label="作业类别"
        show-overflow-tooltip
        min-width="120"
      ></el-table-column>
      <el-table-column
        prop="dispatchInfoVO.dispatchName"
        column-key="dispatchName"
        :filters="dispatchTypeFilter"
        :filter-method="filterMethod"
        label="调度类型"
        align="left"
        width="120"
      ></el-table-column>
      <el-table-column label="调度|成功|失败" align="left" min-width="120">
        <template #default="scope"
          >{{ scope.row.dispatchInfoVO.dispatchCount }} |
          {{ scope.row.dispatchInfoVO.successCount }} |
          {{ scope.row.dispatchInfoVO.failCount }}</template
        >
      </el-table-column>
      <el-table-column
        prop="jobStatus"
        column-key="jobStatus"
        :filters="jobStatusFilter"
        :filter-method="filterMethod"
        label="作业状态"
        align="left"
        width="120"
      ></el-table-column>
      <el-table-column
        prop="taskStatus"
        column-key="taskStatus"
        :filters="taskStatusFilter"
        :filter-method="filterMethod"
        label="运行状态"
        align="left"
        width="120"
      >
        <template #default="scope">
          <span
            v-if="scope.row.taskStatus === '运行成功'"
            class="dot dot1"
          ></span>
          <span
            v-if="scope.row.taskStatus === '运行失败'"
            class="dot dot2"
          ></span>
          <span
            v-if="scope.row.taskStatus === '正在运行'"
            class="dot dot3"
          ></span>
          <span
            v-if="scope.row.taskStatus === '等待运行'"
            class="dot dot4"
          ></span>
          <span>{{ scope.row.taskStatus }}</span>
          <el-popover placement="right" trigger="hover">
            <span v-if="scope.row.taskStatus === '运行失败'">{{
              scope.row.errorInfo
            }}</span>
            <el-icon style="color: #999999; margin-left: 6px"
              ><el-icon-question
            /></el-icon>
          </el-popover>
          <i
            v-if="scope.row.taskStatus != '运行失败'"
            style="display: inline-block; width: 22px"
          ></i>
        </template>
      </el-table-column>
      <el-table-column
        prop="nextTime"
        label="下次调度时间"
        align="left"
        width="160"
      ></el-table-column>
      <el-table-column
        prop="createTime"
        label="创建时间"
        align="left"
        width="160"
      ></el-table-column>
      <el-table-column label="操作" align="center" width="130" fixed="right">
        <template #default="scope">
          <el-icon class="icon-op"><el-icon-date /></el-icon>
          <el-icon class="icon-op"><el-icon-edit /></el-icon>
          <el-icon class="icon-op"><el-icon-document-copy /></el-icon>
          <el-popover placement="bottom-end" width="120" trigger="hover">
            <el-icon class="icon-op"><el-icon-date /></el-icon>
            <el-icon class="icon-op"><el-icon-edit /></el-icon>
            <el-icon class="icon-op"><el-icon-document-copy /></el-icon>
            <el-icon class="icon-op"><el-icon-printer /></el-icon>
            <el-icon class="icon-op ml-s"><el-icon-more /></el-icon>
          </el-popover>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty
          :image-size="300"
          :image="getImageUrl('@/assets/image/nodata.png')"
        ></el-empty>
      </template>
      </el-table>
    </div>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="text-align: right; margin-top: 10px"
      :current-page="page.currentpage"
      :page-size="page.pagesize"
      :page-sizes="page.sizes"
      :total="page.total"
      layout="total, sizes, prev, pager, next, jumper"
    >
    </el-pagination>

    <createJob
      :dialogVisible="createDialogShow"
      @getCreateInfo="getCreateInfo"
      :jobDetail="jobDetail"
      @hideDialog="createDialogShow = false"
    ></createJob>
    <setTemplate
      :dialogVisible="templateDialogShow"
      @getTemplateInfo="getTemplateInfo"
      :templateDetail="templateDetail"
      @hideDialog="templateDialogShow = false"
    ></setTemplate>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  ArrowDown as ElIconArrowDown,
  QuestionFilled as ElIconQuestion,
  Calendar as ElIconDate,
  Edit as ElIconEdit,
  DocumentCopy as ElIconDocumentCopy,
  Printer as ElIconPrinter,
  More as ElIconMore,
  Search as ElIconSearch,
} from '@element-plus/icons'
import {
  getjobListData,
  getjobTreeData,
  deleteJobData,
  copyJobData,
  restoreJobData,
  initJobData,
  startJobData,
  stopJobData,
  pauseJobData,
  importJobData,
  exportJobData,
  supplyJobData,
  getjobInfoData,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
import createJob from './jobCanvasBox/createJob'
import setTemplate from './jobCanvasBox/setTemplate'
import cloneDeep from 'lodash/cloneDeep'

export default {
  data() {
    return {
      timeRange: [],
      tableNameInput: '',
      multipleArr: [],
      multipleSelection: [],
      jobList: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dispatchType: [],
      jobStatus: [],
      taskStatus: [],
      rootPathName: [],
      rootPathFilter: [],
      dispatchTypeFilter: [],
      taskStatusFilter: [],
      jobStatusFilter: [],
      loading: false,
      oprMap: {
        start: '启动',
        stop: '终止',
        pause: '暂停',
        restore: '恢复',
        init: '初始化',
        delete: '删除',
      },
      treeData: [],
      createDialogShow: false,
      jobDetail: {},
      templateDialogShow: false,
      templateDetail: {},
      ElIconSearch,
    }
  },
  components: {
    createJob,
    setTemplate,
    ElIconArrowDown,
    ElIconQuestion,
    ElIconDate,
    ElIconEdit,
    ElIconDocumentCopy,
    ElIconPrinter,
    ElIconMore,
  },
  name: 'jobManagement',
  created() {
    this.getTreeData()
    this.getJobData()
  },
  methods: {
    getImageUrl,
    search() {
      this.page.currentpage = 1
      this.getJobData()
    },
    getJobData() {
      this.loading = true
      let params = {
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
        startDate: (this.timeRange && this.timeRange[0]) || '',
        endDate: (this.timeRange && this.timeRange[1]) || '',
        tableName: this.tableNameInput,
        dispatchType: this.dispatchType.join(','),
        jobStatus: this.jobStatus.join(','),
        taskStatus: this.taskStatus.join(','),
        rootPathName: this.rootPathName.join(','),
      }
      return new Promise((resolve, reject) => {
        getjobListData(params)
          .then((response) => {
            this.loading = false
            resolve(response)
            if (response.data) {
              this.jobList = response.data.list || []
              this.page.total = response.data.total
              let filterGroup = response.data.filterGroup || []
              filterGroup.forEach((item) => {
                if (this[item.filterName] != undefined) {
                  this[item.filterName] = item.filterList
                }
              })
            }
          })
          .catch((error) => {
            this.loading = false
            this.page.total = 0
            reject('任务列表查询接口报错' + error)
          })
      })
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'dispatchName') {
        this.dispatchType = filters.dispatchName
      } else if (row === 'jobStatus') {
        this.jobStatus = filters.jobStatus
      } else if (row == 'taskStatus') {
        this.taskStatus = filters.taskStatus
      } else if (row == 'taskType') {
        this.rootPathName = filters.taskType
      }
      this.page.currentpage = 1
      this.getJobData()
    },
    filterMethod(value, row) {
      return true
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getJobData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getJobData()
    },
    handleSelectionChange(val) {
      this.multipleArr = val
      this.multipleSelection = val.map((row) => {
        return row.jobId
      })
    },
    // 获取到一级和二级目录
    getTreeData() {
      return new Promise((resolve, reject) => {
        getjobTreeData({})
          .then((response) => {
            resolve(response)
            this.treeData = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    addJobClick() {
      this.$router.push({
        name: 'jobCanvas',
        query: {
          type: 'add',
        },
      })
    },
    getCreateInfo(data) {
      if (data) {
        this.getJobData()
      }
    },
    // 跳转至回收站页面
    goRecycle() {
      this.$router.push({
        name: 'jobRecycleBin',
      })
    },
    // 操作按钮
    handleBatch(oprtype) {
      if (!this.beforeFunc(this.multipleSelection)) return
      let API = null
      let oprname = this.oprMap[oprtype]
      let params = {
        jobList: this.multipleSelection,
        userName: this.getUserName(),
      }
      this.$confirm(
        '确定要将选中的' +
          this.multipleSelection.length +
          '个作业任务' +
          oprname +
          '？',
        oprtype == 'delete' ? '删除' : '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: oprtype == 'delete' ? 'error' : 'warning',
        }
      )
        .then(() => {
          switch (oprtype) {
            case 'start':
              API = startJobData(params)
              break
            case 'stop':
              API = stopJobData(params)
              break
            case 'pause':
              API = pauseJobData(params)
              break
            case 'restore':
              API = restoreJobData(params)
              break
            case 'init':
              API = initJobData(params)
              break
            case 'delete':
              API = deleteJobData(params)
              break
            default:
              break
          }
          return new Promise((resolve, reject) => {
            API.then((response) => {
              resolve(response)
              this.$message.success(oprname + '成功')
              this.getJobData()
            }).catch((error) => {
              reject('任务' + oprname + '接口报错' + error)
            })
          })
        })
        .catch(() => {})
    },
    beforeFunc(arr) {
      if (arr.length === 0) {
        this.$message.warning('请先选择要操作的任务')
        return false
      } else {
        return true
      }
    },
    // 文件上传
    beforeUpload(file) {
      let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)
      if (fileType !== 'job') {
        this.$message({
          title: '警告',
          message: '上传文件只能是job格式',
          type: 'warning',
        })
        return false
      }
      return true
    },
    handleImport(file) {
      let formData = new FormData()
      formData.append('file', file.file)
      formData.append('creator', this.creator)
      return new Promise((resolve, reject) => {
        importJobData(formData)
          .then((response) => {
            resolve(response)
            this.getJobData()
          })
          .catch((error) => {
            reject('任务导入接口报错' + error)
          })
      })
    },
    handleClearFiles() {
      this.$refs.upload.clearFiles()
    },
    // 文件导出
    handleExport(row) {
      let list = row ? [row.jobId] : this.multipleSelection
      if (!this.beforeFunc(list)) return
      let name = this.multipleArr[0].jobName + '-' + list.length
      return new Promise((resolve, reject) => {
        exportJobData({
          jobList: list,
        })
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = name + '.job'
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
            reject('任务导出接口报错' + error)
          })
      })
    },
    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },
    handleClone(row) {
      return new Promise((resolve, reject) => {
        copyJobData({
          userName: this.getUserName(),
          jobList: [row.jobId],
        })
          .then((response) => {
            resolve(response)
            this.getJobData()
          })
          .catch((error) => {
            reject('任务克隆接口报错' + error)
          })
      })
    },
    handleNote(row, type) {
      this.$router.push({
        name: 'jobCanvas',
        query: {
          type: 'history',
          jobId: row.jobId,
          jobName: row.jobName,
          taskType: 0,
        },
      })
    },
    handleEdit(row) {
      this.$router.push({
        name: 'jobCanvas',
        query: {
          type: 'edit',
          jobId: row.jobId,
          jobName: row.jobName,
          taskType: 0,
        },
      })
    },
    // 补数据
    handleAdddata(row) {
      return new Promise((resolve, reject) => {
        supplyJobData({
          jobId: row.jobId,
          params: {},
        })
          .then((response) => {
            resolve(response)
            this.getJobData()
          })
          .catch((error) => {
            reject('任务补数据接口报错' + error)
          })
      })
    },
    handleSettemp(row) {
      return new Promise((resolve, reject) => {
        getjobInfoData({
          jobId: row.jobId,
          userName: this.getUserName(),
        })
          .then((response) => {
            resolve(response)
            if (response.data) {
              this.templateDialogShow = true
              this.templateDetail = cloneDeep(
                Object.assign({}, response.data, {
                  saveFromJob: true,
                  rootPathId:
                    this.treeData.length > 0 ? this.treeData[0].id : undefined,
                  rootPathName:
                    this.treeData.length > 0 ? this.treeData[0].name : '',
                })
              )
            }
          })
          .catch((error) => {
            reject('任务保存为模板接口报错' + error)
          })
      })
    },
    getTemplateInfo(data) {
      console.log(data)
      if (data) {
        this.getJobData()
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.job-management {
  background-color: #fff;
  :deep(.el-dropdown-menu__item) {
    text-align: center;
    .el-button--small {
      font-size: 14px;
    }
  }
}
.dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  vertical-align: middle;
  margin-right: 5px;
}
.dot1 {
  background-color: #00de7d;
}
.dot2 {
  background-color: #ff5959;
}
.dot3 {
  background-color: #00c2de;
}
.dot4 {
  background-color: #c0c4cc;
}
.icon-op {
  padding: 4px;
  cursor: pointer;
  &:hover {
    color: #00c2de;
  }
}
</style>
