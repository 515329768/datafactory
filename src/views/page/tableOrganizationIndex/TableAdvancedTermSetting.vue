<template>
  <div
    :style="{
      maxHeight: scrollerHeight,
      overflowY: 'auto',
      padding: '0 24px 0 15px',
    }"
  >
    <el-row>
      <headerTools :title="topTitle"></headerTools>
    </el-row>
    <el-row style="margin-left: 10px; margin-top: 20px">
      <el-row>
        <el-col :span="6">
          <el-select
            v-model="fieldTermSelect"
            @change="changeFieldTerms"
            size="small"
          >
            <el-option value="semantic" label="表字段包含语义类型"></el-option>
            <el-option
              value="elementSet"
              label="表字段包含元素集中文名"
            ></el-option>
          </el-select>
        </el-col>
        <el-col :span="17">
          <el-select
            v-model="fieldTermConfirmed"
            multiple
            filterable
            :allow-create="fieldTermSelect === 'elementSet'"
            :loading="loading"
            @focus="initFieldTerms()"
            remote
            :remote-method="initFieldTerms"
            default-first-option
            style="width: 100%"
            clearable
            size="small"
            ref="fieldTermConfirmedSelect"
            placeholder="请输入"
          >
            <el-option
              v-for="(item, index) in fieldTerms"
              :key="index"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
        </el-col>
        <el-col :span="1">
          <span class="brand">
            <img src="@/assets/image/brand.png" alt="" />
          </span>
        </el-col>
      </el-row>
      <el-row style="margin-top: 10px">
        <el-col :span="6">
          <div style="margin-top: 8px">不同筛选条件之间逻辑关系</div>
        </el-col>
        <el-col :span="3">
          <el-radio-group v-model="composeTerm" size="mini">
            <el-radio-button label="and">与</el-radio-button>
            <el-radio-button label="or">或</el-radio-button>
          </el-radio-group>
        </el-col>

        <div style="line-height: 30px">
          <el-popover placement="right" width="320" trigger="hover">
            <div>
              与：查找表的字段中同时存在所有添加语义类型或字段名关键字 <br />
              或：查找表的字段中存在任一个添加语义类型或字段名关键字
            </div>
            <el-icon style="color: #999999; cursor: pointer"
              ><el-icon-question
            /></el-icon>
          </el-popover>
        </div>
      </el-row>
    </el-row>
    <el-row>
      <headerTools :title="bottomTitle"></headerTools>
    </el-row>
    <el-row>
      <div
        class="btn-groups-wrap"
        style="
          display: inline-block;
          margin-left: 15px;
          width: 180px;
          margin-top: 18px;
        "
      >
        <simple-button
          buttonValue="删除"
          @handleClick="deleteRows()"
          buttonType="defaultBut"
          >删除
        </simple-button>
        <simple-button
          buttonValue="清空"
          buttonType="defaultBut"
          @handleClick="clearContent()"
          >清空
        </simple-button>
      </div>
    </el-row>
    <el-row style="margin-left: 10px">
      <el-table
        class="table-lined"
        ref="dataTable"
        border
        size="small"
        :data="showTable"
        v-loading="tableLoading"
        style="overflow-y: auto; margin-top: 10px"
        tooltip-effect="light"
        :max-height="400"
        @selection-change="selectGroupChange"
        @filter-change="filterMethod"
        @sort-change="sortChange"
      >
        <el-table-column type="selection" min-width="40"></el-table-column>
        <el-table-column
          prop="tableNameCh"
          sortable
          label="数据中文名"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="tableNameEn"
          label="数据英文表名"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="elementChSets"
          label="包含元素中文名称"
          show-overflow-tooltip
        >
        </el-table-column>
        <el-table-column
          v-if="fieldTermSelect === 'semantic'"
          ref="semanticType"
          column-key="semanticType"
          prop="semanticType"
          label="语义类型"
          sortable
          :filters="filters.termFilter"
          key="semanticType"
          show-overflow-tooltip
        >
        </el-table-column>
        <el-table-column
          v-if="fieldTermSelect === 'elementSet'"
          ref="elementSetCh"
          column-key="elementSetCh"
          prop="elementSetCh"
          label="中文名关键字"
          sortable
          :filters="filters.termFilter"
          key="elementSetCh"
          show-overflow-tooltip
        >
        </el-table-column>
      </el-table>
      <div class="summaryTablePagination">
        <el-pagination
          @size-change="pageSizeChange"
          @current-change="pageChange"
          :current-page="pageIndex"
          :page-sizes="[6, 10, 12]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          style="text-align: right; margin-top: 10px"
        >
        </el-pagination>
      </div>
    </el-row>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import headerTools from '@/components/commonHeader/header'
import SimpleButton from '@/components/commons/simplebutton'

import {
  loadFieldTerms,
  loadFilteredData,
} from '@/api/tableOrganization/tableAdvancedTermSetting'

export default {
  components: {
    'simple-button': SimpleButton,
    headerTools: headerTools,
    ElIconQuestion,
  },
  name: 'TableAdvancedTermSetting',
  props: {},
  data() {
    return {
      topTitle: '表字段包含元素集筛选条件设置',
      fieldTermSelect: 'semantic',
      fieldTerms: [],
      timeout: null,
      fieldTermConfirmed: [],
      loading: false,
      composeTerm: 'and',
      bottomTitle: '符合筛选条件的数据信息',
      showTable: [],
      allShowTable: [],
      resultTable: [],
      pageIndex: 1,
      pageSize: 6,
      total: 0,
      selectedRow: [],
      tableLoading: false,
      filters: {
        termFilter: [],
      },
      allFilters: {},
    }
  },
  mounted() {
    this.init()
  },
  watch: {
    fieldTermConfirmed(newVal, oldVal) {
      if (newVal.length !== 0) {
        this.loadTableDataByTerm()
        this.$refs.fieldTermConfirmedSelect.blur()
      }
    },
    composeTerm(newVal, oldVal) {
      if (this.fieldTermConfirmed.length !== 0) {
        this.loadTableDataByTerm()
      }
    },
  },
  methods: {
    init() {
      this.initFieldTerms()
    },
    initFieldTerms(query) {
      if (this.fieldTermSelect === 'semantic' || query) {
        this.loading = true
        return new Promise((resolve, reject) => {
          loadFieldTerms(this.fieldTermSelect, query)
            .then((response) => {
              resolve(response)
              this.fieldTerms = response.data
              this.loading = false
            })
            .catch((error) => {
              reject(error)
              this.sendMessage('未请求成功', 'error')
              this.loading = false
            })
        })
      }
    },
    changeFieldTerms(val) {
      if (this.fieldTermSelect === val) {
        if (this.showTable.length > 0) {
          this.$confirm('切换条件类型会自动清空下方列表?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              this.resetTerms()
              this.initFieldTerms()
            })
            .catch(() => {
              if (val === 'elementSet') {
                this.fieldTermSelect = 'semantic'
              } else if (val === 'semantic') {
                this.fieldTermSelect = 'elementSet'
              }
            })
        } else {
          this.resetTerms()
          this.initFieldTerms()
        }
      }
    },
    loadTableDataByTerm() {
      if (this.fieldTermConfirmed === []) {
        this.sendMessage('请添加条件后查询', 'warning')
        return
      }
      this.tableLoading = true
      return new Promise((resolve, reject) => {
        loadFilteredData(
          this.fieldTermSelect,
          this.fieldTermConfirmed,
          this.composeTerm
        )
          .then((response) => {
            resolve(response)
            this.total = response.data.length
            this.pageIndex = 1
            this.resultTable = response.data
            this.allShowTable = response.data
            this.showTable = response.data.slice(
              (this.pageIndex - 1) * this.pageSize,
              this.pageIndex * this.pageSize
            )
            this.$refs.dataTable.clearFilter()
            this.$refs.dataTable.clearSort()
            this.filters.termFilter = []
            this.allFilters = []
            this.fieldTermConfirmed.forEach((item) => {
              let obj = {}
              obj.text = item
              obj.value = item
              this.filters.termFilter.push(obj)
            })
            this.sendMessage('查询成功', 'success')

            this.tableLoading = false
          })
          .catch((error) => {
            reject(error)
            this.sendMessage('未请求成功', 'error')
            this.tableLoading = false
          })
      })
    },
    sortChange(column) {
      if (column.prop === 'semanticType') {
        this.allShowTable.sort(function (a, b) {
          if (column.order === 'ascending') {
            return a.semanticType - b.semanticType
          } else if (column.order === 'descending') {
            return b.semanticType - a.semanticType
          } else {
            return 0
          }
        })
        this.showTable = this.allShowTable.slice(
          (this.pageIndex - 1) * this.pageSize,
          this.pageIndex * this.pageSize
        )
      }
      if (column.prop === 'elementSetCh') {
        this.allShowTable.sort(function (a, b) {
          if (column.order === 'ascending') {
            return a.elementSetCh - b.elementSetCh
          } else if (column.order === 'descending') {
            return b.elementSetCh - a.elementSetCh
          } else {
            return 0
          }
        })
        this.showTable = this.allShowTable.slice(
          (this.pageIndex - 1) * this.pageSize,
          this.pageIndex * this.pageSize
        )
      }
      if (column.prop === 'tableNameCh') {
        this.allShowTable.sort(function (a, b) {
          if (column.order === 'ascending') {
            return a['tableNameCh'].localeCompare(b['tableNameCh'], 'zh')
          } else if (column.order === 'descending') {
            return b['tableNameCh'].localeCompare(a['tableNameCh'], 'zh')
          } else {
            return 0
          }
        })

        this.showTable = this.allShowTable.slice(
          (this.pageIndex - 1) * this.pageSize,
          this.pageIndex * this.pageSize
        )
      }
    },
    filterMethod(filter) {
      let tableData = this.resultTable
      let filters = this.allFilters
      for (let key in filter) {
        filters[key] = filter[key]
      }
      if (Array.isArray(filters.semanticType)) {
        if (filters.semanticType.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.semanticType.indexOf(item.semanticType) > -1
          )
        }
      }
      if (Array.isArray(filters.elementSetCh)) {
        if (filters.elementSetCh.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.elementSetCh.indexOf(item.elementSetCh) > -1
          )
        }
      }
      this.allShowTable = tableData
      this.showTable = tableData.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
      this.total = tableData.length
      this.pageIndex = 1
    },
    beforeDelete() {
      if (this.selectedRow.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return false
      }
      return true
    },
    deleteRows() {
      if (!this.beforeDelete()) return
      this.selectedRow.forEach((item) => {
        this.resultTable.splice(this.resultTable.indexOf(item), 1)
        this.allShowTable.splice(this.allShowTable.indexOf(item), 1)
      })
      let flag = true
      if (
        this.$refs.semanticType &&
        this.$refs.semanticType.columnConfig &&
        this.$refs.semanticType.columnConfig.filteredValue !== []
      ) {
        let obj = {}
        obj.semanticType = this.$refs.semanticType.columnConfig.filteredValue
        this.filterMethod(obj)
        flag = false
      }
      if (
        this.$refs.elementSetCh &&
        this.$refs.elementSetCh.columnConfig &&
        this.$refs.elementSetCh.columnConfig.filteredValue !== []
      ) {
        let obj = {}
        obj.elementSetCh = this.$refs.elementSetCh.columnConfig.filteredValue
        this.filterMethod(obj)
        flag = false
      }
      if (
        this.$refs.semanticType &&
        this.$refs.semanticType.columnConfig &&
        this.$refs.semanticType.columnConfig.order != null
      ) {
        let obj = {}
        obj.prop = 'semanticType'
        obj.order = this.$refs.semanticType.columnConfig.order
        this.sortChange(obj)
        flag = false
      }
      if (
        this.$refs.elementSetCh &&
        this.$refs.elementSetCh.columnConfig &&
        this.$refs.elementSetCh.columnConfig.order != null
      ) {
        let obj = {}
        obj.prop = 'elementSetCh'
        obj.order = this.$refs.elementSetCh.columnConfig.order
        this.sortChange(obj)
        flag = false
      }
      if (flag) {
        this.allShowTable = this.resultTable
        this.showTable = this.allShowTable.slice(
          (this.pageIndex - 1) * this.pageSize,
          this.pageIndex * this.pageSize
        )
        this.total = this.allShowTable.length
        this.pageIndex = 1
      }
    },
    clearContent() {
      this.pageIndex = 1
      this.pageSize = 6
      this.total = 0
      this.showTable = []
      this.allShowTable = []
      this.resultTable = []
      this.filters.termFilter = []
      this.$refs.dataTable.clearFilter()
      this.$refs.dataTable.clearSort()
    },
    onSubmit() {
      let tableName = []
      this.allShowTable.forEach((item) => {
        if (tableName.indexOf(item.tableNameEn) === -1) {
          tableName.push(item.tableNameEn)
        }
      })
      this.$emit('termSetting', tableName)
      this.$emit('closeDialog', 1)
    },
    resetTerms() {
      this.fieldTermConfirmed = []
      this.fieldTerms = []
      this.clearContent()
    },
    rowClick(rowIndex, rowData, column) {
      if (rowIndex) {
        this.$refs.dataTable.toggleRowSelection(rowIndex)
      }
    },
    selectGroupChange(selection) {
      this.selectedRow = selection
    },
    pageChange(pageIndex) {
      this.pageIndex = pageIndex
      this.showTable = this.allShowTable.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
    },
    pageSizeChange(pageSize) {
      this.pageIndex = 1
      this.pageSize = pageSize
      this.showTable = this.allShowTable.slice(
        (this.pageIndex - 1) * this.pageSize,
        this.pageIndex * this.pageSize
      )
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 300 + 'px'
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';

.btn-groups-wrap {
  margin-left: 350px;
  margin-top: 10px;
  text-align: center;
  width: 472px;
  .handle-btn {
    width: 70px;

    &:hover {
      @include transitionBg;
    }
  }
}
.brand {
  img {
    width: 40px;
    margin: 6px 3px;
  }
}
</style>
