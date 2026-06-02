<template>
  <el-container>
    <el-form
      :model="ruleData"
      ref="fromRef"
      :rules="validRule"
      label-width="120px"
      style="margin-left: 10%; width: 80%; padding-top: 10px"
    >
      <el-form-item label="输入格式：" prop="inputFormats">
        <el-row>
          <el-col :span="22">
            <el-select
              v-model="ruleData.inputFormats"
              multiple
              filterable
              allow-create
              collapse-tags
              placeholder="请选择日期格式"
              clearable
            >
              <el-option
                v-for="item in dateOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-col>
        </el-row>
      </el-form-item>
      <el-form-item label="输出格式：" prop="outputFormat" class="mt-28">
        <el-row>
          <el-col :span="22">
            <el-select
              v-model="ruleData.outputFormat"
              filterable
              allow-create
              placeholder="请选择日期格式"
              clearable
            >
              <el-option
                v-for="item in dateOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-col>
        </el-row>
      </el-form-item>
      <el-form-item label="转换时区：" class="mt-28">
        <el-row>
          <el-col :span="22">
            <el-select
              v-model="ruleData.zoneSet"
              filterable
              allow-create
              placeholder="请选择时区"
              clearable
            >
              <el-option
                v-for="item in zoneSetOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-col>
          <el-col :span="2">
            <simple-tooltip
              message="输入日期包含时区时，输出转换为时区时间"
            ></simple-tooltip>
          </el-col>
        </el-row>
      </el-form-item>
    </el-form>
  </el-container>
</template>

<script>
import simpleToolTip from '@/components/commons/tooltip'

export default {
  name: 'dateformatRule',
  components: {
    'simple-tooltip': simpleToolTip,
  },
  props: {
    ruleData: {
      type: Object,
      defalut: () => ({}),
    },
  },
  data() {
    return {
      dateOptions: [
        { value: 'yyyy/MM/dd', label: 'yyyy/MM/dd' },
        { value: 'yyyy/MM/dd HH:mm:ss', label: 'yyyy/MM/dd HH:mm:ss' },
        { value: 'yyyy/MM/dd HH:mm:ss XXX', label: 'yyyy/MM/dd HH:mm:ss XXX' },
        { value: 'yyyy/MM/dd HH:mm:ss.SSS', label: 'yyyy/MM/dd HH:mm:ss.SSS' },
        {
          value: 'yyyy/MM/dd HH:mm:ss.SSS XXX',
          label: 'yyyy/MM/dd HH:mm:ss.SSS XXX',
        },
        { value: 'yyyy-MM-dd', label: 'yyyy-MM-dd' },
        { value: 'yyyy-MM-dd HH:mm:ss', label: 'yyyy-MM-dd HH:mm:ss' },
        { value: 'yyyy-MM-dd HH:mm:ss XXX', label: 'yyyy-MM-dd HH:mm:ss XXX' },
        { value: 'yyyy-MM-dd HH:mm:ss.SSS', label: 'yyyy-MM-dd HH:mm:ss.SSS' },
        {
          value: 'yyyy-MM-dd HH:mm:ss.SSS XXX',
          label: 'yyyy-MM-dd HH:mm:ss.SSS XXX',
        },
        {
          value: "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
          label: "yyyy-MM-dd'T'HH:mm:ss.SSSXXX",
        },
        {
          value: 'yyyy年MM月dd日 HH时mm分ss秒',
          label: 'yyyy年MM月dd日 HH时mm分ss秒',
        },
        { value: 'MM/dd/yy', label: 'MM/dd/yy' },
        { value: 'MM/dd/yyyy', label: 'MM/dd/yyyy' },
        { value: 'MM/dd/yyyy HH:mm:ss', label: 'MM/dd/yyyy HH:mm:ss' },
        { value: 'MM-dd-yy', label: 'MM-dd-yy' },
        { value: 'MM-dd-yyyy', label: 'MM-dd-yyyy' },
        { value: 'MM-dd-yyyy HH:mm:ss', label: 'MM-dd-yyyy HH:mm:ss' },
        { value: 'dd/MM/yyyy', label: 'dd/MM/yyyy' },
        { value: 'dd-MM-yyyy', label: 'dd-MM-yyyy' },
        { value: 'yyyyMMdd', label: 'yyyyMMdd' },
        { value: 'yyyyMMddHHmmss', label: 'yyyyMMddHHmmss' },
        { value: 'second', label: '秒时间戳' },
        { value: 'millisecond', label: '毫秒时间戳' },
      ],
      zoneSetOptions: [
        { value: 'none', label: '忽略' },
        { value: 'GMT+8', label: '北京标准时间(GMT+8)' },
      ],
      validRule: {
        inputFormats: [
          { required: true, message: '请选择输入格式', trigger: 'change' },
        ],
        outputFormat: [
          { required: true, message: '请选择输出格式', trigger: 'change' },
        ],
      },
    }
  },
  mounted() {
    this.ensureProperties()
  },
  methods: {
    ensureProperties() {
      const properties = {
        inputFormats: [],
        outputFormat: '',
        zoneSet: 'UTC',
      }
      Object.entries(properties).forEach(([key, defaultValue]) => {
        if (!(key in this.ruleData)) {
          this.$set(this.ruleData, key, defaultValue)
        }
      })
      let inputs = []
      this.ruleData.inputFormats.forEach((e) => {
        const findItem = this.dateOptions.find((item) => item.value === e)
        if (findItem != undefined) {
          inputs.push(e)
        }
      })
      this.ruleData.inputFormats = inputs
    },
    validate() {
      return new Promise((resolve, reject) => {
        this.$refs.fromRef.validate((valid) => {
          valid ? resolve() : reject(new Error('表单校验失败'))
        })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import '../../styles/index.scss';
.el-select {
  width: 100%;
}
</style>
