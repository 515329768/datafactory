<template>
  <div id="commonTable">
    <el-table
      :data="frontPagination ? dataTempList : data"
      :max-height="maxHeight"
      border
      stripe
      tooltip-effect="light"
      　　　　　　
      @selection-change="handleSelectionChange"
      :size="size"
      @row-click="rowClick"
      @filter-change="filterChange"
      @sort-change="sortChangeTable"
    >
      <el-table-column v-if="showSelection" type="selection" align="center" />
      <template v-for="(item, index) in columns">
        <el-table-column
          v-if="item.show != false"
          :key="index"
          :prop="item.prop"
          :label="item.label"
          :align="item.align ? item.align : 'center'"
          :width="item.width"
          :formatter="item.formatter ? item.formatter : formatterValue"
          :filters="item.filters"
          :sortable="item.sortable"
          :filter-method="item.filterMethod"
          :filter-multiple="item.filterMultiple"
          :filter-placement="item.filterPlacement"
          :column-key="item.columnKey"
        >
        </el-table-column>
      </template>
      <slot name="table_oper" />
      <!-- 增加操作列 -->
      <el-table-column v-if="rowEditable || rowDeletable" label="操作">
        <template #default="scope">
          <el-icon class="icon-op" style="color: #409eff; font-size: 16px"
            ><el-icon-edit
          /></el-icon>
          <el-icon class="icon-op" style="color: #409eff; font-size: 16px"
            ><el-icon-delete
          /></el-icon>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="text-align: right; margin: 20px 0"
      :current-page="pager.pageNo"
      :page-size="pager.limit"
      :page-sizes="pager.sizes"
      :total="pager.total"
      layout="total, sizes, prev, pager, next, jumper"
    >
    </el-pagination>
  </div>
</template>

<script>
import { Edit as ElIconEdit, Delete as ElIconDelete } from '@element-plus/icons'
export default {
  components: {
    ElIconEdit,
    ElIconDelete,
  },
  name: 'df-common-table',
  props: {
    columns: {
      type: Array,
      default: [],
    },
    data: {
      type: Array,
      default: [],
    },
    pager: {
      type: Object,
      default: {},
    },
    maxHeight: {
      type: Number,
      default: 2000,
    },
    size: {
      type: String,
      default: 'medium',
    },
    /** 是否显示最后一列的编辑图标 */
    rowEditable: {
      type: Boolean,
      default: true,
    },
    /** 是否显示最后一列的删除图标 */
    rowDeletable: {
      type: Boolean,
      default: true,
    },
    /** 是否显示第一列的复选框 */
    showSelection: {
      type: Boolean,
      default: true,
    },
    /** 是否为前端分页，true为前端分页，false为后端分页 */
    frontPagination: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      dataTempList: [],
    }
  },
  watch: {
    data: {
      handler(newValue, oldValue) {
        this.data = newValue
        this.refreshTable()
      },
      depp: true,
    },
  },
  mounted() {
    //如果是前端分页，则需要将列表都构建完成
    // this.handleFrontPagination();
  },
  methods: {
    refreshTable() {
      this.handleFrontPagination()
    },
    //点击第一列的selection之后触发的事件
    handleSelectionChange(row) {
      this.$emit('handleSelectionChange', row)
    },
    filterChange(filters) {
      this.$emit('filterChange', filters)
    },
    sortChangeTable(data) {
      data.order = data.order == 'descending' ? 'desc' : 'asc'
      this.$emit('sortChangeTable', data)
    },
    //修改每一页的大小时的改变
    handleSizeChange(val) {
      this.pager.limit = val
      this.handleFrontPagination()
      this.$emit('handleSizeChange', val)
    },
    //点击页数后的效果
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.handleFrontPagination()
      this.$emit('handleCurrentChange', val)
    },
    formatterValue(row, column, cellValue) {
      return cellValue
    },
    rowClick(row, event, column) {
      this.$emit('rowClick', row, event, column)
    },
    handleOneRowEdit(row) {
      console.log('row:', row)
    },
    handleOneRowDelete(row) {
      console.log('row:', row)
    },
    handleFrontPagination() {
      if (this.frontPagination) {
        this.dataTempList.splice(0, this.dataTempList.length)
        var startRowNum = (this.pager.pageNo - 1) * this.pager.limit
        var endRowNum = this.pager.pageNo * this.pager.limit
        this.dataTempList = this.data.slice(startRowNum, endRowNum)
      }
    },
  },
}
</script>
