<template>
  <div class="bill-merge-strategy">
    <el-form
      size="small"
      label-suffix="："
      label-width="140px"
      :model="form"
      :rules="rules"
    >
      <el-form-item label="账单流水合并策略" prop="billVal">
        每隔<el-input-number
          v-model="form.billVal"
          :step="1"
          :min="1"
          type="number"
          class="ml-5 w-120"
          placeholder="请输入"
          @change="changeBillVal"
        ></el-input-number>
        <el-select
          class="ml-5 w-120"
          v-model="form.unit"
          @change="changeUnit"
          placeholder="请选择"
        >
          <el-option label="小时" value="HOUR"></el-option>
          <el-option label="分" value="MINUTE"></el-option>
          <el-option label="天" value="DAY"></el-option>
        </el-select>
        ，定期将新接收的账单流水，合并到对账单
      </el-form-item>
      <el-form-item label="账单流水逾期策略" prop="bill1">
        逾期超出<el-input-number
          v-model="form.bill1"
          :step="1"
          :min="1"
          type="number"
          class="ml-5 w-150"
          placeholder="请输入"
          @change="changeBill1"
        ></el-input-number>
        天的账单流水，视为失效信息
        <df-tool-tip
          content="为了保证对账单的及时性和有效性，设置账单流水的逾期时间。若某个账单流水的接收时间，超出目标对账单最后更新时间的逾期时间，则丢弃该账单流水，不再合并到历史对账单库。"
        ></df-tool-tip>
      </el-form-item>
      <el-form-item label="账单流水存储周期" prop="bill2">
        <el-input-number
          v-model="form.bill2"
          :step="1"
          :min="1"
          type="number"
          class="mr-5 w-150"
          placeholder="请输入"
          @change="changeBill2"
        ></el-input-number>
        天
        <df-tool-tip content="默认15天"></df-tool-tip>
      </el-form-item>
      <el-form-item label="对账单存储周期" prop="bill3">
        <el-input-number
          v-model="form.bill3"
          :step="1"
          :min="1"
          type="number"
          class="mr-5 w-150"
          placeholder="请输入"
          @change="changeBill3"
        ></el-input-number>
        天
        <df-tool-tip
          content="配置所有对账单的存储天数，每天定时清除最后更新时间超出指定天数的对账单。"
        ></df-tool-tip>
      </el-form-item>
      <el-form-item label="对账结果存储周期" prop="bill4">
        <el-input-number
          v-model="form.bill4"
          :step="1"
          :min="1"
          type="number"
          class="mr-5 w-150"
          placeholder="请输入"
          @change="changeBill4"
        ></el-input-number>
        天
        <df-tool-tip
          content="配置所有数据对账信息的存储天数，每天定时清除最后更新时间超出指定天数的数据对账信息。"
        ></df-tool-tip>
      </el-form-item>
      <el-form-item label="对账分析存储周期" prop="bill5">
        <el-input-number
          v-model="form.bill5"
          :step="1"
          :min="1"
          type="number"
          class="mr-5 w-150"
          placeholder="请输入"
          @change="changeBill5"
        ></el-input-number>
        天
        <df-tool-tip
          content="配置所有对账分析结果的存储天数，每天定时清除最后更新时间超出指定天数的对账分析信息。"
        ></df-tool-tip>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { DfToolTip } from '@/components/df-tool-tip'
export default {
  name: 'BillMergeStrategy',
  components: {
    DfToolTip,
  },
  props: {
    baseData: {
      type: Array,
      default: () => {
        ;[]
      },
    },
  },
  data() {
    return {
      tabPosition: 'left',
      form: {
        billVal: 1,
        unit: 'HOUR',
        bill: 1,
        bill1: 7,
        bill2: 15,
        bill3: 90,
        bill4: 180,
        bill5: 720,
      },
      mergeData: {
        账单流水合并策略: {
          key: 'billVal',
          data: {},
        },
        账单流水逾期策略: {
          key: 'bill1',
          data: '',
        },
        账单流水存储周期: {
          key: 'bill2',
          data: '',
        },
        对账单存储周期: {
          key: 'bill3',
          data: '',
        },
        对账结果存储周期: {
          key: 'bill4',
          data: '',
        },
        对账分析存储周期: {
          key: 'bill5',
          data: '',
        },
      },
      rules: {
        billVal: [
          {
            required: true,
            message: '请输入账单流水合并策略',
            trigger: 'blur',
          },
        ],
        bill1: [
          {
            required: true,
            message: '请输入账单流水逾期策略',
            trigger: 'blur',
          },
        ],
        bill2: [
          {
            required: true,
            message: '请输入账单流水存储周期',
            trigger: 'blur',
          },
        ],
        bill3: [
          { required: true, message: '请输入对账单存储周期', trigger: 'blur' },
        ],
        bill4: [
          {
            required: true,
            message: '请输入对账结果存储周期',
            trigger: 'blur',
          },
        ],
        bill5: [
          {
            required: true,
            message: '请输入对账分析存储周期',
            trigger: 'blur',
          },
        ],
      },
    }
  },
  watch: {
    baseData: {
      handler(val) {
        this.initData(val)
      },
      deep: true,
    },
  },
  methods: {
    initData(list) {
      if (list && list.length) {
        list.forEach((item) => {
          if (this.mergeData.hasOwnProperty(item.name)) {
            if (item.name === '账单流水合并策略') {
              const thresholdValue = item.thresholdValue
                ? JSON.parse(item.thresholdValue)
                : { val: 1, unit: 'HOUR' }
              const data = {
                ...item,
                thresholdValue: JSON.stringify(thresholdValue),
              }
              this.mergeData['账单流水合并策略'].data = data
              this.form.billVal = thresholdValue.val
              this.form.unit = thresholdValue.unit
            } else {
              this.mergeData[item.name].data = item
              const key = this.mergeData[item.name].key
              this.form[key] = item.thresholdValue
              console.log(item.thresholdValue, 'item.thresholdValue')
            }
          }
          // 中文判断取值
          // if (item.name === '账单流水合并策略') {
          //    this.tableData = this.setId(item.thresholdValue || [])
          // }
        })
      } else {
        this.tableData = []
      }
    },
    emitData(data, typeName) {
      this.$emit('updateValue', data, typeName)
    },
    changeBillVal(val) {
      const data = {
        val,
        unit: this.form.unit,
      }
      this.emitData(data, '账单流水合并策略')
    },
    changeUnit(unit) {
      const data = {
        val: this.form.billVal,
        unit,
      }
      this.emitData(data, '账单流水合并策略')
    },
    changeBill1(val) {
      this.emitData(val, '账单流水逾期策略')
    },
    changeBill2(val) {
      this.emitData(val, '账单流水存储周期')
    },
    changeBill3(val) {
      this.emitData(val, '对账单存储周期')
    },
    changeBill4(val) {
      this.emitData(val, '对账结果存储周期')
    },
    changeBill5(val) {
      this.emitData(val, '对账分析存储周期')
    },
  },
}
</script>

<style lang="scss" scoped>
.bill-merge-strategy {
  padding-top: 25px !important;
  padding-left: 15px !important;
  .ml-5 {
    margin-left: 5px;
  }
  .mr-5 {
    margin-right: 5px;
  }
  .w-100 {
    width: 100px;
  }
  .w-120 {
    width: 120px;
  }
  .w-150 {
    width: 150px;
  }
}
</style>
