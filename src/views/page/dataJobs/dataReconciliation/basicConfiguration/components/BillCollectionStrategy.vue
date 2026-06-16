<template>
  <div class="bill-push-strategy">
    <div class="btn-list">
      <el-button type="primary" size="small" @click="handleClick('add')"
        >新增</el-button
      >
      <el-button type="" size="small" @click="handleClick('enable')"
        >启用</el-button
      >
      <el-button type="" size="small" @click="handleClick('disable')"
        >禁用</el-button
      >
      <el-button type="" size="small" @click="handleClick('del')"
        >删除</el-button
      >
    </div>
    <df-table-main
      v-if="isTableRender"
      v-loading="loading"
      class="mt-10"
      size="small"
      max-height="555px"
      :data="tableData"
      :page-config="pageConfig"
      :columns="tableColumns"
      @pageChange="pageChange"
      @sizeChange="sizeChange"
      @selectionChange="handleSelectionChange"
    >
    </df-table-main>

    <component
      :is="dialogConfig.component"
      :type="dialogConfig.type"
      :visible="dialogVisible"
      :dialog-config="dialogConfig"
      :selection-data="multipleSelection"
      @close="handleCloseDialog"
      @updateValue="handleUpdateValue"
    >
    </component>
  </div>
</template>

<script>
import { DfTableMain } from '@/components/df-table-main'
import ConfimSetting from './ConfimSetting'
import BillCollectionStrategyAdd from './BillCollectionStrategyAdd'
import { BillCollectionStrategyColumns } from './config.js'
import { objClearEmptyData, objectFreeze } from '@/utils/index'
import commonMessage from '@/mixins/common-message'

// 弹窗配置
const DailogSetting = {
  add: {
    title: '新增账单采集策略',
    width: '800px',
    component: 'BillCollectionStrategyAdd',
  },
  enable: {
    title: '启用',
    width: '450px',
    tip: '是否继续本次操作？',
    component: 'ConfimSetting',
  },
  disable: {
    title: '禁用',
    width: '450px',
    tip: '是否继续本次操作？',
    component: 'ConfimSetting',
  },
  del: {
    title: '删除',
    width: '450px',
    tip: '是否继续本次操作？',
    component: 'ConfimSetting',
  },
}

export default {
  name: 'BillCollectionStrategy',
  components: {
    DfTableMain,
    ConfimSetting,
    BillCollectionStrategyAdd,
  },
  props: {
    baseData: {
      type: Array,
      default: () => {
        ;[]
      },
    },
  },
  mixins: [commonMessage],
  watch: {
    baseData: {
      handler(val) {
        this.initData(val)
      },
      deep: true,
    },
  },
  data() {
    return {
      tableData: [],
      dialogVisible: false,
      dialogVisibleTimer: '',
      dialogConfig: {},
      multipleSelection: [],
      pageConfig: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      loading: false, // 加载标志
      tableColumns: objectFreeze(BillCollectionStrategyColumns),
      defaultData: {},
    }
  },
  created() {
    this.initTableColumns()
    this._getData()
  },
  methods: {
    initData(list) {
      if (list && list.length) {
        list.forEach((item) => {
          // 中文判断取值
          if (item.name === '账单采集策略') {
            const thresholdValue = item.thresholdValue
              ? JSON.parse(item.thresholdValue)
              : []
            this.tableData = this.setId(thresholdValue)
            this.defaultData = item
          }
        })
      } else {
        this.tableData = []
      }
    },
    setId(data) {
      data.forEach((item, index) => {
        item._id = 'id_' + index
      })
      return data
    },
    handleClick(type) {
      this.dialogVisible = false
      if (type !== 'add' && !this.multipleSelection.length)
        return this._showEorrMessage('请先选择需要操作的数据', 'warning')
      this.setDialogConfig(type)
      this.setDiaologVisible()
    },
    /**
     * @description 关闭弹窗，重置配置
     */
    handleCloseDialog() {
      this.dialogVisible = false
      this.dialogConfig = {}
    },
    getMultipleSelectionId() {
      //this.multipleSelection.find(item => )
    },
    /**
     * @description 刷新列表
     * @param {Object} data 表单返回的值
     * @param {String} type 弹窗类型
     */
    handleUpdateValue(data, type) {
      this.handleCloseDialog()
      switch (type) {
        case 'add':
          this.tableData.push(data)
          break
        case 'del':
          this.delTableData()
          break
        case 'enable':
        case 'disable':
          this.setEnableOrDisableData(type)
          break
        default:
          break
      }
      this.$emit('updateValue', this.tableData, '账单采集策略')
    },
    getIds() {
      const ids = []
      this.multipleSelection.forEach((item) => {
        ids.push(item._id)
      })
      return ids
    },
    delTableData() {
      const ids = this.getIds()
      ids.forEach((id) => {
        const index = this.tableData.findIndex((item) => id === item._id)
        if (index > -1) this.tableData.splice(index, 1)
      })
    },
    setEnableOrDisableData(type) {
      const ids = this.getIds()
      ids.forEach((id) => {
        this.tableData.forEach((item) => {
          if (item._id === id) item.status = type
        })
      })
    },
    /**
     * @description 设置弹窗的值
     */
    setDiaologVisible() {
      clearTimeout(this.dialogVisibleTimer)
      this.dialogVisibleTimer = setTimeout(() => {
        this.dialogVisible = true
      }, 10)
    },
    /**
     * @description 设置弹窗
     */
    setDialogConfig(type) {
      const item = DailogSetting[type] || {}
      this.dialogConfig = {
        type,
        ...this.dialogConfig,
        ...item,
      }
    },
    /**
     * @description 初始化table表格字段
     */
    initTableColumns() {
      this.isTableRender = true
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    sizeChange(size) {
      this.pageConfig.limit = size
      this._getData()
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    pageChange(page) {
      this.pageConfig.pageNo = page
      this._getData()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    _getData() {},
  },
}
</script>

<style lang="scss" scoped>
.bill-push-strategy {
  .btn-list {
    display: flex;
    justify-content: flex-end;
    padding: 5px 0 10px 0;
  }
}
</style>
