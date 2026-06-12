<template>
  <div class="read-policy">
    <el-form
      :model="ruleParameter"
      ref="policyForm"
      :rules="writeRule"
      size="small"
      label-width="180px"
    >
      <div class="header-title">输出策略</div>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="序列化格式：" prop="serialFormat">
            <el-select
              v-model="ruleParameter.serialFormat"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="字符串(单消息体多记录)" value="txt"></el-option>
              <el-option
                label="字符串(单消息体单记录)"
                value="txtSingle"
              ></el-option>
              <el-option label="json(单层结构)" value="json"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="行分隔符：">
            <el-select
              v-model="lineSeparatorSelect"
              @change="lineSeparatorChange"
              placeholder="请选择"
              style="width: 100px; margin-right: 10px"
            >
              <el-option label="回车换行" value="回车换行"></el-option>
              <el-option label="换行" value="换行"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
            <el-input
              v-model="ruleParameter.lineSeparator"
              :disabled="lineSeparatorSelect != '其他'"
              placeholder="请输入"
              style="width: calc(100% - 110px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="字段分隔符：">
            <el-select
              v-model="fieldDelimiterSelect"
              @change="fieldDelimiterChange"
              placeholder="请选择"
              style="width: 80px; margin-right: 10px"
            >
              <el-option label="tab符" value="tab符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
            <el-input
              v-model="ruleParameter.fieldDelimiter"
              :disabled="fieldDelimiterSelect != '其他'"
              placeholder="请输入"
              style="width: calc(100% - 90px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="批量输出规模：" prop="batchNum">
            <el-input-number
              v-model="ruleParameter.batchNum"
              controls-position="right"
              :min="0"
              :precision="0"
              style="width: 100%"
            ></el-input-number>
            <span class="textSuffix">条/次</span>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
export default {
  name: 'writePolicy',
  props: {
    ruleParameter: {
      type: null
    }
  },
  data() {
    return {
      loadingSelect: false,
      fieldInfo: [],
      lineSeparatorSelect: '回车换行',
      fieldDelimiterSelect: 'tab符', // 字段分隔符
      writeRule: {
        serialFormat: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        batchNum: [{ required: true, message: '请输入', trigger: 'change' }],
      },
    }
  },
  watch: {
    // 字段分隔符change
    lineSeparatorSelect(val) {
      if (val == '回车换行') {
        this.ruleParameter.lineSeparator = '\\r\\n'
      } else if (val == '换行') {
        this.ruleParameter.lineSeparator = '\\n'
      }
    },
    // 字段分隔符change
    fieldDelimiterSelect(val) {
      if (val == 'tab符') {
        this.ruleParameter.fieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.ruleParameter.fieldDelimiter = ','
      } else if (val == '空格') {
        this.ruleParameter.fieldDelimiter = '\\b'
      }
    },
  },
  created() {
    //序列化格式
    this.ruleParameter.serialFormat = 'txt'

    // 行分隔符回显
    if (this.ruleParameter.lineSeparator) {
      let lineSeparatorMap = {
        '\\r\\n': '回车换行',
        '\\n': '换行',
      }
      this.lineSeparatorSelect =
        lineSeparatorMap[this.ruleParameter.lineSeparator] || '其他'
    }
    // 字段分隔符回显
    if (this.ruleParameter.fieldDelimiter) {
      let fieldDelimiterMap = {
        '\\t': 'tab符',
        ',': '逗号',
        '\\b': '空格',
      }
      this.fieldDelimiterSelect =
        fieldDelimiterMap[this.ruleParameter.fieldDelimiter] || '其他'
    }
  },
  methods: {
    lineSeparatorChange(val) {
      if (val == '其他') {
        this.ruleParameter.lineSeparator = ''
      }
    },
    fieldDelimiterChange(val) {
      if (val == '其他') {
        this.ruleParameter.fieldDelimiter = ''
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
  width: 50px;
  position: absolute;
  right: -55px;
}
</style>
