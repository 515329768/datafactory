<template>
  <div class="push-setting-wrap">
    <el-form
      ref="form"
      size="small"
      label-position="right"
      label-suffix="："
      label-width="100px"
      :model="form"
      :rules="rules"
    >
      <!-- <df-sub-title class="sub-title" title="对账告警策略"></df-sub-title> -->
      <el-col :span="24">
        <el-form-item label="告警级别" prop="alarmLevel">
          <el-select
            class="w-140"
            v-model="form.alarmLevel"
            placeholder="请选择"
            @change="changeData"
          >
            <el-option
              :label="item.label"
              :value="item.value"
              :key="index"
              v-for="(item, index) in options.AlarmLevelOptions"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="">
          <div>请选择需要的告警策略</div>
        </el-form-item>
      </el-col>

      <el-col :span="24" style="margin-top: -10px">
        <el-form-item label="">
          <label class="pointer">
            <el-checkbox
              v-model="form.accDefeat"
              @change="changeData"
            ></el-checkbox>
            对账结果：
          </label>
          对账失败
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="">
          <label class="pointer">
            <el-checkbox
              v-model="form.recordCountChecked"
              @change="handleChangeRecordCountChecked"
            ></el-checkbox>
            数据条数：
          </label>
          比对数据接入方和数据提供方的数据条数，两者差异率大于
          <el-input-number
            v-if="form.recordCountChecked"
            v-model="form.recordCount"
            :step="1"
            :min="1"
            type="number"
            class="bill-delay w-100"
            placeholder="请输入"
            @change="changeData"
          ></el-input-number>
          <el-input-number
            v-else
            v-model="form.recordCount"
            type="number"
            class="bill-delay w-100"
            placeholder="请输入"
            disabled
          ></el-input-number>
          %
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="">
          <label class="pointer">
            <el-checkbox
              v-model="form.totalSizeChecked"
              @change="handleChangeRecordTotalSizeChecked"
            ></el-checkbox>
            数据大小：
          </label>
          比对数据接入方和数据提供方的数据大小，两者差异率大于
          <el-input-number
            v-if="form.totalSizeChecked"
            v-model="form.totalSize"
            :step="1"
            :min="1"
            :max="100"
            type="number"
            class="bill-delay w-100"
            placeholder="请输入"
            @change="changeData"
          ></el-input-number>
          <el-input-number
            v-else
            v-model="form.totalSize"
            :step="1"
            type="number"
            class="bill-delay w-100"
            placeholder="请输入"
            disabled
          ></el-input-number>
          %
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="">
          <label class="pointer">
            <el-checkbox
              v-model="form.fingerMark"
              @change="changeData"
            ></el-checkbox>
            数据指纹：
          </label>
          比对数据接入方和数据提供方的数据指纹，有差异
        </el-form-item>
      </el-col>
    </el-form>
  </div>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import {
  saveOrUpdatePolicy,
  saveOrUpdatePolicyList,
  getRes,
  getPolicyById,
} from '@/api/dataJob/dataReconciliation'
import { objectFreeze } from '@/utils/index'
import { DfBaseDialog } from '@/components/df-base-dialog'
import { TYPE_CONFIG, AlarmLevelOptions } from './config.js'

const OPTIONS = {
  AlarmLevelOptions,
}

const DefaultFormValue = {
  alarmLevel: 'serious',
  accDefeat: false,
  recordCount: 0,
  totalSize: 0,
  fingerMark: false,
}

//<!--对账内容(recordCount(数据条数)、totalSize(数据大小)、fingerMark(数据指纹))-->

export default {
  name: 'WarnSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    selectionData: {
      type: Array,
      default: () => [],
    },
    baseData: {
      type: Array,
      default: () => {
        ;[]
      },
    },
  },
  components: {
    DfSubTitle,
    DfBaseDialog,
  },
  computed: {
    typeConfig() {
      return TYPE_CONFIG
    },
    options() {
      return OPTIONS
    },
    isMultiple() {
      return this.selectionData && this.selectionData.length > 1
    },
  },
  watch: {
    baseData: {
      handler(val) {
        this.initData(val)
      },
      deep: true,
    },
  },
  created() {},
  data() {
    return {
      dialogVisible: false,
      form: {
        alarmLevel: 'serious', // 告警级别
        accDefeat: false,
        recordCountChecked: false,
        totalSizeChecked: false,
        //fingerMarkChecked: false,
        recordCount: 0,
        totalSize: 0,
        fingerMark: false,
      },
      catchParams: {}, // 接口返回的数据
      taskTrigger: {
        //
        cronDay: '',
        cronHour: '', // 定时的小时的值
        cronMinute: '', // 定时的分钟的值
        cronMonth: '',
        cronSecond: '',
        cronWeek: '',
        intervalInput: '', // 周期的值：多久执行一次
        intervalType: '', // 周期的单位：hour(小时)/minute(分钟)/second(秒)
        scheduleType: '', // 定时配置
        unit: 'day',
      },
      resOptions: [], // 推送数据库options
      rules: {
        alarmLevel: [
          { required: true, message: '告警级别', trigger: 'change' },
        ],
        pushDetailLac: [
          { required: true, message: '请选择推送位置', trigger: 'change' },
        ],
        accFrom: [
          { required: true, message: '请选择推送位置', trigger: 'change' },
        ],
      },
    }
  },
  methods: {
    /**
     * @description 初始化方法
     */
    initData(list) {
      if (list && list.length) {
        list.forEach((item) => {
          // 中文判断取值
          if (item.name === '对账告警策略') {
            const thresholdValue = item.thresholdValue
              ? JSON.parse(item.thresholdValue)
              : DefaultFormValue
            this.initFormData(thresholdValue)
          }
        })
      }
    },
    /**
     * @description 初始化数据
     * @param {Object} obj 传入的数据
     */
    initFormData(data) {
      if (data.recordCount) data.recordCountChecked = true
      if (data.totalSize) data.totalSizeChecked = true
      Object.keys(this.form).forEach((key) => {
        this.form[key] = data[key]
      })
    },
    /**
     * @description 处理数据条数
     * @param {Boolean} val 传入的数据
     */
    handleChangeRecordCountChecked(val) {
      const recordCount = this.catchParams.recordCount || 1
      this.form.recordCount = val ? recordCount : 0
      this.changeData()
    },
    /**
     * @description 处理数据大小
     * @param {Boolean} val 传入的数据
     */
    handleChangeRecordTotalSizeChecked(val) {
      const totalSize = this.catchParams.totalSize || 1
      this.form.totalSize = val ? totalSize : 0
      this.changeData()
    },
    /**
     * @description 获取参数，校验参数
     */
    getParams() {
      if (this.checkedParams(this.form)) return false
      const params = {
        ...this.catchParams,
        ...this.form,
      }
      if (!params.totalSizeChecked) params.totalSize = 0
      if (!params.recordCountChecked) params.recordCount = 0
      delete params.recordCountChecked
      delete params.totalSizeChecked
      console.log(params, 'params')
      return params
    },
    /**
     * @description 校验参数
     */
    checkedParams(params) {
      return false
    },
    changeData() {
      this.$emit('updateValue', this.getParams(), '对账告警策略')
    },
    emitData(data, typeName) {
      this.$emit('updateValue', data, typeName)
    },
  },
}
</script>

<style lang="scss" scoped>
.push-setting-wrap {
  padding-top: 10px;
  .sub-title {
    margin: 0 0 10px 5px;
  }
  .bill-delay {
    width: 70px;
  }
  .trigger-span,
  .ml-7 {
    margin-left: 7px;
  }
  .w-100 {
    width: 100px;
  }
  .w-140 {
    width: 140px;
  }
  :deep(.data-resource-item .el-input){
    width: 90%;
  }
  .ml-5 {
    margin-left: 5px;
  }
  .pointer {
    cursor: pointer;
  }
}
</style>
