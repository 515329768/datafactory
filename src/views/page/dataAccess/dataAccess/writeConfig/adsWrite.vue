<template>
  <div class="read-policy">
    <el-form
      :model="ruleParameter"
      ref="policyForm"
      :rules="writeRule"
      size="small"
      label-width="180px"
    >
      <div class="header-title">表类型</div>
      <el-row :gutter="20">
        <el-col :span="8">
          <!-- 分区表  非分区表 -->
          <el-form-item label="表类型:" prop="name">
            <el-select
              v-model="ruleParameter.tableType"
              clearable
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="未知" value="未知"></el-option>
              <el-option label="分区表" value="分区表"></el-option>
              <el-option label="非分区表" value="非分区表"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" v-show="this.ruleParameter.tableType == '分区表'">
        <el-col :span="8">
          <el-form-item label="分区1字段名：" prop="partition1">
            <el-select
              v-model="ruleParameter.partition1"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                :label="item.label"
                :value="item.value"
                :key="item.value"
                v-for="item in fieldInfo"
              ></el-option>
            </el-select>
            <el-popover placement="right" trigger="hover" width="200">
              <span>说明<br />写入目标一级分区的位置</span>
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" v-show="this.ruleParameter.tableType == '分区表'">
        <el-col :span="16">
          <el-form-item label="分区2配置：">
            <el-form-item>
              <el-radio
                @change="opeChange"
                v-model="ruleParameter.ope"
                :label="true"
                style="width: 100%"
              >
                指定分区入库：
                <el-select
                  v-model="ruleParameter.partition2"
                  :disabled="!disabledTable"
                  placeholder="请选择"
                  style="width: calc(50% - 75px)"
                >
                  <el-option
                    :label="item.label"
                    :value="item.value"
                    :key="item.value"
                    v-for="item in fieldInfo"
                  ></el-option>
                </el-select>
                =
                <el-autocomplete
                  v-model="ruleParameter.partition2_ptValue"
                  :disabled="!disabledTable"
                  :fetch-suggestions="querySearch"
                  style="width: calc(50% - 75px)"
                  placeholder="请输入"
                ></el-autocomplete>
                <el-popover placement="right" trigger="hover" width="380">
                  <span>
                    说明<br />配置入库的具体分区值，支持以下格式：<br />
                    1、固定分区：dt=yyyymmdd；<br />
                    2、动态分区：dt=[today] (表示当日分区)，<br />
                    dt=[today]-1 (表示昨日分区)<br />
                  </span>
                  <el-icon style="color: #999"><el-icon-question /></el-icon>
                </el-popover>
              </el-radio>
            </el-form-item>

            <el-form-item
              prop="partition2_ptValue"
              :rules="[
                {
                  required: ruleParameter.tableType == '分区表',
                  message: '覆盖写入时操作分区范围不能为空',
                  trigger: 'change',
                },
              ]"
            >
              >
              <el-radio
                @change="opeChange"
                v-model="ruleParameter.ope"
                :label="false"
                style="width: 100%"
              >
                根据原始数据选择分区：

                <el-select
                  v-model="ruleParameter.partition2"
                  :disabled="disabledTable"
                  placeholder="请选择"
                  style="width: calc(33.33% - 104px)"
                >
                  <el-option
                    :label="item.label"
                    :value="item.value"
                    :key="item.value"
                    v-for="item in fieldInfo"
                  >
                  </el-option>
                </el-select>
                =
                <el-select
                  v-model="ruleParameter.partition2_ptField"
                  :disabled="disabledTable"
                  placeholder="请选择"
                  style="width: calc(33.33% - 104px)"
                >
                  <el-option
                    :label="item.fieldName"
                    :value="item.fieldName"
                    :key="item.fieldName"
                    v-for="item in readFieldInfo"
                  ></el-option>
                </el-select>
                操作分区范围：
                <el-autocomplete
                  v-model="ruleParameter.partition2_ptValue"
                  :disabled="disabledTable"
                  :fetch-suggestions="querySearch"
                  placeholder="请输入"
                  style="width: calc(33.33% - 104px)"
                ></el-autocomplete>
                <el-popover placement="right" trigger="hover" width="380">
                  <span>
                    说明<br />根据原始数据指定字段的值，入库到对应分区。支持配置操作分区范围，只对指定的分区进行入库操作。覆盖写入模式必须配置操作分区范围。操作分区范围支持以下格式：<br />
                    1、固定分区：dt=[分区值1,分区值2,分区值3]；<br />
                    2、动态分区：dt=[today] (表示当日分区)，dt=[today]-1
                    (表示昨日分区)；<br />
                    3、固定日期区间：dt=[yyyymmdd]~[yyyymmdd] ；<br />
                    4、动态日期区间：dt=[today]-7~[today]-1。<br />
                  </span>
                  <el-icon style="color: #999999"><el-icon-question /></el-icon>
                </el-popover>
              </el-radio>
            </el-form-item>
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
  name: 'writePolicy',
  props: {
    ruleParameter: {
      type: Object,
      defalut: {},
    },
    fieldInfo: {
      type: Array,
      default: () => [],
    },
    readFieldInfo: {
      type: Array,
      default: [],
    },
  },
  computed: {},
  data() {
    return {
      searchVal: '',
      loadingSelect: false,

      disabledTable: false,
      writeRule: {
        partition2_ptValue: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
      },
    }
  },
  created() {
    if (this.ruleParameter.tableType == '非分区表') {
      this.ruleParameter.partition1 = ''

      this.ruleParameter.partition2 = ''
      this.ruleParameter.partition2_ptValue = ''
      this.ruleParameter.partition2_ptField = ''
    }
    this.ruleParameter.ope =
      this.ruleParameter.ope === '=' ? true : this.ruleParameter.ope
    this.disabledTable = this.ruleParameter.ope
  },
  methods: {
    // 回显读取策略(处理一些不能直接回显的字段)
    initRuleParameter(ruleParameter) {
      Object.assign(this.readPolicyConfig, ruleParameter)
    },

    querySearch(queryString, cb) {
      var restaurants = [{ value: '[today]' }, { value: '[today]-1' }]
      // 调用 callback 返回建议列表的数据
      cb(restaurants)
    },
    opeChange(val) {
      this.disabledTable = val
      if (this.disabledTable) {
        this.ruleParameter.partition2_ptField = ''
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
