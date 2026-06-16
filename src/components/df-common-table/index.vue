<template>
  <div id="commonTable">
    <el-table
      :data="data"
      :max-height="maxHeight"
      border
      stripe
      tooltip-effect="light"
      　　　　　　@selection-change="handleSelectionChange"
      :size="size"
      @row-click="rowClick"
      @filter-change="filterChange"
    >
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
          :filter-method="item.filterMethod"
          :filter-multiple="item.filterMultiple"
          :filter-placement="item.filterPlacement"
          :column-key="item.columnIndex"
        >
        </el-table-column>
      </template>
      <slot name="table_oper" />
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
export default {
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
  },
  methods: {
    handleSelectionChange(val) {
      this.$emit('handleSelectionChange', val)
    },
    filterChange(filters) {
      this.$emit('filterChange', filters)
    },
    handleSizeChange(val) {
      this.$emit('handleSizeChange', val)
    },
    handleCurrentChange(val) {
      this.$emit('handleCurrentChange', val)
    },
    formatterValue(row, column, cellValue) {
      return cellValue
    },
    rowClick(row, event, column) {
      this.$emit('rowClick', row, event, column)
    },
  },
}
</script>
