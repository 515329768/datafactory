<template>
  <!-- 业务合理性组件 -->
  <div style="margin-top: 5px; margin-right: 20px">
    <div>
      <el-table
        ref="businessConfigTable"
        size="small"
        v-loading="loadingavai"
        tooltip-effect="light"
        :data="businessConfigList"
        border
        :row-class-name="tableRowClass"
        :height="tableHeight"
        :header-cell-style="{ height: '20px', padding: '7px 0' }"
        :cell-style="{ height: '30px', padding: '3px 0' }"
        class="resize-table table-detail"
      >
        <el-table-column align="center" prop="memo" label="业务问题描述" />
        <el-table-column
          align="center"
          :show-overflow-tooltip="true"
          prop="sqlCondition"
          label="检测SQL语句"
        />
        <el-table-column align="center" prop="alarmSet" label="异常告警设置" />

        <el-table-column align="center" prop="operate" label="操作">
          <template #default="scope">
            <el-icon class="icon-op"><el-icon-edit /></el-icon>
            <el-icon class="icon-op"><el-icon-delete /></el-icon>
          </template>
        </el-table-column>
      </el-table>

      <div
        class="addButton"
        align="center"
        @click="addBusinessConfigDialog"
        @mouseover="addTopic = true"
        @mouseout="addTopic = false"
      >
        <el-icon><el-icon-plus /></el-icon>
      </div>
    </div>

    <!-- 弹出框:外表关联设置 -->
    <el-dialog
      :title="dialogTitle"
      @close="cancelBusinessConfigFormSubmit('businessConfigForm')"
      v-model="businessConfigVisible"
      :close-on-click-modal="false"
      style="width: 700px; margin: 0px auto"
    >
      <el-form
        :model="businessConfigForm"
        ref="businessConfigForm"
        :rules="rules"
        size="small"
      >
        <el-form-item
          label="业务问题描述"
          :label-width="formLabelWidth"
          prop="memo"
        >
          <el-input
            placeholder="不超过50个字符"
            v-model="businessConfigForm.memo"
            style="width: 250px"
            size="small"
          />
        </el-form-item>
        <el-form-item :label-width="formLabelWidth" prop="alarmSet">
          <template #label><span style="font-size: 14px; color: #606266">
            <el-checkbox
              v-model="businessConfigForm.alarmCheck"
              name="alarmCheck"
              style="font-size: 14px; color: #606266"
              >问题记录数据</el-checkbox
            >
          </span></template>
          <el-input
            v-model="businessConfigForm.alarmSet"
            style="width: 100px; margin-right: 10px"
            size="small"
          />
          <span style="font-size: 14px; color: #606266">条，进行告警提醒</span>
        </el-form-item>

        <el-form-item
          label="执行SQL"
          :label-width="formLabelWidth"
          prop="sqlCondition"
        >
          <el-input
            type="textarea"
            v-model="businessConfigForm.sqlCondition"
            :rows="4"
          />
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button
          class="footer-btn-submit"
          type="primary"
          @click="submitBusinessConfigForm('businessConfigForm')"
          >添 加</el-button
        >
        <el-button
          class="footer-btn"
          @click="cancelBusinessConfigFormSubmit('businessConfigForm')"
          >取 消</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  Edit as ElIconEdit,
  Delete as ElIconDelete,
  Plus as ElIconPlus,
} from '@element-plus/icons'
import simpleButton from '@/components/df-commons/df-button'
import simpleTooltip from '@/components/df-commons/df-tooltip'
import {
  addBusinessConfig,
  getBusinessConfig,
  deleteBusinessConfig,
} from '@/api/config'
export default {
  components: {
    'simple-button': simpleButton,
    'simple-tooltip': simpleTooltip,
    ElIconEdit,
    ElIconDelete,
    ElIconPlus,
  },
  name: 'completelyConfig',
  props: {
    tableInfo: {
      type: Object,
      default: () => {
        return {
          tableNameEn: '',
          operateType: '',
        }
      },
      required: true,
    },
    taskID: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      businessConfigVisible: false,
      addTopic: false,
      currentTableInfo: this.tableInfo,
      dialogTitle: '业务合理性设置',

      businessConfigList: [],
      formLabelWidth: '150px',
      loadingavai: false,
      currentTableName: '',

      rules: {
        memo: [{ required: true, message: '业务问题描述不能为空!' }],
        sqlCondition: [{ required: true, message: '执行sql语句不能为空!' }],
        id: [{ required: false, message: 'id' }],
        alarmSet: [{ required: false, message: '告警设置' }],
        alarmCheck: [{ required: false, message: '告警设置' }],
      },
      businessConfigForm: {
        taskID: '',
        id: '',
        memo: '',
        sqlCondition: '',
        alarmSet: '0',
        alarmCheck: false,
      },
    }
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 470
    },
  },
  mounted() {},
  methods: {
    submitBusinessConfigForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (!valid) {
          this.$message.error('表单验证不通过,请检查必填项!!')
          return false
        }
        let _this = this
        this.businessConfigForm.taskID = this.taskID
        this.businessConfigForm.tableNameEN = this.currentTableInfo.tableNameEN
        this.businessConfigForm.alarmSet = !this.businessConfigForm.alarmCheck
          ? '0'
          : this.businessConfigForm.alarmSet

        return new Promise(() => {
          addBusinessConfig(this.businessConfigForm).then(() => {
            _this.$message.success('添加成功！')
            _this.initBusinessConfig()
            _this.cancelBusinessConfigFormSubmit(formName)
            return
          })
        })
      })
    },
    handleBusinessConfigEdit(row) {
      this.dialogTitle = '业务合理性设置'
      this.businessConfigVisible = true
      this.businessConfigForm = row
    },
    initBusinessConfig() {
      let params = {
          taskID: this.taskID,
          tableNameEN: this.currentTableInfo.tableNameEN,
        },
        _this = this
      return new Promise(() => {
        getBusinessConfig(params).then((response) => {
          _this.businessConfigList = response.data
        })
      })
    },
    cancelBusinessConfigFormSubmit() {
      this.$refs.businessConfigForm.resetFields()
      this.businessConfigVisible = false
      this.initBusinessConfig()
    },
    addBusinessConfigDialog() {
      if (!this.currentTableInfo.tableNameEN) {
        this.$message.warning('请先选择表')
        return
      }
      this.businessConfigVisible = true
      this.dialogTitle = '新增业务合理性'
    },
    handleBusinessConfigDelete(row) {
      let params = {
          id: row.id,
        },
        _this = this
      return new Promise(() => {
        deleteBusinessConfig(params).then(() => {
          //删除成功
          _this.initBusinessConfig() //重新加载列表
        })
      })
    },
    backFill(result) {
      this.taskID = result.taskID
      this.forceUpdate(result)
    },
    getParam(form) {
      let ids = [],
        idsStr
      this.businessConfigList.forEach((e) => {
        ids.push(e.id)
      })
      idsStr = ids.join(',')
      form.businessConfigIds = idsStr
    },
    forceUpdate(tableInfo) {
      //当主页面的数据发生变化时，需要进行页面的刷新
      this.currentTableInfo = tableInfo
      this.$forceUpdate()
      this.initBusinessConfig()
    },
    clear() {
      //清空各个内容
      this.businessConfigList = []
    },
    tableRowClass({ rowIndex }) {
      //斑马线--行样式
      if (rowIndex % 2 !== 0) {
        return 'bge7effe'
      } else {
        return ''
      }
    },
    SJXTitleClass() {
      //数据项检测表头样式
      return 'SJXTitleClass'
    },
    SJXCellClass() {
      //数据项检测--单元格样式
      return 'SJXCellClass'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.addButton {
  width: 100%;
  background: rgba(64, 158, 255, 0.11);
  padding-right: 0px;
  color: $mainColor;
}
</style>
