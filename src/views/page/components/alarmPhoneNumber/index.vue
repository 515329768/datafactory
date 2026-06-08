<template>
  <div class="content">
    <div class="cont-menu">
      <div class="manage-btn" size="small">
        <span class="active" @click="addPhoneNumber()">新增</span>
        <span @click="editPhoneNumber()">编辑</span>
        <span @click="deletePhoneNumber()">删除</span>
      </div>
    </div>
    <div class="cont-table">
      <el-table
        ref="phoneNumberTable"
        tooltip-effect="light"
        size="small"
        class="table-detail"
        v-loading="loading"
        :data="phoneNumberData"
        :cell-class-name="SJXCellClass"
        :header-cell-class-name="SJXTitleClass"
        :row-class-name="tableRowClass"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" align="center"> </el-table-column>
        <el-table-column prop="name" align="center" label="人员姓名">
        </el-table-column>
        <el-table-column prop="phoneNumber" align="center" label="手机号码">
        </el-table-column>
        <el-table-column
          prop="billAlarmCheck"
          align="center"
          label="对账异常告警通知"
        >
          <template #default="scope">
            <el-icon><el-icon-check /></el-icon>
            <el-icon><el-icon-close /></el-icon>
          </template>
        </el-table-column>
        <el-table-column
          prop="qualityAlarmCheck"
          align="center"
          label="质量检测异常告警通知"
        >
          <template #default="scope">
            <el-icon><el-icon-check /></el-icon>
            <el-icon><el-icon-close /></el-icon>
          </template>
        </el-table-column>
        <el-table-column
          prop="createTime"
          align="center"
          label="添加日期"
          :formatter="dateFormat"
        >
        </el-table-column>
      </el-table>
      <div style="text-align: right; padding: 10px 0">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pageNum"
          :page-sizes="[5, 10, 20, 30, 50]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalCount"
        >
        </el-pagination>
      </div>
    </div>
    <el-dialog
      class="phoneNumberDialog"
      style="width: 500px; margin: 0px auto"
      :title="title"
      v-model="addDialogVisible"
      v-if="addDialogVisible"
      @close="closeDialog()"
      :close-on-click-modal="false"
      append-to-body
      :modal-append-to-body="true"
    >
      <el-form
        :model="form"
        ref="phoneNumberForm"
        size="small"
        :rules="formRules"
      >
        <el-input type="hidden" id="phoneNumberId" v-model="form.id"></el-input>
        <el-form-item
          label="人员姓名:"
          :label-width="formLabelWidth"
          prop="name"
        >
          <el-input v-model="form.name" style="width: 300px"></el-input>
        </el-form-item>
        <el-form-item
          label="手机号码:"
          :label-width="formLabelWidth"
          prop="phoneNumber"
        >
          <el-input v-model="form.phoneNumber" style="width: 300px"></el-input>
        </el-form-item>
        <el-form-item
          label="告警类型:"
          :label-width="formLabelWidth"
          prop="alarmType"
        >
          <el-checkbox v-model="form.billAlarmCheck"
            >数据对账异常告警</el-checkbox
          >
          <el-checkbox v-model="form.qualityAlarmCheck"
            >质量检测异常告警</el-checkbox
          >
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button
          class="footer-btn-submit"
          type="primary"
          @click="submit('phoneNumberForm')"
          >保 存</el-button
        >
        <el-button class="footer-btn" @click="addDialogVisible = false"
          >取 消</el-button
        >
      </div></template>
    </el-dialog>
    <el-dialog
      class="phoneNumberDialog"
      title="确认删除"
      v-model="deleteDialogVisible"
      :close-on-click-modal="false"
      append-to-body
      :modal-append-to-body="true"
      style="width: 500px; margin: 0px auto"
    >
      <span>确定删除吗？</span>
      <template #footer><span class="dialog-footer">
        <el-button
          class="footer-btn-submit"
          type="primary"
          @click="deletePhoneNumberSubmit"
          >确 定</el-button
        >
        <el-button class="footer-btn" @click="deleteDialogVisible = false"
          >取 消</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { Check as ElIconCheck, Close as ElIconClose } from '@element-plus/icons'
import {
  getAlarmPhoneNumberList,
  saveOrUpdateAlarmPhoneNumber,
  deleteAlarmPhoneNumber,
} from '@/api/billingAlarm'
import { parseTime } from '@/utils/index'
export default {
  components: {
    ElIconCheck,
    ElIconClose,
  },
  name: 'alarmPhoneNumber',
  data() {
    return {
      phoneNumberData: [],
      loading: false,
      pageNum: 1,
      pageSize: 5,
      totalCount: 0,
      multipleSelection: [],
      deleteDialogVisible: false,
      addDialogVisible: false,
      formLabelWidth: '90px',
      title: '',
      form: {
        id: '',
        name: '',
        phoneNumber: '',
        billAlarmCheck: false,
        qualityAlarmCheck: false,
      },
      formRules: {
        phoneNumber: [
          { required: true, message: '请输入手机号码', trigger: 'blur' },
          {
            type: 'number',
            validator: this.checkPhone,
            message: '请输入有效手机号码',
          },
        ],
      },
    }
  },
  mounted() {
    this.getAlarmPhoneNumberList()
  },
  methods: {
    // 列表获取
    getAlarmPhoneNumberList() {
      this.loading = true
      let param = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
      }
      return new Promise((resolve, reject) => {
        getAlarmPhoneNumberList(param)
          .then((response) => {
            this.loading = false
            this.phoneNumberData = response.data.rows
            this.totalCount = response.data.total
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 手机号码格式校验
    checkPhone(rule, value, callback) {
      const reg = /^(86)*1[345789]\d{9}$/
      if (!reg.test(value)) {
        callback(new Error('请输入有效手机号码'))
      } else {
        callback()
      }
    },
    // 新增
    addPhoneNumber() {
      this.addDialogVisible = true
      this.title = '新增'
    },
    // 编辑
    editPhoneNumber() {
      if (this.multipleSelection.length === 1) {
        this.addDialogVisible = true
        this.title = '编辑'
        this.form = { ...this.multipleSelection[0] }
      } else {
        this.$message({
          message: '请选择一条数据进行编辑',
          type: 'error',
        })
        return
      }
    },
    // 保存
    submit(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addDialogVisible = false
          let params = {},
            alarmType = ''
          if (this.form.billAlarmCheck) {
            alarmType += '1,'
          }
          if (this.form.qualityAlarmCheck) {
            alarmType += '2,'
          }
          if (alarmType != '') {
            alarmType = alarmType.substring(0, alarmType.length - 1)
          }
          params.alarmType = alarmType
          params.id = this.form.id
          params.name = this.form.name
          params.phoneNumber = this.form.phoneNumber
          return new Promise((resolve, reject) => {
            saveOrUpdateAlarmPhoneNumber(params)
              .then((response) => {
                this.$message({
                  message: '操作成功',
                  type: 'success',
                })
                this.resetForm()
                this.getAlarmPhoneNumberList()
                resolve(response)
              })
              .catch((error) => {
                reject(error)
              })
          })
        }
      })
    },
    // 删除确认弹框
    deletePhoneNumber() {
      if (this.multipleSelection.length > 0) {
        this.deleteDialogVisible = true
      } else {
        this.$message({
          message: '请选择至少一条数据进行操作',
          type: 'error',
        })
        return
      }
    },
    // 删除
    deletePhoneNumberSubmit() {
      this.deleteDialogVisible = false
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.id).join(',')
      return new Promise((resolve, reject) => {
        deleteAlarmPhoneNumber(ids)
          .then((response) => {
            this.loading = false
            this.$message({
              message: '删除成功',
              type: 'success',
            })
            this.getAlarmPhoneNumberList()
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 关闭弹框
    closeDialog() {
      this.addDialogVisible = false
      this.resetForm()
    },
    // 日期格式化
    dateFormat(row, column, cellValue, index) {
      const date = row[column.property]
      return parseTime(date, '{y}-{m}-{d}')
    },
    // 重置form
    resetForm() {
      this.form = {
        id: '',
        name: '',
        phoneNumber: '',
        billAlarmCheck: false,
        qualityAlarmCheck: false,
      }
    },
    // 获取当前table内容
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 分页调整
    handleSizeChange(val) {
      this.pageSize = val
      this.getAlarmPhoneNumberList()
    },
    // 分页跳转
    handleCurrentChange(val) {
      this.pageNum = val
      this.getAlarmPhoneNumberList()
    },
    //斑马线行样式
    tableRowClass({ row, rowIndex }) {
      if (rowIndex % 2 !== 0) {
        return 'bge7effe'
      } else {
        return ''
      }
    },
    // 表头样式
    SJXTitleClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXTitleClass'
    },
    // 单元格样式
    SJXCellClass({ row, column, rowIndex, columnIndex }) {
      return 'SJXCellClass'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.content {
  height: 100%;
  background-color: #fff;
  box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.2);
  width: 98%;
  margin-top: 10px;
  margin-left: 1%;
  .cont-menu {
    width: 100%;
    display: flex;
    justify-content: space-between;
    .manage-btn {
      height: 30px;
      border-radius: 2px;
      border: solid 1px $mainColor;
      span {
        display: inline-block;
        width: 60px;
        height: 28px;
        text-align: center;
        line-height: 28px;
        color: $mainColor;
        font-size: 14px;
        cursor: pointer;
        @include transitionBorder;
      }
      span:not(:last-child) {
        border-right: solid 1px $mainColor;
      }
      span:hover {
        @include hoverTransitionBg;
      }
    }
  }
  .cont-table {
    height: calc(100% - 70px);
    margin-top: 18px;
    .table-detail {
      border: solid 1px rgba(208, 211, 217, 0.5);
      height: calc(100% - 60px);
      overflow-y: auto;
      max-height: 250px;
      .cell-style {
        display: inline-block;
        max-height: 25px;
        overflow-y: auto;
        overflow-x: hidden;
      }
    }
  }
}
</style>

<style lang="scss">
.phoneNumberDialog .el-dialog {
  min-width: 500px;
}
</style>
