<template>
  <el-dialog
    title="重点关注数据"
    :visible.sync="visible"
    width="60vw"
    @close="closeDialog"
    :close-on-click-modal="false"
  >
    <div class="search-wrap">
      <!-- <el-input
          class="w-280px"
          placeholder="请输入数据资源名称或数据表名称"
          size="small"
          v-model="searchVal"
        >
          <el-button
            slot="append"
            icon="el-icon-search"
            @click="searchTable"
          ></el-button>
        </el-input> -->

      <simple-search
        ref="simpleSearch"
        placehodlerContent="请输入关键词"
        @search="searchHandle"
      ></simple-search>

      <div class="btns-wrap">
        <!-- <el-button size="small" type="primary" @click="openAdd">新增</el-button> -->
        <el-button
          size="small"
          type="primary"
          @click="saveFn"
          :loading="addLoad"
          >关注</el-button
        >
      </div>
    </div>

    <div class="table-list">
      <base-table
        ref="baseTable"
        :showSelection="true"
        :isIndex="true"
        :columns="columns"
        :data="tableData"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        @handleSelectionChange="handleSelectionChange"
        @textClickHandle="textClickHandle"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      >
        <!-- <template #table_oper>
            <el-table-column
              label="操作"
              width="140"
              align="center"
              fixed="right"
            >
              <template slot-scope="scope">
                <i
                  :class="['el-icon-view my-icon']"
                  title="治理跟踪"
                  @click="handleEdit(scope.row)"
                ></i>
              </template>
            </el-table-column> 
          </template>-->
      </base-table>
    </div>

    <track-dialog ref="trackRef" @confirm="confirmTrack"></track-dialog>
  </el-dialog>
</template>

<script>
import trackDialog from './track-dialog.vue'
import baseTable from '@/components/baseTable/index'
import { getDQCList } from '@/api/qualityHome'
import {
  getResultSrcFilter,
  addImportantDQCResult,
  getGovernStatus,
} from '@/api/qualityHome'
import SimpleSearch from '@/components/commons/simplesearch'

export default {
  name: 'toGoverned',
  components: { baseTable, trackDialog, SimpleSearch },
  data() {
    return {
      addLoad: false,
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      tableHeight: '50vh',
      visible: false,
      checkedRows: [],
      tableData: [],
      loading: false,
      searchVal: '',
      resultSrcStatus: '',
      resultSrcStatusOptions: [],
      governStatusOptions: [],
    }
  },
  created() {
    this.getResultSrcFilterFn()
    this.getGovernStatusFn()
  },
  computed: {
    columns() {
      return [
        {
          show: true,
          prop: 'dataName',
          label: '数据名称',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableName',
          label: '数据表名',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'link',
          label: '核验模块',
          minWidth: '120',
          align: 'left',
          filters: this.resultSrcStatusOptions,
          columnKey: 'resultKey',

          filterMultiple: true,
        },
      ]
    },
  },
  methods: {
    getGovernStatusFn() {
      getGovernStatus({})
        .then((res) => {
          const arr = res.data || []

          this.governStatusOptions = arr.map((item) => {
            return {
              text: item.value,
              value: item.key,
            }
          })
        })
        .catch(() => {
          this.governStatusOptions = []
        })
    },
    getResultSrcFilterFn() {
      getResultSrcFilter({})
        .then((res) => {
          const arr = res.data || []
          this.resultSrcStatusOptions = arr.map((item) => {
            return {
              text: item.value,
              value: item.key,
            }
          })
        })
        .catch(() => {
          this.resultSrcStatusOptions = []
        })
    },

    openDialog() {
      this.visible = true
      this.getDQCListFn()
    },
    closeDialog() {
      this.$emit('confirm')
      this.visible = false
    },
    confirmTrack() {
      // 后续给个提示还是啥  看看
    },
    saveConfirm() {},

    handleSelectionChange(checkedRows) {
      this.checkedRows = checkedRows
    },
    handleSizeChange(val) {
      this.pager.pageNo = val
      this.searchVal = ''
      this.resultSrcStatus = ''
      this.getDQCListFn()
    },
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.searchVal = ''
      this.resultSrcStatus = ''
      this.getDQCListFn()
    },
    textClickHandle() {},

    getDQCListFn() {
      this.loading = true
      const { pageNo, limit } = this.pager
      const self = this
      getDQCList({
        currentPage: pageNo,
        pageSize: limit,
        types: this.resultSrcStatus,
        searchVal: this.searchVal,
      })
        .then((res) => {
          const { list, pageNum, total } = res.data || {
            list: [],
            pageNum: 1,
            total: 0,
          }

          const drr = list.map((item) => {
            const governStatusItem = self.governStatusOptions.find((child) => {
              return child.value === item.governStatus
            })
            const resultSrcItem = self.resultSrcStatusOptions.find((child) => {
              return child.value === item.resultSrc
            })

            return {
              ...item,
              status: governStatusItem.text || '',
              link: resultSrcItem.text || '',
            }
          })

          this.tableData = drr
          this.pager.pageNo = pageNum
          this.pager.total = total
        })
        .catch(() => {
          this.tableData = []
        })
        .finally(() => {
          this.loading = false
        })
    },
    handleEdit(row) {
      this.$refs.trackRef.handleView(row)
    },
    openAdd() {
      this.$refs.trackRef.handleAdd()
    },
    // 关注
    saveFn() {
      if (this.checkedRows.length === 0) {
        this.$message.info('请先选择数据')
        return
      }

      const formData = new FormData()
      const ids = this.checkedRows.map((item) => item.id)

      formData.append('ids', ids.join(','))
      this.addLoad = true
      addImportantDQCResult(formData)
        .then(() => {
          this.$message.success('关注成功')
          this.checkedRows = []
          this.searchHandle()
        })
        .catch(() => {})
        .finally(() => {
          this.addLoad = false
        })
    },
    searchHandle() {
      this.pager.pageNo = 1
      this.resultSrcStatus = ''
      this.getDQCListFn()
    },
    initTable() {
      this.pager.pageNo = 1
      this.searchVal = ''
      this.resultSrcStatus = ''
      this.getDQCListFn()
    },
  },
}
</script>

<style lang="scss" scoped>
.mb-10px {
  margin-bottom: 10px;
}
.search-wrap {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.w-280px {
  width: 320px;
}
</style>
