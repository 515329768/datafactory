<template>
  <div class="billing-management-form">
    <el-form
      ref="form"
      class="form"
      inline
      :model="form"
      label-position="left"
      size="small"
    >
      <el-form-item label="数据资源：">
        <div style="display: flex">
          <el-select
            size="small"
            class="w-260"
            @change="changeSelect"
            v-model="form.dataResources"
            placeholder="请选择(默认全部)"
            multiple
            clearable
            :multiple-limit="2"
          >
            <el-option
              v-for="subItem in resourceOptions"
              :key="subItem.value"
              :label="subItem.label"
              :value="subItem.value"
            >
            </el-option>
          </el-select>
        </div>
      </el-form-item>

      <el-form-item label="数据来源：">
        <div style="display: flex">
          <el-select
            size="small"
            class="w-180"
            @change="changeSelect"
            clearable
            v-model="form.dataOrgs"
            placeholder="请选择(默认全部)"
            multiple
            :multiple-limit="2"
          >
            <el-option
              v-for="subItem in dataOrgOptions"
              :key="subItem"
              :label="subItem"
              :value="subItem"
            >
            </el-option>
          </el-select>
        </div>
      </el-form-item>

      <el-form-item label="业务时间：">
        <el-date-picker
          :shortcuts="pickerOptions && pickerOptions.shortcuts"
          :disabled-date="pickerOptions && pickerOptions.disabledDate"
          :cell-class-name="pickerOptions && pickerOptions.cellClassName"
          v-model="date"
          class="from-date-picker"
          type="daterange"
          size="small"
          range-separator="-"
          align="right"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          @change="changeDate"
        >
        </el-date-picker>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'
import { getDataResources, getDataOrgs } from '@/api/dataJob/dataReconciliation'

export default {
  name: 'DataForm',
  props: {
    defaultData: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    pickerOptions() {
      return {
        ...getDisabledDate(),
        shortcuts: getShortcuts(),
      }
    },
  },
  watch: {
    defaultData: {
      handler(newValue) {
        const { beginTime, endTime } = newValue

        this.form = {
          ...this.form,
          ...newValue,
        }
        this.date = [beginTime, endTime]
      },
      deep: true,
      immediate: true,
    },
  },
  data() {
    return {
      date: [], // 日期
      form: {
        dataResources: [], // 数据来源:多个值之间使用逗号隔开
        beginTime: '', // 开始日期
        endTime: '', // 结束日期
        dataOrgs: [], // all(全部)/dataResourceId(数据资源标识)/dataResourceName(数据资源名称)
      },
      resourceOptions: [],
      dataOrgOptions: [],
    }
  },
  created() {
    this.getDataOrgsFn()
    this.getDataResourcesFn()
  },
  methods: {
    /**
     * @description 触发事件
     */
    changeSelect() {
      this.emitData()
    },
    /**
     * @description 改变数据，触发方法
     */
    emitData(val) {
      this.$emit('updateValue', this.form, val)
    },
    /**
     * @description 设置日期
     * @param {Array} val 日期判断值
     * @param {Boolean} flag 是否触发表单事件
     */
    changeDate(val) {
      if (val && val.length) {
        this.form.beginTime = val[0]
        this.form.endTime = val[1]
      } else {
        this.form.beginTime = ''
        this.form.endTime = ''
      }
      this.emitData()
    },
    getDataResourcesFn() {
      getDataResources({}).then((res) => {
        const arr = (res && res.data) || []
        const brr = arr.map((item) => {
          return {
            label: item.value,
            value: item.key,
          }
        })

        this.resourceOptions = brr
      })
    },
    getDataOrgsFn() {
      getDataOrgs({}).then((res) => {
        this.dataOrgOptions = (res && res.data) || []
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.billing-management-form {
  float: right;
  .ml-10 {
    margin-left: 10px;
  }
  .mr-15 {
    margin-right: 15px;
  }
  .ml-2 {
    margin-left: 2px;
  }
  .w-180 {
    width: 180px;
  }
  .w-260 {
    width: 260px;
  }
  /deep/ .from-date-picker {
    width: 260px;
  }
  /deep/ .el-range-separator {
    color: #818590;
  }
  .right {
    float: right;
  }
}
</style>
