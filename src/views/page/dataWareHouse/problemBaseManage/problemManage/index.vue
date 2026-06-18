<template>
  <div class="problem-manage">
    <div class="problem-manage-inner">
      <data-form
        :default-data="defaultFormData"
        @updateValue="updateValueByForm"
      >
        <el-button plain size="small" @click="openStoreDialog"
          >存储配置</el-button
        >
        <el-button plain size="small" @click="openPushDialog"
          >推送配置</el-button
        >
        <el-button
          type="default"
          size="small"
          :loading="exportLoading"
          @click="exportFn"
          >导出</el-button
        >

        <el-popover
          placement="bottom"
          width="150"
          trigger="click"
          popper-class="control-height"
          visible-arrow="true"
        >
          <el-checkbox
            :indeterminate="isIndeterminate"
            v-model="columnCheckAll"
            @change="getAllSelect"
            >全选</el-checkbox
          >
          <el-checkbox-group v-model="columnList" @change="columnShowFilter">
            <el-checkbox
              v-for="(item, key) in allColumnList"
              :label="item.value"
              :model-value="item.value"
              :key="key"
              >{{ item.label }}</el-checkbox
            >
          </el-checkbox-group>
          <template #reference><el-button plain size="small" class="ml-10"
>列筛选器</el-button
          ></template>
        </el-popover>
      </data-form>

      <el-table
        stripe
        class="table-lined multiple-table"
        ref="multipleTable"
        tooltip-effect="light"
        style="width: 100%"
        height="100%"
        align="center"
        header-align="center"
        v-loading="loading"
        :data="tableData"
        @sort-change="sortChange"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          key="index"
          v-if="hasIndex"
          align="center"
          type="selection"
        ></el-table-column>
        <el-table-column
          prop="tableName"
          v-if="hasTableName"
          width="180px"
          show-overflow-tooltip
          label="数据资源名称"
          align="center"
        ></el-table-column>
        <el-table-column
          prop="tableId"
          label="数据资源标识"
          v-if="hasTableId"
          column-key="sortDataTypeId"
          sortable="custom"
          align="center"
          width="200px"
        ></el-table-column>

        <el-table-column
          prop="dataSource"
          label="数据来源"
          v-if="hasDataSource"
          align="center"
          column-key="searchDataSource"
          :filters="dataOrgFilters"
          show-overflow-tooltip
        ></el-table-column>

        <el-table-column
          prop="appId"
          label="程序标识"
          column-key="searchProgramId"
          v-if="hasAppId"
          align="center"
          :filters="appIdFilters"
        ></el-table-column>

        <el-table-column
          prop="errorCode"
          label="问题类型"
          v-if="hasErrorCode"
          column-key="searchProblemType"
          align="center"
          :filters="errorCodeFilters"
          show-overflow-tooltip
        ></el-table-column>

        <el-table-column
          prop="errorInfo"
          v-if="hasErrorInfo"
          label="问题描述"
          column-key="errorInfo"
          align="center"
          width="200px"
        >
          <template #default="scope">
            <el-popover
              placement="top"
              width="400"
              trigger="hover"
              popper-class="problem-popover"
              title="问题描述"
            >
              <div class="column-con">{{ scope.row.errorInfo }}</div>
              <template #reference><div class="text-tooltip">
                {{ scope.row.errorInfo }}
              </div></template>
            </el-popover>
          </template>
        </el-table-column>

        <el-table-column
          v-if="hasCon"
          prop="content"
          label="数据内容"
          column-key="content"
          align="center"
          width="200px"
        >
          <template #default="scope">
            <el-popover
              placement="top"
              width="400"
              trigger="hover"
              popper-class="problem-popover"
              title="数据内容"
            >
              <div class="column-con" v-html="getHtml(scope.row.content)"></div>
              <template #reference><div div class="text-tooltip">
                <div v-html="getToHtml(scope.row.content)"></div>
              </div></template>
            </el-popover>
          </template>
        </el-table-column>

        <el-table-column
          prop="captureTime"
          label="问题采集时间"
          v-if="hasCapTime"
          column-key="sortDataCapTime"
          align="center"
          width="180px"
          sortable="custom"
        ></el-table-column>
        <template #empty>
          <el-empty :image-size="300" :image="emptyImage"></el-empty>
        </template>
      </el-table>

      <el-pagination
        v-if="pageConfig.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        class="page-right"
        :current-page="pageConfig.pageNo"
        :page-size="pageConfig.limit"
        :page-sizes="pageConfig.sizes"
        :total="pageConfig.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>

    <data-push-dialog
      :visible="dataPushDialogVisible"
      @close="handleCloseDialog"
    ></data-push-dialog>

    <data-store-dialog
      :visible="dataStoreDialogVisible"
      @close="handleCloseDialog"
    ></data-store-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { DataForm, DataPushDialog, DataStoreDialog } from './components/index'
import commonMessage from '@/mixins/common-message'
import { getProblemManageList, exportDataList } from '@/api/dataProblem'
import filterTable from './mixins/filterTable'
import filterColumns from './mixins/filterColumns'
import dialogJs from './mixins/dialog'
import { objClearEmptyData } from '@/utils/index'

export default {
  name: 'problemManage',
  components: {
    DataForm,
    DataPushDialog,
    DataStoreDialog,
  },
  mixins: [commonMessage, filterTable, filterColumns, dialogJs],
  data() {
    return {
      form: {
        startDate: '', // 开始日期
        endDate: '', // 结束日期
        queryKey: '', // 检索关键字
        queryType: null,
      }, // 接收表单搜索的条件
      sort: {}, // 接收表格排序字段

      filter: {}, // 接收表格筛选条件
      pageConfig: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      tableData: [], // 表格数据
      tableColumns: [], // 表格配置数据

      loading: false, // 加载标志

      confirmDialogVisible: false,
      reportBillDialogVisible: false,
      detailDialogVisible: false,
      detailDialogConfig: {},
      detailData: {},
      selectionData: [],
      reportBillDialogConfig: {},
      currentRow: {}, // 点击选中的行数据
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      defaultFormData: {},
      exportLoading: false,
    }
  },
  created() {
    this._getData()
  },
  computed: {
    hasCapTime() {
      return this.columnList.includes('captureTime')
    },
    hasCon() {
      return this.columnList.includes('content')
    },
    hasAppId() {
      return this.columnList.includes('appId')
    },
    hasErrorCode() {
      return this.columnList.includes('errorCode')
    },
    hasDataSource() {
      return this.columnList.includes('dataSource')
    },
    hasTableId() {
      return this.columnList.includes('tableId')
    },
    hasErrorInfo() {
      return this.columnList.includes('errorInfo')
    },
    hasTableName() {
      return this.columnList.includes('tableName')
    },
    hasIndex() {
      return this.columnList.includes('index')
    },
  },
  methods: {
    getToHtml(content) {
      let jsonObj = content ? JSON.parse(content) : {}
      let str = ''
      let arr = Object.keys(jsonObj)

      if (arr.length > 0) {
        str += `<div>${arr[0]}: ${jsonObj[arr[0]]}</div>`
      }
      return str
    },
    getHtml(content) {
      let jsonObj = content ? JSON.parse(content) : {}
      let str = ''

      Object.keys(jsonObj).forEach((key) => {
        str += `<p>${key}: ${jsonObj[key]}</p>`
      })

      return str
    },

    /**
     * @description 获取表单的数据
     * @param {Object} data 表单值
     */
    updateValueByForm(data, type) {
      if (type === 'reset') {
        this.sort = {}
        this.filter = {}
        this.$refs.multipleTable.clearSort()
        this.$refs.multipleTable.clearFilter()
        if (this.$refs.multiplePush) this.$refs.multiplePush.clearSelection()
      }
      this.form = data
      this.pageConfig.pageNo = 1
      this._getData()
    },
    /**
     * @description 是在选中的数据
     */
    handleSelectionChange(val) {
      this.selectionData = val
    },
    /**
     * @description 表格筛选 过滤字段
     * @param {Object} filters 过滤字段值
     */
    filterChange(filters) {
      if (filters) {
        const key = Object.keys(filters)[0]
        const value = filters[key] && filters[key].length ? filters[key] : null
        let data = { [key]: value }
        this.filter = {
          ...this.filter,
          ...data,
        }
        this.pageConfig.pageNo = 1
        this._getData()
      }
    },
    /**
     * @description 表格排序，默认checkTime-账单日期
     * @param {Object} sort 表格自定义排序返回的对象，order,prop
     */
    sortChange(sort) {
      if (sort) {
        const sortOrder = sort.order === 'ascending' ? 1 : 0
        const sortName = sort.column.columnKey

        let data = {}
        data[sortName] = sortOrder
        this.sort = data
        this.pageConfig.pageNo = 1
        this._getData()
      }
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    handleSizeChange(size) {
      this.pageConfig.limit = size
      this._getData()
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    handleCurrentChange(page) {
      this.pageConfig.pageNo = page
      this._getData()
    },
    /**
     * @description 合并请求参数
     */
    getParams() {
      const { limit: pageSize, pageNo: currentPage } = this.pageConfig
      const filter = objClearEmptyData(this.filter, true)

      const mergeData = {
        ...filter,
        ...this.form,
        ...this.sort,
        pageSize,
        pageNum: currentPage,
      }
      return mergeData
    },
    JSON2GetParams(json) {
      var str = ''
      var arr = []
      for (var key in json) {
        arr.push(key + '=' + json[key])
      }
      var len = arr.length
      for (var i in arr) {
        str += arr[i]
        if (i != len - 1) {
          str += '&'
        }
      }
      return str
    },
    // 导出列表
    exportFn() {
      const { limit: pageSize, pageNo: currentPage } = this.pageConfig

      const mergeData = {
        ...this.sort,
        ...this.form,
        ...this.filter,
        pageSize,
        pageNum: currentPage,
      }

      this.exportLoading = true
      this.$message.info('文件下载中，请稍后!')

      exportDataList(mergeData)
        .then((res) => {
          const blob = new Blob([res], {
            type: 'application/binary;charset=utf-8',
          })

          let fileName = '问题库管理.xlsx'

          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        })
        .catch()
        .finally(() => {
          this.exportLoading = false
        })
    },
    async _getData() {
      this.loading = true
      const params = this.getParams()

      const mergeParams = {
        sortOrder: 'desc', // 排序方式:desc/asc
        ...params,
      }

      delete mergeParams.sortName

      try {
        const res = await getProblemManageList(mergeParams)
        if (res && res.data) {
          const { list, total } = res.data
          this.tableData = list || []
          this.pageConfig.total = total
        }
        this.loading = false
      } catch (error) {
        this.loading = false
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content.scss';
.ml-10 {
  margin-left: 10px;
}
.problem-manage {
  @include content;
  &-inner {
    @include contentInner;
    display: flex;
    flex-direction: column;
    min-height: 0;

    .multiple-table {
      flex: 1;
      min-height: 0;
    }

    .mt-10 {
      margin-top: 10px;
    }
  }
}

.text-tooltip {
  width: 100%;
  height: 24px;
  line-height: 24px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: #00c2de !important;
  cursor: pointer;
}
</style>

<style lang="scss">
.problem-popover {
  .column-con {
    max-height: 60vh;
    overflow: auto;
  }
  .el-popover__title {
    &::before {
      content: '';
      display: inline-block;
      width: 3px;
      height: 16px;
      line-height: 16px;
      background: #00c2de;
      vertical-align: middle;
      margin-top: -3px;
      margin-right: 10px;
    }
  }
}
</style>
