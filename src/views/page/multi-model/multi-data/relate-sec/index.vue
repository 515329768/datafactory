<template>
  <div class="relate-sec">
    <div class="relate-sec-top">
      <el-form
        :inline="true"
        ref="tabPaneForm"
        :model="relateParams"
        label-width="120px"
        size="small"
      >
        <el-form-item label="源协议中文名称：">
          <el-input
            v-model="relateParams.querySrcTableName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入源协议中文名称"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-form-item label="目标协议中文名称：">
          <el-input
            v-model="relateParams.queryDstTableName"
            @keyup.enter.native="getQueryData"
            clearable
            placeholder="请输入目标协议中文名称"
          >
            <el-icon class="el-input__icon"><el-icon-search /></el-icon>
          </el-input>
        </el-form-item>
        <el-button size="small" @click="getQueryData" type="primary"
          >搜索</el-button
        >
      </el-form>

      <div class="creat-map-btn">
        <el-button size="small" @click="createMapFn">创建映射</el-button>
      </div>
    </div>

    <div class="tables-wrap">
      <el-table
        class="table-lined"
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
        row-key="guid"
      >
        <el-table-column
          type="selection"
          width="50"
          fixed="left"
        ></el-table-column>
        <el-table-column
          prop="srcSysName"
          label="源协议系统"
          column-key="filterSrcSysName"
          :filters="srcSysList"
          :filter-method="filterMethod"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>

        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="srcTableName"
          label="源协议中文名"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="srcTableId"
          label="源协议英文名"
          sortable="custom"
        >
        </el-table-column>
        <el-table-column
          prop="dstSysName"
          label="目标协议系统"
          column-key="filterDstSysName"
          :filters="dstSysList"
          :filter-method="filterMethod"
          min-width="150px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstTableName"
          label="目标协议中文名"
        >
        </el-table-column>
        <el-table-column
          min-width="150px"
          show-overflow-tooltip
          prop="dstTableId"
          label="目标协议英文名"
          sortable="custom"
        ></el-table-column>
        <el-table-column
          width="180px"
          align="center"
          label="支持操作"
          fixed="right"
        >
          <template #default="scope">
            <span
              title="字段映射"
              @click="goFieldRelate(scope.row)"
              style="margin-right: 10px; cursor: pointer"
              >字段映射</span
            >
            <span
              title="数据处理"
              @click="goDataHandle(scope.row)"
              style="cursor: pointer"
              >数据处理</span
            >
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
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
      :dialogVisible="filterDialogVisible"
      @confirmDialog="confirmDialog"
      @hideDialog="hideFilterDialog"
    ></filter-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import mixinPage from '../../mixins/pagination.vue'
import { mixin } from '../../mixins/pagination.js'
import SimpleButton from '@/components/commons/simplebutton'
import { getRelateList } from '@/api/multiModal'
import filterDialog from './filter-dialog/index.vue'
import { getSrcSysList, getDstSysList } from '@/api/multiModal'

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
      filterDialogVisible: false,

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
        queryDstTableName: '',
        querySrcTableName: '',
        filterSrcSysName: [],
        filterDstSysName: [],
        sortColName: '', // 排序列名称
        sortOrder: -1, // 排序类型: -1:不排序，0：升序，1：降序
      },
      importVisible: false,
      importLoading: false,
      fileName: '',
      fileValue: null,

      srcSysList: [], // 源协议系统
      dstSysList: [], //目标协议系统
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
    this.getSrcSysListFn()
    this.getDstSysListFn()
    this.getMapLists()
  },
  mounted() {},
  methods: {
    getImageUrl,
    getDstSysListFn() {
      getDstSysList({}).then((res) => {
        const arr = res.data || []
        this.dstSysList = arr.map((item) => {
          return {
            text: item.sysName,
            value: item.sysId,
          }
        })
      })
    },
    getSrcSysListFn() {
      getSrcSysList({}).then((res) => {
        const arr = res.data || []
        this.srcSysList = arr.map((item) => {
          return {
            text: item.sysName,
            value: item.sysId,
          }
        })
      })
    },
    //创建映射
    createMapFn() {
      this.filterDialogVisible = true
    },
    hideFilterDialog() {
      this.filterDialogVisible = false
    },
    confirmDialog() {
      this.hideFilterDialog()
      this.getQueryData()
    },

    // 字段映射
    goFieldRelate(row) {
      this.$router.push({
        name: 'fieldRelate',
        query: {
          drGuid: row.guid,
          srcSysId: row.srcSysId,
          srcTableId: row.srcTableId,
          dstTableId: row.dstTableId,
          dstTableName: row.dstTableName,
          srcTableName: row.srcTableName,
        },
      })
    },
    // 数据处理
    goDataHandle(row) {
      this.$router.push({
        name: 'dataHandler',
        query: {
          drGuid: row.guid,
          dstTableName: row.dstTableName,
          srcTableName: row.srcTableName,
          dstSysId: row.dstSysId,
          dstTableId: row.dstTableId,
          guid: row.guid,
          srcSysId: row.srcSysId,
          srcTableId: row.srcTableId,
        },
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
        queryDstTableName,
        querySrcTableName,
        filterSrcSysName,
        filterDstSysName,
        sortColName,
        sortOrder,
      } = this.relateParams

      const params = {
        queryDstTableName,
        querySrcTableName,
        filterSrcSysName,
        filterDstSysName,
        sortColName,
        srcSysIds,
        dstSysIds,
        sortOrder: !sortColName ? -1 : sortOrder,
        pageNum: currentPage || 1,
        pageSize: pageSize || 10,
      }
      this.loading = true
      getRelateList(params)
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
