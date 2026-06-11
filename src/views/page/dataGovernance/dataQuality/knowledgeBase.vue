<template>
  <div class="knowledge-base">
    <div class="knowledge-base-content">
      <div class="search-bar mb-m">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入关键词搜索"
          @search="searchHandle"
          :disabled="disabledQuery"
        ></simple-search>
        <div>
          <el-button
            plain
            size="small"
            @click="handleRefresh"
            :disabled="disabledAdd"
            >刷新新增</el-button
          >
          <el-button
            plain
            size="small"
            @click="beforeDelete"
            :disabled="disabledDel"
            >删除</el-button
          >
          <simple-button
            buttonValue="导入"
            buttonType="importBut"
            :uploadUrl="uploadAction"
            @fileUploadSuccess="fileUploadSuccess"
            style="margin: 0 10px"
            :disabled="disabledAdd"
          ></simple-button>
          <el-button
            plain
            size="small"
            @click="handleExport"
            :disabled="disabledQuery"
            >导出</el-button
          >
        </div>
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        v-loading="loading"
        :element-loading-text="loadingText"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <el-table-column type="selection" width="40"></el-table-column>
        <el-table-column
          prop="dataSetNameCh"
          show-overflow-tooltip
          label="数据集名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="dataSetNameEn"
          show-overflow-tooltip
          label="数据集英文名称"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="dataSetCode"
          show-overflow-tooltip
          label="数据集编码"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="quotaNum"
          show-overflow-tooltip
          label="检测指标数"
          align="right"
          min-width="100px"
        ></el-table-column>
        <el-table-column
          prop="updateTimeFormat"
          sortable
          show-overflow-tooltip
          label="最新修改时间"
          width="180px"
        ></el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <i
              v-if="scope.row.isCreated == 1"
              :class="[
                'el-icon-edit-outline icon-op',
                { 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleEdit(scope.row)"
            />
            <i
              v-if="scope.row.isCreated == 1"
              :class="[
                'el-icon-delete icon-op',
                { 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              style="margin-left: 10px"
              @click="handleDeleteRow(scope.row)"
            />
            <i
              v-if="scope.row.isCreated == 0"
              :class="[
                'el-icon-plus icon-op',
                { 'cursor-not-allow': disabledAdd },
              ]"
              title="新增"
              @click="handleAdd(scope.row)"
            />
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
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
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import isEqual from 'lodash/isEqual'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import {
  knowledgeGetList,
  createKnowledge,
  knowledgeRefresh,
  knowledgeDelete,
} from '@/api/dataQuality/qualityManage'
import { setTimeout } from 'timers'
export default {
  name: 'knowledgeBase',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  data() {
    return {
      loading: false,
      loadingText: '',
      currentInputVal: '',
      tableData: [],
      multipleSelection: [], // 选中的数据
      uploadAction: BaseUrl.knowledgeImportFile,
      sortTableDict: {
        column: '',
        order: '',
      },
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  created() {
    this.getTableData()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.clearSearchHandle()
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.getTableData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据质量'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  methods: {
    getImageUrl,
    searchHandle(val) {
      this.currentInputVal = val
      this.page.currentpage = 1
      this.getTableData()
    },
    clearSearchHandle() {
      this.currentInputVal = ''
      this.$refs.simpleSearch.clearInputVal()
    },
    getTableData() {
      let params = {
        currentPage: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchVal: this.currentInputVal,
        sortName: 'update_time',
        sortOrder: this.sortTableDict.order ? this.sortTableDict.order : 'desc',
        ids: '',
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        knowledgeGetList(params)
          .then((response) => {
            this.tableData = [...response.data.list]
            this.page.total = response.data.total

            this.loading = false
            this.loadingText = ''
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.loadingText = ''
            reject(error)
          })
      })
    },
    // 排序
    sortChange(data) {
      this.sortTableDict.order = data.order === 'ascending' ? 'asc' : 'desc'
      // 重新获取列表
      this.getTableData()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    handleRefresh() {
      this.loading = true
      return new Promise((resolve, reject) => {
        knowledgeRefresh()
          .then((response) => {
            this.loading = false
            this.getTableData()

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    handleAdd(row) {
      if (this.disabledAdd) {
        return
      }
      this.loading = true
      this.loadingText = '正在生成数据质量知识库'
      let formData = new FormData()
      formData.append('knowledgeId', row.knowledgeId)
      return new Promise((resolve, reject) => {
        createKnowledge(formData)
          .then((response) => {
            setTimeout(() => {
              this.loading = false
              this.loadingText = ''
              this.getTableData()
            }, 500)

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.loadingText = ''
            reject(error)
          })
      })
    },
    handleEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.$router.push({
        name: 'knowledgeBaseConfig',
        query: {
          knowledgeId: row.knowledgeId,
        },
      })
    },

    fileUploadSuccess(response) {
      this.getTableData()
    },
    handleExport() {
      var ids = this.multipleSelection.map((item) => item.knowledgeId).join(',')
      window.location.href =
        BaseUrl.knowledgeExport +
        '?searchValue=' +
        this.currentInputVal +
        '&ids=' +
        ids
    },
    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.handleDeleteAll()
        })
        .catch(() => {})
    },
    handleDeleteAll() {
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.knowledgeId).join(',')
      let formData = new FormData()
      formData.append('ids', ids)
      return new Promise((resolve, reject) => {
        knowledgeDelete(formData)
          .then((response) => {
            this.loading = false
            this.$message.success('删除成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    handleDeleteRow(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.loading = true
          let formData = new FormData()
          formData.append('ids', row.knowledgeId)
          return new Promise((resolve, reject) => {
            knowledgeDelete(formData)
              .then((response) => {
                this.loading = false
                this.$message.success('删除成功')
                this.getTableData()

                resolve(response)
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';
</style>

<style lang="scss" scoped>
.knowledge-base {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .knowledge-base-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .search-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
