<template>
  <el-card>
    <div class="title mb-10px">质量重点数据</div>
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
        <el-button size="small" @click="delFn" :loading="delLoad"
          >删除</el-button
        >
        <el-button size="small" type="primary" @click="openAdd">添加</el-button>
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
        @handleSelectionChange="handleSelectionChange"
        @textClickHandle="textClickHandle"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @filterChange="filterChange"
      >
        <template #govern-slot>
          <el-table-column
            prop="governStatus"
            label="治理状态"
            minWidth="160"
            align="center"
            :filters="governStatusOptions"
            column-key="governKey"
          >
            <template slot-scope="scope">
              <div @click="openTrakDialog(scope.row)" class="link-detail">
                {{ scope.row.status }}
              </div>
            </template>
          </el-table-column>
        </template>

        <template #table_oper>
          <el-table-column
            label="操作"
            width="140"
            align="center"
            fixed="right"
          >
            <template slot-scope="scope">
              <i
                :class="['el-icon-view my-icon']"
                title="数据详情"
                @click="openDetail(scope.row)"
              ></i>
            </template>
          </el-table-column>
        </template>
      </base-table>
    </div>

    <governed-dialog ref="toBeRef" @confirm="initTable"></governed-dialog>
    <track-dialog ref="trackRef" @confirm="confirmTrack"></track-dialog>

    <detail-dialog ref="detailRef"></detail-dialog>
  </el-card>
</template>

<script>
import baseTable from '@/components/baseTable/index'
import {
  getImportantDQCList,
  getGovernStatus,
  getResultSrcFilter,
  delImportantDQCResult,
} from '@/api/qualityHome'
import governedDialog from './to-governed.vue'
import detailDialog from './detail-dialog.vue'
import SimpleSearch from '@/components/commons/simplesearch'
import trackDialog from './track-dialog.vue'

export default {
  props: {},
  components: {
    baseTable,
    governedDialog,
    detailDialog,
    SimpleSearch,
    trackDialog,
  },
  data() {
    return {
      checkedRows: [],
      loading: false,
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      trackingVisible: false,
      tableData: [],
      tableHeight: 780,
      searchVal: '',
      governStatusOptions: [],
      resultSrcStatusOptions: [],
      governStatus: '',
      resultSrcStatus: '',
      delLoad: false,
    }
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
        {
          show: true,
          prop: 'beforeGovernRatio',
          label: '治理前最新合格率',
          minWidth: '180',
          align: 'center',
        },
        {
          show: true,
          prop: 'inGovernRatio',
          label: '治理中最新合格率',
          minWidth: '180',
          align: 'center',
        },
        {
          show: true,
          prop: 'afterGovernRatio',
          label: '治理后最新合格率',
          minWidth: '180',
          align: 'center',
        },

        {
          show: true,
          prop: 'status',
          label: '治理状态',
          minWidth: '120',
          align: 'center',
          columnKey: 'governKey',
          filterMultiple: true,
          slot: 'govern-slot',
        },

        // special_oper
      ]
    },
  },
  created() {
    this.initFn()
  },

  methods: {
    async initFn() {
      await this.getGovernStatusFn()
      await this.getResultSrcFilterFn()

      this.getImportantDQCListFn()
    },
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
    handleSelectionChange(checkedRows) {
      this.checkedRows = checkedRows
    },
    handleSizeChange(val) {
      this.pager.pageNo = val
      this.searchVal = ''

      this.governStatus = ''
      this.resultSrcStatus = ''
      this.getImportantDQCListFn()
    },
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.searchVal = ''
      this.governStatus = ''
      this.resultSrcStatus = ''
      this.getImportantDQCListFn()
    },
    textClickHandle() {},
    getImportantDQCListFn() {
      this.loading = true
      const { pageNo, limit } = this.pager
      const self = this

      getImportantDQCList({
        currentPage: pageNo,
        pageSize: limit,
        types: this.resultSrcStatus,
        governStatus: this.governStatus,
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
    // 过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row == 'governKey') {
        this.governStatus = filters.governKey.join(',')
      }
      if (row == 'resultKey') {
        this.resultSrcStatus = filters.resultKey.join(',')
      }

      this.pager.pageNo = 1
      this.getImportantDQCListFn()
    },

    searchHandle(val) {
      this.searchVal = val
      this.pager.pageNo = 1
      this.governStatus = ''
      this.resultSrcStatus = ''

      this.getImportantDQCListFn()
    },
    clearSearchHandle() {
      this.$refs.simpleSearch.clearInputVal()
      this.initTable()
    },

    initTable() {
      this.pager.pageNo = 1

      this.searchVal = ''
      this.governStatus = ''
      this.resultSrcStatus = ''
      this.getImportantDQCListFn()
    },
    // 打开新增
    openAdd() {
      this.$refs.toBeRef.openDialog()
    },
    // 删除
    delFn() {
      if (this.checkedRows.length === 0) {
        this.$message.info('请先选择数据')
        return
      }

      const formData = new FormData()
      const ids = this.checkedRows.map((item) => item.id)

      formData.append('ids', ids.join(','))
      this.delLoad = true
      delImportantDQCResult(formData)
        .then(() => {
          this.$message.success('删除成功')
          this.checkedRows = []
          this.initTable()
        })
        .catch(() => {})
        .finally(() => {
          this.delLoad = false
        })
    },
    openDetail(row) {
      this.$refs.detailRef.openDialog(row.id)
    },

    openTrakDialog(row) {
      if (row.status === '未治理') {
        this.$refs.trackRef.handleAdd()
      } else {
        this.$refs.trackRef.handleView(row)
      }
    },
    confirmTrack() {
      // 后续给个提示还是啥  看看
    },
  },
  unmounted() {},
}
</script>

<style lang="scss" scoped>
.title {
  font-family: 'MicrosoftYaHei';
  font-size: 16px;
  line-height: 22px;
  color: #141736;
  font-weight: bold;
  display: flex;
  align-items: center;
  &::before {
    content: '';
    display: inline-block;
    width: 4px;
    height: 16px;
    background-color: #00c2de;
    margin-right: 12px;
  }
}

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
.link-detail {
  cursor: pointer;
  color: #00c2de;
}

/deep/ .el-table .cell {
  white-space: nowrap;
}
</style>
