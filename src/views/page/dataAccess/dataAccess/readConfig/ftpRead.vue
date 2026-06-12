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
        <el-col :span="8">
          <el-form-item label="文件类型：" prop="readType">
            <el-select
              v-model="readPolicyConfig.readType"
              @change="readTypeChange"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="结构化" value="text"></el-option>
              <el-option label="半结构化" value="file"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="压缩类型：" prop="compress">
            <el-select
              v-model="readPolicyConfig.compress"
              clearable
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="zip" value="zip"></el-option>
              <el-option label="rar" value="rar"></el-option>
              <el-option label="gz" value="gz"></el-option>
              <el-option label="tar" value="tar"></el-option>
              <el-option label="lz4" value="lz4"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col
          :span="8"
          v-if="dataSourceType === 'ftp' && readPolicyConfig.compress"
        >
          <el-form-item label="解压密码：" prop="decompressPassword">
            <el-input
              v-model="readPolicyConfig.decompressPassword"
              clearable
              placeholder="请输入"
              style="width: 100%"
              type="password"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="readPolicyConfig.compress">
          <el-form-item label="压缩文件编码格式：" prop="compressFileEncode">
            <el-select
              v-model="readPolicyConfig.compressFileEncode"
              :disabled="readPolicyConfig.readType == 'file'"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="UTF-8" value="UTF-8"></el-option>
              <el-option label="GBK" value="GBK"></el-option>
              <el-option label="GBK2312" value="GBK2312"></el-option>
              <el-option label="ASCII" value="ASCII"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="数据文件编码格式："
            prop="dataFileEncode"
            :rules="[
              {
                required: readPolicyConfig.readType == 'text',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="readPolicyConfig.dataFileEncode"
              :disabled="readPolicyConfig.readType == 'file'"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="UTF-8" value="UTF-8"></el-option>
              <el-option label="GBK" value="GBK"></el-option>
              <el-option label="GBK2312" value="GBK2312"></el-option>
              <el-option label="ASCII" value="ASCII"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="文件名后缀：" prop="fileSuffix">
            <el-select
              v-model="readPolicyConfig.fileSuffix"
              clearable
              placeholder="请选择"
              style="width: 100%"
              filterable
            >
              <el-option
                v-for="item in readPolicyConfig.readType == 'text'
                  ? testSuffixList
                  : fileSuffixList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label=" 文件名通配符：" prop="fileNamePattern">
            <el-input
              v-model="readPolicyConfig.fileNamePattern"
              placeholder="请输入"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="字段分隔符："
            prop="fieldDelimiter"
            :rules="[
              {
                required: readPolicyConfig.readType == 'text',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="fieldDelimiterSelect"
              @change="fieldDelimiterChange"
              :disabled="readPolicyConfig.readType == 'file'"
              placeholder="请选择"
              style="width: 80px; margin-right: 10px"
            >
              <el-option label="tab符" value="tab符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
            <el-input
              v-model="readPolicyConfig.fieldDelimiter"
              :disabled="
                fieldDelimiterSelect != '其他' ||
                readPolicyConfig.readType == 'file'
              "
              placeholder="请输入"
              style="width: calc(100% - 90px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="读取起始位置：" prop="skipHeaderNum">
            <el-input-number
              v-model="readPolicyConfig.skipHeaderNum"
              controls-position="right"
              :min="1"
              :precision="0"
              style="width: 100%"
            ></el-input-number>
            <span class="textSuffix">行</span>
          </el-form-item>
        </el-col>

        <el-col
          v-if="dataSourceType === 'ftp' && readPolicyConfig.compress"
          :span="0"
          style="height: 45px"
        ></el-col>
        <el-col
          v-else-if="readPolicyConfig.compress"
          :span="8"
          style="height: 45px"
        ></el-col>
        <el-col v-else :span="16" style="height: 45px"></el-col>

        <el-col :span="8">
          <el-form-item label="读取模式：" prop="extractMode">
            <el-radio-group
              v-model="readPolicyConfig.extractMode"
              @change="extractModeChange"
            >
              <el-radio label="inc">增量</el-radio>
              <el-radio label="all">批量</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            :label="
              readPolicyConfig.extractMode == 'inc'
                ? '增量初始值：'
                : '读取范围：'
            "
            prop="incrementLowerLimit"
            :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
          >
            <div v-if="readPolicyConfig.extractMode == 'inc'">
              <el-date-picker
                key="1"
                v-model="readPolicyConfig.incrementLowerLimit"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                style="width: 100%"
                placeholder="选择日期时间"
              ></el-date-picker>
              <el-popover placement="right" trigger="hover" width="200">
                <span
                  >根据文件修改时间与增量初始值进行比较，只读修改时间晚于增量初始值的文件</span
                >
                <el-icon style="color: #999999; margin-left: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </div>
            <div v-else>
              <el-date-picker
                key="2"
                v-model="incRangeTime"
                @change="incRangeTimeChange"
                type="datetimerange"
                value-format="yyyy-MM-dd HH:mm:ss"
                style="width: 100%"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              ></el-date-picker>
              <el-popover placement="right" trigger="hover" width="200">
                <span>只处理文件修改时间在设定时间范围内的文件</span>
                <el-icon style="color: #999999; margin-left: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="清除原文件：" prop="delFile">
            <el-radio v-model="readPolicyConfig.delFile" label="true"
              >是</el-radio
            >
            <el-radio v-model="readPolicyConfig.delFile" label="false"
              >否</el-radio
            >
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
  props: {
    dataSourceType: {
      type: null
    }
  },
  data() {
    return {
      loadingSelect: false,
      readPolicyConfig: {
        readType: 'text', // 文件类型
        compress: '', // 压缩类型
        dataFileEncode: 'UTF-8', // 数据文件编码格式
        compressFileEncode: 'UTF-8', // 压缩文件编码格式
        fileSuffix: 'txt', // 文件名后缀
        fileNamePattern: '', // 文件名通配符
        fieldDelimiter: '', // 字段分隔符
        extractMode: 'inc', // 读取模式
        skipHeaderNum: 1, // 读取起始位置
        incrementLowerLimit: '', // 增量初始值
        incrementUpperLimit: '',
        delFile: 'false', // 清除源文件
        decompressPassword: '',
        isRecursion: 1, //是否递归 1:否  2:是
      },
      fieldDelimiterSelect: '', // 字段分隔符
      incRangeTime: [],
      readRule: {
        readType: [{ required: true, message: '请选择', trigger: 'change' }],
      },
      testSuffixList: [
        {
          label: 'txt',
          value: 'txt',
        },
        {
          label: 'bcp',
          value: 'bcp',
        },
        {
          label: 'csv',
          value: 'csv',
        },
        {
          label: 'xls',
          value: 'xls',
        },
        {
          label: 'xlsx',
          value: 'xlsx',
        },
        {
          label: 'nb',
          value: 'nb',
        },
        {
          label: 'bat',
          value: 'bat',
        },
      ],
      fileSuffixList: [
        {
          label: 'json',
          value: 'json',
        },
      ],
    }
  },
  watch: {
    // 字段分隔符change
    fieldDelimiterSelect(val) {
      if (val == 'tab符') {
        this.readPolicyConfig.fieldDelimiter = '\\t'
      } else if (val == '逗号') {
        this.readPolicyConfig.fieldDelimiter = ','
      } else if (val == '空格') {
        this.readPolicyConfig.fieldDelimiter = '\\b'
      }
    },
  },
  created() {},
  methods: {
    // 从编辑进来回显读取策略(+处理一些不能直接回显的字段)
    initRuleParameter(ruleParameter) {
      if (ruleParameter.extractMode == 'all') {
        // 批量读取模式
        this.incRangeTime = [
          ruleParameter.incrementLowerLimit,
          ruleParameter.incrementUpperLimit,
        ]
      }
      Object.assign(this.readPolicyConfig, ruleParameter)

      // 处理字段分隔符回显
      this.dealFieldDelimiter()
    },
    dealFieldDelimiter() {
      let fieldDelimiterMap = {
        '\\t': 'tab符',
        ',': '逗号',
        '\\b': '空格',
      }
      this.fieldDelimiterSelect =
        fieldDelimiterMap[this.readPolicyConfig.fieldDelimiter] || '其他'
    },
    fieldDelimiterChange(val) {
      if (val == '其他') {
        this.readPolicyConfig.fieldDelimiter = ''
      }
    },
    // 文件类型change
    readTypeChange(val) {
      this.readPolicyConfig.compressFileEncode = 'UTF-8'
      this.readPolicyConfig.dataFileEncode = 'UTF-8'
      this.readPolicyConfig.fieldDelimiter = ''
      this.fieldDelimiterSelect = ''
      if (val == 'text') {
        this.readPolicyConfig.fileSuffix = 'txt'
      } else {
        this.readPolicyConfig.fileSuffix = 'json'
      }
    },
    // 读取模式change
    extractModeChange(val) {
      this.readPolicyConfig.incrementLowerLimit = '2020-01-01 00:00:01'
      this.readPolicyConfig.incrementUpperLimit = ''
      this.incRangeTime = []
    },
    incRangeTimeChange(val) {
      this.readPolicyConfig.incrementLowerLimit = (val && val[0]) || ''
      this.readPolicyConfig.incrementUpperLimit = (val && val[1]) || ''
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
