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
      <!--
        <el-form-item label="对账场景：" class="mr-15">
          <el-select
            class="w-140"
            size="small"
            placeholder="请选择"
            v-model="form.accType"
            @change="changeAccType"
          >
            <el-option
              v-for="subItem in options.AccTypeOptions"
              :key="subItem.value"
              :label="subItem.label"
              :value="subItem.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="对账方法：" class="mr-15">
          <el-select
            size="small"
            class="w-150"
            @change="changeSelect"
            v-model="form.checkMethod"
            placeholder="请选择"
          >
            <el-option
              v-for="subItem in accMethodOptions"
              :key="subItem.value"
              :label="subItem.label"
              :value="subItem.value"
            ></el-option>
          </el-select>
        </el-form-item>
  -->

      <!--billType 自定义字段不传给后端-->
      <el-form-item label="对账单类型：">
        <el-select
          size="small"
          class="w-200"
          @change="changeBillType"
          v-model="form.billType"
          placeholder="请选择"
        >
          <el-option
            v-for="subItem in options.BillTypeOptions"
            :key="subItem.value"
            :label="subItem.label"
            :value="subItem.value"
          ></el-option>
        </el-select>
      </el-form-item>
      <!-- <el-form-item label="账单环节：" v-if="form.accType === typeConfig.NBDZ">
                  <el-select
                    size="small"
                    style="width:150px;"
                    @change="changeSelect"
                    v-model="form.accFis"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="subItem in billing3"
                      :key="subItem.value"
                      :label="subItem.label"
                      :value="subItem.value"
                    >
                    </el-option>
                  </el-select>
        </el-form-item>-->
      <el-form-item label="对账单生成时间：" class="mr-15">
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
            class="w-160"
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
            class="ml-2 w-180"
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
    </el-form>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import {
  AlarmLevelOptions,
  AccMethodOptions,
  AccTypeOptions,
  TYPE_CONFIG,
} from '../config'
import { BillTypeOptions } from '../config.js'
import { subtractDateDayjs } from '@/utils/dayjs'
import { objectFreeze, parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'

const DefaultFormData = {
  accType: TYPE_CONFIG.JRSDZ,
  checkMethod: TYPE_CONFIG.DSDZ,
  billTimeBegin: '', // 开始日期
  billTimeEnd: '', // 结束日期
  searchVal: '', // 检索关键字
  searchType: 'all',
  billType: '4',
}

// 检索关键字:all(全部)/dataResourceId(数据资源标识)/dataResourceName(数据资源名称)/providerBillNo(数据提供方账单编号)/lastFailBillNoStr(上次失败对账单编号)
const SearchTypeOption = [
  {
    label: '全部',
    value: 'all',
  },
  {
    label: '数据资源标识',
    value: 'dataResourceId',
  },
  {
    label: '数据资源名称',
    value: 'dataResourceName',
  },
  {
    label: '数据提供方账单编号',
    value: 'providerBillNo',
  },
  {
    label: '上次失败对账单编号',
    value: 'lastFailBillNoStr',
  },
]

const OPTIONS = {
  AlarmLevelOptions,
  AccMethodOptions,
  AccTypeOptions,
  SearchTypeOption,
  BillTypeOptions,
}

export default {
  data() {
    return {
      // 日期
      date: [],
      form: {
        accType: TYPE_CONFIG.JRSDZ,
        checkMethod: TYPE_CONFIG.DSDZ,
        billTimeBegin: '', // 开始日期
        billTimeEnd: '', // 结束日期
        searchVal: '', // 检索关键字
        searchType: 'all',
        billType: '4', // 对账单类型
      },
      //dateButtons: objectFreeze(DateButtons), // 日期按钮配置数据
      // 日期按钮选中判断值
      dateActiveIndex: 'all',
      tableList: [],
      ElIconSearch,
      ElIconRefresh,
    }
  },
  name: 'reconciliationMonitoringForm',
  props: {
    filterTableFlag: {
      type: Boolean,
      default: false,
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
  created() {},
  methods: {
    /**
     * @description 触发事件
     */
    changeSelect() {
      this.emitData()
    },
    /**
     * @description 改变对账单类型，重置外部过滤条件
     */
    changeBillType() {
      this.emitData('reset')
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
    changeDate(val, flag) {
      if (val && val.length) {
        this.form.billTimeBegin = val[0]
        this.form.billTimeEnd = val[1]
      } else {
        this.form.billTimeBegin = ''
        this.form.billTimeEnd = ''
      }
      if (!flag) this.emitData()
    },
    /**
     * @description 改变对账场景修改,清空对账方法
     */
    changeAccType(val) {
      switch (val) {
        case TYPE_CONFIG.JRSDZ:
          this.form.checkMethod = TYPE_CONFIG.DSDZ
          break
        case TYPE_CONFIG.RKHPDDZ:
        case TYPE_CONFIG.NBDZ:
          this.form.checkMethod = TYPE_CONFIG.PDDZDB
          break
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
        this.form.billTimeBegin = ''
        this.form.billTimeEnd = ''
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
  .w-180 {
    width: 180px;
  }
  .w-200 {
    width: 200px;
  }
  .w-150 {
    width: 150px;
  }
  .w-160 {
    width: 160px;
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
