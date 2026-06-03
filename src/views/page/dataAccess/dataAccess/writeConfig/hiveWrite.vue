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
        <el-col :span="8">
          <el-form-item label="写入模式：" prop="append">
            <el-radio v-model="ruleParameter.writeMode" label="append">
              <div style="display: inline-flex; align-items: center">
                追加写入&nbsp;
                <el-popover placement="right" trigger="hover" width="380">
                  <span>
                    append模式，在保留原有数据的基础上，增加新的数据<br />
                  </span>
                  <el-icon style="color: #999999"><el-icon-question /></el-icon>
                </el-popover>
              </div>
            </el-radio>
            <el-radio
              v-model="ruleParameter.writeMode"
              label="truncate"
              prop="truncate"
            >
              <div style="display: inline-flex; align-items: center">
                覆盖写入&nbsp;
                <el-popover placement="right" trigger="hover" width="380">
                  <span>
                    truncate模式，先清除入库位置的原有数据，再写入新的数据<br />
                  </span>
                  <el-icon style="color: #999999"><el-icon-question /></el-icon>
                </el-popover>
              </div>
            </el-radio>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row :gutter="20" v-show="this.ruleParameter.tableType == '分区表'">
        <el-col :span="16">
          <el-form-item
            label="入库分区："
            prop="ope"
            :rules="[
              {
                required: this.ruleParameter.tableType == '分区表',
                message: '请选择',
                trigger: ['change', 'input', 'blur'],
              },
            ]"
          >
            <el-form-item
              prop="partition"
              :rules="[
                {
                  required:
                    this.ruleParameter.tableType == '分区表' &&
                    ruleParameter.ope === 'fixedPartition',
                  message: '请选择',
                  trigger: ['change', 'input', 'blur'],
                },
              ]"
            >
              <el-radio v-model="ruleParameter.ope" label="fixedPartition">
                指定分区入库：
                <el-select
                  v-model="ruleParameter.partition"
                  :disabled="insertPartitionType('fixedPartition')"
                  placeholder="请选择"
                  style="width: 200px"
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
                  v-model="ruleParameter.partition_ptValue"
                  :disabled="insertPartitionType('fixedPartition')"
                  :fetch-suggestions="querySearch"
                  style="width: 200px"
                  placeholder="请输入"
                ></el-autocomplete>
                &nbsp;
                <el-popover placement="right" trigger="hover" width="380">
                  <span>
                    说明<br />配置入库的具体分区值，支持以下格式：<br />
                    1、固定分区：dt=yyyymmdd；<br />
                    2、动态分区：dt=[today] (表示当日分区)，<br />
                    dt=[today]-1 (表示昨日分区)<br />
                  </span>
                  <el-icon style="color: #999999"><el-icon-question /></el-icon>
                </el-popover>
              </el-radio>
            </el-form-item>
            <el-form-item
              prop="partition_ptValue"
              :rules="
                ptValueNotEmpty()
                  ? writeRule.partition_ptValue
                  : [{ required: false }]
              "
            >
              <el-radio v-model="ruleParameter.ope" label="dynamicPartition">
                根据原始数据选择分区：
                <el-select
                  v-model="ruleParameter.partition"
                  :disabled="insertPartitionType('dynamicPartition')"
                  placeholder="请选择"
                  style="width: 200px"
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
                  v-model="ruleParameter.partition_ptField"
                  :disabled="insertPartitionType('dynamicPartition')"
                  placeholder="请选择"
                  style="width: 200px"
                >
                  <el-option
                    :label="item.fieldName"
                    :value="item.fieldName"
                    :key="item.fieldName"
                    v-for="item in readFieldInfo"
                  ></el-option>
                </el-select>
                &nbsp; 操作分区范围：
                <el-autocomplete
                  v-model="ruleParameter.partition_ptValue"
                  :disabled="insertPartitionType('dynamicPartition')"
                  :fetch-suggestions="querySearch"
                  placeholder="请输入"
                  style="width: 200px"
                ></el-autocomplete>
                <el-popover placement="right" trigger="hover">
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
    readFieldInfo: {
      type: Array,
      default: () => [],
    },
    fieldInfo: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      disabledTable: true,
      loadingSelect: false,
      writeRule: {
        partition_ptValue: [
          {
            required: true,
            message: '覆盖写入时操作分区范围不能为空',
            trigger: 'change',
          },
        ],
      },
    }
  },
  created() {},
  watch: {},
  methods: {
    querySearch(queryString, cb) {
      var restaurants = [{ value: '[today]' }, { value: '[today]-1' }]
      // 调用 callback 返回建议列表的数据
      cb(restaurants)
    },
    //根据分区入库方式 控制 控件 是否可用
    insertPartitionType(val) {
      return !(this.ruleParameter.ope == val)
    },
    //写入分区范围不能为空规则判断
    ptValueNotEmpty() {
      return (
        this.ruleParameter.tableType == '分区表' &&
        this.ruleParameter.writeMode == 'truncate'
      )
    },
  },
}
</script>

<style lang="scss" scoped>
.el-icon-question {
  color: #999999;
  // position: absolute;
  // top: 0px~un;
  // right: -20px;
}
.textSuffix {
  position: absolute;
  right: -20px;
}
</style>
