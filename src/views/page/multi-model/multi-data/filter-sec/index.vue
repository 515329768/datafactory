<template>
  <div class="relate-sec">
    <div class="relate-sec-top">
      <el-form
        :inline="true"
        ref="tabPaneForm"
        :model="relateParams"
        label-width="100px"
        size="small"
      >
        <el-form-item label="协议中文名称：">
          <el-input
            v-model="relateParams.queryChnName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入协议中文名称"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-form-item label="协议英文名称：">
          <el-input
            v-model="relateParams.queryEngName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入协议英文名称"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>

        <el-button size="small" @click="getQueryData" type="primary"
          >搜索</el-button
        >
      </el-form>

      <div class="creat-map-btn">
        <el-button size="small" @click="addFilterFn">添加</el-button>
        <el-button size="small" :loading="batchDelLoad" @click="batchDeleteFn"
          >删除</el-button
        >

        <el-button size="small" @click="showImportFn" class="mr-10px"
          >导入</el-button
        >

        <el-dropdown trigger="click" @command="handleCommand">
          <el-button type="primary" size="small">
            导出
            <el-icon class="el-icon--right"><el-icon-arrow-down /></el-icon>
          </el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="exportPage">
              <el-button size="medium" type="text" :disabled="disabledQuery"
                >导出本页</el-button
              >
            </el-dropdown-item>
            <el-dropdown-item command="exportAll">
              <el-button
                size="medium"
                type="text"
                :disabled="disabledAdd && disabledEdit"
                >导出全部</el-button
              >
            </el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </div>

    <div class="tables-wrap">
      <el-table
        class="my-table"
        border
        :data="tableData"
        tooltip-effect="light"
        ref="singleTable"
        style="width: 100%"
        highlight-current-row
        height="calc(100vh - 300px)"
        v-loading="loading"
        @filter-change="filterChange"
        @sort-change="sortChange"
        row-key="id"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="50"
          fixed="left"
        ></el-table-column>
        <el-table-column
          prop="srcSysName"
          label="源协议系统"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="srcChnName"
          label="源协议中文名"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="srcEngName"
          label="源协议英文名"
          sortable="custom"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="fieldName"
          label="字段名"
          sortable="custom"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="filterRule"
          label="筛选条件"
        >
        </el-table-column>
        <el-table-column
          width="120px"
          align="center"
          label="操作"
          fixed="right"
        >
          <template slot-scope="scope">
            <i
              :class="[
                'el-icon-edit',
                { 'my-icon': !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="editFn(scope.row)"
            ></i>
            <i
              :class="[
                'el-icon-delete',
                { 'my-icon': !disabledDel, 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              @click="deleteRow(scope.row)"
            ></i>
          </template>
        </el-table-column>
        <template slot="empty">
          <el-empty
            :image-size="300"
            :image="require(`@/assets/image/nodata.png`)"
          ></el-empty>
        </template>
      </el-table>
      <mixin-page
        :total="total"
        :currentPage="currentPage"
        :pageSize="pageSize"
        :pageSizes="[10, 20, 50]"
        eventName="getMapLists"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      >
      </mixin-page>
    </div>

    <el-dialog
      title="选择要上传的文件（.xls/.xlsx）"
      :visible.sync="importVisible"
      width="600px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <el-form :model="excelForm" ref="excelForm" label-width="160px">
        <el-form-item
          prop="fileName"
          :rules="[
            { required: true, message: '请选择文件', trigger: 'change' },
          ]"
          label-width="10px"
        >
          <div class="rule-upload">
            <el-input
              v-model="excelForm.fileName"
              size="small"
              clearable
              style="width: 360px"
              placeholder="请选择"
              readonly
            ></el-input>
            <el-upload
              :action="''"
              accept=".xls, .xlsx"
              ref="upload"
              :before-upload="beforeUpload"
              :http-request="httpUpload"
              :show-file-list="false"
            >
              <el-button :icon="ElIconFolderOpened" size="small" type="primary"
                >选择文件</el-button
              >
            </el-upload>
          </div>
        </el-form-item>
        <div>
          样例模板
          <span @click="exportMbFn" class="template-detail">Template.xlsx</span
          >，导入文件格式必须为XX ，文件大小不能超过XXkb
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <el-button type="primary" importLoading @click="importConfirm"
          >确 定</el-button
        >
      </div>
    </el-dialog>
    <filter-dialog
      :dialogVisible="filterDialogVisible"
      :filter-detail="curRow"
      @confirmDialog="confirmDialogFn"
      @hideDialog="hideFilterDialog"
    ></filter-dialog>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  ArrowDown as ElIconArrowDown,
  FolderOpened as ElIconFolderOpened,
} from '@element-plus/icons'
import mixinPage from '../../mixins/pagination.vue'
import { mixin } from '../../mixins/pagination.js'
import SimpleButton from '@/components/commons/simplebutton'
import {
  exportFilter,
  getFilterList,
  deleteFilter,
  getSrcSysList,
  importFilter,
  downLoadFilterTemplate,
} from '@/api/multiModal'
import filterDialog from './filter-dialog/index.vue'

export default {
  data() {
    return {
      excelForm: {
        sheetNumber: 0,
        fileName: '',
        file: null,
      },
      batchDelLoad: false,
      // 新增编辑的弹框
      dialogVisible: false,
      //当前打开的表格内容
      curRow: null,
      loading: false,
      value: '',
      tableData: [],
      pageSize: 10,
      sourceNameList: [],
      resourceNameList: [],
      //源协议id（下拉框）
      sourceId: '',
      //目标协议id（下拉框）
      resourceId: '',
      tableRowObj: {},
      //目标协议名称（table row）
      rowSourceName: '',
      //目标协议id（table row）
      rowSourceId: '',
      //目标协议名称（table row）
      rowResourceName: '',
      //目标协议id（table row）
      rowResourceId: '',
      srcSysIds: '',
      dstSysIds: '',
      filterList: [],
      // 页面中携带的参数信息
      queryValue: {},
      relateParams: {
        queryChnName: '',
        queryEngName: '',
        sortColName: '', // 排序列名称
        sortOrder: -1, // 排序类型: -1:不排序，0：升序，1：降序
      },
      importVisible: false,
      importLoading: false,
      multipleSelection: [],
      filterDialogVisible: false,
      ElIconFolderOpened,
    }
  },
  components: {
    mixinPage,
    'simple-button': SimpleButton,
    'filter-dialog': filterDialog,
    ElIconSearch,
    ElIconArrowDown,
  },
  name: 'extractRules',
  mixins: [mixin],
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据处理'] || [] // 多模态数据处理
    },
    disabledAdd: function () {
      return false // !this.operateAuth.includes("新增");
    },
    disabledEdit: function () {
      return false // !this.operateAuth.includes("编辑");
    },
    disabledDel: function () {
      return false // !this.operateAuth.includes("删除");
    },
    disabledQuery: function () {
      return false // !this.operateAuth.includes("查询");
    },
  },
  created() {
    this.getMapLists()
    this.getSrcSysListFn()
  },
  mounted() {},
  methods: {
    getSrcSysListFn() {
      getSrcSysList({}).then((res) => {
        const arr = res.data || []
        this.srcSysList = arr.map((item) => {
          return {
            label: item.sysName,
            value: item.sysId,
          }
        })
      })
    },

    //导出模板
    exportMbFn() {
      downLoadFilterTemplate()
        .then((response) => {
          const blob = new Blob([response], {
            type: 'application/binary;charset=utf-8',
          })
          let fileName
          fileName = '数据筛选配置批量导入模板.xlsx'
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        })
        .catch((error) => {})
    },
    showImportFn() {
      this.importVisible = true
    },
    addFilterFn() {
      this.curRow = null
      this.filterDialogVisible = true
    },
    hideFilterDialog() {
      this.filterDialogVisible = false
    },
    // 点击checkbox事件
    handleSelectionChange(rows) {
      this.multipleSelection = rows
    },
    // 导出的多选择
    handleCommand(val) {
      if (val === 'export') {
        if (this.multipleSelection.length <= 0) {
          this.$message.warning('请至少选择一条数据进行操作')
          return
        }
        this.$confirm('是否导出当前选中的记录?', '导出', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'error',
        })
          .then(() => {
            const ids = this.multipleSelection.map((item) => item.id)
            this.exportFilterFn(1, ids)
          })
          .catch(() => {})
        return
      }
      // 导出当前页
      if (val == 'exportPage') {
        const ids = this.tableData.map((item) => item.id)
        this.exportFilterFn(1, ids)
      }
      // 导出全部
      else {
        this.exportFilterFn(0, [])
      }
    },
    exportFilterFn(exportType, ids) {
      // 0-全部导出，1-勾选列
      let params = {
        exportType,
        ids,
      }
      return new Promise((resolve, reject) => {
        exportFilter(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据筛选配置.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.multipleSelection = []
          })
          .catch((error) => {
            reject(error)
          })
      })
      //导出当前页面
    },
    /**
     * @description 输入框回车查询，搜索按钮点击查询
     * @param {Object} data 过滤对象
     */
    getQueryData() {
      if (this.disabledQuery) {
        return
      }
      this.currentPage = 1
      this.getMapLists()
    },
    /**
     * @description 表格单选过滤
     * @param {Object} data 过滤对象
     */
    sortChange(data) {
      const { order, prop } = data
      const orderObj = {
        ascending: 0,
        descending: 1,
      }
      // 排序类型: -1:不排序，0：升序，1：降序
      this.relateParams.sortOrder = order ? orderObj[order] : -1
      this.relateParams.sortColName = order ? prop : ''
      this.currentPage = 1
      this.getMapLists()
    },
    /**
     * @description 获取映射关系列表数据
     */
    getMapLists() {
      const { currentPage, pageSize, srcSysIds, dstSysIds } = this
      const { queryChnName, queryEngName, sortColName, sortOrder } =
        this.relateParams
      const params = {
        queryChnName,
        queryEngName,
        sortColName,
        srcSysIds,
        dstSysIds,
        sortOrder: !sortColName ? -1 : sortOrder,
        pageNum: currentPage || 1,
        pageSize: pageSize || 10,
      }
      this.loading = true
      getFilterList(params)
        .then((res) => {
          const { list, total } = res.data || {}
          this.tableData = list || []
          this.total = total
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },

    filterChange(filters) {
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'filterSrcSysName') {
        this.relateParams.filterSrcSysName = filters.filterSrcSysName
      } else if (row === 'filterDstSysName') {
        this.relateParams.filterDstSysName = filters.filterDstSysName
      }
      this.currentPage = 1
      this.getMapLists()
    },
    filterMethod() {
      return true
    },

    // 下拉选择源协议和目标协议
    sourceChange() {
      sessionStorage.removeItem('sourceIdAndResourceId')
      this.currentPage = 1
      this.getMapLists()
    },

    // 表格编辑按钮
    editFn(row) {
      // if (this.disabledEdit) {
      //   return;
      // }
      this.curRow = row
      this.filterDialogVisible = true
      // 打开编辑的弹框
    },
    // 表格删除按钮
    deleteRow(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteFilterFn([row.id], false)
        })
        .catch(() => {})
    },
    batchDeleteFn() {
      if (this.multipleSelection.length === 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }

      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          const ids = this.multipleSelection.map((item) => item.id)
          this.deleteFilterFn(ids, true)
        })
        .catch(() => {})
    },

    deleteFilterFn(ids, isBatch) {
      if (isBatch) {
        this.batchDelLoad = true
      }
      deleteFilter({
        ids: ids,
      })
        .then(() => {
          if (isBatch) {
            this.$message.success('批量删除成功')
          } else {
            this.$message.success('删除成功')
          }
          this.multipleSelection = []
          this.currentPage = 1
          this.getMapLists()
        })
        .catch(() => {})
        .finally(() => {
          this.batchDelLoad = false
        })
    },
    //上传之前验证上传格式是否正确
    beforeUpload(file) {
      let fileType = file.name.substring(file.name.lastIndexOf('.') + 1)
      if (fileType !== 'xls' && fileType !== 'xlsx') {
        this.$message.error('上传文件只能是xls和xlsx格式')
        return false
      }
      return true
    },
    httpUpload(file) {
      this.excelForm.fileName = file.file.name
      this.excelForm.file = file.file
    },
    downloadExcelTemplate() {
      exportFilter()
        .then((response) => {
          const blob = new Blob([response], {
            type: 'application/binary;charset=utf-8',
          })
          let fileName
          fileName = '适配规则引用配置批量导入模板.xlsx'
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        })
        .catch((error) => {})
    },
    closeDialog() {
      this.importVisible = false
      this.fileName = ''
      this.file = null
    },
    importConfirm() {
      const { file, fileName } = this.excelForm

      if (!fileName || !file) return this.$message.error('请导入Excel文件')
      if (this.importLoading) return
      this.importLoading = true
      console.log(file, 'file===file')

      const formData = new FormData()
      formData.append('file', file)
      importFilter(formData)
        .then((response) => {})
        .finally(() => {
          this.importLoading = false
        })
    },
    // 确定弹框
    confirmDialogFn() {
      this.multipleSelection = []
      this.curRow = null
      this.getQueryData()
    },
  },
}
</script>

<style lang="scss" scoped>
.clearfix {
  position: relative;
}

.relate-sec {
  height: 100%;

  .page-btn {
    padding: 10px 20px;
    border-bottom: 1px solid #e4e7ed;
  }
  &-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .mr-10px {
    margin-right: 10px;
  }
}

.rule-upload {
  display: flex;
  justify-content: flex-start;
  /deep/ .el-input--small .el-input__inner {
    border-radius: 4px 0 0 4px;
  }
  /deep/ .el-button--small {
    width: 100px;
    border-radius: 0 3px 3px 0;
  }
  /deep/ .el-upload--text {
    border: none;
    display: inline-block;
    width: auto;
    height: auto;
    border-radius: 0;
  }
}

.template-detail {
  color: #32cde4;
  cursor: pointer;
}
</style>
