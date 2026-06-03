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
          <el-form-item label="监测更新数据：" prop="ifMonitorUpdate">
            <el-radio-group
              v-model="readPolicyConfig.ifMonitorUpdate"
              @change="ifMonitorUpdateChange"
            >
              <el-radio label="0">否</el-radio>
              <el-radio label="1">是</el-radio>
            </el-radio-group>
            <el-popover
              placement="right"
              trigger="hover"
              style="position: absolute"
              width="370"
            >
              <span>
                说明<br />
                1、选择否<br />
                分区表：按照“读取分区”设置条件读取对应分区数据。<br />
                非分区表：读取整表数据。<br />
                2、选择是<br />
                分区表：根据初始更新时间，逐个分析比对历史分区的数据是否被更新，如已更新则读取当前分区数据，未更新则忽略不读取。<br />
                非分区表：根据初始更新时间，分析判断当前表数据是否被更新，如已更新则读取整表数据，未更新则忽略不读取。
              </span>
              <el-icon style="color: #999999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>

        <el-col :span="8" v-if="readPolicyConfig.ifMonitorUpdate == 1">
          <el-form-item
            label="初次监测位置:"
            prop="incLower"
            :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
          >
            <el-date-picker
              v-model="readPolicyConfig.incLower"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择日期"
              style="width: 100%"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="readPolicyConfig.ifMonitorUpdate == 1">
          <div></div>
        </el-col>

        <el-col :span="8">
          <el-form-item label="文件类型：" prop="fileType">
            <el-input
              v-model="readPolicyConfig.fileType"
              disabled
              placeholder="请输入"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据编码：" prop="dataFileEncode">
            <el-select
              v-model="readPolicyConfig.dataFileEncode"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option label="UTF-8" value="UTF-8"></el-option>
              <el-option label="GBK" value="GBK"></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col v-show="readPolicyConfig.tableType != '非分区表'" :span="16">
          <el-form-item
            label="读取分区："
            prop="partition"
            :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
          >
            <el-select
              v-model="readPolicyConfig.partition"
              placeholder="请选择"
              style="width: calc(60% - 20px)"
            >
              <el-option
                :label="item.text"
                :value="item.value"
                :key="item.value"
                v-for="item in fieldInfo"
              ></el-option>
            </el-select>
            =
            <el-autocomplete
              v-model="readPolicyConfig.partition_ptValue"
              :fetch-suggestions="querySearch"
              style="width: 40%"
              placeholder="请输入"
            ></el-autocomplete>
            <el-popover placement="right" trigger="hover" width="370">
              <span>
                说明<br />读取数据所在的分区信息，如果是时间分区，目前只支持按天分区。<br />
                1、指定分区值：dt=[分区值1,分区值2,分区值3]；<br />
                2、动态分区：dt=[today] (表示当天分区)，dt=[today]-1
                (表示前一天分区)；<br />
                3、固定日期区间：dt=[YYYYMMDD]~[YYYYMMDD];<br />
                4、动态日期区间：dt=[today]-7~[today]-1;
              </span>
              <el-icon style="color: #999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import { formatDate } from '@/utils/index'
export default {
  components: {
    ElIconQuestion,
  },
  name: 'readSource',
  data() {
    return {
      loadingSelect: false,
      readPolicyConfig: {
        ifMonitorUpdate: '0',
        incLower: '',
        fileType: '', //文件类型
        tableType: '', //是否为分区表
        dataFileEncode: 'UTF-8',
        partition: '',
        partition_ptValue: '',
      },
      readRule: {
        projectName: [{ required: true, message: '请选择', trigger: 'change' }],
        tableNameEN: [{ required: true, message: '请选择', trigger: 'change' }],
        encoding: [{ required: true, message: '请选择', trigger: 'change' }],
      },
      projectList: [],
      tableNameList: [],
      fieldInfo: [],
    }
  },
  methods: {
    // 回显读取策略
    initRuleParameter(ruleParameter) {
      Object.assign(this.readPolicyConfig, ruleParameter)
    },

    querySearch(queryString, cb) {
      var restaurants = [{ value: '[today]' }, { value: '[today]-1' }]
      // 调用 callback 返回建议列表的数据
      cb(restaurants)
    },
    ifMonitorUpdateChange(val) {
      if (val == 1) {
        this.readPolicyConfig.incLower = formatDate(
          new Date(),
          'yyyy-MM-dd HH:mm:ss'
        )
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
