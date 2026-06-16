<template>
  <df-base-dialog
    :title="dialogConfig.title"
    :width="dialogConfig.width"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
  >
    <div class="add-setting-wrap">
      <el-form
        ref="form"
        size="small"
        label-position="right"
        label-suffix="："
        label-width="100px"
        :model="form"
        :rules="rules"
      >
        <df-sub-title class="sub-title" title="数据信息"></df-sub-title>
        <el-col :span="12">
          <el-form-item label="数据名称" prop="sjzyzwmc">
            <el-input
              v-model="form.sjzyzwmc"
              placeholder="请输入数据名称"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="协议编码" prop="bzsjxjbm">
            <el-input
              v-model="form.bzsjxjbm"
              placeholder="请输入协议编码"
            ></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <df-sub-title class="sub-title" title="对账策略"></df-sub-title>
        </el-col>

        <el-col :span="12">
          <el-form-item label="对账场景" prop="dzcj">
            <el-select
              class="full-width"
              v-model="form.dzcj"
              @change="changeDzcj"
              placeholder="请选择"
            >
              <el-option
                v-for="item in dzcjOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="对账方法" prop="dzffdm">
            <el-select
              class="full-width"
              v-model="form.dzffdm"
              placeholder="请选择"
              @change="changeAccMethod"
            >
              <el-option
                v-for="item in dzffdmOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item
            :label="scheduleTypeConfig.scheduleTypeLabel"
            prop="scheduleType"
          >
            <el-radio-group v-model="form.scheduleType">
              <el-radio
                :label="item.value"
                :key="index"
                v-for="(item, index) in scheduleTypeOptions"
              >
                {{ item.label }}
              </el-radio>
            </el-radio-group>

            <div v-if="form.scheduleType === 1">
              <span class="trigger-span">
                每
                <el-select class="w-100 ml-7" v-model="form.periodType">
                  <el-option
                    v-for="item in TimeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
                对账一次
              </span>
            </div>

            <div v-show="form.scheduleType === 2">
              <el-form-item class="trigger-span" prop="pdsjd">
                盘点时间段：
                <el-date-picker
                  :shortcuts="pickerOptions && pickerOptions.shortcuts"
                  :disabled-date="pickerOptions && pickerOptions.disabledDate"
                  :cell-class-name="
                    pickerOptions && pickerOptions.cellClassName
                  "
                  v-model="form.pdsjd"
                  class="from-date-picker"
                  type="datetimerange"
                  range-separator="-"
                  align="right"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="yyyy-MM-dd HH:mm:ss"
                >
                </el-date-picker>
              </el-form-item>
            </div>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <el-form-item label="启用状态">
            <el-switch
              v-model="form.useState"
              :active-value="1"
              :inactive-value="0"
            >
            </el-switch>
          </el-form-item>
        </el-col>
      </el-form>
    </div>
  </df-base-dialog>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import { saveOrUpdateReconTask, getById } from '@/api/dataBilling'
import { DfBaseDialog } from '@/components/df-base-dialog'
import commonMessage from '@/mixins/common-message'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'

export default {
  name: 'AddSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    taskId: {
      type: String,
      default: '',
    },
  },
  components: {
    DfSubTitle,
    DfBaseDialog,
  },
  mixins: [commonMessage],
  computed: {
    scheduleTypeConfig() {
      const [scheduleTypeLabel, cronLabel] = ['盘点方式', '定期']
      return {
        scheduleTypeLabel,
        cronLabel,
      }
    },
    isAdd() {
      return this.dialogConfig.type === 'add'
    },
    settingConfig() {
      const config = {
        msg: '新增成功！',
      }
      if (!this.isAdd) {
        config.msg = '编辑成功！'
      }
      return config
    },
    pickerOptions() {
      return {
        // ...getDisabledDate(),
        shortcuts: getShortcuts(),
      }
    },
    dzcjOptions() {
      return [
        {
          label: '入库后盘点',
          value: 2,
        },
        {
          label: '分发盘点',
          value: 3,
        },
      ]
    },
    dzffdmOptions() {
      return [
        {
          label: '双边盘点',
          value: 2,
        },
        {
          label: '单边盘点',
          value: 3,
        },
      ]
    },
  },
  watch: {
    visible(val) {
      this.catchParams = {}
      if (val) this.initData()
    },
  },
  data() {
    const validatePdsjd = (rule, value, callback) => {
      if (this.form.scheduleType === 2 && !value) {
        callback(new Error('请输入盘点时间段'))
      }
      callback()
    }
    return {
      scheduleTypeOptions: [
        { label: '周期', value: 1 },
        { label: '时间范围', value: 2 },
      ],
      TimeOptions: [
        {
          label: '日',
          value: 'day',
        },
        {
          label: '周',
          value: 'week',
        },
        {
          label: '月',
          value: 'month',
        },
      ],

      dialogVisible: false,
      form: {
        dzffdm: '',
        dzcj: '',
        useState: 0,
        scheduleType: 1,
        pdsjd: null, // 日期范围
        periodType: 'day',
        sjzyzwmc: '',
        bzsjxjbm: '',
      },
      catchParams: {},
      rules: {
        sjzyzwmc: [
          { required: true, message: '请输入数据名称', trigger: 'blur' },
        ],
        bzsjxjbm: [
          { required: true, message: '请输入协议编码', trigger: 'blur' },
        ],
        dzcj: [
          { required: true, message: '请选择对账场景', trigger: 'change' },
        ],
        dzffdm: [
          { required: true, message: '请选择对账方法', trigger: 'change' },
        ],
        scheduleType: [
          { required: true, message: '请选择定时配置', trigger: 'change' },
        ],
        pdsjd: [{ validator: validatePdsjd, trigger: 'blur' }],
      },
    }
  },
  methods: {
    /**
     * @description 初始化方法
     */
    initData() {
      this.$refs.form && this.$refs.form.clearValidate()
      this.taskId ? this._getByIdFn() : this.initFormData()
    },
    initFormData(data) {
      const {
        bzsjxjbm,
        dzcj,
        dzffdm,
        endTime,
        periodType,
        sjzyzwmc,
        startTime,
        useState,
      } = data || {
        dzffdm: '',
        dzcj: '',
        useState: 0,
        scheduleType: 1,
        pdsjd: null, // 日期范围
        periodType: 'day',
        sjzyzwmc: '',
        bzsjxjbm: '',
      }

      this.form = {
        scheduleType: periodType ? 1 : 2, //  1是周期 2 是时间范围
        bzsjxjbm,
        dzcj,
        dzffdm,
        endTime,
        periodType,
        sjzyzwmc,
        startTime,
        useState,
        pdsjd: startTime && endTime ? [startTime, endTime] : null,
      }
    },
    /**
     * @description 改变对账场景修改,清空对账方法
     */
    changeDzcj(val) {
      if (val === 3) {
        this.form.dzffdm = 3
      }
    },
    changeAccMethod(val) {
      if (val === 2) {
        this.form.dzcj = 2
      }
    },
    /**
     * @description 获取配置数据
     */
    _getByIdFn() {
      const params = {
        id: this.taskId,
      }
      getById(params)
        .then((res) => {
          if (res.data) {
            this.catchParams = res.data
            this.initFormData(res.data)
          }
        })
        .catch((err) => {
          // const message = err && err.message ? err.message : "获取失败！";
          // this._showEorrMessage(message);
        })
    },
    /**
     * @description 保存
     */
    saveOrUpdateReconTaskFn() {
      const { scheduleType, pdsjd, periodType, ...resetParmas } = this.form

      const { createTime, updateTime, ...reset } = this.catchParams

      const parmas = {
        ...reset,
        ...resetParmas,
        startTime:
          scheduleType === 2
            ? pdsjd && pdsjd.length === 2
              ? pdsjd[0]
              : ''
            : '',
        endTime:
          scheduleType === 2
            ? pdsjd && pdsjd.length === 2
              ? pdsjd[1]
              : ''
            : '',
        periodType: scheduleType === 1 ? periodType : '',
        taskId: this.taskId,
      }

      saveOrUpdateReconTask(parmas)
        .then((res) => {
          this.$message.success(this.taskId ? '修改成功' : '新增成功')

          this.$emit('updateValue')
        })
        .catch((err) => {
          // const message = err && err.message ? err.message : "保存失败！";
          // this._showEorrMessage(message);
        })
    },
    handleClose() {
      this.$emit('close')
    },
    handleSubmit() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.saveOrUpdateReconTaskFn()
        } else {
          console.log('error submit!!')
          return false
        }
      })
      this.$emit('submit')
    },
  },
}
</script>

<style lang="scss" scoped>
.add-setting-wrap {
  .sub-title {
    margin: 0 0 10px 5px;
  }
  .trigger-span,
  .ml-7 {
    margin-left: 7px;
  }
  .w-70 {
    width: 70px;
  }
  .w-100 {
    width: 100px;
  }
  :deep(.data-resource-item .el-input){
    width: 90%;
  }
  .ml-5 {
    margin-left: 5px;
  }
}
</style>
