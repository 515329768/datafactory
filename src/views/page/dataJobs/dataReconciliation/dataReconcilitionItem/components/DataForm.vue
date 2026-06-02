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
      <el-form-item label class="mr-15">
        <!--multiple-->
        <el-select
          class="w-200"
          size="small"
          placeholder="请选择"
          v-model="form.timeType"
          @change="changeSelect"
        >
          <el-option
            v-for="subItem in options.TimeOptions"
            :key="subItem.value"
            :label="subItem.label"
            :value="subItem.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item class="mr-15">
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
          start-placeholder="账单开始日期"
          end-placeholder="账单结束日期"
          value-format="yyyy-MM-dd"
          @change="changeDate"
        ></el-date-picker>
      </el-form-item>
      <el-form-item>
        <div class style="display: flex">
          <el-select
            size="small"
            class="w-120"
            @change="changeSelect"
            v-model="form.searchType"
            placeholder="请选择"
          >
            <el-option
              v-for="subItem in options.SearchTypeOption"
              :key="subItem.value"
              :label="subItem.label"
              :value="subItem.value"
            ></el-option>
          </el-select>
          <el-input
            v-model="form.searchVal"
            class="ml-2 w-200"
            size="small"
            placeholder="请输入关键字"
            clearable
          ></el-input>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button
          class="ml-10"
          :icon="ElIconSearch"
          @click="searchForm('search')"
          >查询</el-button
        >
        <el-button
          class="ml-10"
          :icon="ElIconRefresh"
          @click="searchForm('reset')"
          >重置</el-button
        >
      </el-form-item>
      <div class="right">
        <el-button size="small" @click="handleClick">销账</el-button>
      </div>
    </el-form>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import { TimeOptions, SearchTypeOption, TYPE_CONFIG } from '../config'
import { parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'
import { parseTime } from '@/utils/index'

const startNum = new Date().getTime() - 3600 * 1000 * 24 * 7
const endNum = new Date().getTime()

const timeBegin = parseTime(startNum, '{y}-{m}-{d}')
const timeEnd = parseTime(endNum, '{y}-{m}-{d}')

const DefaultFormData = {
  timeType: 'accCreateTime',
  timeBegin, // 开始日期
  timeEnd, // 结束日期
  searchVal: '', // 检索关键字
  searchType: 'all',
}

const OPTIONS = { TimeOptions, SearchTypeOption }

export default {
  data() {
    return {
      // 日期
      date: [timeBegin, timeEnd],
      form: {
        timeType: 'accCreateTime',
        timeBegin, // 开始日期
        timeEnd, // 结束日期
        searchVal: '', // 检索关键字
        searchType: 'all',
      },
      ElIconSearch,
      ElIconRefresh,
    }
  },
  name: 'DataForm',
  props: {
    filterTableFlag: {
      type: Boolean,
      default: false,
    },
    defaultData: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    options() {
      return OPTIONS
    },
    typeConfig() {
      return TYPE_CONFIG
    },
    accMethodOptions() {
      if (TYPE_CONFIG.JRSDZ !== this.form.accType) {
        return OPTIONS.AccMethodOptions.filter(
          (item) => item.value !== TYPE_CONFIG.DSDZ
        )
      }
      return OPTIONS.AccMethodOptions
    },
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
        this.form = {
          ...this.form,
          ...newValue,
        }
      },
      deep: true,
    },
  },
  created() {},
  methods: {
    /**
     * @description 触发事件
     */
    changeSelect() {
      this.emitData()
    },
    handleClick() {
      this.$emit('btnClick')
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
        this.form.timeBegin = val[0]
        this.form.timeEnd = val[1]
      } else {
        this.form.timeBegin = ''
        this.form.timeEnd = ''
      }
      this.emitData()
    },
    /**
     * @description 改变数据，触发方法
     */
    searchForm(val) {
      if (val === 'reset') {
        this.form = parseObj(DefaultFormData)
        this.date = [timeBegin, timeEnd]
        this.form.timeBegin = timeBegin
        this.form.timeEnd = timeEnd
      }
      this.emitData(val)
    },
    /**
     * @description 打开弹窗
     */
    filterTable() {
      this.$emit('filterTable')
    },
  },
}
</script>

<style lang="scss" scoped>
.billing-management-form {
  .ml-10 {
    margin-left: 10px;
  }
  .mr-15 {
    margin-right: 15px;
  }
  .ml-2 {
    margin-left: 2px;
  }
  .w-120 {
    width: 120px;
  }
  .w-200 {
    width: 200px;
  }
  /deep/ .from-date-picker {
    width: 230px;
  }
  /deep/ .form-search {
    width: 150px;
  }
  /deep/ .el-range-separator {
    color: #818590;
  }
  .right {
    float: right;
  }
}
</style>
