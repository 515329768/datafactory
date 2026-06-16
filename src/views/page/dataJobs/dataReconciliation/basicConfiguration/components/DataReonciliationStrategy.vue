<template>
  <div class="bill-merge-strategy">
    <el-form
      size="small"
      label-suffix="："
      label-width="140px"
      :model="form"
      :rules="rules"
    >
      <el-form-item label="对账调度策略" prop="billVal">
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
          <el-option label="分" value="MIN"></el-option>
          <el-option label="天" value="DAY"></el-option>
        </el-select>
        ，定期对数据提供方和数据接入方的对账单进行关联比对
      </el-form-item>
      <el-form-item label="自主销账策略" prop="bill">
        对账成功<el-input-number
          v-model="form.bill"
          :step="1"
          :min="1"
          type="number"
          class="ml-5 w-150"
          placeholder="请输入"
          @change="changeBill"
        ></el-input-number>
        天的接入方对账单，对账状态转为“已销账”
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
  data() {
    return {
      tabPosition: 'left',
      form: {
        billVal: 1,
        bill: 3,
        unit: 'HOUR',
      },
      mergeData: {
        对账调度策略: {
          key: 'billVal',
          data: {},
        },
        自主销账策略: {
          key: 'bill',
          data: '',
        },
      },
      rules: {
        billVal: [
          { required: true, message: '请输入对账调度策略', trigger: 'blur' },
        ],
        bill: [
          { required: true, message: '请输入自主销账策略', trigger: 'blur' },
        ],
      },
    }
  },
  props: {
    baseData: {
      type: Array,
      default: () => {
        ;[]
      },
    },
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
            // 淡定 item.name
            if (item.name === '对账调度策略') {
              const thresholdValue = item.thresholdValue
                ? JSON.parse(item.thresholdValue)
                : { val: 1, unit: 'HOUR' }
              const data = {
                ...item,
                thresholdValue: JSON.stringify(thresholdValue),
              }
              this.mergeData['对账调度策略'].data = data
              this.form.billVal = thresholdValue.val
              this.form.unit = thresholdValue.unit
            } else {
              this.mergeData[item.name].data = item
              const key = this.mergeData[item.name].key
              this.form[key] = item.thresholdValue
            }
          }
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
      this.emitData(data, '对账调度策略')
    },
    changeUnit(unit) {
      const data = {
        val: this.form.billVal,
        unit,
      }
      this.emitData(data, '对账调度策略')
    },
    changeBill(val) {
      this.emitData(val, '自主销账策略')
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
