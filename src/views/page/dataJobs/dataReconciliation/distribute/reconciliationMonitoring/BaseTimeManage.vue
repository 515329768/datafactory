<template>
  <div class="basetime-manage">
    <div class="basetime-manage-inner">
      <div class="basetime-manage-form">
        <div class="form-left">
          <el-input
            v-model="form.searchContent"
            class="form-search"
            placeholder="请输入（数据名称、表名）"
            clearable
            size="small"
          ></el-input>
          <el-button
            :class="{ 'ml-10': index === 0 }"
            :key="item.label + index"
            size="small"
            v-for="(item, index) in formButtons"
            @click="searchForm(item.value)"
          >
            {{ item.label }}
          </el-button>
        </div>
        <div class="form-right">
          <el-button
            :class="{ 'ml-10': index === 0 }"
            :key="item.label + index"
            size="small"
            v-for="(item, index) in manageButtons"
            @click="handleBtnsClick(item.value)"
          >
            {{ item.label }}
          </el-button>
        </div>
      </div>
      <table-main
        v-loading="loading"
        class="mt-10"
        size="small"
        :data="tableData"
        :pageConfig="pageConfig"
        :columns="tableColumns"
        :clear-all="clearAll"
        height="calc(100vh - 255px)"
        @sortChange="sortChange"
        @pageChange="pageChange"
        @sizeChange="sizeChange"
        @selectionChange="selectionChange"
        @filterChange="filterChange"
      >
        <template slot="row-settings" slot-scope="scope">
          <el-link
            type="primary"
            :underline="false"
            @click="setBaseTime(scope.row)"
            >设置</el-link
          >
          <el-divider direction="vertical"></el-divider>
          <el-link
            type="primary"
            :underline="false"
            @click="delTaskInfo(scope.row)"
            >删除</el-link
          >

          <!-- <el-divider direction="vertical"></el-divider>
              <el-link type="primary" :underline="false" @click="clearBaseTime(scope.row)">清空</el-link> -->
        </template>
      </table-main>
    </div>
    <base-time-dialog
      :visible.sync="baseLineDialogVisible"
      :current-rows="currentBaseTimes"
      :multiple="settingMultiple"
      @submit="_saveOrUpdateBaseTime"
    ></base-time-dialog>
  </div>
</template>

<script>
import { BaseTimeDialog } from './components'
import { TableMain } from '@/components/TableMain'
import {
  TableColumns,
  FormButtons,
  ManageButtons,
} from './config/basetime-config'
import {
  getPageBaseTime,
  saveOrUpdateBaseTime,
  //deleteOneBaseTime,
  quickMultiBaseTime,
  getAcceptCity,
  deleteTaskInfo,
} from '@/api/distributeAccount'
import { objClearEmptyData, objectFreeze, parseObj } from '@/utils/index'
import errorMessage from './mxins/error-message'
export default {
  name: 'baseTimeManage',
  components: {
    BaseTimeDialog,
    TableMain,
  },
  mixins: [errorMessage],
  data() {
    return {
      form: {
        searchContent: '',
      }, // 接收表单搜索的条件，数据为0时不传
      sort: {}, // 接收表格排序字段,数据为0时传
      filter: {}, // 接收表格筛选条件,数据为0时传
      params: {
        //searchContent: ""
        //pageNum: 1,
        //pageSize: 10,
        // sortFiled: "",
        // sortType: "",
        // isPartition: 0,
        // acceptCity: ""
      },
      pageConfig: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 40],
        total: 0,
      }, // 页脚数据
      tableData: [], // 表格数据
      tableColumns: objectFreeze(TableColumns), // 表格配置数据
      formButtons: objectFreeze(FormButtons), // 表单操作按钮
      manageButtons: objectFreeze(ManageButtons), // 右侧按钮
      baseLineDialogVisible: false, // 基线弹窗
      loading: false, // 加载loading
      multipleSelection: [], // 选中的基线
      currentBaseTimes: [], // 当前设置的基线数据
      settingMultiple: false, // 是否是批量设置
      diffHeight: 265,
      clearAll: true,
    }
  },
  created() {
    this._getAcceptCity()
  },
  methods: {
    /**
     * @description 获取表单的数据
     * @param {String} type 表单值
     */
    searchForm(type) {
      if (type === 'reset') {
        this.form.searchContent = ''
        this.sort = {}
        this.filter = {}
        this.clearAll = true
      }
      this.pageConfig.pageNo = 1
      this._getPageBaseTime()
    },
    /**
     * @description 合并入参
     * @param {Object} data 需合并的对象
     */
    mergeParams() {
      const { limit: pageSize, pageNo: pageNum } = this.pageConfig
      const form = objClearEmptyData(this.form)
      const filter = objClearEmptyData(this.filter, true)
      const mergeData = {
        ...this.sort,
        ...filter,
        ...form,
        pageSize,
        pageNum,
      }
      return mergeData
    },
    /**
     * @description 按钮点击
     * @param {String} type 按钮类型
     */
    handleBtnsClick(type) {
      if (!this.multipleSelection.length) {
        return this.$message.warning('请选择需要处理的基线数据！')
      }
      if (type === 'multiple') {
        this.settingMultiple = true
        this.currentBaseTimes = parseObj(this.multipleSelection)
        this.baseLineDialogVisible = true
      } else {
        const message = '基线设置将被改动，是否继续本操作？'
        const callback = () => {
          const { baseTimes, baseTimeFlag } = this.setMultipleBaseTimes(
            this.multipleSelection
          )
          if (!baseTimeFlag && type === 1)
            return this.$message.warning('有基线时间为空，不能启用！')
          const params = { baseTimes, type }
          this._quickMultiBaseTime(params)
        }
        this.confirmFn(message, callback)
      }
    },
    /**
     * @description 设置基线数据
     */
    setMultipleBaseTimes(rows) {
      const baseTimes = []
      let baseTimeFlag = true
      rows.forEach((row) => {
        baseTimes.push({
          jobId: row.jobId,
          dataNameEn: row.dataNameEn,
          baseTime: row.baseTime,
          baseTimeEnable: row.baseTimeEnable,
        })
        if (!row.baseTime) baseTimeFlag = false
      })

      return {
        baseTimes,
        baseTimeFlag,
      }
    },
    /**
     * @description 设置基线
     */
    setBaseTime(row) {
      this.settingMultiple = false
      this.currentBaseTimes = [row]
      this.baseLineDialogVisible = true
    },
    /**
     * @description 删除记录
     */
    delTaskInfo(row) {
      let id = row.jobId
      const message =
        '该操作将会清空【' +
        row.dataNameZh +
        '】所有历史数据，且无法还原。是否继续?'
      const callback = () => {
        this._deleteTaskInfo({ id: id })
      }
      this.confirmFn(message, callback)
    },
    /**
     * @description 清空基线
     */
    clearBaseTime(row) {
      const message = '基线设置将被清空，是否继续本操作？'
      const callback = () => {
        const { baseTimes } = this.setMultipleBaseTimes([row])
        const params = {
          baseTimes,
          type: 2,
        }
        this._quickMultiBaseTime(params)
      }
      this.confirmFn(message, callback)
    },
    /**
     * @description 确认方法
     */
    confirmFn(message, callback) {
      this.$confirm(message, '温馨提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          callback && callback()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消',
          })
        })
    },
    /**
     * @description 表格序列号选择功能
     * @param {Array} rows 选中的数据
     */
    selectionChange(rows) {
      this.multipleSelection = rows
    },
    /**
     * @description 表格排序，默认checkTime-账单日期
     * @param {Object} sort 表格自定义排序返回的对象，order,prop
     */
    sortChange(sort) {
      if (sort) {
        const sortType = sort.order === 'ascending' ? 'asc' : 'desc'
        const sortFiled = !sort.order ? 'dataNameZh' : sort.prop
        const data = { sortFiled, sortType }
        this.pageConfig.pageNo = 1
        this.sort = data
        this.mergeParams()
        this._getPageBaseTime()
      }
    },
    /**
     * @description 分页改变
     * @param {Object} size
     */
    sizeChange(size) {
      this.pageConfig.limit = size
      this._getPageBaseTime()
    },
    /**
     * @description 过滤字段
     * @param {Object} filters 过滤字段值
     */
    filterChange(filters) {
      if (filters) {
        const key = Object.keys(filters)[0]
        const value =
          filters[key] && filters[key].length ? filters[key].join(',') : ''
        const data = { [key]: value }
        this.filter = {
          ...this.filter,
          ...data,
        }
        this.pageConfig.pageNo = 1
        this.mergeParams()
        this._getPageBaseTime()
      }
    },
    /**
     * @description 分页改变
     * @param {Number} page
     */
    pageChange(page) {
      this.pageConfig.pageNo = page
      this._getPageBaseTime()
    },
    /**
     * @description 获取数据
     */
    _getPageBaseTime() {
      const params = this.mergeParams()
      this.loading = true
      getPageBaseTime(params)
        .then((res) => {
          if (res.status === 0) return this._showEorrMessage(res.message)
          if (res && res.data) {
            const { total, rows } = res.data
            this.tableData = rows
            this.pageConfig.total = total
          }
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {
          this.loading = false
          this.clearAll = false
        })
    },
    /**
     * @description 保存
     */
    _saveOrUpdateBaseTime(params) {
      saveOrUpdateBaseTime(params)
        .then((res) => {
          if (res.status === 1) {
            this.$message({
              message: '基线设置成功',
              type: 'success',
            })
          }

          if (res.status === 0) {
            this._showEorrMessage(res.message)
            return
          }
          this._getPageBaseTime()
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {})
    },
    /**
     * @description 删除对账记录
     */
    _deleteTaskInfo(params) {
      deleteTaskInfo(params)
        .then((res) => {
          if (res.status === 0) return this._showEorrMessage(res.message)
          this._getPageBaseTime()
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {})
    },
    /**
     * @description 更新 //一键禁用0、启用1、清空2
     */
    _quickMultiBaseTime(params) {
      quickMultiBaseTime(params)
        .then((res) => {
          const strObj = {
            0: '一键禁用',
            1: '启用',
            2: '清空',
          }
          const { type } = params

          if (res.status === 0) return this._showEorrMessage(res.message)
          if (res.status === 1) {
            this.$message({
              message: strObj[type] + '成功',
              type: 'success',
            })
          }

          this._getPageBaseTime()
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {})
    },
    /**
     * 获取数据接收方过滤项
     */
    _getAcceptCity() {
      this.loading = true
      getAcceptCity({})
        .then((res) => {
          if (res.status === 0) return this._showEorrMessage(res.message)

          const result = res.data || []
          const filters = result.map((item) => {
            return {
              text: item,
              value: item,
            }
          })
          this.tableColumns.find((item) => {
            if (item.prop === 'acceptCity') {
              item.filters = filters
            }
          })
        })
        .catch((err) => {
          this._showEorrMessage(err.message)
        })
        .finally(() => {
          this._getPageBaseTime()
        })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content';
.basetime-manage {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
    .ml-10 {
      margin-left: 10px;
    }
    .basetime-manage-form {
      display: flex;
      justify-content: space-between;
      .form-search {
        width: 200px;
      }
      .form-right {
        min-width: 350px;
        display: flex;
        justify-content: flex-end;
      }
    }
  }
}
</style>
