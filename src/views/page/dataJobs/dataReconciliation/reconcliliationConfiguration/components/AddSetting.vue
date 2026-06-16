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
        label-width="120px"
        :model="form"
        :rules="rules"
      >
        <df-sub-title class="sub-title" title="数据信息"></df-sub-title>
        <el-col :span="12">
          <el-form-item label="数据资源名称" prop="dataResourceName">
            <el-input
              v-model="form.dataResourceName"
              placeholder="请输入数据资源名称"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            class="data-resource-item"
            label="数据资源标识"
            prop="dataResourceId"
          >
            <el-input
              v-model="form.dataResourceId"
              placeholder="请输入数据资源名称"
            ></el-input>
            <el-tooltip
              class="tooltip-max-width"
              content="数据资源的唯一标识，需要和该数据资源的数据提供方对账单、数据接入方对账单里的“数据资源标识符”保持一致"
              placement="top"
            >
              <el-icon class="ml-5"><el-icon-question /></el-icon>
            </el-tooltip>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="标准数据集编码">
            <el-input
              v-model="form.dataSetCode"
              placeholder="请输入标准数据集编码"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <!--数据来源的值(当DATA_ORG_TYPE = OTHER时此字段为具体的值)-->
          <el-form-item label="数据来源" prop="dataOrgType">
            <el-radio-group
              v-model="form.dataOrgType"
              @change="changeDataOrgType"
            >
              <el-radio :label="typeConfig.JZ">
                技侦数据上报场景
                <el-tooltip
                  class="tooltip-max-width"
                  width="300"
                  content="技侦数据上报场景，对账单编号格式规范为“区划编码_数据资源标识_5位流水号”，对账程序自行从对账单编号解析数据来源。选择本模式，对账配置中显示“数据上报（各地）”"
                  placement="top"
                >
                  <el-icon class="data-org-type-icon"
                    ><el-icon-question
                  /></el-icon>
                </el-tooltip>
              </el-radio>
              <el-radio :label="typeConfig.OTHER">输入数据提供单位</el-radio>
            </el-radio-group>
            <el-form-item
              prop="dataOrgVal"
              v-show="form.dataOrgType === typeConfig.OTHER"
            >
              <el-input
                v-model="form.dataOrgVal"
                placeholder="请输入数据提供单位"
              ></el-input>
            </el-form-item>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <df-sub-title class="sub-title" title="对账策略"></df-sub-title>
        </el-col>
        <el-col :span="12">
          <el-form-item label="对账场景" prop="accType">
            <el-select
              class="full-width"
              v-model="form.accType"
              @change="changeAccType"
              placeholder="请选择"
            >
              <el-option
                v-for="item in options.AccTypeOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="对账方法" prop="accMethod">
            <el-select
              class="full-width"
              v-model="form.accMethod"
              placeholder="请选择"
              :disabled="!form.accType"
              @change="changeAccMethod"
            >
              <el-option
                v-for="item in accMethodOptions"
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
            <el-radio-group
              v-model="form.scheduleType"
              @change="changeScheduleType"
            >
              <el-radio
                :label="item.value"
                :key="index"
                v-for="(item, index) in scheduleTypeOptions"
              >
                {{ item.label }}
              </el-radio>
              <!-- <el-radio :label="typeConfig.INTERVAL" v-if="isJRSDZ && form.accMethod !== typeConfig.PDDZSB">定时</el-radio>
                  <el-radio :label="typeConfig.CRON" v-if="form.accMethod !== typeConfig.PDDZSB">{{scheduleTypeConfig.cronLabel}}</el-radio>
                  <el-radio :label="typeConfig.IMMEDIATE" v-if="!isJRSDZ">一次</el-radio> -->
            </el-radio-group>
            <div v-if="form.scheduleType === typeConfig.CRON && isJRSDZ">
              <span class="unit-span">
                每
                <el-select class="w-70" v-model="taskTrigger.unit">
                  <el-option
                    v-for="item in options.DateOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </span>
              <span
                class="trigger-span"
                prop=""
                v-if="taskTrigger.unit !== typeConfig.DAY"
              >
                第
                <el-input-number
                  class="w-100"
                  type="number"
                  :min="1"
                  :max="cronDayMax"
                  v-model="taskTrigger.cronDay"
                  placeholder="天"
                ></el-input-number>
                天
              </span>
              <span class="trigger-span">
                <el-input-number
                  class="w-100"
                  type="number"
                  :min="0"
                  :max="60"
                  v-model="taskTrigger.cronHour"
                  placeholder="时"
                ></el-input-number>
                时
              </span>
              <span class="trigger-span">
                <el-input-number
                  class="w-100"
                  type="number"
                  :min="0"
                  :max="60"
                  v-model="taskTrigger.cronMinute"
                  placeholder="分"
                ></el-input-number>
                分
              </span>
              <span class="trigger-span">
                <el-input-number
                  class="w-100"
                  type="number"
                  :min="0"
                  :max="60"
                  v-model="taskTrigger.cronSecond"
                  placeholder="秒"
                ></el-input-number>
                秒
              </span>
            </div>
            <div v-if="form.scheduleType === typeConfig.INTERVAL">
              <span class="trigger-span">
                每隔
                <el-input-number
                  class="w-100"
                  type="number"
                  :min="1"
                  :max="60"
                  v-model="taskTrigger.intervalInput"
                  placeholder="每隔"
                ></el-input-number>
                <el-select
                  class="w-100 ml-7"
                  v-model="taskTrigger.intervalType"
                >
                  <el-option
                    v-for="item in options.TimeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
                对账一次
              </span>
            </div>
            <div v-show="form.scheduleType === typeConfig.IMMEDIATE">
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
                  type="daterange"
                  range-separator="-"
                  align="right"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="yyyy-MM-dd"
                >
                </el-date-picker>
              </el-form-item>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="对账内容" prop="accFrom">
            <el-checkbox-group v-model="form.accFrom">
              <el-checkbox
                :disabled="item.disabled"
                :label="item.value"
                :key="item.value"
                v-for="item in options.AccFromOptions"
              >
                {{ item.label }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-col>
      </el-form>
    </div>
  </df-base-dialog>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import { DfSubTitle } from '@/components/df-sub-title'
import {
  saveOrUpdatePolicy,
  getPolicyById,
} from '@/api/dataJob/dataReconciliation'
import { objectFreeze } from '@/utils/index'
import {
  TYPE_CONFIG,
  AccTypeOptions,
  AccMethodOptions,
  AccFromOptions,
  DateOptions,
  TimeOptions,
} from '../config'
import { DfBaseDialog } from '@/components/df-base-dialog'
import commonMessage from '@/mixins/common-message'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'

const OPTIONS = {
  DateOptions,
  TimeOptions,
  AccTypeOptions,
  AccMethodOptions,
  AccFromOptions,
}

const DefaultFormValue = {
  // dataResourceName: '数据资源名称', //数据资源名称
  // dataResourceId: '数据资源标识', //数据资源标识
  // dataSetCode: '标准数据集编码', //标准数据集编码
  // dataOrgType: TYPE_CONFIG.OTHER, //数据来源
  // dataOrgVal: '输入数据提供单位', // 输入数据提供单位
  dataResourceName: '', //数据资源名称
  dataResourceId: '', //数据资源标识
  dataSetCode: '', //标准数据集编码
  dataOrgType: TYPE_CONFIG.OTHER, //数据来源
  dataOrgVal: '', // 输入数据提供单位
  accType: TYPE_CONFIG.JRSDZ, // 对账场景
  accMethod: TYPE_CONFIG.DSDZ, // 对账方法
  scheduleType: TYPE_CONFIG.CRON, // 定时配置
  accFrom: ['recordCount'], // 对账内容
}

export default {
  components: {
    DfSubTitle,
    DfBaseDialog,
    ElIconQuestion,
  },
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
    rowData: {
      type: Object,
      default: () => ({}),
    },
  },
  mixins: [commonMessage],
  computed: {
    // 是否是接入时对账
    isJRSDZ() {
      return this.form.accType === TYPE_CONFIG.JRSDZ
    },
    // 是否定时对账
    isDSDZ() {
      return this.form.accMethod === TYPE_CONFIG.DSDZ
    },
    scheduleTypeConfig() {
      let [scheduleTypeLabel, cronLabel] = ['定时配置', '周期']
      if (!this.isDSDZ) [scheduleTypeLabel, cronLabel] = ['盘点方式', '定期']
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
    accMethodOptions() {
      if (TYPE_CONFIG.JRSDZ !== this.form.accType) {
        return OPTIONS.AccMethodOptions.filter(
          (item) => item.value !== TYPE_CONFIG.DSDZ
        )
      }
      return OPTIONS.AccMethodOptions
    },
    scheduleTypeOptions() {
      // 待优化
      const ds = { label: '定时', value: TYPE_CONFIG.CRON }
      const zq = { label: '周期', value: TYPE_CONFIG.INTERVAL }
      const one = { label: '一次', value: TYPE_CONFIG.IMMEDIATE }
      const { accMethod } = this.form
      switch (accMethod) {
        case TYPE_CONFIG.DSDZ:
          return [ds, zq]
        case TYPE_CONFIG.PDDZDB:
          return [zq, one]
        case TYPE_CONFIG.PDDZSB:
          return [one]
      }
    },
    pickerOptions() {
      return {
        ...getDisabledDate(),
        shortcuts: getShortcuts(),
      }
    },
    cronDayMax() {
      const { unit } = this.taskTrigger
      if (unit === TYPE_CONFIG.MONTH) return 31
      if (unit === TYPE_CONFIG.WEEK) return 7
    },
  },
  watch: {
    visible(val) {
      if (val) this.initData()
    },
  },
  data() {
    const validateDataOrgVal = (rule, value, callback) => {
      if (this.form.dataOrgType === TYPE_CONFIG.OTHER && value === '') {
        callback(new Error('请输入数据提供单位'))
      }
      callback()
    }
    const validatePdsjd = (rule, value, callback) => {
      if (this.form.scheduleType === TYPE_CONFIG.IMMEDIATE && !value) {
        callback(new Error('请输入盘点时间段'))
      }
      callback()
    }
    const validateDay = (rule, value, callback) => {
      if (this.form.scheduleType === TYPE_CONFIG.IMMEDIATE && !value) {
        callback(new Error('请输入盘点时间段'))
      }
      callback()
    }
    return {
      dialogVisible: false,
      form: {
        dataResourceName: '', //数据资源名称
        dataResourceId: '', //数据资源标识
        dataSetCode: '', //标准数据集编码
        dataOrgType: TYPE_CONFIG.OTHER, //数据来源
        dataOrgVal: '', // 输入数据提供单位
        accType: TYPE_CONFIG.JRSDZ, // 对账场景
        accMethod: '', // 对账方法
        scheduleType: TYPE_CONFIG.CRON, // 定时配置
        accFrom: ['recordCount'], // 对账内容
        pdsjd: [], // 盘点时间段
      },
      taskTrigger: {
        cronDay: '',
        cronHour: 0, // 定时的小时的值
        cronMinute: 0, // 定时的分钟的值
        cronMonth: '',
        cronSecond: 0,
        cronWeek: '',
        intervalInput: 1, // 周期的值：多久执行一次
        intervalType: 'hour', // 周期的单位：hour(小时)/minute(分钟)/second(秒)
        scheduleType: '', // 定时配置
        unit: 'day',
      },
      date: [],
      rules: {
        dataResourceName: [
          { required: true, message: '请输入数据资源名称', trigger: 'blur' },
        ],
        dataResourceId: [
          { required: true, message: '请输入数据资源标识', trigger: 'blur' },
        ],
        accType: [
          { required: true, message: '请选择对账场景', trigger: 'change' },
        ],
        accMethod: [
          { required: true, message: '请选择对账方法', trigger: 'change' },
        ],
        scheduleType: [
          { required: true, message: '请选择定时配置', trigger: 'change' },
        ],
        accFrom: [
          { required: true, message: '请选择对账内容', trigger: 'change' },
        ],
        dataOrgType: [
          { required: true, message: '请输入数据来源', trigger: 'change' },
        ],
        dataOrgVal: [{ validator: validateDataOrgVal, trigger: 'blur' }],
        pdsjd: [{ validator: validatePdsjd, trigger: 'blur' }],
      },
      options: objectFreeze(OPTIONS),
      typeConfig: objectFreeze(TYPE_CONFIG),
      catchParams: {},
    }
  },
  methods: {
    /**
     * @description 初始化方法
     */
    initData() {
      this.isAdd ? this.initFormData() : this._getPolicyById()
    },
    initFormData(obj) {
      const { type } = this.dialogConfig
      const data = obj || DefaultFormValue
      if (type === 'edit') {
        if (data.accFrom) data.accFrom = data.accFrom.split(',')
        if (data.pdsjd) data.pdsjd = data.pdsjd.split(',')
        data.scheduleType = data.taskTrigger.scheduleType
        this.taskTrigger = {
          ...this.taskTrigger,
          ...data.taskTrigger,
        }
      }
      Object.keys(this.form).forEach((key) => {
        this.form[key] = data[key]
      })
    },
    /**
     * @description 改变对账场景修改,清空对账方法
     */
    changeAccType(val) {
      switch (val) {
        case TYPE_CONFIG.JRSDZ:
          this.form.accMethod = TYPE_CONFIG.DSDZ
          break
        case TYPE_CONFIG.RKHPDDZ:
        case TYPE_CONFIG.NBDZ:
          this.form.accMethod = TYPE_CONFIG.PDDZDB
          break
      }
      this.changeAccMethod(this.form.accMethod)
    },
    changeAccMethod(val) {
      switch (val) {
        case TYPE_CONFIG.DSDZ:
          this.form.scheduleType = TYPE_CONFIG.CRON
          break
        case TYPE_CONFIG.PDDZDB:
          this.form.scheduleType = TYPE_CONFIG.INTERVAL
          break
        case TYPE_CONFIG.PDDZSB:
          this.form.scheduleType = TYPE_CONFIG.IMMEDIATE
        default:
          break
      }
    },
    /**
     * @description 当数据来源为JZ，清空dataOrgVal的值
     */
    changeDataOrgType(val) {
      if (val === TYPE_CONFIG.JZ) this.form.dataOrgVal = '数据上报'
    },
    /**
     * @description 当数据来源为JZ，清空dataOrgVal的值
     */
    changeScheduleType(val) {
      switch (key) {
        case value:
          break
        default:
          break
      }
      console.log(val, 'changeScheduleType')
    },
    clearSomeData(list, params) {
      list.forEach((key) => {
        params.taskTrigger[key] = ''
        //delete params.taskTrigger[key];
      })
    },
    clearTaskTriggerCronByUnit(params) {
      const { unit } = params.taskTrigger
      switch (unit) {
        case TYPE_CONFIG.DAY:
          params.taskTrigger.cronDay = ''
          params.taskTrigger.cronWeek = ''
          params.taskTrigger.cronMonth = ''
          break
        case TYPE_CONFIG.WEEK:
          params.taskTrigger.cronWeek = ''
          params.taskTrigger.cronMonth = ''
          break
        default:
          break
      }
    },
    getCronKey() {
      return [
        'cronSecond',
        'cronMinute',
        'cronHour',
        'cronDay',
        'cronWeek',
        'cronMonth',
        'unit',
      ]
    },
    getIntervalKey() {
      return ['intervalInput', 'intervalType']
    },
    setTaskTriggerData(params) {
      const { scheduleType } = params
      params.scheduleType = ''
      params.taskTrigger.scheduleType = scheduleType
      switch (scheduleType) {
        case TYPE_CONFIG.CRON:
          this.clearSomeData([...this.getIntervalKey(), 'pdsjd'], params)
          this.clearTaskTriggerCronByUnit(params)
          break
        case TYPE_CONFIG.INTERVAL:
          this.clearSomeData([...this.getCronKey(), 'pdsjd'], params)
          break
        case TYPE_CONFIG.IMMEDIATE:
          this.clearSomeData(
            [...this.getCronKey(), ...this.getIntervalKey()],
            params
          )
          break
        default:
          break
      }
      Object.keys(params.taskTrigger).forEach((key) => {
        params.taskTrigger[key] = params.taskTrigger[key]
          ? String(params.taskTrigger[key])
          : ''
      })
    },
    /**
     * @description 获取参数，校验参数
     */
    getParams() {
      if (this.checkedParams(this.form)) return false
      const params = {
        ...this.catchParams,
        ...this.form,
        taskTrigger: {
          ...this.taskTrigger,
        },
      }
      this.setTaskTriggerData(params)
      // 请选择对账内容
      if (params.accFrom) params.accFrom = params.accFrom.join(',')
      // 盘点时间段
      if (params.pdsjd) params.pdsjd = params.pdsjd.join(',')
      // 新增时添加状态为启用
      if (this.isAdd) params.status = 'enable'
      return params
    },
    /**
     * @description 校验参数
     */
    checkedParams(form) {
      // if (form.dataOrgType === TYPE_CONFIG.OTHER && !form.dataOrgVal) {
      //   this._showMessage('输入数据提供单位', 'warn');
      //   return true;
      // }
      const { taskTrigger } = this
      if (TYPE_CONFIG.CRON === form.scheduleType) {
        if (!taskTrigger.unit) {
          this._showMessage('请选择定时单位', 'error')
          return true
        }
        if (taskTrigger.unit === TYPE_CONFIG.WEEK && taskTrigger.cronDay > 7) {
          this._showMessage('天数不能大于7', 'error')
          return true
        }
        if (
          taskTrigger.unit === TYPE_CONFIG.MONTH &&
          taskTrigger.cronDay > 31
        ) {
          this._showMessage('天数不能大于31', 'error')
          return true
        }
      }
      if (TYPE_CONFIG.INTERVAL === form.scheduleType) {
        if (!taskTrigger.intervalInput) {
          this._showMessage('请输入周期值', 'error')
          return true
        }
        if (!taskTrigger.intervalType) {
          this._showMessage('请选择周期单位', 'error')
          return true
        }
      }

      // if (TYPE_CONFIG.IMMEDIATE === form.scheduleType) {
      //   if (!form.pdsjd || form.pdsjd.length) {
      //     this._showMessage("请输入盘点时间段", "error");
      //     return true;
      //   }
      // }
      // if (form.scheduleType === TYPE_CONFIG.CRON) {
      //   if (Number(taskTrigger.intervalInput) > 60) {
      //     this._showMessage('周期不能大于60', 'error');
      //     return true;
      //   }
      // }
      return false
    },
    /**
     * @description 获取配置数据
     */
    _getPolicyById() {
      const params = {
        policyId: this.rowData.policyId,
      }
      getPolicyById(params)
        .then((res) => {
          if (res.data) {
            this.catchParams = res.data
            this.initFormData(res.data)
          }
        })
        .catch((err) => {
          const message = err && err.message ? err.message : '获取失败！'
          this._showEorrMessage(message)
        })
    },
    /**
     * @description 保存
     */
    _saveOrUpdatePolicy(params) {
      saveOrUpdatePolicy(params)
        .then((res) => {
          this.$emit('updateValue')
          this._showMessage(this.settingConfig.msg)
          console.log(res, 'saveOrUpdatePolicy')
        })
        .catch((err) => {
          const message = err && err.message ? err.message : '保存失败！'
          this._showEorrMessage(message)
        })
    },
    handleClose() {
      this.$emit('close')
    },
    handleSubmit() {
      const params = this.getParams()
      console.log(params, 'params')
      this.$refs['form'].validate((valid) => {
        if (valid) {
          if (params) this._saveOrUpdatePolicy(params)
        } else {
          console.log('error submit!!')
          return false
        }
      })

      //this.$emit('submit');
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
