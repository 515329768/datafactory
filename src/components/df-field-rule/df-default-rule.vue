<template>
  <el-container>
    <el-form
      :model="ruleData"
      ref="fromRef"
      :rules="validRule"
      label-width="120px"
      style="margin-left: 10%; width: 80%; padding-top: 10px"
    >
      <el-form-item label="默认值：" prop="defaultVal" style="height: auto">
        <el-row>
          <el-col :span="22">
            <el-autocomplete
              v-model="ruleData.defaultVal"
              :fetch-suggestions="querySearch"
              placeholder="请输入内容"
              style="width: 100%"
              @select="handleSelect"
            >
              <template #suffix><el-icon class="el-input__icon"><el-icon-edit /></el-icon></template>
              <template #default="{ item }">
                <div class="name">{{ item.value }}</div>
              </template>
            </el-autocomplete>
          </el-col>
        </el-row>
      </el-form-item>
      <el-form-item label="回填方式：" prop="type" style="height: auto">
        <el-radio-group v-model="ruleData.type">
          <el-radio label="1">无数据时回填</el-radio>
          <el-radio label="2">覆盖原数据</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
  </el-container>
</template>

<script>
import { Edit as ElIconEdit } from '@element-plus/icons'
export default {
  components: {
    ElIconEdit,
  },
  name: 'df-default-rule',
  props: {
    ruleData: {
      type: Object,
      defalut: () => ({}),
    },
  },
  data() {
    return {
      defaultOption: [],
      validRule: {
        defaultVal: [
          { required: true, message: '请输入默认值', trigger: 'change' },
        ],
        type: [{ required: true, message: '请选择', trigger: 'change' }],
      },
    }
  },
  mounted() {
    this.ensureProperties()
    this.defaultOption = [{ value: '系统当前时间' }]
  },
  methods: {
    querySearch(queryString, cb) {
      var defaultOption = this.defaultOption
      var results = queryString
        ? defaultOption.filter(this.createFilter(queryString))
        : defaultOption
      // 调用 callback 返回建议列表的数据
      cb(results)
    },
    createFilter(queryString) {
      return (defaultVal) => {
        return (
          defaultVal.value.toLowerCase().indexOf(queryString.toLowerCase()) ===
          0
        )
      }
    },
    handleSelect(item) {},
    handleIconClick(ev) {},
    ensureProperties() {
      const properties = {
        defaultVal: '',
        type: '1',
      }
      Object.entries(properties).forEach(([key, defaultValue]) => {
        if (!(key in this.ruleData)) {
          this.ruleData[key] = defaultValue
        }
      })
    },
    validate() {
      return new Promise((resolve, reject) => {
        this.$refs.fromRef.validate((valid) => {
          valid ? resolve() : reject(new Error('表单校验失败'))
        })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import '../../styles/index.scss';
.el-input {
  width: 100%;
}
</style>
