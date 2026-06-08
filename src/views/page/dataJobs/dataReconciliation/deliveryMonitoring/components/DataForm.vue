<template>
  <div class="billing-management-form">
    <el-form
      ref="setForm"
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
        <el-select
          size="small"
          class="w-200"
          @change="changeSelect"
          v-model="form.queryType"
          placeholder="请选择"
        >
          <el-option
            v-for="subItem in options"
            :key="subItem.value"
            :label="subItem.label"
            :value="subItem.value"
          ></el-option>
        </el-select>
      </el-form-item>

      <el-form-item>
        <el-input
          v-model="form.queryContent"
          class="ml-2 w-300"
          size="small"
          placeholder="请输入关键字进行检索（数据名称、协议号）"
          @keyup.enter.native="searchForm('search')"
          clearable
        ></el-input>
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
        <el-button size="small" @click="showDialogVisible"
          >差异率设置</el-button
        >
        <el-button size="small" @click="exportFn">导出</el-button>
      </div>
    </el-form>

    <el-dialog title="差异率设置" v-model="visible" width="30%">
      <el-form :model="setForm" ref="setForm" size="small">
        <el-form-item
          :label-width="formLabelWidth"
          prop="differenceRate"
          label="环比差异率："
          :rules="[{ required: true, message: '环比差异率', trigger: 'blur' }]"
        >
          <div class="huanbi">
            <el-input-number
              :min="0"
              :max="100"
              v-model="setForm.differenceRate"
              size="small"
              placeholder="请选择报告版本"
              style="width: 140px"
            ></el-input-number
            >&nbsp;&nbsp; %
          </div>
        </el-form-item>

        <el-form-item
          :label-width="formLabelWidth"
          prop="isActive"
          label="是否启用："
        >
          <!-- inactive-color="#ff4949" active-color="#13ce66" -->
          <el-switch
            v-model="setForm.isActive"
            :active-value="1"
            :inactive-value="0"
          ></el-switch>
        </el-form-item>
      </el-form>

      <template #footer><span class="dialog-footer">
        <el-button size="small" @click="cancelDialog">取 消</el-button>
        <el-button type="primary" size="small" @click="confirmDialog"
          >确 定</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import { parseObj } from '@/utils/index'
import { getShortcuts, getDisabledDate } from '@/utils/picker-options'
import {
  getDifferenceRate,
  getQueryTypeEnum,
  saveOrUpdateDifferenceRate,
} from '@/api/deliveryMonitoring'

const DefaultFormData = {
  beginDate: '', // 开始日期
  endDate: '', // 结束日期
  queryContent: '', // 检索关键字
  queryType: '0',
}

export default {
  data() {
    return {
      // 日期
      date: [],
      form: {
        beginDate: '', // 开始日期
        endDate: '', // 结束日期
        queryContent: '', // 检索关键字
        queryType: '0',
      },
      setForm: {
        differenceRate: 0, //	差异率值	integer(int32)
        isActive: 0, //	是否启用	integer(int32)
      },
      // 是否显示
      visible: false,
      formLabelWidth: 100,
      options: [],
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
  created() {
    this.getQueryTypeEnumFn()
  },
  methods: {
    getQueryTypeEnumFn() {
      getQueryTypeEnum({}).then((res) => {
        const arr = res.data || []
        const brr = arr.map((item) => {
          return {
            label: item.value,
            value: item.id,
          }
        })
        this.options = brr // [{ label: "全部", value: "" }, ...brr]
      })
    },
    showDialogVisible() {
      this.visible = true
      this.$refs.setForm.resetFields()
      this.getDifferenceRateFn()
    },
    cancelDialog() {
      this.visible = false
    },
    confirmDialog() {
      this.$refs.setForm.validate((valid) => {
        if (valid) {
          const { differenceRate, isActive } = this.setForm

          // 保存或更新差异率设置
          saveOrUpdateDifferenceRate({
            differenceRate,
            isActive,
          }).then((res) => {
            this.$message({
              type: 'success',
              message: '差异率设置成功',
            })
            this.visible = false
            this.$emit('update')
          })
        }
      })
    },
    getDifferenceRateFn() {
      getDifferenceRate().then((res) => {
        const { differenceRate = 0, isActive = 0 } = res.data
        this.setForm = {
          differenceRate,
          isActive,
        }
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
        this.form.beginDate = val[0]
        this.form.endDate = val[1]
      } else {
        this.form.beginDate = ''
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
        this.form.beginDate = ''
        this.form.endDate = ''
      }
      this.emitData(val)
    },
    // 导出
    exportFn() {
      this.$emit('export')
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

  .w-200 {
    width: 200px;
  }
  .w-300 {
    width: 300px;
  }
  :deep(.from-date-picker){
    width: 230px;
  }
  :deep(.form-search){
    width: 150px;
  }
  :deep(.el-range-separator){
    color: #818590;
  }
  .right {
    float: right;
  }
}

.huanbi {
  display: flex;
  align-items: center;
}
</style>
