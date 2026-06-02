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
        <el-form-item label="目标协议：">
          <el-input
            v-model="relateParams.queryChnName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入目标协议："
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-form-item label="平台类型：">
          <el-input
            v-model="relateParams.queryEngName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入平台类型"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>

        <el-button size="small" @click="getQueryData" type="primary"
          >搜索</el-button
        >
      </el-form>

      <div class="creat-map-btn">
        <el-button size="small" @click="addExitRuleFn">添加</el-button>
        <el-button size="small" :loading="batchDelLoad" @click="batchDeleteFn"
          >删除</el-button
        >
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
          width="60"
          show-overflow-tooltip
          prop="sIndex"
          label="序号"
        >
        </el-table-column>
        <el-table-column
          prop="tableName"
          label="目标协议"
          column-key="tableName"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="platInfo"
          label="平台类型"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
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

    <filter-dialog
      :dialogVisible="ExitRuleDialogVisible"
      :filter-detail="curRow"
      @confirmDialog="confirmDialogFn"
      @hideDialog="hideExitRuleDialog"
    ></filter-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import mixinPage from '../../mixins/pagination.vue'
import { mixin } from '../../mixins/pagination.js'
import { getExitRuleList, deleteExitRule } from '@/api/multiModal'
import filterDialog from './filter-dialog/index.vue'

export default {
  components: {
    mixinPage,
    'filter-dialog': filterDialog,
    ElIconSearch,
  },
  name: 'extractRules',
  mixins: [mixin],
  data() {
    return {
      batchDelLoad: false,
      dialogVisible: false, // 新增编辑的弹框
      curRow: null, //当前打开的表格内容
      loading: false,
      value: '',
      tableData: [],
      pageSize: 10,
      sourceNameList: [],
      resourceNameList: [],
      sourceId: '', //源协议id（下拉框）
      resourceId: '', //目标协议id（下拉框）
      tableRowObj: {},
      rowSourceName: '', //目标协议名称（table row）
      rowSourceId: '', //目标协议id（table row）
      rowResourceName: '', //目标协议名称（table row）
      rowResourceId: '', //目标协议id（table row）

      srcSysIds: '',
      dstSysIds: '',
      filterList: [],

      queryValue: {}, // 页面中携带的参数信息
      relateParams: {
        queryChnName: '',
        queryEngName: '',
        sortColName: '', // 排序列名称
        sortOrder: -1, // 排序类型: -1:不排序，0：升序，1：降序
      },
      importVisible: false,
      importLoading: false,
      fileName: '',
      fileValue: null,
      multipleSelection: [],
      ExitRuleDialogVisible: false,
    }
  },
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
  },
  mounted() {},
  methods: {
    showImportFn() {
      this.importVisible = true
    },
    addExitRuleFn() {
      this.curRow = null
      this.ExitRuleDialogVisible = true
    },
    hideExitRuleDialog() {
      this.ExitRuleDialogVisible = false
    },
    // 点击checkbox事件
    handleSelectionChange(rows) {
      this.multipleSelection = rows
    },
    // 公共字段
    goToPublic() {
      this.$router.push({
        name: 'publicFieldManage',
      })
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
      getExitRuleList(params)
        .then((res) => {
          const { list, total } = res.data || {}

          const arr = list || []
          // sIndex
          this.tableData = arr.map((item, index) => {
            return {
              sIndex: pageSize * (currentPage - 1) + index + 1,
              ...item,
            }
          })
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
      if (row === 'iobjSysChi') {
        this.srcSysIds = filters.iobjSysChi.join(',')
      } else if (row === 'oobjSysChi') {
        this.dstSysIds = filters.oobjSysChi.join(',')
      }
      this.currentPage = 1
      this.getMapLists()
    },
    filterMethod() {
      return true
    },
    // 表格编辑按钮
    editFn(row) {
      if (this.disabledEdit) {
        return
      }
      this.curRow = row

      this.ExitRuleDialogVisible = true
      // 打开编辑的弹框
    },
    // 表格删除按钮
    deleteRow(row) {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteExitRuleFn([row.guid], false)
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
          const ids = this.multipleSelection.map((item) => item.guid)
          this.deleteExitRuleFn(ids, true)
        })
        .catch(() => {})
    },

    deleteExitRuleFn(ids, isBatch) {
      if (isBatch) {
        this.batchDelLoad = true
      }
      deleteExitRule({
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
    // 确定关闭弹框
    confirmDialogFn() {
      this.ExitRuleDialogVisible = false
      this.multipleSelection = []
      this.currentPage = 1
      this.getMapLists()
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
</style>
