<template>
  <div class="read-policy">
    <el-form
      :model="readPolicyConfig"
      ref="policyForm"
      :rules="readRule"
      size="small"
      label-width="180px"
    >
      <div class="header-title">读取策略</div>
      <el-row :gutter="20" class="sec-wrap">
        <el-col :span="24">
          <el-form-item label="读取方式：" prop="scanType">
            <el-radio-group
              v-model="readPolicyConfig.scanType"
              @change="scanTypeChange"
            >
              <el-radio label="key">key值模式</el-radio>
              <el-radio label="all">全量模式</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="数据结构：" prop="keyType">
            <el-select
              v-model="readPolicyConfig.keyType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                label="List"
                value="List"
                v-if="readPolicyConfig.scanType === 'key'"
              ></el-option>
              <el-option
                label="String"
                value="String"
                v-if="readPolicyConfig.scanType === 'all'"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="value格式：" prop="valueType">
            <el-select
              v-model="readPolicyConfig.valueType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                label="json"
                value="json"
                v-if="readPolicyConfig.scanType === 'key'"
              ></el-option>
              <el-option
                label="文本"
                value="txt"
                v-if="readPolicyConfig.scanType === 'all'"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="value字段分隔符：" prop="valueFieldDelimiter">
            <el-select
              v-model="valueFieldDelimiterSelect"
              @change="fieldDelimiterChange"
              placeholder="请选择"
              :disabled="readPolicyConfig.valueType != 'txt'"
              style="width: 80px; margin-right: 10px"
            >
              <el-option label="其他" value="其他"></el-option>
              <el-option label="tab符" value="tab符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
            </el-select>
            <el-input
              v-model="readPolicyConfig.valueFieldDelimiter"
              :disabled="readPolicyConfig.valueType != 'txt'"
              placeholder="请输入"
              style="width: calc(100% - 90px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="key值=：" prop="key">
            <el-input
              v-model.trim="readPolicyConfig.key"
              placeholder="请输入"
            ></el-input>

            <el-popover
              placement="right"
              trigger="hover"
              width="200"
              v-if="readPolicyConfig.scanType === 'all'"
            >
              <div style="max-width: 300px">
                <p>1、为空表示全量读取</p>
                <p>2、571*,572*表示筛选前缀是571和572的读取</p>
                <p>3、571,572表示筛选key值是571和572的读取</p>
              </div>

              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="队列读取顺序："
            prop="list_read_direction"
            v-if="readPolicyConfig.scanType === 'key'"
          >
            <el-select
              v-model="readPolicyConfig.list_read_direction"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                label="从表头开始，读取全部数据"
                value="left"
              ></el-option>
              <el-option
                label="从表尾开始，读取全部数据"
                value="right"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="删除已读数据："
            v-if="readPolicyConfig.scanType === 'key'"
          >
            <el-radio v-model="readPolicyConfig.delete" label="true"
              >是</el-radio
            >
            <el-radio v-model="readPolicyConfig.delete" label="false"
              >否</el-radio
            >
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="批量读取规模："
            v-if="readPolicyConfig.scanType === 'all'"
            prop="keyBatchSize"
          >
            <el-input-number
              v-model="readPolicyConfig.keyBatchSize"
              :min="0"
              style="width: 100%"
            ></el-input-number>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
export default {
  components: {
    ElIconQuestion,
  },
  name: 'readPolicy',
  data() {
    return {
      loadingSelect: false,
      readPolicyConfig: {
        keyType: 'List', // 数据结构
        valueType: 'json', // value格式
        valueFieldDelimiter: '', // value字段分隔符
        key: '', // key值=
        list_read_direction: 'left', // 队列读取顺序
        delete: 'false',
        scanType: 'key',
        keyBatchSize: 100000,
      },
      valueFieldDelimiterSelect: '其他',
      readRule: {
        keyType: [{ required: true, message: '请选择', trigger: 'change' }],
        key: [{ required: true, message: '请输入', trigger: 'change' }],
        list_read_direction: [
          { required: true, message: '请选择', trigger: 'change' },
        ],

        valueType: [{ required: false, message: '请选择', trigger: 'change' }],
        valueFieldDelimiter: [
          { required: false, message: '请选择', trigger: 'change' },
        ],
        keyBatchSize: [
          { required: false, message: '请输入', trigger: 'input' },
        ],
      },
    }
  },
  // computed: {
  //   readRule() {
  //     return this.readPolicyConfig.scanType === "key"
  //       ? {
  //           keyType: [{ required: true, message: "请选择", trigger: "change" }],
  //           key: [{ required: true, message: "请输入", trigger: "change" }],
  //           list_read_direction: [
  //             { required: true, message: "请选择", trigger: "change" },
  //           ],
  //         }
  //       : {
  //           keyType: [{ required: true, message: "请选择", trigger: "change" }],
  //           valueType: [
  //             { required: true, message: "请选择", trigger: "change" },
  //           ],
  //           valueFieldDelimiter: [
  //             { required: true, message: "请选择", trigger: "change" },
  //           ],
  //           keyBatchSize: [
  //             { required: true, message: "请输入", trigger: "input" },
  //           ],
  //         };
  //   },
  // },
  watch: {
    // 字段分隔符change
    valueFieldDelimiterSelect(val) {
      if (val == 'tab符') {
        this.readPolicyConfig.valueFieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.readPolicyConfig.valueFieldDelimiter = ','
      } else if (val == '空格') {
        this.readPolicyConfig.valueFieldDelimiter = ' '
      }
    },
  },
  created() {},
  methods: {
    scanTypeChange(val) {
      this.readPolicyConfig.keyType = val === 'key' ? 'List' : 'String'
      this.readPolicyConfig.valueType = val === 'key' ? 'json' : 'txt'
      this.valueFieldDelimiterSelect = val === 'key' ? '其他' : 'tab符'
      this.readPolicyConfig.valueFieldDelimiter = val === 'key' ? '' : '\\t'
      this.readPolicyConfig.key = ''

      this.$set(this.readRule.key[0], 'required', val === 'key')
      this.$set(this.readRule.list_read_direction[0], 'required', val === 'key')

      this.$set(this.readRule.valueType[0], 'required', val === 'all')
      this.$set(this.readRule.valueFieldDelimiter[0], 'required', val === 'all')
      this.$set(this.readRule.keyBatchSize[0], 'required', val === 'all')

      this.$forceUpdate()

      this.$nextTick(() => {
        this.$refs.policyForm.validate()
        console.log(this.$refs.policyForm)
      })
    },
    // 回显读取策略(处理一些不能直接回显的字段)
    initRuleParameter(ruleParameter) {
      const { scanType } = ruleParameter

      this.scanTypeChange(scanType)

      Object.assign(this.readPolicyConfig, ruleParameter)
      // 处理字段分隔符
      this.dealFieldDelimiter()
    },
    dealFieldDelimiter() {
      let fieldDelimiterMap = {
        '\\t': 'tab符',
        ',': '逗号',
        ' ': '空格',
      }
      this.fieldDelimiterSelect =
        fieldDelimiterMap[this.readPolicyConfig.valueFieldDelimiter] || '其他'
    },
    fieldDelimiterChange(val) {
      if (val == '其他') {
        this.readPolicyConfig.valueFieldDelimiter = ''
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.el-icon-question {
  color: #999999;
  position: absolute;
  top: 10px;
  right: -20px;
}
.textSuffix {
  position: absolute;
  right: -20px;
}
.inputSpan-disabled {
  display: inline-block;
  width: 100px;
  height: 32px;
  background-color: #f5f7fa;
}

.el-row {
  margin: 8px 0px 12px;
  padding: 12px 0px;
  border-bottom: 0px;
  border-left: 0px;
  border-right: 0px;
  span {
    display: table-cell;
  }
}
</style>
