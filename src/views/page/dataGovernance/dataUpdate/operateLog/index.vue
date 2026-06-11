<template>
  <div class="data-reconcilition">
    <div class="data-reconcilition-inner">
      <data-form
        :operateOptions="operateOptions"
        :default-data="defaultFormData"
        :filterTableFlag="filterTableFlag"
        @updateValue="updateValueByForm"
      ></data-form>
      <el-table
        stripe
        class="table-lined"
        tooltip-effect="light"
        style="width: 100%"
        height="calc(100vh - 245px)"
        align="center"
        header-align="center"
        v-loading="loading"
        :data="tableData"
      >
        <template v-for="item in tableColumns">
          <el-table-column
            v-if="item.prop === 'operateCondition'"
            :key="item.prop"
            :prop="item.prop"
            :label="item.label"
            align="center"
            class-name="operate-content"
            min-width="200px"
          >
            <template #default="scope">
              <el-popover placement="top" width="400" trigger="hover">
                <div class="tips-div">{{ scope.row.operateCondition }}</div>
                <template #reference><div>
                  <div
                    style="
                      overflow: hidden;
                      white-space: nowrap;
                      width: 100%;
                      display: -webkit-box;
                      -webkit-box-orient: vertical;
                      text-overflow: ellipsis;
                      -webkit-line-clamp: 2;
                      word-break: break-all;
                    "
                  >
                    {{ scope.row.operateCondition }}
                  </div>
                </div></template>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column
            v-else-if="item.prop === 'operateType'"
            :prop="item.prop"
            :label="item.label"
            align="center"
          >
            <template #default="scope">{{
              operateMap.get(scope.row.operateType)
            }}</template>
          </el-table-column>
          <el-table-column
            v-else
            :prop="item.prop"
            :label="item.label"
            :width="item.width"
            align="center"
          ></el-table-column>
        </template>

        <template #empty>
          <el-empty :image-size="300" :image="emptyImage"></el-empty>
        </template>
      </el-table>
      <el-pagination
        v-if="pageConfig.total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin-top: 15px"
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
import { DataForm } from './components/index'
import { TableColumns } from './config'
import commonMessage from '@/mixins/common-message'
import { getOpeType, getOperatorLogList } from '@/api/dataUpdate/dataUpdate'

export default {
  name: 'operateLog',
  components: {
    DataForm,
  },
  mixins: [commonMessage],
  computed: {},
  data() {
    return {
      form: {
        opeModule: '',
        opeBeginTime: '', // 开始日期
        opeEndTime: '', // 结束日期
        opePerson: '', // 检索关键字
        opeType: '',
        organization: '',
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
      filterTableFlag: true, // true 没过滤过
      diffHeight: 265, //calc(100vh - 265px)
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      defaultFormData: {
        opeModule: '',
        opeBeginTime: '', // 开始日期
        opeEndTime: '', // 结束日期
        opePerson: '', // 检索关键字
        opeType: '',
        organization: '',
      },
      operateOptions: [],
      operateMap: new Map(),
    }
  },
  created() {
    this.getOpeTypeFn()
    this._getData()
  },
  methods: {
    getOpeTypeFn() {
      getOpeType().then((res) => {
        const arr = res.data || []

        arr.forEach((item) => {
          this.operateMap.set(item.key, item.value)
        })
        this.operateOptions = res.data || []
      })
    },
    /**
     * @description 获取表单的数据
     * @param {Object} data 表单值
     */
    updateValueByForm(data) {
      this.form = data
      this.pageConfig.pageNo = 1
      this._getData()
    },

    /**
     * @description 判断2个值是否相同，不相同返回class row-item-error
     */
    getClassName(val, val2) {
      return val === val2 ? '' : 'row-item-error'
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
      const mergeData = {
        ...this.form,
        pageSize,
        currentPage,
      }
      return mergeData
    },
    async _getData() {
      this.loading = true
      const params = this.getParams()
      const mergeParams = {
        currentPage: 1, // 当前页
        pageSize: 10, // 页大小
        ...params,
        sortName: 'create_time',
        sortOrder: 'desc',
      }

      try {
        const res = await getOperatorLogList(mergeParams)
        const { rows, total } = res.data
        const { limit: pageSize, pageNo: currentPage } = this.pageConfig
        this.tableData =
          rows.map((item, index) => {
            return {
              ...item,
              sIndex: pageSize * (currentPage - 1) + index + 1,
            }
          }) || []
        this.pageConfig.total = total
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
.data-reconcilition {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
  }
}
</style>
