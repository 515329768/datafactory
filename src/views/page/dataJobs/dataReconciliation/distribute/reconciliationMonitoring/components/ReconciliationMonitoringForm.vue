<template>
  <div class="reconciliation-monitoring-form">
    <div class="form-left">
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
      >
      </el-date-picker>

      <el-select
        class="form-search ml-10"
        size="small"
        v-model="form.searchType"
      >
        <el-option
          v-for="item in searchTypeList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        >
        </el-option>
      </el-select>

      <!-- <el-button 
                  :class="{ 'ml-10': index === 0 }" 
                  :type="dateActiveIndex === item.value ? 'primary': 'default'"
                  :key="item.label + index"
                  size="small"
                  v-for="(item, index) in dateButtons" 
                  @click="setDate(item.value)"
              >
                  {{ item.label }}
              </el-button> -->
      <el-input
        v-model="form.searchContent"
        class="form-search ml-10"
        placeholder="请输入（数据名称、表名、地市接收数据源）"
        clearable
        size="small"
      ></el-input>
      <el-button
        :class="{ 'ml-10': index === 0, 'mr-10': index === 1 }"
        :key="item.label + index"
        size="small"
        v-for="(item, index) in formButtons"
        @click="searchForm(item.value)"
      >
        {{ item.label }}
      </el-button>
      <!-- <el-checkbox 
                v-model="form.isBaseJob" 
                :true-label="1" 
                :false-label="0" 
                class="form-checkbox" 
                size="small"
                @change="emitData"
              >基线任务
              </el-checkbox> -->
      <!-- <el-checkbox 
                v-model="form.isExceptionJob" 
                :true-label="1" 
                :false-label="0" 
                size="small"
                @change="emitData"
              >异常任务
              </el-checkbox> -->
    </div>
    <div class="form-right">
      <!-- <el-button size="small" @click="goPage">基线管理</el-button> -->
      <el-button size="small" @click="handleExport">导出</el-button>
      <el-button
        class="ml-10"
        size="small"
        :type="filterTableFlag ? 'default' : 'primary'"
        @click="filterTable"
      >
        列表筛选器<el-icon class="el-icon--right"
          ><el-icon-arrow-down
        /></el-icon>
      </el-button>
    </div>
  </div>
</template>

<script>
import { ArrowDown as ElIconArrowDown } from '@element-plus/icons'
import {
  //DateButtons,
  FormButtons,
  DefaultFormData,
} from '../config/index-config'
import { subtractDateDayjs } from '@/utils/dayjs'
import { objectFreeze, parseObj } from '@/utils/index'
export default {
  components: {
    ElIconArrowDown,
  },
  name: 'reconciliationMonitoringForm',
  props: {
    filterTableFlag: {
      type: Boolean,
      default: false,
    },
    //,
    // defaultDate: {
    //   type: Array,
    //   default: () => []
    // }
  },
  // computed: {
  //   pickerOptions() {}
  // },
  data() {
    return {
      date: [], // 日期
      searchTypeList: [
        {
          value: 'all',
          label: '全部',
        },
        {
          value: 'tableNameCn',
          label: '数据名称',
        },
        {
          value: 'tableNameEn',
          label: '表名',
        },
        {
          value: 'underWriteDataSourceType',
          label: '地市接收数据源',
        },
      ],
      form: {
        searchType: 'all',
        startTime: '', // 开始日期
        endTime: '', // 结束日期
        searchContent: '', // 检索关键字
        isBaseJob: 0, // 基线任务
        isExceptionJob: 0, // 异常任务
      },
      //dateButtons: objectFreeze(DateButtons), // 日期按钮配置数据
      formButtons: objectFreeze(FormButtons), // 表单按钮配置数据
      dateActiveIndex: 'all', // 日期按钮选中判断值
      tableList: [],
      pickerOptions: {
        shortcuts: [
          {
            text: '昨日',
            onClick(picker) {
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 1)
              picker.$emit('pick', [start, start])
            },
          },
          {
            text: '今日',
            onClick(picker) {
              const start = new Date()
              start.setTime(start.getTime())
              picker.$emit('pick', [start, start])
            },
          },
          {
            text: '全部',
            onClick(picker) {
              picker.$emit('pick', [])
            },
          },
        ],
      },
    }
  },
  created() {
    //this.date = this.defaultDate;
    this.setDate(0, true)
  },
  methods: {
    /**
     * @description 改变数据，触发方法
     */
    emitData(val) {
      this.$emit('changeData', this.form, val)
    },
    /**
     * @description 设置日期
     * @param {Array} val 日期判断值
     * @param {Boolean} flag 是否触发表单事件
     */
    changeDate(val, flag) {
      if (val && val.length) {
        this.form.startTime = val[0]
        this.form.endTime = val[1]
        //this.dateActiveIndex = null;
      } else {
        this.form.startTime = ''
        this.form.endTime = ''
        //this.dateActiveIndex = "all";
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
        this.form.startTime = ''
        this.form.endTime = ''
      } else {
        const currentDate = subtractDateDayjs(val)
        this.date = [currentDate, currentDate]
        this.form.startTime = currentDate
        this.form.endTime = currentDate
      }
      //this.dateActiveIndex = val;
      if (!flag) this.emitData()
    },
    /**
     * @description 改变数据，触发方法
     */
    searchForm(val) {
      if (val === 'reset') {
        this.form = parseObj(DefaultFormData)
        //this.date = [];
        //this.dateActiveIndex = "all";
        this.setDate(0, true)
      }
      this.emitData(val)
    },
    /**
     * @description 导出数据
     */
    handleExport() {
      this.$emit('exportData', this.form)
    },
    /**
     * @description 打开弹窗
     */
    filterTable() {
      this.$emit('filterTable')
    },
    /**
     * @description 页面跳转=>基线管理
     */
    goPage() {
      this.$router.push({
        name: 'baseTimeManage',
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.reconciliation-monitoring-form {
  display: flex;
  justify-content: space-between;
  .ml-10 {
    margin-left: 10px;
  }
  .mr-10 {
    margin-right: 10px;
  }
  /deep/ .from-date-picker {
    width: 240px;
  }
  /deep/ .form-search {
    width: 200px;
  }
  /deep/ .el-range-separator {
    color: #818590;
  }
}
</style>
