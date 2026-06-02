<template>
  <div class="data-handler">
    <div class="data-handler-top">
      <el-form
        :inline="true"
        ref="tabPaneForm"
        :model="relateParams"
        label-width="120px"
        size="small"
      >
        <el-form-item label="源协议中文名称：">
          <el-input
            v-model="relateParams.filterSrcSysName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入源协议中文名称"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-form-item label="目标协议中文名称：">
          <el-input
            v-model="relateParams.filterDstSysName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入目标协议中文名称"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>

        <el-form-item label="数据处理类型：">
          <el-select
            style="width: 100%"
            v-model="relateParams.fieldName"
            filterable
            allow-create
            default-first-option
            placeholder="请选择数据处理类型"
          >
            <el-option
              v-for="item in processList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-button size="small" @click="getQueryData" type="primary"
          >搜索</el-button
        >
      </el-form>
      <div class="creat-map-btn">
        <el-button size="small" @click="addDataFn">添加</el-button>
        <el-button size="small" @click="batchDeleteFn">删除</el-button>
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
        @sort-change="sortChange"
        row-key="guid"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          type="selection"
          width="50"
          fixed="left"
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="typeName"
          label="数据处理类型"
        >
        </el-table-column>
        <el-table-column
          prop="srcChnName"
          label="源协议中文名"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="srcEngName"
          label="源协议英文名"
          column-key="srcEngName"
          min-width="150px"
          show-overflow-tooltip
          sortable="custom"
        ></el-table-column>
        <el-table-column
          prop="srcFields"
          label="源字段"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstChnName"
          label="目标协议中文名"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          column-key="dstEngName"
          show-overflow-tooltip
          prop="dstEngName"
          label="目标协议英文名"
          sortable="custom"
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstFields"
          label="目标字段"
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
    <filter-dialog
      :queryValue="queryValue"
      :dialogVisible="filterDialogVisible"
      :filter-detail="curRow"
      @confirmDialog="confirmDialog"
      @hideDialog="hideFilterDialog"
    ></filter-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import SimpleButton from '@/components/commons/simplebutton'
import {
  delProcessRule,
  getProcessList,
  getProcessRuleList,
} from '@/api/multiModal'
import filterDialog from './filter-dialog/index.vue'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    mixinPage,
    'simple-button': SimpleButton,
    'filter-dialog': filterDialog,
    ElIconSearch,
  },
  name: 'extractRules',
  mixins: [mixin],
  data() {
    return {
      curRow: null,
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
      queryValue: {
        dstSysId: '',
        dstTableId: '',
        guid: '',
        srcSysId: '',
        srcTableId: '',
      }, // 页面中携带的参数信息
      relateParams: {
        filterSrcSysName: '',
        filterDstSysName: '',
        sortColName: '', // 排序列名称
        sortOrder: -1, // 排序类型: -1:不排序，0：升序，1：降序
      },
      importVisible: false,
      importLoading: false,
      fileName: '',
      fileValue: null,
      processList: [], // 数据处理类型列表
      filterDialogVisible: false,
      multipleSelection: [],
      loadFlag: false,
      isActivated: true,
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
      return false //  !this.operateAuth.includes("删除");
    },
    disabledQuery: function () {
      return false // !this.operateAuth.includes("查询");
    },
  },
  created() {
    this.queryValue = Object.assign({}, this.$route.query)

    this.getProcessListFn()
    this.getMapLists()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从不同任务进入配置，配置dom重绘
      this.isActivated = false
      this.$nextTick(() => {
        this.isActivated = true
        this.getQueryData()
      })
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    // 点击checkbox事件
    handleSelectionChange(rows) {
      this.multipleSelection = rows
    },
    delProcessRuleFn() {},
    editFn(row) {
      this.curRow = row
      this.filterDialogVisible = true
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
          this.deleteFn(ids, true)
        })
        .catch(() => {})
    },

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
          this.deleteFn([row.guid], false)
        })
        .catch(() => {})
    },
    deleteFn(ids, isBatch) {
      if (isBatch) {
        this.batchDelLoad = true
      }
      delProcessRule({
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
    addDataFn() {
      this.curRow = null
      this.filterDialogVisible = true
    },
    hideFilterDialog() {
      this.filterDialogVisible = false
    },
    getProcessListFn() {
      getProcessList({}).then((res) => {
        const arr = res.data || []
        this.processList = arr.map((item) => {
          return {
            label: item.value,
            value: item.id,
          }
        })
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

      const {
        filterSrcSysName,
        filterDstSysName,
        fieldName,
        sortColName,
        sortOrder,
      } = this.relateParams
      const params = {
        filterSrcSysName,
        filterDstSysName,
        fieldName,
        sortColName,
        srcSysIds,
        dstSysIds,
        sortOrder: !sortColName ? -1 : sortOrder,
        pageNum: currentPage || 1,
        pageSize: pageSize || 10,
        drGuid: this.$route.query.drGuid,
      }
      this.loading = true
      getProcessRuleList(params)
        .then((res) => {
          const { list, total } = res.data || {}
          const crr = list || []
          const arr = crr.map((item) => {
            const {
              dstFieldChn,
              dstFieldChnOcr,
              dstFieldChnScore,
              dstFieldChnTagId1,
              dstFieldChnTagId2,
              dstFieldChnTagMemo,
              dstFieldChnTagName1,
              dstFieldChnTagName2,
              dstFieldChnVector,
            } = item

            const brr = [
              dstFieldChn,
              dstFieldChnOcr,
              dstFieldChnScore,
              dstFieldChnTagId1,
              dstFieldChnTagId2,
              dstFieldChnTagMemo,
              dstFieldChnTagName1,
              dstFieldChnTagName2,
              dstFieldChnVector,
            ].filter((child) => child)

            return {
              ...item,
              dstFields: brr.join(','),
            }
          })
          this.tableData = arr
          this.total = total
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },

    filterMethod() {
      return true
    },

    confirmDialog() {
      this.getQueryData()
      this.dialogVisible = false
    },
  },
}
</script>

<style lang="scss" scoped>
.clearfix {
  position: relative;
}

.data-handler {
  height: 100%;
  padding: 15px;
  box-sizing: border-box;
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
