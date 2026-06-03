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
          <el-form-item label="数据起始时间：" prop="incrementLowerLimit">
            <el-date-picker
              key="1"
              v-model="readPolicyConfig.incrementLowerLimit"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              style="width: 100%"
              placeholder="选择日期时间"
            >
            </el-date-picker>
            <el-popover placement="right" trigger="hover">
              <span>小于该值数据记录不予读取</span>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据截止时间：" prop="incrementUpperLimit">
            <el-date-picker
              key="3"
              v-model="readPolicyConfig.incrementUpperLimit"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              style="width: 100%"
              placeholder="选择日期时间"
            >
            </el-date-picker>
            <el-popover placement="right" trigger="hover" width="200">
              <span>大于该值数据记录不予读取</span>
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
      readPolicyConfig: {
        incrementLowerLimit: '', // 增量下限值
        incrementUpperLimit: '', // 增量上限值
      },
      readRule: {},
    }
  },
  created() {},
  methods: {
    // 回显读取策略
    initRuleParameter(ruleParameter) {
      Object.assign(this.readPolicyConfig, ruleParameter)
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
