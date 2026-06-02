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
        >
        </el-date-picker>
      </el-form-item>
      <el-form-item>
        <div class="" style="display: flex">
          <el-select
            size="small"
            class="w-120"
            @change="changeSelect"
            v-model="form.searchType"
            placeholder="请选择"
          >
            <el-option
              v-for="subItem in searchTypeOption"
              :key="subItem.value"
              :label="subItem.label"
              :value="subItem.value"
            >
            </el-option>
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
        <el-button size="small" @click="handleClick" :loading="reAnalyseLoading"
          >分析</el-button
        >
        <el-button size="small" @click="exportFn" :loading="exportLoading"
          >导出</el-button
        >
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
import { SearchTypeOption } from '../config'
import { parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'
import { exportAnalyseFile, reAnalyse } from '@/api/dataJob/dataReconciliation'

const DefaultFormData = {
  dataOrg: '', // 数据来源:多个值之间使用逗号隔开
  beginTime: '', // 开始日期
  endTime: '', // 结束日期
  searchVal: '', // 搜索值
  searchType: 'all', // all(全部)/dataResourceId(数据资源标识)/dataResourceName(数据资源名称)
}

export default {
  data() {
    return {
      searchTypeOption: SearchTypeOption,
      // 日期
      date: [],
      form: {
        dataOrg: '', // 数据来源:多个值之间使用逗号隔开
        beginTime: '', // 开始日期
        endTime: '', // 结束日期
        searchVal: '', // 搜索值
        searchType: 'all', // all(全部)/dataResourceId(数据资源标识)/dataResourceName(数据资源名称)
      },
      reAnalyseLoading: false,
      exportLoading: false,
      ElIconSearch,
      ElIconRefresh,
    }
  },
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
    exportFn() {
      return new Promise((resolve, reject) => {
        this.exportLoading = true

        exportAnalyseFile()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '盘点分析.xls'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
          .finally(() => {
            this.exportLoading = false
          })
      })
    },
    /**
     * @description 触发事件
     */
    changeSelect() {
      this.emitData()
    },
    handleClick() {
      this.reAnalyseLoading = true
      reAnalyse({})
        .then((res) => {
          this.$message.success('同步成功')
          this.$emit('btnClick')
        })
        .catch()
        .finally(() => {
          this.reAnalyseLoading = false
        })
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
        this.date = []
        this.form.timeBegin = ''
        this.form.timeEnd = ''
      }
      this.emitData(val)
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
