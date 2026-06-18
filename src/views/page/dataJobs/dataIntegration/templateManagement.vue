<template>
  <div class="content-container template-management">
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
          placeholder="模糊检索(模板名称)"
          size="small"
          clearable
          style="width: 165px"
        ></el-input>
        <el-button type="primary" :icon="ElIconSearch" size="small" @click="search">
          搜索
        </el-button>
      </div>
      <div class="btn-groups">
        <el-button plain size="small" @click="handleBatch()">删除</el-button>
        <el-button plain size="small" @click="getTemplateData()"
          >刷新</el-button
        >
        <el-upload
          accept=".template"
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
        <el-button plain size="small" @click="handleExport()">导出</el-button>
      </div>
    </div>
    <div class="list-table">
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="templateList"
        row-key="temId"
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
        prop="temName"
        min-width="120"
        show-overflow-tooltip
        label="模板名称"
      ></el-table-column>
      <el-table-column
        prop="temType"
        column-key="temType"
        :filters="templatePathFilter"
        :filter-method="filterMethod"
        label="模板类别"
        min-width="120"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="memo"
        show-overflow-tooltip
        label="描述"
        min-width="140"
      ></el-table-column>
      <el-table-column
        prop="creator"
        label="创建人"
        min-width="100"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="createTime"
        label="创建时间"
        width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column
        prop="modifyTime"
        label="修改时间"
        width="160"
        show-overflow-tooltip
      ></el-table-column>
      <el-table-column label="操作" align="center" width="110" fixed="right">
        <template #default="scope">
          <el-icon class="icon-op"><el-icon-edit /></el-icon>
          <el-icon class="icon-op"><el-icon-delete /></el-icon>
          <el-icon class="icon-op"><el-icon-document-copy /></el-icon>
          <el-popover placement="bottom" width="120" trigger="hover">
            <el-icon class="icon-op"><el-icon-edit /></el-icon>
            <el-icon class="icon-op"><el-icon-delete /></el-icon>
            <el-icon class="icon-op"><el-icon-document-copy /></el-icon>
            <el-icon class="icon-op"><el-icon-s-promotion /></el-icon>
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
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Edit as ElIconEdit,
  Delete as ElIconDelete,
  DocumentCopy as ElIconDocumentCopy,
  Promotion as ElIconSPromotion,
  More as ElIconMore,
  Search as ElIconSearch,
} from '@element-plus/icons'
import { getAllInfo } from '@/utils/auth'
import {
  getTemplateTreeData,
  templateListData,
  templateDeleteData,
  templateImportData,
  templateExportData,
  templateCopyData,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
import setTemplate from './jobCanvasBox/setTemplate'
import { Decrypt } from '@/plugins/crypopjs'

export default {
  data() {
    return {
      creator: getAllInfo('userName'),
      timeRange: [],
      tableNameInput: '',
      alldata: {},
      multipleSelection: [],
      multipleArr: [],
      loading: true,
      templateList: [],
      temType: [],
      templatePathFilter: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      ElIconSearch,
    }
  },
  components: {
    setTemplate,
    ElIconEdit,
    ElIconDelete,
    ElIconDocumentCopy,
    ElIconSPromotion,
    ElIconMore,
  },
  name: 'templateManagement',
  created() {
    this.getTemplateData()
  },
  methods: {
    getImageUrl,
    search() {
      this.page.currentpage = 1
      this.getTemplateData()
    },
    getTemplateData() {
      let params = {
        startDate: (this.timeRange && this.timeRange[0]) || '',
        endDate: (this.timeRange && this.timeRange[1]) || '',
        search: this.tableNameInput,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
        temType: this.temType.join(','),
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        templateListData(params)
          .then((response) => {
            this.loading = false
            resolve(response)
            if (response.data) {
              response.data.list &&
                response.data.list.forEach((item) => {
                  try {
                    item.creator = Decrypt(decodeURIComponent(item.creator))
                  } catch (err) {}
                })
              this.templateList = response.data.list || []
              this.page.total = response.data.total
              // 筛选下拉数据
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
            reject('模板列表查询接口报错' + error)
          })
      })
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'temType') {
        this.temType = filters.temType
      }
      this.page.currentpage = 1
      this.getTemplateData()
    },
    filterMethod(value, row) {
      return true
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTemplateData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTemplateData()
    },
    handleSelectionChange(val) {
      this.multipleArr = val
      this.multipleSelection = val.map((row) => {
        return row.temId
      })
    },

    // 操作按钮
    handleBatch(row) {
      let list = row ? [row.temId] : this.multipleSelection
      if (!this.beforeFunc(list)) return
      let params = {
        list: list,
      }
      this.$confirm('确定要将选中的' + list.length + '个模板删除？', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          return new Promise((resolve, reject) => {
            templateDeleteData(params)
              .then((response) => {
                resolve(response)
                this.$message.success('删除成功')
                this.getTemplateData()
              })
              .catch((error) => {
                reject('模板' + oprname + '接口报错' + error)
              })
          })
        })
        .catch(() => {})
    },
    beforeFunc(arr) {
      if (arr.length === 0) {
        this.$message.warning('请先选择要操作的模板')
        return false
      } else {
        return true
      }
    },
    handleCopy(row) {
      this.$confirm('确定要克隆该模板？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          return new Promise((resolve, reject) => {
            templateCopyData({
              temId: row.temId,
            })
              .then((response) => {
                resolve(response)
                this.getTemplateData()
              })
              .catch((error) => {
                reject('模板克隆接口报错' + error)
              })
          })
        })
        .catch(() => {})
    },
    // 文件上传
    beforeUpload(file) {
      let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)
      if (fileType !== 'template') {
        this.$message({
          title: '警告',
          message: '上传文件只能是.template格式',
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
        templateImportData(formData)
          .then((response) => {
            resolve(response)
            this.getTemplateData()
          })
          .catch((error) => {
            reject('模板导入接口报错' + error)
          })
      })
    },
    handleClearFiles() {
      this.$refs.upload.clearFiles()
    },
    // 文件导出
    handleExport(row) {
      let list = row ? [row.temId] : this.multipleSelection
      if (!this.beforeFunc(list)) return
      let name = this.multipleArr[0].temName + '-' + list.length
      return new Promise((resolve, reject) => {
        templateExportData({
          list: list,
        })
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = name + '.template'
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
            reject('模板导出接口报错' + error)
          })
      })
    },
    // 编辑
    handleEdit(row) {
      this.$router.push({
        name: 'jobCanvas',
        query: {
          type: 'edit',
          jobId: row.temId,
          jobName: row.temName,
          taskType: 1,
        },
      })
    },
    // 引用
    handleQuote(row) {
      this.$router.push({
        name: 'jobCanvas',
        query: {
          type: 'quote',
          jobId: row.temId,
          temId: row.temId,
          jobName: row.temName,
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.template-management {
  background-color: #fff;
  :deep(.el-dropdown-menu__item) {
    text-align: center;
    .el-button--small {
      font-size: 14px;
    }
  }
}
.icon-op {
  padding: 4px;
  cursor: pointer;
  &:hover {
    color: #00b8d3;
  }
}
</style>
