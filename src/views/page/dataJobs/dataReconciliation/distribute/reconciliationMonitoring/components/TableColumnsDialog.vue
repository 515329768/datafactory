<template>
  <el-dialog
    class="table-columns-dialog"
    title="列表配置"
    v-model="dialogVisible"
    width="30%"
    @closed="toggleDialog(false)"
  >
    <div class="dialog-content">
      <div class="tip">
        <el-icon class="icon"><el-icon-warning /></el-icon>
        请选择要显示的表格字段，可拖拽调整显示的顺序
      </div>
      <div class="draggable-wrap">
        <draggable v-model="tableColumns">
          <transition-group name="fade">
            <div
              class="draggable-item"
              v-for="element in tableColumns"
              :key="element.prop"
            >
              <el-checkbox
                v-if="element.prop !== 'settings'"
                :checked="element.checked"
                @change="handleChange(element)"
                :disabled="element.required"
                >{{ element.label }}</el-checkbox
              >
            </div>
          </transition-group>
        </draggable>
      </div>
    </div>
    <template #footer><div class="dialog-footer">
      <el-button @click="toggleDialog(false)" size="small">取 消</el-button>
      <el-button type="primary" @click="handleSubmit" size="small"
        >确 定</el-button
      >
    </div></template>
  </el-dialog>
</template>

<script>
import { Warning as ElIconWarning } from '@element-plus/icons'
import draggable from 'vuedraggable'
import { TableColumns } from '../config/index-config'
const TableColumnsKey = 'IssueBillTableColumns'
export default {
  components: {
    draggable,
    ElIconWarning,
  },
  name: 'TableColumnsDialog',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
  },
  watch: {
    visible(val) {
      if (val) this.dialogVisible = true
    },
  },
  data() {
    return {
      dialogVisible: false,
      tableColumns: [],
    }
  },
  created() {
    this.initData()
  },
  methods: {
    /**
     * @description 获取数据
     */
    getData() {
      return window.localStorage.getItem(TableColumnsKey)
    },
    /**
     * @description 设置数据
     */
    setData(data = {}) {
      window.localStorage.setItem(TableColumnsKey, JSON.stringify(data))
    },
    /**
     * @description 初始化表格数据
     */
    initData() {
      const localData = this.getData()

      if (localData) {
        const arr = JSON.parse(localData)

        TableColumns.forEach((item) => {
          item.id = item.prop
          item.checked = !!arr.includes(item.prop)
        })

        this.tableColumns = TableColumns
      } else {
        TableColumns.forEach((item) => {
          item.id = item.prop
          item.checked = true
        })

        const arr = TableColumns.map((item) => item.prop)
        this.setData(arr)

        this.tableColumns = TableColumns
      }
    },
    /**
     * @description 选中和取消tableColumns
     * @param {Object} item checkbox 当前的操作内容
     */
    handleChange(item) {
      item.checked = !item.checked
    },
    /**
     * @description 弹窗显示隐藏,更新外面的visible
     * @param {Boolean} flag true false
     */
    toggleDialog(flag) {
      this.dialogVisible = flag
      this.$emit('update:visible', false)
    },
    /**
     * @description 提交表单
     */
    handleSubmit() {
      this.toggleDialog(false)

      let arr = this.tableColumns
        .filter((item) => item.checked)
        .map((item) => item.prop)
      this.setData(arr)

      this.$emit('change', this.tableColumns)
    },
  },
}
</script>

<style lang="scss" scoped>
.table-columns-dialog {
  :deep(.el-dialog__body){
    padding: 5px 15px;
  }
  .tip {
    color: #333;
    padding: 5px 0;
    .icon {
      color: #00c2de;
    }
  }
  .draggable-item {
    margin: 2px 0;
  }
  :deep(.el-checkbox__input.is-disabled + span.el-checkbox__label){
    color: #00c2de;
    cursor: pointer;
  }
}
</style>
