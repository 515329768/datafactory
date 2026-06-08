<template>
  <div class="cont-wrap">
    <div class="content">
      <div class="search-wrap">
        <el-form
          ref="form"
          :model="form"
          :rules="rules"
          label-width="70px"
          size="small"
        >
          <el-row :gutter="20">
            <el-col :span="6">
              <el-form-item label="协议编码">
                <el-input v-model="form.resourceId" clearable></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="数据名称">
                <el-input v-model="form.dataName" clearable></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-button
                plain
                :icon="ElIconSearch"
                @click="searchEvent"
                :disabled="disabledQuery"
                size="small"
                >查询</el-button
              >
            </el-col>

            <el-col :span="6">
              <div class="justify-end">
                <el-button
                  :icon="ElIconAdd"
                  @click="addNewFn"
                  size="small"
                  type="primary"
                  >新增</el-button
                >
                <el-button @click="removeBatch" plain size="small"
                  >删除</el-button
                >
              </div>
            </el-col>
          </el-row>
        </el-form>
      </div>

      <div>
        <el-table
          border
          class="syn-table"
          ref="accessTable"
          :data="billData"
          tooltip-effect="light"
          size="small"
          stripe
          height="calc(100vh - 240px)"
          @filter-change="filterChangeTable"
          highlight-current-row
          v-loading="loading"
          @sort-change="sortChangeTable"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            :width="55"
            align="center"
            type="selection"
            fixed="left"
          >
          </el-table-column>

          <el-table-column
            prop="sjzyzwmc"
            align="center"
            min-width="180"
            width="180"
            label="数据名称"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            prop="bzsjxjbm"
            align="center"
            min-width="180"
            label="协议编码"
            show-overflow-tooltip
          >
          </el-table-column>
          <el-table-column
            prop="dzcj"
            align="center"
            min-width="100"
            label="对账场景"
            column-key="dzcj"
            :filters="[
              // { text: '接入时', value: 1 },
              { text: '入库后盘点', value: 2 },
              { text: '分发盘点', value: 3 },
            ]"
            :filter-method="() => true"
            :filter-multiple="false"
            filter-placement="bottom-end"
          >
            <template scope="scope">
              <span>{{ scope.row.dzcj ? dzcjObj[scope.row.dzcj] : '' }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="dzffdm"
            align="center"
            min-width="100"
            label="对账方法"
            column-key="dzffdm"
            :filters="[
              // { text: '定时对账', value: 1 },
              { text: '双边盘点', value: 2 },
              { text: '单边盘点', value: 3 },
              // { text: '即时对账', value: 4 },
              // { text: '分发盘点', value: 5 },
            ]"
            :filter-method="() => true"
            :filter-multiple="false"
            filter-placement="bottom-end"
          >
            <template scope="scope">
              <span>{{
                scope.row.dzffdm ? dzdztdmObj[scope.row.dzffdm] : ''
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="useState"
            align="center"
            label="状态"
            show-overflow-tooltip
          >
            <template scope="scope">
              <span>{{ scope.row.useState === 0 ? '停止' : '启用' }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="periodType"
            align="center"
            min-width="280"
            label="时间范围"
            show-overflow-tooltip
          >
            <template scope="scope">
              <span v-if="scope.row.periodType"
                >每{{ periodObj[scope.row.periodType] }}</span
              >
              <span v-else
                >{{ scope.row.startTime }}-{{ scope.row.endTime }}</span
              >
            </template>
          </el-table-column>

          <el-table-column
            prop="createTime"
            align="center"
            min-width="180"
            label="创建时间"
            sortable="custom"
            column-key="createTime"
          >
          </el-table-column>
          <el-table-column
            prop="updateTime"
            align="center"
            min-width="180"
            label="更新时间"
            column-key="updateTime"
          >
          </el-table-column>

          <el-table-column
            prop="operate"
            align="center"
            min-width="130"
            label="操作"
            fixed="right"
          >
            <template #default="scope">
              <el-icon class="cursor-pointer"><el-icon-view /></el-icon>
              <el-icon class="cursor-pointer"><el-icon-edit /></el-icon>
              <el-icon class="cursor-pointer"><el-icon-video-pause /></el-icon>
              <el-icon class="cursor-pointer"><el-icon-video-play /></el-icon>
              <el-icon class="cursor-pointer"><el-icon-delete /></el-icon>
            </template>
          </el-table-column>

          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right; margin: 10px 0 0 0"
          :current-page="pageDetail.pageNo"
          :page-size="pageDetail.limit"
          :page-sizes="pageDetail.sizes"
          :total="pageDetail.total"
          layout="total, sizes,prev, pager, next, jumper"
        >
        </el-pagination>
      </div>
    </div>
    <!-- 对账的详情页面-->
    <el-dialog
      :title="title"
      v-model="dialogFormVisible"
      width="75%"
      class="billModal"
      v-loading="loadingDialog"
    >
      <billModel
        ref="billModel"
        v-on:billModelPreviousPage="billModelPreviousPage"
        v-on:billModelNextPage="billModelNextPage"
      >
      </billModel>
    </el-dialog>

    <AddSetting
      :type="dialogConfig.type"
      :visible="dialogVisible"
      :dialog-config="dialogConfig"
      :task-id="taskId"
      :selection-data="multipleSelection"
      @close="handleCloseDialog"
      @updateValue="handleUpdateList"
    >
    </AddSetting>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  View as ElIconView,
  Edit as ElIconEdit,
  VideoPause as ElIconVideoPause,
  VideoPlay as ElIconVideoPlay,
  Delete as ElIconDelete,
  Search as ElIconSearch,
  Plus as ElIconAdd,
} from '@element-plus/icons'
import {
  getReconTaskPage,
  removeById,
  removeByIds,
  updateReconStatus,
  getReconciliationDetail,
} from '@/api/dataBilling'

import { ElMessage as Message } from 'element-plus'
import billModel from '../components/billModel/index'
import { parseTime } from '@/utils/index'
import AddSetting from './components/AddSetting.vue'

// 弹窗配置
const DailogSetting = {
  add: {
    title: '新增对账任务配置',
    width: '950px',
  },
  edit: {
    title: '编辑对账任务配置',
    width: '950px',
  },
}

export default {
  data() {
    return {
      dialogVisible: false,
      dialogConfig: {},
      taskId: '',
      multipleSelection: [],
      dzcjObj: {
        1: '接入时',
        2: '入库后盘点',
        3: '分发盘点',
      },
      dzdztdmObj: {
        1: '定时对账',
        2: '双边盘点',
        3: '单边盘点',
        4: '即时对账',
        5: '分发盘点',
      },
      periodObj: {
        day: '日',
        week: '周',
        month: '月',
      },
      loadingDialog: false,
      loading: false,
      markDate: [],
      clientFilter: true,
      // 存储详细页面中上一页点击到了那一行数据 从0开始 -1表示没有点击上一页或下一页
      billModelPageNum: -1,
      //  存储已经点击的那一行数据的 账单编号
      billNoClickRow: '',
      title: '数据对账详情',
      dialogFormVisible: false,
      sortOrder: '',
      sort: null,
      //-------------------
      form: {
        billTache: 1,
        dataName: '',
        resourceId: '',
        billStatus: '',
        dzffdm: '',
        dzcj: '',
      },
      billData: [],
      pageDetail: {
        pageNo: 1,
        limit: 20,
        total: 0,
        sizes: [10, 20, 30, 40, 50],
      },
      orderBy: '',
      orderType: '',
      rules: {
        billTache: [
          { required: true, message: '请选择账单环节', trigger: 'change' },
        ],
      },
      ElIconSearch,
      ElIconAdd,
    }
  },
  components: {
    billModel,
    AddSetting,
    ElIconView,
    ElIconEdit,
    ElIconVideoPause,
    ElIconVideoPlay,
    ElIconDelete,
  },
  name: '',
  mounted() {
    this.searchEvent()
  },
  methods: {
    getImageUrl,
    handleCloseDialog() {
      this.dialogVisible = false
      this.dialogConfig = {}
      this.taskId = ''
    },
    handleUpdateList() {
      this.handleCloseDialog()
      this.searchEvent()
    },

    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 新增
    addNewFn() {
      this.currentRowData = null

      const item = DailogSetting['add'] || {}
      this.dialogConfig = {
        type: 'add',
        ...this.dialogConfig,
        ...item,
      }

      this.dialogVisible = true
    },
    handleEdit(row) {
      this.taskId = row.taskId

      const item = DailogSetting['edit'] || {}
      this.dialogConfig = {
        type: 'edit',
        ...this.dialogConfig,
        ...item,
      }
      this.dialogVisible = true
    },
    handleDelete(row) {
      this.$confirm('是否删除当前对账任务配置?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.removeByIdFn(row)
        })
        .catch(() => {})
    },
    removeBatch() {
      if (this.multipleSelection.length === 0) {
        this.$message.info('请先选择对账任务配置')
        return
      }
      this.$confirm('是否批量删除选中的对账任务配置?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.removeByIdsFn()
        })
        .catch(() => {})
    },
    removeByIdsFn() {
      const ids = this.multipleSelection.map((item) => item.taskId)

      removeByIds(ids)
        .then((res) => {
          this.$message.success('批量删除选中的对账任务配置成功')
          this.searchEvent()
        })
        .catch(() => {})
    },

    removeByIdFn(row) {
      removeById(row.taskId)
        .then((res) => {
          this.$message.success('删除当前任务配置成功')
          this.multipleSelection = []
          this.searchEvent()
        })
        .catch(() => {})
    },
    handleEnd(row, index) {
      const { useState } = row

      const str = useState == 1 ? '停用' : '启用'

      this.$confirm(`是否${str}对账任务配置?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.updateReconStatusFn(row, index)
        })
        .catch(() => {})
    },
    updateReconStatusFn(row, index) {
      const { useState, taskId } = row
      const str = useState == 1 ? '停用' : '启用'
      const newUseState = useState === 1 ? 0 : 1
      updateReconStatus({
        idList: [taskId],
        useState: newUseState,
      })
        .then(() => {
          this.$message.success(`${str}该对账任务配置成功`)
          const sItem = this.billData[index]
          this.billData.splice(index, 1, { ...sItem, useState: newUseState })
        })
        .catch()
        .finally()
    },
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order

      this.orderBy = order ? column : ''
      this.orderType =
        order === 'descending' ? 'desc' : order === 'ascending' ? 'asc' : ''

      this.onSearch()
    },
    // 表单选项初始值
    renderHeader(h, obj) {
      return [
        obj.column.label,
        h(
          'el-tooltip',
          {
            props: {
              content: (function () {
                let label = obj.column.label
                if (label == '对账状态') {
                  return '销账状态账单根据系统配置定期删除'
                }
                return label
              })(),
              placement: 'top',
            },
          },
          [
            h('span', {
              class: {
                'el-icon-question': true,
              },
            }),
          ]
        ),
      ]
    },
    searchEvent() {
      this.orderBy = ''
      this.orderType = ''
      this.onSearch()
    },
    // -------------------------------------------------
    // 点击查询按钮之后查询相关数据
    onSearch() {
      this.pageDetail.pageNo = 1
      this.pageDetail.total = 0
      this.getList()
    },
    // 获取账单列表
    getList() {
      // this.sendMessage("开始查询对账任务配置信息", "info");

      let params = {
        pageSize: this.pageDetail.limit,
        pageNum: this.pageDetail.pageNo,
        orderBy: this.orderBy,
        orderType: this.orderType,
        params: {
          // 数据资源编号
          bzsjxjbm: this.form.resourceId,
          sjzyzwmc: this.form.dataName,
          // 表头过滤
          dzffdm: this.form.dzffdm,
          dzcj: this.form.dzcj,
          // 排序
          createTime: '',
        },
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getReconTaskPage(params)
          .then((response) => {
            this.loading = false

            this.billData = response.data.records || []
            this.pageDetail.total = response.data.total
          })
          .catch((error) => {
            reject('对账查询页面接口报错' + error)
            this.initTable()
          })
          .finally(() => {
            this.loading = false
          })
      })
    },
    // 改变页面大小处理
    handleSizeChange(val) {
      this.pageDetail.limit = val
      this.getList()
    },
    // 翻页处理
    handleCurrentChange(val) {
      this.pageDetail.pageNo = val
      this.getList()
    },
    // 单个行点击之后
    rowClick(row) {
      this.billModelPageNum = -1
      let billNo = row.sjjrfDzdbh // 账单编号
      if (billNo === '') {
        this.sendMessage('账单编号不能为空', 'warning')
      } else {
        this.billNoClickRow = row.sjjrfDzdbh
        this.initSendDeatilMessage(row)

        this.dialogFormVisible = true
      }
    },
    // 弹出框点击上一页的效果
    billModelPreviousPage() {
      console.log('上一页')
      let clickBillNo = this.billNoClickRow
      let oneRowNum = -1
      let num = this.billModelPageNum
      // 为-1表示还没有点击过上一页 先获取这个的位置
      if (num === -1) {
        console.log('this.billData: ', this.billData)

        for (let oneRow of this.billData) {
          oneRowNum = oneRowNum + 1
          if (oneRow.sjjrfDzdbh === clickBillNo) {
            num = oneRowNum
            break
          }
        }
      }
      if (num === -1) {
        this.sendMessage('上一页查看报错', 'error')
      } else {
        let pageNum =
          this.pageDetail.total > this.pageDetail.limit
            ? this.pageDetail.limit
            : this.pageDetail.total
        if (num === 0) {
          this.billModelPageNum = pageNum - 1
        } else {
          this.billModelPageNum = num - 1
        }
        let previousData = this.billData[this.billModelPageNum]
        this.initSendDeatilMessage(previousData)
      }
    },
    //弹出框点击下一页的效果
    billModelNextPage() {
      console.log('下一页')
      let oneRowNum = -1
      let num = this.billModelPageNum
      // 为-1表示还没有点击过上一页 先获取这个的位置
      if (num === -1) {
        let clickBillNo = this.billNoClickRow
        for (let oneRow of this.billData) {
          oneRowNum = oneRowNum + 1
          if (oneRow.sjjrfDzdbh === clickBillNo) {
            num = oneRowNum
            break
          }
        }
      }
      if (num === -1) {
        this.sendMessage('下一页查看报错', 'error')
      } else {
        let pageNum =
          this.pageDetail.total > this.pageDetail.limit
            ? this.pageDetail.limit
            : this.pageDetail.total
        if (num === pageNum - 1) {
          this.billModelPageNum = 0
        } else {
          this.billModelPageNum = num + 1
        }
        let previousData = this.billData[this.billModelPageNum]
        this.initSendDeatilMessage(previousData)
      }
    },
    // 在查看详细的时候把公共数据合并成一个方法
    initSendDeatilMessage(row) {
      this.loadingDialog = true
      return new Promise((resolve, reject) => {
        getReconciliationDetail({
          sjjrfDzdbh: row.sjjrfDzdbh,
          dzzdhj: row.dzzdhj,
          dzffdm: row.dzffdm,
        })
          .then((response) => {
            this.loadingDialog = false
            //  获取对账的详细信息 是一个list
            let resultList = response.data
            let providerMap = resultList.providerBill
              ? resultList.providerBill
              : {}
            let acceptorMap = resultList.acceptorBill
              ? resultList.acceptorBill
              : {}

            setTimeout(() => {
              this.$refs.billModel.setDataMessage(acceptorMap, providerMap)
            }, 0)
          })
          .catch((error) => {
            reject('对账详细信息报错' + error)
            this.loadingDialog = false
          })
      })
    },
    initTable() {
      this.billData = []
      this.pageDetail.total = 0
      this.pageDetail.pageNo = 1
      this.pageDetail.limit = 10
    },
    filterStatus() {
      return true
    },
    // 表头的字段筛选
    filterChangeTable(filters) {
      //  字段的 column-index
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = filters[i][0]
      }
      if (val === undefined) {
        val = null
      }

      if (row === 'dzffdm') {
        // this.form.dzcj = "";
        this.form.dzffdm = val
        this.onSearch()
      }
      if (row === 'dzcj') {
        this.form.dzcj = val
        // this.form.dzffdm = "";
        this.onSearch()
      }
    },
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 1000,
        })
      } else if (type === 'warning') {
        return Message({
          message: messageText,
          type: 'warning',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    pickerOptions: function () {
      let _this = this
      return {
        cellClassName: (time) => {
          if (
            _this.markDate &&
            _this.markDate.indexOf(parseTime(time, '{y}-{m}-{d}')) != -1
          ) {
            return 'marked'
          }
        },
      }
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据对账'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-wrap {
  display: flex;
  flex: 1;
  height: calc(100% - 15px);
  .content {
    overflow-y: auto;
    background: #fff;
    height: 100%;
    width: 100%;
    padding: 15px 15px 0px 15px;
    box-sizing: border-box;
  }
}
.downArrow {
  background-color: #fff;
  border-radius: 20px;
  cursor: pointer;
  box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.12);
  z-index: 5;
  transform: rotate(180deg);
  position: absolute;
  width: 25px;
  height: 25px;
  margin-top: 3px;
  transition: 0.3s;
  position: fixed;
  right: 20px;
  top: 100px;
  &.active {
    transform: rotate(0deg);
    transition: 0.3s;
  }
  :hover {
    cursor: pointer;
  }
  i {
    text-align: center;
    color: $mainColor;
    line-height: 20px;
    font-size: 25px;
  }
}

.cursor-pointer + .cursor-pointer {
  margin-left: 10px;
}

.cursor-pointer {
  cursor: pointer !important;
}

.justify-end {
  display: flex;
  justify-content: flex-end;
}
</style>

<style>
.billModal .el-dialog {
  margin: 60px auto !important;
  max-width: calc(100% - 60px);
}
.marked {
  background: url(@/assets/image/tableOrganizationIndex/多边形3拷贝5.png)
    no-repeat right top;
  background-size: 30%;
}
</style>
