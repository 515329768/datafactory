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
          <el-form-item label="数据结构：" prop="keyType">
            <el-select
              v-model="ruleParameter.keyType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="List" value="List"></el-option>
              <el-option label="String" value="String"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="value格式：" prop="valueType">
            <el-select
              v-model="ruleParameter.valueType"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                :disabled="ruleParameter.keyType != 'List'"
                label="json"
                value="json"
              ></el-option>
              <el-option label="文本" value="txt"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            prop="valueFieldDelimiter"
            label="value字段分隔符："
            :rules="[
              {
                required: ruleParameter.valueType == 'txt',
                message: '不能为空',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="valueFieldDelimiterSelect"
              @change="valueFieldDelimiterChange"
              :disabled="ruleParameter.valueType != 'txt'"
              placeholder="请选择"
              style="width: 100px; margin-right: 10px"
            >
              <el-option label="其他" value="其他"></el-option>
              <el-option label="tab制表符" value="tab制表符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
            </el-select>
            <el-input
              v-model="ruleParameter.valueFieldDelimiter"
              :disabled="
                valueFieldDelimiterSelect != '其他' ||
                ruleParameter.valueType != 'txt'
              "
              placeholder="请输入"
              style="width: calc(100% - 110px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="key值：" prop="keySource">
            <el-radio v-model="ruleParameter.keySource" label="1"
              >取字段内容</el-radio
            >
            <el-radio v-model="ruleParameter.keySource" label="2"
              >固定常量</el-radio
            >
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="key值=："
            prop="key"
            :rules="[
              {
                required: ruleParameter.keySource == '2',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-input
              v-model="ruleParameter.key"
              placeholder="请输入"
              :disabled="ruleParameter.keySource == '1'"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="Key字段分隔符：">
            <el-select
              v-model="keyFieldDelimiterSelect"
              @change="keyFieldDelimiterChange"
              :disabled="ruleParameter.keySource != '1'"
              placeholder="请选择"
              style="width: 100px; margin-right: 10px"
            >
              <el-option label="其他" value="其他"></el-option>
              <el-option label="tab制表符" value="tab制表符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
            </el-select>
            <el-input
              v-model="ruleParameter.keyFieldDelimiter"
              :disabled="
                keyFieldDelimiterSelect != '其他' ||
                ruleParameter.keySource != '1'
              "
              placeholder="请输入"
              style="width: calc(100% - 110px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="入库方式：">
            <el-radio v-model="ruleParameter.list_write_direction" label="rpush"
              >插入表尾</el-radio
            >
            <el-radio v-model="ruleParameter.list_write_direction" label="lpush"
              >插入表头</el-radio
            >
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="批量输出规模：" prop="batchSize">
            <el-input-number
              v-model="ruleParameter.batchSize"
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
      type: Object,
      defalut: {},
    },
    fieldInfo: {
      type: Array,
      default: [],
    },
  },
  data() {
    return {
      loadingSelect: false,
      valueFieldDelimiterSelect: '其他', // 字段分隔符
      keyFieldDelimiterSelect: '其他', // 字段分隔符
      keySource: 1,
      writeRule: {
        keyType: [{ required: true, message: '请选择', trigger: 'change' }],
        keySource: [{ required: true, message: '请选择', trigger: 'change' }],
        batchSize: [{ required: true, message: '请输入', trigger: 'change' }],
      },
    }
  },
  watch: {
    // 字段分隔符change
    valueFieldDelimiterSelect(val) {
      if (val == 'tab制表符') {
        this.ruleParameter.valueFieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.ruleParameter.valueFieldDelimiter = ','
      } else if (val == '空格') {
        this.ruleParameter.valueFieldDelimiter = ' '
      }
    },
    keyFieldDelimiterSelect(val) {
      if (val == 'tab制表符') {
        this.ruleParameter.keyFieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.ruleParameter.keyFieldDelimiter = ','
      } else if (val == '空格') {
        this.ruleParameter.keyFieldDelimiter = ' '
      }
    },
  },
  created() {
    // Value字段分隔符回显
    if (this.ruleParameter.valueFieldDelimiter) {
      let fieldDelimiterMap = {
        '\\t': 'tab制表符',
        ',': '逗号',
        ' ': '空格',
      }
      this.valueFieldDelimiterSelect =
        fieldDelimiterMap[this.ruleParameter.valueFieldDelimiter] || '其他'
    }

    // Key字段分隔符
    if (this.ruleParameter.keyFieldDelimiter) {
      let fieldDelimiterMap = {
        '\\t': 'tab制表符',
        ',': '逗号',
        ' ': '空格',
      }
      this.keyFieldDelimiterSelect =
        fieldDelimiterMap[this.ruleParameter.keyFieldDelimiter] || '其他'
    }

    // key来源
    if (this.ruleParameter.keySource) {
      this.keySource = this.ruleParameter.keySource
    }
  },
  methods: {
    taskHandleGetResource() {
      //Value字段分隔符回显
      if (this.ruleParameter.valueFieldDelimiter) {
        let fieldDelimiterMap = {
          '\\t': 'tab制表符',
          ',': '逗号',
          ' ': '空格',
        }
        this.valueFieldDelimiterSelect =
          fieldDelimiterMap[this.ruleParameter.valueFieldDelimiter] || '其他'
      }

      // Key字段分隔符回显
      if (this.ruleParameter.keyFieldDelimiter) {
        let fieldDelimiterMap = {
          '\\t': 'tab制表符',
          ',': '逗号',
          ' ': '空格',
        }
        this.keyFieldDelimiterSelect =
          fieldDelimiterMap[this.ruleParameter.keyFieldDelimiter] || '其他'
      }
    },

    valueFieldDelimiterChange(val) {
      if (val == 'tab制表符') {
        this.ruleParameter.valueFieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.ruleParameter.valueFieldDelimiter = ','
      } else if (val == '空格') {
        this.ruleParameter.valueFieldDelimiter = ' '
      } else if (val == '其他') {
        this.ruleParameter.valueFieldDelimiter = ''
      }
    },
    keyFieldDelimiterChange(val) {
      if (val == 'tab制表符') {
        this.ruleParameter.keyFieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.ruleParameter.keyFieldDelimiter = ','
      } else if (val == '空格') {
        this.ruleParameter.keyFieldDelimiter = ' '
      } else if (val == '其他') {
        this.ruleParameter.keyFieldDelimiter = ''
      }
    },

    querySearch(queryString, cb) {
      var restaurants = [{ value: '[today]' }, { value: '[today]-1' }]
      // 调用 callback 返回建议列表的数据
      cb(restaurants)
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
  right: -40px;
}
</style>
