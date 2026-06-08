<template>
  <div class="reconciliation-monitoring-form">
    <el-form ref="form" inline :model="form" label-position="left" size="small">
      <el-form-item label="配置更新时间：">
        <el-date-picker
          :shortcuts="pickerOptions && pickerOptions.shortcuts"
          :disabled-date="pickerOptions && pickerOptions.disabledDate"
          :cell-class-name="pickerOptions && pickerOptions.cellClassName"
          v-model="date"
          class="from-date-picker"
          type="daterange"
          range-separator="-"
          align="right"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="yyyy-MM-dd"
          @change="changeDate"
        >
        </el-date-picker>
      </el-form-item>

      <el-form-item label="">
        <el-select
          @change="searchTypeChange"
          v-model="form.searchType"
          placeholder="请选择"
          class="search-type-select"
        >
          <el-option
            v-for="subItem in searchTypeOption"
            :key="subItem.value"
            :label="subItem.label"
            :value="subItem.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="">
        <el-input
          v-model="form.searchVal"
          placeholder="请输入关键词"
          clearable
        ></el-input>
      </el-form-item>
      <el-form-item label="">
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
      <el-form-item class="form-right">
        <el-button type="primary" size="small" @click="handleClick('add')"
          >新增配置</el-button
        >
        <el-button size="small" @click="handleClick('multiplePush')"
          >推送配置</el-button
        >
        <el-button size="small" @click="handleClick('warn')"
          >告警策略</el-button
        >
        <el-dropdown
          class="ml-10 el-dropdown-menu-rec"
          size="small"
          @command="handleCommand"
        >
          <el-button size="small">
            更多操作<el-icon class="el-icon--right"
              ><el-icon-arrow-down
            /></el-icon>
          </el-button>
          <template #dropdown><el-dropdown-menu>
            <el-dropdown-item command="enable">启用</el-dropdown-item>
            <el-dropdown-item command="disable">禁用</el-dropdown-item>
            <el-dropdown-item command="del">删除</el-dropdown-item>
          </el-dropdown-menu></template>
        </el-dropdown>
      </el-form-item>
    </el-form>

    <!-- <el-button 
                class="ml-10" 
                size="small"
                :type="filterTableFlag ? 'default': 'primary'"
                @click="filterTable" 
              >
                列表筛选器<i class="el-icon-arrow-down el-icon--right"></i>
              </el-button> -->
  </div>
</template>

<script>
import {
  ArrowDown as ElIconArrowDown,
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import { DefaultFormData, SearchTypeOption } from '../config'
import { subtractDateDayjs } from '@/utils/dayjs'
import { objectFreeze, parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'

export default {
  data() {
    return {
      searchTypeOption: objectFreeze(SearchTypeOption),
      // 日期
      date: [],
      form: {
        searchType: 'all',
        updateTimeBegin: '', // 开始日期
        updateTimeEnd: '', // 结束日期
        searchVal: '', // 检索关键字
      },
      ElIconSearch,
      ElIconRefresh,
    }
  },
  components: {
    ElIconArrowDown,
  },
  name: 'ReconcliliationConfigurationForm',
  props: {
    filterTableFlag: {
      type: Boolean,
      default: false,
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
  created() {},
  methods: {
    /**
     * @description 改变数据，触发方法
     */
    emitData(val) {
      this.$emit('updateValue', this.form, val)
    },
    handleCommand(type) {
      this.$emit('btnClick', { type })
    },
    searchTypeChange() {
      this.emitData()
    },
    /**
     * @description 设置日期
     * @param {Array} val 日期判断值
     * @param {Boolean} flag 是否触发表单事件
     */
    changeDate(val, flag) {
      if (val && val.length) {
        this.form.updateTimeBegin = val[0]
        this.form.updateTimeEnd = val[1]
      } else {
        this.form.updateTimeBegin = ''
        this.form.updateTimeEnd = ''
      }
      if (!flag) this.emitData()
    },
    /**
     * @description 设置日期
     * @param {String | Nmuber} val 日期判断值
     */
    setDate(val, flag) {
      if (val === 'all') {
        this.date = []
        this.form.updateTimeBegin = ''
        this.form.updateTimeEnd = ''
      } else {
        const currentDate = subtractDateDayjs(val)
        this.date = [currentDate, currentDate]
        this.form.updateTimeBegin = currentDate
        this.form.updateTimeEnd = currentDate
      }
      if (!flag) this.emitData()
    },
    /**
     * @description 改变数据，触发方法
     */
    searchForm(val) {
      if (val === 'reset') {
        this.form = parseObj(DefaultFormData)
      }
      this.emitData(val)
    },
    /**
     * @description 导出数据
     */
    handleClick(type) {
      this.$emit('btnClick', {
        form: this.form,
        type,
      })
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
.reconciliation-monitoring-form {
  // display: flex;
  // justify-content: space-between;
  .search-type-select {
    width: 140px;
  }
  .form-right {
    float: right;
  }
  .ml-10 {
    margin-left: 10px;
  }
  .mr-10 {
    margin-right: 10px;
  }
  :deep(.from-date-picker){
    width: 240px;
  }
  :deep(.form-search){
    width: 200px;
  }
  :deep(.el-range-separator){
    color: #818590;
  }
}
</style>
