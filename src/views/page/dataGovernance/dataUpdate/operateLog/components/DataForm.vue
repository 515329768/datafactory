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
      <el-form-item label="操作模块：">
        <el-input
          v-model="form.opeModule"
          class="ml-2 w-120"
          size="small"
          placeholder="请输入操作模块"
          clearable
        ></el-input>
      </el-form-item>

      <el-form-item label="操作标识：">
        <el-select
          size="small"
          class="w-120"
          @change="changeSelect"
          v-model="form.opeType"
          placeholder="请选择"
        >
          <el-option
            v-for="subItem in operateOptions"
            :key="subItem.key"
            :label="subItem.value"
            :value="subItem.key"
          ></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="操作人员：">
        <el-input
          v-model="form.opePerson"
          class="ml-2 w-120"
          size="small"
          placeholder="请输入操作人员"
          clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="操作机构：">
        <el-select
          size="small"
          class="w-200"
          @change="changeOrgSelect"
          v-model="form.organization"
          placeholder="请选择"
        >
          <el-option
            v-for="subItem in filterOptions"
            :key="subItem.value"
            :label="subItem.label"
            :value="subItem.label"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item class="mr-15" label="操作时间：">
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
        ></el-date-picker>
      </el-form-item>

      <el-form-item>
        <el-button @click="searchForm('search')" type="primary">查询</el-button>
        <el-button class="ml-8" @click="searchForm('reset')">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'
import { getFilterDataList } from '@/api/dataUpdate/dataUpdate'

const DefaultFormData = {
  opeModule: '',
  opeBeginTime: '', // 开始日期
  opeEndTime: '', // 结束日期
  opePerson: '', // 检索关键字
  opeType: '',
  organization: '',
}

export default {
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
    operateOptions: {
      type: Array,
      default: () => [],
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
        this.form = {
          ...this.form,
          ...newValue,
        }
      },
      deep: true,
    },
  },
  data() {
    return {
      date: [], // 日期
      form: {
        opeModule: '',
        opeBeginTime: '', // 开始日期
        opeEndTime: '', // 结束日期
        opePerson: '', // 检索关键字
        opeType: '',
      },
      filterOptions: [],
    }
  },
  created() {
    this.getFilterDataListFn()
  },
  methods: {
    getFilterDataListFn() {
      getFilterDataList({}).then((res) => {
        const { filterOrganizationList } = res.data || {
          filterOrganizationList: [],
        }
        this.filterOptions = filterOrganizationList
      })
    },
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
    changeOrgSelect() {},
    /**
     * @description 设置日期
     * @param {Array} val 日期判断值
     * @param {Boolean} flag 是否触发表单事件
     */
    changeDate(val) {
      if (val && val.length) {
        this.form.opeBeginTime = val[0]
        this.form.opeEndTime = val[1]
      } else {
        this.form.opeBeginTime = ''
        this.form.opeEndTime = ''
      }
      this.emitData()
    },
    /**
     * @description 改变数据，触发方法
     */
    searchForm(val) {
      if (val === 'reset') {
        this.form = parseObj(DefaultFormData)
        this.date = []
        this.form.opeBeginTime = ''
        this.form.opeEndTime = ''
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
  .ml-8 {
    margin-left: 8px;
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
