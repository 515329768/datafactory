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
          <el-form-item label="序列化格式：" prop="serialFormat">
            <el-select
              v-model="readPolicyConfig.serialFormat"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="字符串(单消息体多记录)" value="txt"></el-option>
              <!-- <el-option label="字符串(单消息体单记录)" value="txtSingle" ></el-option> -->
              <el-option label="json(单层结构)" value="json"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="行分隔符："
            prop="lineSeparator"
            :rules="[
              {
                required: readPolicyConfig.serialFormat == 'texts',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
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
              v-model="readPolicyConfig.lineSeparator"
              :disabled="lineSeparatorSelect != '其他'"
              placeholder="请输入"
              style="width: calc(100% - 110px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="字段分隔符："
            prop="fieldDelimiter"
            :rules="[
              {
                required: readPolicyConfig.serialFormat != 'json',
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="fieldDelimiterSelect"
              @change="fieldDelimiterChange"
              placeholder="请选择"
              style="width: 90px; margin-right: 10px"
            >
              <el-option label="tab符" value="tab符"></el-option>
              <el-option label="逗号" value="逗号"></el-option>
              <el-option label="空格" value="空格"></el-option>
              <el-option label="其他" value="其他"></el-option>
            </el-select>
            <el-input
              v-model="readPolicyConfig.fieldDelimiter"
              :disabled="fieldDelimiterSelect != '其他'"
              placeholder="请输入"
              style="width: calc(100% - 100px)"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label=" 编码格式：" prop="encoding">
            <el-select
              v-model="readPolicyConfig.encoding"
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
          <el-form-item label="消费组标识：" prop="group">
            <!-- 数字+字母组合 -->
            <el-input
              v-model.trim="readPolicyConfig.group"
              :maxlength="50"
              oninput="value=value.replace(/[\W]/g, '')"
              placeholder="请输入"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="消费模式：">
            <el-select
              v-model="readPolicyConfig.mode"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                label="从初始数据开始读取"
                value="earliest"
              ></el-option>
              <el-option label="从最新数据开始读取" value="latest"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="读取分区：" prop="partitions">
            <el-select
              v-model="readPolicyConfig.partitions"
              multiple
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="item in partitionsList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="获取次数：" prop="fetchNum">
            <el-input-number
              v-model="readPolicyConfig.fetchNum"
              controls-position="right"
              :min="1"
              :precision="0"
              style="width: 100%"
            />

            <el-popover placement="right" trigger="hover" width="200">
              <span>
                说明<br />
                从kafka上未拉到数据时，进行重试的次数<br />
                <b>特别注意：</b
                >当输出目标为数据库并且需要清空表时，此配置需配置10或以上，以确保能一次性获取完<br />
              </span>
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
        serialFormat: 'texts', // 序列化格式
        lineSeparator: '\\r\\n', // 行分隔符
        fieldDelimiter: '\\t', // 字段分隔符
        encoding: 'UTF-8', // 编码格式
        group: '', // 消费组标识
        mode: 'earliest', // 消费模式
        partitions: [],
        fetchNum: 10, //获取次数
      },
      lineSeparatorSelect: '回车换行',
      fieldDelimiterSelect: 'tab符',
      readRule: {
        topic: [{ required: true, message: '请选择', trigger: 'change' }],
        serialFormat: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        encoding: [{ required: true, message: '请选择', trigger: 'change' }],
        group: [{ required: true, message: '请输入', trigger: 'change' }],
      },
      partitionsList: [],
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
    // 行分隔符change
    lineSeparatorSelect(val) {
      if (val == '回车换行') {
        this.readPolicyConfig.lineSeparator = '\\r\\n'
      } else if (val == '换行') {
        this.readPolicyConfig.lineSeparator = '\\n'
      }
    },
  },
  created() {},
  methods: {
    // 回显读取策略(处理一些不能直接回显的字段)
    initRuleParameter(ruleParameter) {
      Object.assign(this.readPolicyConfig, ruleParameter)
      // 处理字段分隔符、行分隔符回显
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

      let lineSeparatorMap = {
        '\\r\\n': '回车换行',
        '\\n': '换行',
      }
      this.lineSeparatorSelect =
        lineSeparatorMap[this.readPolicyConfig.lineSeparator] || '其他'
    },
    fieldDelimiterChange(val) {
      if (val == '其他') {
        this.readPolicyConfig.fieldDelimiter = ''
      }
    },
    lineSeparatorChange() {
      if (val == '其他') {
        this.readPolicyConfig.lineSeparator = ''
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
.inputSpan-disabled {
  display: inline-block;
  width: 100px;
  height: 32px;
  background-color: #f5f7fa;
}
</style>
