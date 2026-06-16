<template>
  <div class="table-wrap">
    <el-table
      border
      stripe
      class="table-lined"
      ref="multipleTable"
      tooltip-effect="light"
      :size="size"
      :data="data"
      :height="height"
      :max-height="maxHeight"
      :default-sort="defaultSort"
      @row-click="rowClick"
      @filter-change="filterChange"
      @selection-change="handleSelectionChange"
      @sort-change="sortChange"
    >
      <template v-for="item in columns">
        <el-table-column
          v-if="item.type === 'selection'"
          :key="item.prop"
          :width="item.width || 55"
          align="center"
          type="selection"
        >
        </el-table-column>

        <el-table-column
          v-else-if="item.propMethod"
          align="center"
          :prop="item.prop"
          :key="item.prop + item.label"
          :label="item.label"
          :sortable="item.sortable"
          :filters="item.filters"
          :filter-multiple="item.filterMultiple"
          :width="item.width"
          :min-width="item.width || 150"
          :fixed="item.fixed"
          :column-key="item.columnKey || item.prop"
        >
          <template #default="scope">
            <span
              :class="item.className"
              v-if="item.render"
              v-html="
                item.propMethod(
                  scope.row[item.prop],
                  item.propFilter ? scope.row[item.propFilter] : ''
                ) || '-'
              "
              @click="handleClickRowItem(scope.row, item)"
            ></span>
            <span
              :class="item.className"
              v-else
              @click="handleClickRowItem(scope.row, item)"
              >{{
                item.propMethod(
                  scope.row[item.prop],
                  item.propFilter ? scope.row[item.propFilter] : '',
                  scope.row
                ) || '-'
              }}</span
            >
          </template>
        </el-table-column>
        <!--:filter-method="item.filters ? (value, row) => filterMethod(value, row, item.prop) : null"  || 150-->
        <el-table-column
          v-else
          align="center"
          :prop="item.prop"
          :key="item.label"
          :label="item.label"
          :sortable="item.sortable"
          :filters="item.filters"
          :filter-multiple="item.filterMultiple"
          :width="item.width"
          :min-width="item.width || 150"
          :fixed="item.fixed"
          :column-key="item.columnKey || item.prop"
        >
          <template #default="scope">
            <slot :name="`row-${item.prop}`" :row="scope.row">
              {{ scope.row[item.prop] || '-' }}
            </slot>
          </template>
        </el-table-column>
      </template>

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
    >
    </el-pagination>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
//import resizeMixin from "@/mixins/resize";
export default {
  name: 'df-table-main',
  //mixins: [resizeMixin],
  props: {
    columns: {
      type: Array,
      default: () => [],
    },
    data: {
      type: Array,
      default: () => {
        return []
      },
    },
    pageConfig: {
      type: Object,
      default: () => {},
    },
    height: {
      type: [String, Number],
      default: () => '100%',
    },
    maxHeight: {
      type: [String, Number],
      default: 1000,
    },
    diffHeight: {
      type: Number,
      default: 0,
    },
    size: {
      type: String,
      default: 'medium',
    },
    defaultSort: {
      type: Object,
      default: () => ({}),
    },
    clearSort: {
      type: Boolean,
      default: false,
    },
    clearFilter: {
      type: Boolean,
      default: false,
    },
    clearAll: {
      type: Boolean,
      default: false,
    },
  },
  computed: {},
  data() {
    return {
      emptyImage: getImageUrl('@/assets/image/nodata.png'),
      //height: 100
    }
  },
  watch: {
    clearAll(val) {
      if (val) {
        this.$refs.multipleTable.clearSort()
        this.$refs.multipleTable.clearFilter()
        if (this.$refs.multiplePush) this.$refs.multiplePush.clearSelection()
      }
    },
    clearSort(val) {
      if (val) {
        this.$refs.multipleTable.clearSort()
      }
    },
    clearFilter(val) {
      if (val) {
        this.$refs.multipleTable.clearFilter()
      }
    },
  },
  mounted() {
    //this.__resizeCallback = this.initHeight;
  },
  // created() {
  //   this.initHeight();
  // },
  methods: {
    // initHeight() {
    //   const { offsetHeight } = document.body;
    //   const { diffHeight } = this;
    //   if (diffHeight && offsetHeight - diffHeight > 0) {
    //     this.height = offsetHeight - diffHeight;
    //   } else {
    //     this.height = "100%";
    //   }
    // },
    handleSelectionChange(val) {
      this.$emit('selectionChange', val)
    },
    filterChange(filters, val) {
      this.$emit('filterChange', filters, val)
    },
    handleSizeChange(val) {
      this.$emit('sizeChange', val)
    },
    handleCurrentChange(val) {
      this.$emit('pageChange', val)
    },
    rowClick(row, event, column) {
      this.$emit('rowClick', row, event, column)
    },
    sortChange(val) {
      this.$emit('sortChange', val)
    },
    filterMethod(value, row, prop) {
      return row[prop] === value
    },
    handleClickRowItem(row, column) {
      if (column.rowItemClick) {
        this.$emit('rowItemClick', { row, column })
        typeof column.rowItemClick === 'function' &&
          column.rowItemClick(row, column)
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.table-lined {
  :deep(.orange){
    color: #ff5959 !important;
  }
  :deep(.task-state){
    padding: 5px 0;
    .task-state-p {
      margin: 0;
      padding: 0;
      line-height: 16px;
      display: flex;
      justify-content: center;
      align-items: center;
      .icon-state {
        display: inline-block;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        margin-right: 3px;
      }
      .icon-state-warning {
        background-color: #f3bd7c;
        &.icon-state-acceptor {
          background-color: #da841b;
        }
      }
      .icon-state-success {
        background-color: #caf982;
        &.icon-state-acceptor {
          background-color: #70b603;
        }
      }
      .icon-state-error {
        background-color: #ff5959;
        &.icon-state-acceptor {
          background-color: red;
        }
      }
    }
  }
  :deep(.cell){
    white-space: normal;
    font-size: 14px;
    .row-item-primary {
      color: #00b8d3;
    }
    .row-item-info {
      color: #818590;
    }
    .row-item-warn {
      color: #da841b;
    }
    .row-item-success {
      color: #70b603;
    }
    .row-item-error {
      color: #ff5959;
    }
    .pointer {
      cursor: pointer;
    }
  }
}
</style>
