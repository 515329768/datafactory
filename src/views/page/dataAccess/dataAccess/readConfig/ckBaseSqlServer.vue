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
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="读取模式：" prop="extractMode">
            <el-radio-group
              v-model="readPolicyConfig.extractMode"
              @change="extractModeChange"
            >
              <el-radio label="all">全量</el-radio>
              <el-radio label="inc">增量</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="增量字段名："
            prop="incrementField"
            :rules="[
              {
                required: readPolicyConfig.extractMode == 'inc',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="readPolicyConfig.incrementField"
              :disabled="readPolicyConfig.extractMode == 'all'"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                :label="item.text"
                :value="item.value"
                :key="item.value"
                v-for="item in fieldInfo"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="增量字段类型："
            prop="incrementFieldType"
            :rules="[
              {
                required: readPolicyConfig.extractMode == 'inc',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="readPolicyConfig.incrementFieldType"
              @change="incrementFieldTypeChange"
              :disabled="readPolicyConfig.extractMode == 'all'"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="date" value="date"></el-option>
              <el-option label="datestring" value="datestring"></el-option>
              <el-option label="int" value="int"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="增量字段表达式："
            prop="incrementValueExpression"
            :rules="[
              {
                required:
                  readPolicyConfig.extractMode == 'inc' &&
                  readPolicyConfig.incrementFieldType != 'int',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="readPolicyConfig.incrementValueExpression"
              :disabled="
                readPolicyConfig.extractMode == 'all' ||
                readPolicyConfig.incrementFieldType == 'int'
              "
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="item in timeFormat"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="增量下限值：" prop="incrementLowerLimit">
            <el-date-picker
              v-if="readPolicyConfig.incrementFieldType != 'int'"
              key="1"
              :disabled="readPolicyConfig.extractMode == 'all'"
              v-model="readPolicyConfig.incrementLowerLimit"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              style="width: 100%"
              placeholder="选择日期时间"
            >
            </el-date-picker>
            <el-input
              v-else
              key="2"
              v-model="readPolicyConfig.incrementLowerLimit"
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="readPolicyConfig.extractMode == 'all'"
              placeholder="请输入"
            ></el-input>
            <el-popover placement="right" trigger="hover">
              <span>读取大于该值的数据记录</span>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="增量上限值：" prop="incrementUpperLimit">
            <el-date-picker
              v-if="readPolicyConfig.incrementFieldType != 'int'"
              key="3"
              :disabled="readPolicyConfig.extractMode == 'all'"
              v-model="readPolicyConfig.incrementUpperLimit"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              style="width: 100%"
              placeholder="选择日期时间"
            >
            </el-date-picker>
            <el-input
              v-else
              key="4"
              v-model="readPolicyConfig.incrementUpperLimit"
              oninput="value=value.replace(/[^\d.]/g, '')"
              :disabled="readPolicyConfig.extractMode == 'all'"
              placeholder="请输入"
            ></el-input>
            <el-popover placement="right" trigger="hover" width="200">
              <span>读取小于等于该值的数据记录</span>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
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
        extractMode: 'all', // 读取模式
        incrementField: '', // 增量字段名
        incrementFieldType: '', // 增量字段类型
        incrementValueExpression: '', // 增量字段表达式
        incrementLowerLimit: '', // 增量下限值
        incrementUpperLimit: '', // 增量上限值
      },
      readRule: {},
      fieldInfo: [],
      timeFormat: [
        {
          label: 'yyyy-MM-dd HH:mm:ss',
          value: 'yyyy-MM-dd HH:mm:ss',
        },
        {
          label: 'yyyy/MM/dd HH:mm:ss',
          value: 'yyyy/MM/dd HH:mm:ss',
        },
        {
          label: 'yyyy/MM/dd HH:mm:ss.SSS',
          value: 'yyyy/MM/dd HH:mm:ss.SSS',
        },
        {
          label: 'yyyy-MM-dd HH:mm:ss.SSS',
          value: 'yyyy-MM-dd HH:mm:ss.SSS',
        },
        {
          label: 'yyyyMMddHHmmss',
          value: 'yyyyMMddHHmmss',
        },
        {
          label: 'yyyyMMddHHmmssSSS',
          value: 'yyyyMMddHHmmssSSS',
        },
        {
          label: 'yyyy/MM/dd',
          value: 'yyyy/MM/dd',
        },
        {
          label: 'yyyy-MM-dd',
          value: 'yyyy-MM-dd',
        },
        {
          label: 'yyyyMMdd',
          value: 'yyyyMMdd',
        },
        {
          label: 'HH:mm:ss',
          value: 'HH:mm:ss',
        },
        {
          label: 'HHmmss',
          value: 'HHmmss',
        },
      ],
    }
  },
  methods: {
    // 回显读取策略
    initRuleParameter(ruleParameter) {
      Object.assign(this.readPolicyConfig, ruleParameter)
    },

    extractModeChange(val) {
      if (val == 'all') {
        this.readPolicyConfig.incrementField = ''
        this.readPolicyConfig.incrementFieldType = ''
        this.readPolicyConfig.incrementValueExpression = ''
        this.readPolicyConfig.incrementLowerLimit = ''
        this.readPolicyConfig.incrementUpperLimit = ''
      }
    },
    incrementFieldTypeChange(val) {
      this.readPolicyConfig.incrementUpperLimit = ''
      this.readPolicyConfig.incrementLowerLimit = ''
      if (val == 'int') {
        this.readPolicyConfig.incrementValueExpression = ''
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.el-icon-question {
  color: #999999;
  position: absolute;
  top: 7px;
  right: -20px;
}
.textSuffix {
  position: absolute;
  right: -20px;
}
</style>
