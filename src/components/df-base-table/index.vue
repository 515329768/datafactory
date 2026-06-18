<template>
  <div id="baseTable">
    <el-table
      class="table-lined"
      ref="baseTable"
      :data="frontPagination ? dataTempList : data"
      :max-height="maxHeight"
      border
      v-loading="loading"
      :height="height"
      tooltip-effect="light"
      @selection-change="handleSelectionChange"
      :size="size"
      @row-click="rowClick"
      @cell-click="cellClick"
      @filter-change="filterChange"
      @sort-change="sortChangeTable"
      @select="select"
      @row-dblclick="rowdbClick"
      @header-dragend="headerDragend"
    >
      <el-table-column
        v-if="showSelection"
        type="selection"
        align="center"
        width="55"
      />
      <el-table-column
        v-if="isIndex"
        :label="indexLabel"
        align="center"
        width="70"
      >
        <template #default="scope">
          <span>{{ (pager.pageNo - 1) * pager.limit + scope.$index + 1 }}</span>
        </template>
      </el-table-column>
      <template v-for="(item, index) in columns">
        <slot v-if="item.slot" :name="item.slot"></slot>

        <el-table-column
          v-else-if="item.show != false"
          :key="index"
          :prop="item.prop"
          :label="item.label"
          :align="item.align ? item.align : 'left'"
          :width="item.width"
          :min-width="item.minWidth"
          :formatter="item.formatter ? item.formatter : formatterValue"
          :sortable="item.sortable"
          :filters="item.filters"
          :filter-method="item.filterMethod"
          :filter-multiple="item.filterMultiple"
          :filter-placement="item.filterPlacement"
          :column-key="item.columnKey"
          :fixed="item.fixed ? item.fixed : false"
          show-overflow-tooltip
        >
          <template #header="{ column }">
            <span v-if="item.type == 'checkbox'">
              <el-checkbox
                v-model="item.selectAll"
                @change="selectAllChange(column, item.selectAll)"
              />
              {{ item.label }}
            </span>
            <div v-else-if="item.chLabel">
              <el-tooltip effect="light" :content="item.chLabel">
                <div>{{ item.label }}</div>
              </el-tooltip>
            </div>
            <span v-else>{{ item.label }}</span>
          </template>

          <template #default="scope">
            <slot v-if="item.slot"></slot>

            <template v-else> </template>
            <!-- 下拉菜单 -->
            <el-select
              v-if="item.type == 'select'"
              size="mini"
              @change="selectChange(scope.row)"
              v-model="scope.row[item.prop]"
              placeholder="请选择"
            >
              <el-option
                v-for="subItem in item.selectOptions"
                :key="subItem.value"
                :label="subItem.label"
                :value="subItem.value"
              >
              </el-option>
            </el-select>
            <!-- 输入框 -->
            <el-input
              v-else-if="item.type == 'input'"
              size="mini"
              placeholder="请输入内容"
              @change="editInput(scope.row)"
              v-model="scope.row[item.prop]"
            >
            </el-input>
            <!-- 复选框 -->
            <div v-else-if="item.type == 'checkbox'">
              <el-checkbox v-model="scope.row[item.prop]"></el-checkbox>
            </div>
            <!--图标列-->
            <div v-else-if="item.type == 'icon'">
              <i :class="item.iconClass && item.iconClass(scope.row)"></i>
            </div>
            <!--可点击-->
            <div v-else-if="item.type == 'click'">
              <div
                v-if="
                  item.templet != undefined &&
                  typeof item.templet == 'function' &&
                  !item.templet(scope.row)
                "
              >
                {{
                  (item.formatter && item.formatter(scope.row)) ||
                  scope.row[item.prop]
                }}
              </div>
              <!--传入模板方法，方法返回false时显示灰色-->
              <div
                v-else-if="
                  item.templet != undefined &&
                  typeof item.templet == 'function' &&
                  item.templet(scope.row)
                "
                :class="{ 'click-text': !item.disabled }"
                @click="textClickHandle(item, scope.row, item.prop)"
              >
                {{
                  (item.formatter && item.formatter(scope.row)) ||
                  scope.row[item.prop]
                }}
              </div>
              <!--传入模板方法，方法返回true时，可点击-->
              <div
                v-else
                :class="{ 'click-text': !item.disabled }"
                @click="textClickHandle(item, scope.row, item.prop)"
              >
                {{
                  (item.formatter && item.formatter(scope.row)) ||
                  scope.row[item.prop]
                }}
              </div>
            </div>

            <!-- 默认 -->
            <span
              v-if="!item.type"
              :style="item.style && item.style(scope.row)"
              >{{
                (item.formatter && item.formatter(scope.row)) ||
                scope.row[item.prop]
              }}</span
            >
          </template>
        </el-table-column>
      </template>

      <slot name="table_oper" />

      <!-- 增加操作列 -->
      <el-table-column
        v-if="rowEditable || rowViewable || rowDeletable"
        label="操作"
        align="center"
        :width="rowEditable && rowViewable && rowDeletable ? '100' : '70'"
      >
        <template #default="scope">
          <el-icon :class="{ 'cursor-not-allow': disabledEdit }" v-if="rowEditable"
            :disabled="disabledEdit"
            @click="handleOneRowEdit(scope.row)"
            title="编辑"><Edit /></el-icon>

          <el-icon :class="{ 'cursor-not-allow': disabledQuery }" v-if="rowViewable"
            :disabled="disabledQuery"
            @click="handleOneRowView(scope.row)"
            title="查看"><View /></el-icon>

          <el-icon :class="{ 'cursor-not-allow': disabledDel }" v-if="rowDeletable"
            :disabled="disabledDel"
            @click="handleOneRowDelete(scope.row)"
            title="删除"><Delete /></el-icon>
        </template>
      </el-table-column>
      <slot name="special_oper" />
      <!-- 暂无数据 -->
      <template #empty>
        <el-empty
          :image-size="300"
          :image="getImageUrl('@/assets/image/nodata.png')"
        ></el-empty>
      </template>
    </el-table>
    <div v-if="allSelectionHand" class="base-table-checkbox">
      <span style="padding-right: 20px"
        >已选择{{ multipleSelectionLength }}条数据</span
      >
      <el-checkbox
        v-model="checkAll"
        :indeterminate="isIndeterminate"
        @change="handleCheckAllChange"
        >全选</el-checkbox
      >
    </div>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      class="page-right"
      :current-page="pager.pageNo"
      :page-size="pager.limit"
      :page-sizes="pager.sizes"
      :total="pager.total"
      :pager-count="pager.pagerCount"
      layout="total, sizes, prev, pager, next, jumper"
      v-if="showPage"
    >
    </el-pagination>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
export default {
  name: 'df-base-table',
  emits: [
    'handleSelectionChange',
    'filterChange',
    'sortChangeTable',
    'handleSizeChange',
    'handleCurrentChange',
    'rowClick',
    'rowdbClick',
    'cellClick',
    'selectChange',
    'select',
    'handleCheckAllChange',
    'textClickHandle',
    'handleOneRowEdit',
    'handleOneRowView',
    'handleOneRowDelete',
  ],
  props: {
    showPage: {
      type: Boolean,
      default: true,
      require: false,
    },
    disabledDel: {
      type: Boolean,
      default: false,
      require: false,
    },
    disabledQuery: {
      type: Boolean,
      default: false,
      require: false,
    },
    disabledEdit: {
      type: Boolean,
      default: false,
      require: false,
    },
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
      default: {
        pagerCount: 7,
      },
    },
    maxHeight: {
      type: Number,
      default: 2000,
    },
    headerStyle: {
      type: Object,
      default: () => {
        return { height: '40px', padding: '0px 0' }
      },
    },
    height: {
      type: [String, Number],
    },
    size: {
      type: String,
      default: 'small',
    },
    /** 是否显示最后一列的编辑图标 */
    rowEditable: {
      type: Boolean,
      default: false,
    },
    /** 是否显示最后一列的查看图标 */
    rowViewable: {
      type: Boolean,
      default: false,
    },
    /** 是否显示最后一列的删除图标 */
    rowDeletable: {
      type: Boolean,
      default: false,
    },
    /** 是否显示第一列的复选框 */
    showSelection: {
      type: Boolean,
      default: false,
    },
    /** 是否为前端分页，true为前端分页，false为后端分页 */
    frontPagination: {
      type: Boolean,
      default: false,
    },
    loading: {
      // 加载等待
      type: Boolean,
      default: false,
    },
    // 是否显示表格索引
    isIndex: {
      type: Boolean,
      default: false,
    },
    indexLabel: {
      type: String,
      default: '序号',
    },
    /** 是否显示全选 */
    allSelectionHand: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      multipleSelectionLength: 0,
      dataTempList: [],
      checkAll: false,
      isIndeterminate: false,
    }
  },
  mounted() {
    //如果是前端分页，则需要将列表都构建完成
    this.handleFrontPagination()
  },
  methods: {
    getImageUrl,
    headerDragend() {
      if (this.$refs.baseTable && this.$refs.baseTable.doLayout) {
        this.$nextTick(() => {
          this.$refs.baseTable.doLayout()
        })
      }
    },
    //点击第一列的selection之后触发的事件
    handleSelectionChange(row) {
      if (this.allSelectionHand) {
        this.multipleSelectionLength = row.length
        if (row.length >= this.pager.total) {
          this.checkAll = true
          this.isIndeterminate = false
        } else {
          if (row.length == 0) {
            this.isIndeterminate = false
          } else {
            this.isIndeterminate = true
          }
          this.checkAll = false
        }
      }
      this.$emit('handleSelectionChange', row)
    },
    filterChange(filters) {
      this.$emit('filterChange', filters)
      this.handleFrontPagination()
    },
    sortChangeTable(data) {
      data.order = data.order == 'descending' ? 'desc' : 'asc'
      this.$emit('sortChangeTable', data)
      this.handleFrontPagination()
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
    rowdbClick(row, event, column) {
      this.$emit('rowdbClick', row, event, column)
    },
    cellClick(row, column, cell, event) {
      this.$emit('cellClick', row, column, cell, event)
    },
    //表格内select改变触发
    selectChange(row) {
      this.$emit('selectChange', row)
    },
    select(selection, row) {
      this.$emit('select', selection, row)
    },
    handleCheckAllChange(val) {
      this.isIndeterminate = false
      if (val) {
        this.multipleSelectionLength = this.pager.total
        this.data.forEach((row) => {
          this.$refs.baseTable.toggleRowSelection(row, true)
        })
      } else {
        this.multipleSelectionLength = 0
        this.$refs.baseTable.clearSelection()
      }
      this.$emit('handleCheckAllChange', val)
    },
    // 表格内复选框的全选
    selectAllChange(column, selectAll) {
      this.data.forEach((e) => {
        e[column.property] = selectAll
      })
    },
    // 表格内可点击的文字
    textClickHandle(column, row, prop) {
      if (column.disabled) {
        return
      }
      this.$emit('textClickHandle', column, row, prop)
    },
    handleOneRowEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.$emit('handleOneRowEdit', row)
    },
    handleOneRowView(row) {
      if (this.disabledQuery) {
        return
      }
      this.$emit('handleOneRowView', row)
    },
    handleOneRowDelete(row) {
      if (this.disabledDel) {
        return
      }
      this.$emit('handleOneRowDelete', row)
    },
    handleFrontPagination() {
      if (this.frontPagination) {
        this.dataTempList.splice(0, this.dataTempList.length)
        var startRowNum = (this.pager.pageNo - 1) * this.pager.limit
        var endRowNum = this.pager.pageNo * this.pager.limit
        this.dataTempList = this.data.slice(startRowNum, endRowNum)
      }
    },
    clearAllCondition() {
      this.$refs.baseTable.clearFilter()
      this.$refs.baseTable.clearSort()
      this.$refs.baseTable.clearSelection()
    },
    setToggleRowSelection(row, status) {
      this.$refs.baseTable.toggleRowSelection(row, status)
    },
    /**
     * 清空选中的数据
     */
    _clearSelection() {
      this.$refs.baseTable.clearSelection()
    },
  },
  watch: {
    data: {
      handler(newValue, oldValue) {
        this.handleFrontPagination()
      },
      deep: true,
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.el-icon-edit,
.el-icon-view,
.el-icon-delete {
  font-size: 14px;
  // cursor: pointer;
  padding: 0 2px;
  vertical-align: middle;
  // &:hover {
  //   color: $mainColor;
  // }
}

.click-text {
  color: $mainColor;
  cursor: pointer;
}
</style>

<style lang="scss">
#baseTable {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;

  .el-table {
    flex: 1;
    min-height: 0;
  }
}
.base-table-checkbox {
  margin: 15px 0;
  float: left;
  color: #606266;
  font-size: 12px;
  .el-checkbox__label {
    font-size: 12px;
    padding-left: 5px;
  }
}
</style>
