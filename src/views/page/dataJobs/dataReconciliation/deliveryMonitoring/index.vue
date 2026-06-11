<template>
  <div class="data-reconcilition">
    <div class="data-reconcilition-inner">
      <data-form
        :default-data="defaultFormData"
        @updateValue="updateValueByForm"
        @export="exportFn"
        @update="_getData"
      ></data-form>
      <el-table
        stripe
        class="table-lined"
        tooltip-effect="light"
        style="width: 100%"
        height="calc(100vh - 255px)"
        align="center"
        header-align="center"
        v-loading="loading"
        :data="tableData"
        @sort-change="sortChange"
        @filter-change="filterChange"
      >
        <template v-for="item in tableColumns">
          <el-table-column
            v-if="item.prop === 'cityName'"
            :key="item.prop"
            :prop="item.prop"
            :label="item.label"
            :filters="cityFilters"
            align="center"
            column-key="cityNameList"
          ></el-table-column>

          <el-table-column
            v-else-if="item.prop === 'updateResult'"
            :prop="item.prop"
            :label="item.label"
            align="center"
            :filters="resultFilters"
            column-key="updateResult"
            show-overflow-tooltip
          >
            <template #default="scope">
              <div v-if="scope.row.updateResult !== '异常'">
                {{ scope.row.updateResult }}
              </div>

              <el-popover placement="top" width="400" trigger="hover" v-else>
                <div class="tips-title">
                  <span class="tips-error"></span>异常原因
                </div>
                <div class="tips-div">{{ scope.row.updateResultDescribe }}</div>

                <template #reference><div>
                  <div
                    :class="[
                      'cur-pointer',
                      { 'row-item-error': scope.row.updateResult === '异常' },
                    ]"
                  >
                    {{ scope.row.updateResult }}
                  </div>
                </div></template>
              </el-popover>
            </template>
          </el-table-column>

          <el-table-column
            v-else
            :prop="item.prop"
            :label="item.label"
            :width="item.width"
            align="center"
            :sortable="item.sortable"
            show-overflow-tooltip
          ></el-table-column>
        </template>

        <el-table-column
          prop="operate"
          label="操作"
          :width="100"
          align="center"
        >
          <template #default="scope">
            <span class="my-pointer" @click="viewHistory(scope.row)">历史</span>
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
        style="text-align: right; margin: 20px 0"
        :current-page="pageConfig.pageNo"
        :page-size="pageConfig.limit"
        :page-sizes="pageConfig.sizes"
        :total="pageConfig.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { DataForm, CustomText } from './components/index'
import { TableColumns } from './config'
import commonMessage from '@/mixins/common-message'
import { queryStatInfoMonitor } from '@/api/deliveryMonitoring'
import mixinsIndex from './mixins'

export default {
  name: 'operateLog',
  components: {
    DataForm,
    CustomText,
  },
  mixins: [commonMessage, mixinsIndex],
  computed: {},
  data() {
    return {
      defaultFormData: {
        beginDate: '', // 开始日期
        endDate: '', // 结束日期
        queryContent: '', // 检索关键字
        queryType: '',
      },
      form: {
        opeModule: '',
        beginDate: '', // 开始日期
        endDate: '', // 结束日期
        queryContent: '', // 检索关键字
        queryType: '',
      }, // 接收表单搜索的条件
      pageConfig: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      tableData: [], // 表格数据
      tableColumns: TableColumns, // 表格配置数据
      loading: false, // 加载标志
      diffHeight: 265,
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      sort: {}, // 接收表格排序字段
      filter: {
        cityNameList: [],
        updateResultType: [],
      }, // 接收表格筛选条件
    }
  },
  created() {
    this._getData()
  },
  methods: {
    getParams() {
      const { limit: pageSize, pageNo: currentPage } = this.pageConfig
      const { cityNameList, updateResultType } = this.filter

      const mergeData = {
        cityNameList,
        updateResultType,
        ...this.form,
        ...this.sort,
        pageSize,
        pageNum: currentPage,
      }
      return mergeData
    },
    viewHistory(row) {
      const { objEngName, cityName, exchangePosition, objChiName } = row
      this.$router.push({
        name: 'historicalAnalysis',
        query: {
          objEngName,
          cityName,
          exchangePosition,
          objChiName,
        },
      })
    },
    /**
     * @description 表格筛选 过滤字段
     * @param {Object} filters 过滤字段值
     */
    filterChange(filters) {
      if (filters) {
        const key = Object.keys(filters)[0]
        const sKey = key === 'updateResult' ? 'updateResultType' : key
        const value = filters[key] && filters[key].length ? filters[key] : []
        let data = { [sKey]: value }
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
        const sortOrder =
          sort.order === 'descending'
            ? '1'
            : sort.order === 'ascending'
            ? '0'
            : '-1'
        const sortColName = sort.prop

        const data = { sortColName, sortOrder }
        this.sort = data
        this.pageConfig.pageNo = 1
        this._getData()
      }
    },
    async _getData() {
      this.loading = true
      const params = this.getParams()
      queryStatInfoMonitor(params)
        .then((res) => {
          const { statInfoMonitorDTOList, total } = res.data
          const { limit: pageSize, pageNo: currentPage } = this.pageConfig
          this.tableData =
            statInfoMonitorDTOList.map((item, index) => {
              return {
                ...item,
                sIndex: pageSize * (currentPage - 1) + index + 1,
              }
            }) || []
          this.pageConfig.total = total
          this.loading = false
        })
        .catch((error) => {
          this.loading = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
@import 'src/styles/main-content.scss';
.data-reconcilition {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
  }
}
.cur-pointer {
  cursor: pointer;
}
.my-pointer {
  color: $mainColor;
  cursor: pointer;
}

.tips-title {
  margin-bottom: 10px;
  .tips-error {
    vertical-align: middle;
    margin-top: -3px;
    width: 4px;
    height: 4px;
    background: red;
    border-radius: 50%;
    display: inline-block;
    margin-right: 10px;
  }
}
</style>
