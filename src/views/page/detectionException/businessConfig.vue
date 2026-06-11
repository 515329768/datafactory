<template>
  <div>
    <el-card
      class="box-card cardClass"
      :style="{ height: scrollerHeight }"
      body-style="padding:0px;"
      shadow="never"
    >
      <div class="content-wrap">
        <div class="main-content">
          <div class="cont-menu">
            <div class="btn-group" style="height: 30px">
              <simple-button
                buttonValue="新增"
                buttonType="defaultBut"
                @handleClick="openBusinessQuestionDialog"
              ></simple-button>
              <simple-button
                buttonValue="删除"
                buttonType="deleteBut"
                @beforeDelete="beforeDelete"
                @handleDelete="deleteBusinessQuestion"
              ></simple-button>
            </div>
            <simple-search
              @suggestions="dataNameSuggestions"
              placehodlerContent="请输入业务关键字"
              @search="search"
              @handleEnterKey="search"
            ></simple-search>
          </div>
          <div class="cont-table">
            <el-table
              stripe
              border
              ref="businessQuestionTable"
              :data="onlineDataList"
              tooltip-effect="light"
              size="small"
              :height="tableHeight"
              :highlight-current-row="isHightLight"
              :header-cell-style="{ height: '38px', padding: '0px 0' }"
              :cell-style="{ height: '30px', padding: '3px 0' }"
              v-loading="onlineTableLoading"
              @sort-change="sortChangeTable"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" align="center">
              </el-table-column>
              <el-table-column
                prop="name"
                label="业务问题名称"
                show-overflow-tooltip
                align="center"
                sortable="custom"
              />

              <el-table-column
                prop="relateDataName"
                align="center"
                show-overflow-tooltip
                label="关联数据"
              />

              <el-table-column
                prop="caseSummary"
                align="center"
                show-overflow-tooltip
                label="创建描述"
              />
              <el-table-column
                prop="handleTarget"
                align="center"
                show-overflow-tooltip
                label="解决目标"
              />
              <el-table-column
                fixed="right"
                label="操作"
                width="80"
                align="center"
              >
                <template #default="scope">
                  <el-icon style="font-size: 16px"><el-icon-edit /></el-icon>
                  <el-icon style="margin-left: 10px; font-size: 16px"
                    ><el-icon-delete
                  /></el-icon>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              @size-change="handleOnlineSizeChange"
              @current-change="handleOnlineCurrentChange"
              style="text-align: right; margin: 10px 0"
              :current-page="currentPage"
              :page-size="pageSize"
              :page-sizes="pageSizes"
              :total="totalCount"
              layout="total, sizes,prev, pager, next, jumper"
            ></el-pagination>
          </div>
        </div>
      </div>
      <!--弹出框-->
      <div class="dialog-common">
        <el-dialog
          top="30px"
          :title="title"
          v-model="businessQuestionDialogVisible"
          @close="closeDialog"
          :close-on-click-modal="false"
        >
          <el-form
            :model="businessQuestionForm"
            ref="businessQuestionForm"
            size="small"
            :rules="businessQuestionFormRules"
          >
            <el-form-item
              label="业务问题名"
              :label-width="formLabelWidth"
              prop="name"
            >
              <el-input
                v-model="businessQuestionForm.name"
                placeholder="请输入业务问题名"
                style="width: 510px"
              />
            </el-form-item>
            <el-form-item
              label="关联数据"
              :label-width="formLabelWidth"
              prop="relateDataName"
            >
              <el-input
                v-model="businessQuestionForm.relateDataName"
                placeholder="请输入关联数据"
                style="width: 510px"
              />
            </el-form-item>
            <el-form-item
              label="场景描述"
              :label-width="formLabelWidth"
              prop="caseSummary"
            >
              <el-input
                v-model="businessQuestionForm.caseSummary"
                placeholder="请输入场景描述"
                style="width: 510px"
              />
            </el-form-item>
            <el-form-item
              label="解决目标"
              :label-width="formLabelWidth"
              prop="handleTarget"
            >
              <el-input
                v-model="businessQuestionForm.handleTarget"
                placeholder="请输入解决目标"
                style="width: 510px"
              />
            </el-form-item>
          </el-form>
          <template #footer><div class="dialog-footer">
            <el-button
              class="footer-btn-submit"
              type="primary"
              @click="submit('businessQuestionForm')"
              >保 存</el-button
            >
          </div></template>
        </el-dialog>
      </div>
    </el-card>
  </div>
</template>

<script>
import { Edit as ElIconEdit, Delete as ElIconDelete } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import { ElMessage as Message } from 'element-plus'
import SimpleButton from '@/components/commons/simplebutton'
import {
  exceptionTrackInfoList,
  getTrackInfo,
  saveOrUpdateAudit,
  deleteBusinessQuestion,
  saveOrUpdateBusinessQuestion,
  findBusinessQuestionList,
  suggestionBusinessQuestionName,
} from '../../../api/exceptionTrackProcess'

export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconEdit,
    ElIconDelete,
  },
  name: 'exceptionTrack',
  data() {
    return {
      operateType: 'add',
      title: '新增',
      businessQuestionSelection: [],
      businessQuestionForm: {
        name: '',
        relateDataName: '',
        caseSummary: '',
        handleTarget: '',
      },
      businessQuestionDialogVisible: false,
      onlineTableLoading: false,
      totalCount: 0,
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      trackType: '',
      trackStatus: '',
      dataTrackStatus: '',
      currentInputVal: '',
      sortTableDict: {
        column: '',
        order: '',
      },
      onlineDataList: [],
      statusDialogVisible: false,
      isFixedDialog: true,
      isFixedSwitchValue: '否',
      isHightLight: false,
      statusId: '',
      formLabelWidth: '100px',
      exportForm: {
        fileType: '.xls',
      },
      exportParams: {},
      auditForm: {
        personInfo: '',
        time: '',
        reason: '',
      },
      fixed: false,
      businessQuestionFormRules: {
        name: [
          { required: true, message: '请输入业务问题名称', trigger: 'change' },
        ],
        relateDataName: [
          { required: true, message: '请输入关联数据名称', trigger: 'change' },
        ],
      },
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 40 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 122 + 'px'
    },
  },
  mounted() {
    //this.init();
    this.getBusinessQuestionList()
  },
  methods: {
    handleOneRowDelete(rowData) {
      let _this = this
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          deleteBusinessQuestion({ ids: rowData.id })
            .then((response) => {
              _this.sendMessage(response.message, 'success')
              _this.getBusinessQuestionList()
            })
            .catch(() => {
              _this.loading = false
            })
        })
        .catch(() => {
          _this.sendMessage('删除取消!', 'info')
        })
    },
    handleOneRowEdit(rowData) {
      this.businessQuestionDialogVisible = true
      this.title = '修改'
      this.operateType = 'modify'
      this.businessQuestionForm = rowData
    },
    beforeDelete(callBack) {
      if (this.businessQuestionSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },
    getBusinessQuestionList() {
      var _this = this
      let param = {
        currentPage: _this.currentPage, //当前页
        pageSize: _this.pageSize, //每页的大小
        searchValue: _this.currentInputVal ? _this.currentInputVal : '', //数据名称
        sortName: _this.sortTableDict.column, //排序字段
        sortOrder: _this.sortTableDict.order, //正倒序
      }
      _this.onlineTableLoading = true
      findBusinessQuestionList(param)
        .then((response) => {
          _this.onlineDataList = response.data.list
          _this.totalCount = response.data.total

          _this.onlineTableLoading = false
        })
        .catch(() => {
          _this.onlineTableLoading = false
        })
    },
    closeDialog() {
      this.businessQuestionDialogVisible = false
      this.$refs.businessQuestionForm.resetFields()
      //重新获取列表
      this.getBusinessQuestionList()
      this.title = ''
    },
    handleSelectionChange(val) {
      this.businessQuestionSelection = val
    },
    openBusinessQuestionDialog() {
      //新增数据
      this.businessQuestionDialogVisible = true
      this.title = '新增'
      this.operateType = 'add'
      this.businessQuestionForm = {
        name: '',
        relateDataName: '',
        caseSummary: '',
        handleTarget: '',
      }
    },
    submit(formName) {
      let params = {
          ...this.businessQuestionForm,
          type: this.operateType,
        },
        _this = this
      saveOrUpdateBusinessQuestion(params)
        .then((response) => {
          _this.sendMessage(response.message, 'success')
          _this.closeDialog()
          _this.getBusinessQuestionList()
          _this.loading = false
        })
        .catch((error) => {
          _this.loading = false
        })
    },

    deleteBusinessQuestion() {
      //批量删除数据
      let _this = this
      _this.deleteVis = false
      let ids = _this.businessQuestionSelection.map((item) => item.id).join(',')
      deleteBusinessQuestion({ ids: ids })
        .then((response) => {
          _this.sendMessage(response.message, 'success')
          _this.getBusinessQuestionList()
          _this.loading = false
        })
        .catch(() => {
          _this.loading = false
        })
    },
    async init() {
      this.initDatePicker()
    },
    // 初始化日期
    initDatePicker() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}')
      this.auditForm.time = timeToday
    },
    sortChangeTable(data) {
      console.log(data)
      // 点击的排序的字段
      let column = data.prop
      if (column == 'lastDetectTimeStr') {
        column = 'lastDetectTime'
      }
      let order = data.order
      this.sortTableDict.column = column
      if (order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (order === 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.column = ''
        this.sortTableDict.order = ''
      }
      //重新获取表格中的数据
      //this.getDetectionExceptionInfoList();
      this.getBusinessQuestionList()
    },
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    filterStatus(value, row) {
      return true
    },
    dataNameSuggestions(queryString, cb) {
      let params = {
        currentValue: queryString,
        limit: '100',
      }
      suggestionBusinessQuestionName(params)
        .then((response) => {
          cb(response.data)
        })
        .catch(() => {
          cb([])
        })
    },
    search(value) {
      console.log('searchValue:', value)
      this.currentInputVal = value
      this.currentPage = 1 //当前页
      this.getBusinessQuestionList()
    },
    // 改变页面数量处理
    handleOnlineSizeChange(val) {
      this.pageSize = val
      this.getBusinessQuestionList()
    },
    // 翻页处理
    handleOnlineCurrentChange(val) {
      this.currentPage = val
      this.getBusinessQuestionList()
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
    getDetectionExceptionInfoList() {
      var _this = this
      let param = {
        currentPage: _this.currentPage, //当前页
        pageSize: _this.pageSize, //每页的大小
        trackType: _this.trackType, // 检测类型
        trackStatus: _this.trackStatus, // 治理状态
        auditStatus: _this.dataTrackStatus, //审核状态
        searchValue: _this.currentInputVal ? _this.currentInputVal : '', //数据名称
        sortName: _this.sortTableDict.column, //排序字段
        sortOrder: _this.sortTableDict.order, //正倒序
      }
      _this.onlineTableLoading = true
      exceptionTrackInfoList(param)
        .then((response) => {
          _this.onlineDataList = response.data.list
          _this.totalCount = response.data.total

          _this.onlineTableLoading = false
        })
        .catch((error) => {
          _this.onlineTableLoading = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.content-wrap {
  display: flex;
  flex-direction: row;
  height: 100%;
  /*min-height: 700px;*/
  .main-content {
    width: 100%;
    background-color: #fff;
    .cont-menu {
      width: 100%;
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
      .btn-group {
        border-radius: 2px;
        border: 1px solid $mainColor;
      }
    }
    .exception-btn-and-search {
      margin-bottom: 15px;
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      .btn-group {
        border-radius: 2px;
        border: 1px solid $mainColor;
        .handle-btn {
          display: inline-block;
          width: 70px;
          height: 28px;
          line-height: 28px;
          text-align: center;
          font-size: 14px;
          font-family: 'Microsoft YaHei';
          cursor: pointer;
          &.active {
            border-left: none;
          }
          &:hover {
            @include transitionBg;
          }
        }
      }
    }
    .cont-table {
      .task-table {
        border: 1px solid #d0d3d9;
      }
      .el-icon-delete,
      .el-icon-edit {
        color: $mainColor;
        cursor: pointer;
      }
    }
  }
}
.cardClass {
  margin: 15px 15px;
  border: 0;
  border-radius: 0;
}
</style>
