<template>
  <div class="inventory-analysis">
    <data-form
      :default-data="defaultFormData"
      :filterTableFlag="true"
      @updateValue="updateValueByForm"
      @btnClick="_getDataOrg"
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
          v-model="colnumCheckAll"
          @change="getAllSelect"
        >
          全选
        </el-checkbox>
        <el-checkbox-group v-model="columnList" @change="columnShowFilter">
          <el-checkbox
            v-for="(item, key) in allColumnList"
            :label="item.value"
            :model-value="item.value"
            :key="key"
          >
            {{ item.label }}
          </el-checkbox>
        </el-checkbox-group>
        <template #reference><el-button plain size="small" class="ml-10"
>列筛选器</el-button
        ></template>
      </el-popover>
    </data-form>

    <el-table
      stripe
      class="table-lined multiple-table mb-20"
      ref="multipleTable"
      tooltip-effect="light"
      style="width: 100%"
      height="calc(100vh - 300px)"
      align="center"
      header-align="center"
      v-loading="loading"
      :data="tableData"
      @sort-change="sortChange"
      @filter-change="filterChange"
    >
      <el-table-column
        prop="accDateTimeStr"
        label="账单日期"
        sortable="custom"
        width="160"
        column-key="acc_date_time"
        align="center"
        v-if="columnList.indexOf('accDateTimeStr') > -1"
      >
      </el-table-column>
      <el-table-column
        prop="dataResourceName"
        label="数据资源名称"
        width="220"
        v-if="columnList.indexOf('dataResourceName') > -1"
        show-overflow-tooltip
        align="center"
      >
      </el-table-column>
      <el-table-column
        prop="dataResourceId"
        label="数据资源标识"
        column-key="dataResourceId"
        width="220"
        sortable="custom"
        show-overflow-tooltip
        align="center"
        v-if="columnList.indexOf('dataResourceId') > -1"
      >
      </el-table-column>

      <el-table-column
        prop="dataOrg"
        label="数据来源"
        width="160"
        align="center"
        column-key="dataOrg"
        :filters="dataOrgFilters"
        v-if="columnList.indexOf('dataOrg') > -1"
      >
      </el-table-column>

      <el-table-column label="对账单信息" v-if="hasBillInfo">
        <el-table-column
          prop="prdBillNum"
          label="提供"
          width="160"
          align="center"
          v-if="columnList.indexOf('prdBillNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="acpBillNum"
          label="接入"
          width="160"
          v-if="columnList.indexOf('acpBillNum') > -1"
          align="center"
        >
        </el-table-column>
        <el-table-column
          prop="accSuccessNum"
          label="成功"
          align="center"
          width="160"
          v-if="columnList.indexOf('accSuccessNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="accFailNum"
          label="失败"
          align="center"
          width="160"
          v-if="columnList.indexOf('accFailNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="cancelBillNum"
          label="已销账"
          align="center"
          width="160"
          v-if="columnList.indexOf('cancelBillNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="notAccountNum"
          label="未对账"
          align="center"
          width="160"
          v-if="columnList.indexOf('notAccountNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="accSuccessRatio"
          label="成功率"
          align="center"
          width="160"
          sortable="custom"
          column-key="accSuccessRatio"
          v-if="columnList.indexOf('accSuccessRatio') > -1"
        >
          <template #default="scope">
            <span :class="getRatioClassName(scope.row.accSuccessRatio)"
              >{{ scope.row.accSuccessRatio || 0 }}%</span
            >
          </template>
        </el-table-column>
      </el-table-column>

      <el-table-column label="数据量信息" v-if="hasDataInfo">
        <el-table-column
          prop="prdRecNum"
          label="提供"
          width="160"
          align="center"
          v-if="columnList.indexOf('prdRecNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="acpRecNum"
          label="接入"
          width="160"
          align="center"
          v-if="columnList.indexOf('acpRecNum') > -1"
        >
        </el-table-column>

        <el-table-column
          prop="acpRatio"
          label="接入率"
          align="center"
          sortable="custom"
          width="160"
          column-key="acpRatio"
          v-if="columnList.indexOf('acpRatio') > -1"
        >
          <template #default="scope">
            <span :class="getRatioClassName(scope.row.acpRatio)"
              >{{ scope.row.acpRatio || 0 }}%</span
            >
          </template>
        </el-table-column>
      </el-table-column>

      <el-table-column label="补报信息" v-if="hasRePort">
        <el-table-column
          prop="reReportBillCount"
          label="单数"
          width="160"
          align="center"
          v-if="columnList.indexOf('reReportBillCount') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="reReportRecordNum"
          label="数据条数"
          width="160"
          align="center"
          v-if="columnList.indexOf('reReportRecordNum') > -1"
        >
        </el-table-column>

        <el-table-column
          prop="reReportSuccessNum"
          label="成功条数"
          width="160"
          align="center"
          v-if="columnList.indexOf('reReportSuccessNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="reReportSuccessRatio"
          label="补报成功率"
          align="center"
          width="160"
          v-if="columnList.indexOf('reReportSuccessRatio') > -1"
        >
          <template #default="scope">
            <span :class="getRatioClassName(scope.row.rereportSuccessRatio)"
              >{{ scope.row.rereportSuccessRatio || 0 }}%</span
            >
          </template>
        </el-table-column>
      </el-table-column>

      <el-table-column label="核销信息" v-if="hasCancelNum">
        <el-table-column
          prop="cancelNum"
          label="核销条数"
          width="160"
          align="center"
          v-if="columnList.indexOf('cancelNum') > -1"
        >
        </el-table-column>

        <el-table-column
          prop="notCancelNum"
          label="未核销条数"
          width="160"
          align="center"
          v-if="columnList.indexOf('notCancelNum') > -1"
        >
        </el-table-column>
        <el-table-column
          prop="cancelRatio"
          label="核销率"
          align="center"
          width="160"
          sortable="custom"
          v-if="columnList.indexOf('cancelRatio') > -1"
          column-key="cancelRatio"
          ><template #default="scope">
            <span :class="getRatioClassName(scope.row.cancelRatio)"
              >{{ scope.row.cancelRatio || 0 }}%</span
            >
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column
        prop="updateTimeStr"
        label="更新时间"
        width="160"
        align="center"
        sortable="custom"
        v-if="columnList.indexOf('updateTimeStr') > -1"
        column-key="updateTimeStr"
      >
      </el-table-column>
      <el-table-column
        fixed="right"
        prop="setting"
        label="操作"
        align="center"
        width="120"
      >
        <template #default="scope">
          <el-link
            type="primary"
            class="mr-10"
            :test="scope"
            :underline="false"
            @click="viewDetail(scope.row)"
            >明细</el-link
          >
          <el-link
            type="primary"
            :test="scope"
            :underline="false"
            @click="viewSignage(scope.row)"
            >看板</el-link
          >
        </template>
      </el-table-column>
      <template #empty>
        <el-empty :image-size="300" :image="emptyImage"></el-empty>
      </template>
    </el-table>
    <el-pagination
      v-if="pageConfig.total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="text-align: right"
      :current-page="pageConfig.pageNo"
      :page-size="pageConfig.limit"
      :page-sizes="pageConfig.sizes"
      :total="pageConfig.total"
      layout="total, sizes, prev, pager, next, jumper"
    >
    </el-pagination>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { DataForm } from './components/index'
import {
  getAnalyseProviderBillList,
  getDataOrgs,
  getColsName,
  saveColsName,
} from '@/api/dataJob/dataReconciliation'
import { objClearEmptyData } from '@/utils/index'
import commonMessage from '@/mixins/common-message'
import { allColumnList } from './config'
import { saveTableOrganizationShowField } from '@/api/tableOrganization/tableOrganizationIndex'

export default {
  name: 'dataReconcilitionItem',
  components: {
    DataForm,
  },
  mixins: [commonMessage],
  computed: {
    hasBillInfo() {
      const arr = [
        'prdBillNum',
        'acpBillNum',
        'accSuccessNum',
        'accFailNum',
        'cancelBillNum',
        'notAccountNum',
        'accSuccessRatio',
      ]
      return arr.some((item) => this.columnList.indexOf(item) > -1)
    },
    hasDataInfo() {
      const arr = ['prdRecNum', 'acpRecNum', 'acpRatio']
      return arr.some((item) => this.columnList.indexOf(item) > -1)
    },
    hasRePort() {
      const arr = [
        'reReportBillCount',
        'reReportRecordNum',
        'reReportSuccessNum',
        'reReportSuccessRatio',
      ]

      return arr.some((item) => this.columnList.indexOf(item) > -1)
    },
    hasCancelNum() {
      const arr = ['cancelNum', 'notCancelNum', 'cancelRatio']
      return arr.some((item) => this.columnList.indexOf(item) > -1)
    },
    isIndeterminate() {
      return (
        this.columnList.length > 0 &&
        this.columnList.length < this.allColumnList.length
      )
    },
  },
  data() {
    return {
      columnList: [],
      form: {}, // 接收表单搜索的条件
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
      isTableRender: false, // table 重新刷新
      loading: false, // 加载标志

      diffHeight: 265, //calc(100vh - 265px)
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      defaultFormData: {},
      dataOrgFilters: [],

      allColumnList,
      colnumCheckAll: false,
    }
  },
  created() {
    this.getColsNameFn()
    this._getDataOrg()
  },
  methods: {
    getColsNameFn() {
      getColsName().then((res) => {
        const colList = res.data ? res.data.split(',') : []
        this.columnList = colList

        this.colnumCheckAll = colList.length === this.allColumnList.length
      })
    },
    //跳转到对账明细
    viewDetail(row) {
      this.$router.push({
        name: 'dataReconcilitionItem',
        query: {
          timeStr: row.accDateTimeStr,
          searchType: 'dataResourceId',
          searchVal: row.dataResourceId,
          timeType: 'providerBillTime',
        },
      })
    },
    // 跳转到看榜
    viewSignage(row) {
      const { dataResourceId, dataOrg, accDateTimeStr } = row
      this.$emit('jumpToSignage', {
        dataResourceId,
        dataOrg,
        timeStr: accDateTimeStr,
      })
    },
    //更新数据显示列
    saveTableOrganizationShowField() {
      let params = {
        showFieldList: this.columnList,
      }
      return new Promise((resolve, reject) => {
        saveTableOrganizationShowField(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.sendMessage('保存显示字段配置失败', 'error')
            reject(error)
          })
      })
    },
    // 表格中字段全选
    getAllSelect(val) {
      this.columnList = val ? this.allColumnList.map((item) => item.value) : []
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
    // 过滤表格中需要显示的字段
    columnShowFilter(value) {
      let checkedCount = value.length
      this.colnumCheckAll = checkedCount === this.allColumnList.length

      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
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
      }
      this.form = data
      this.pageConfig.pageNo = 1
      this._getData()
    },
    getRatioClassName(val) {
      return val !== 100 ? '' : 'row-item-error'
    },
    /**
     * @description 表格筛选 过滤字段
     * @param {Object} filters 过滤字段值
     */
    filterChange(filters) {
      if (filters) {
        const key = Object.keys(filters)[0]
        const value =
          filters[key] && filters[key].length ? filters[key].join(',') : ''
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
        const sortOrder = sort.order === 'ascending' ? 'asc' : 'desc'
        const sortName = !sort.order
          ? 'sendTime'
          : sort.column.columnKey || sort.prop
        const data = { sortName, sortOrder }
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
      const form = objClearEmptyData(this.form)
      const filter = objClearEmptyData(this.filter, true)
      const mergeData = {
        ...this.sort,
        ...filter,
        ...form,
        pageSize,
        currentPage,
      }

      return mergeData
    },
    /**
     * 获取数据源数据
     */
    async _getDataOrg() {
      this.loading = true
      try {
        const res = await getDataOrgs({})
        const result = res.data || []
        const filters = result.map((item) => {
          return {
            text: item,
            value: item,
          }
        })
        this.dataOrgFilters = filters
      } catch (error) {}
      this._getData()
    },
    async _getData() {
      this.loading = true
      const params = this.getParams()
      const mergeParams = {
        searchType: 'all',
        currentPage: 1, // 当前页
        pageSize: 10, // 页大小
        ...params,
      }

      try {
        const res = await getAnalyseProviderBillList(mergeParams)
        if (res && res.data) {
          const { list, total } = res.data
          this.tableData = list || []
          this.pageConfig.total = total
        }
      } catch (error) {}
      setTimeout(() => {
        this.loading = false
      }, 100)
    },
    //更新数据显示列
    saveColsNameFn() {
      let params = {
        colsName: this.columnList.join(','),
      }
      return new Promise((resolve, reject) => {
        saveColsName(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.sendMessage('保存显示字段配置失败', 'error')
            reject(error)
          })
      })
    },
  },
  watch: {
    columnList: {
      handler() {
        this.saveColsNameFn()
        this.$nextTick(() => {
          this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
        })
      },
      deep: true,
      immediate: false,
    },
  },
}
</script>

<style lang="scss" scoped>
.mb-20 {
  margin-bottom: 20px;
}
.inventory-analysis {
  height: 100%;
}
.ml-10 {
  margin-left: 10px;
}
.mr-10 {
  margin-right: 10px;
}
</style>
