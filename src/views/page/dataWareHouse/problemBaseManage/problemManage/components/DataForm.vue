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
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          @change="changeDate"
        ></el-date-picker>
      </el-form-item>

      <el-form-item>
        <div class style="display: flex">
          <el-select
            size="small"
            class="w-140"
            @change="changeSelect"
            v-model="form.queryType"
            placeholder="请选择"
          >
            <el-option
              v-for="subItem in selectOptions"
              :key="subItem.value"
              :label="subItem.label"
              :value="subItem.value"
            ></el-option>
          </el-select>
          <el-input
            v-model="form.queryKey"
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
          type="primary"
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
        <slot></slot>
      </div>
    </el-form>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import { parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'
import { searchTypeEnum } from '@/api/dataProblem'

const DefaultFormData = {
  startDate: '', // 开始日期
  endDate: '', // 结束日期
  queryKey: '', // 检索关键字
  queryType: null,
}

export default {
  data() {
    return {
      selectOptions: [],
      // 日期
      date: [],
      form: {
        startDate: '', // 开始日期
        endDate: '', // 结束日期
        queryKey: '', // 检索关键字
        queryType: null,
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
    pickerOptions() {
      return {
        ...getDisabledDate(),
        shortcuts: getShortcuts(),
      }
    },
  },
  created() {
    this.searchTypeEnumFn()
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
  methods: {
    searchTypeEnumFn() {
      searchTypeEnum({}).then((res) => {
        let arr = res.data || []
        this.selectOptions = arr.map((item) => {
          return {
            label: item.value2,
            value: item.id,
          }
        })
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
    /**
     * @description 设置日期
     * @param {Array} val 日期判断值
     * @param {Boolean} flag 是否触发表单事件
     */
    changeDate(val) {
      if (val && val.length) {
        this.form.startDate = val[0]
        this.form.endDate = val[1]
      } else {
        this.form.startDate = ''
        this.form.endDate = ''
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
        this.form.startDate = ''
        this.form.endDate = ''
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
  .w-140 {
    width: 140px;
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
