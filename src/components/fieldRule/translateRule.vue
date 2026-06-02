<template>
  <el-container>
    <el-form
      :model="ruleData"
      ref="fromRef"
      :rules="validRule"
      label-width="120px"
      style="margin-left: 10%; width: 80%; padding-top: 10px"
    >
      <el-form-item label="所属厂商：" prop="factoryId">
        <el-select
          v-model="ruleData.factoryId"
          default-first-option
          placeholder="请选择所属厂商"
          @change="factoryChanaged"
          clearable
        >
          <el-option
            v-for="item in factoryOptions"
            :key="item.value"
            :label="item.text"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="字典名称：" class="mt-28" prop="dictId">
        <el-select
          v-model="ruleData.dictId"
          filterable
          default-first-option
          placeholder="请选择字典名称"
          @change="_getDictionaryById"
          clearable
        >
          <el-option
            v-for="item in dictionaryOptions"
            :key="item.value"
            :label="item.text"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="翻译方式：" class="mt-28" prop="type">
        <el-select
          v-model="ruleData.type"
          placeholder="请选择翻译方式"
          default-first-option
        >
          <el-option
            v-for="item in dictionaryTypeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          >
          </el-option>
        </el-select>
      </el-form-item>
    </el-form>
  </el-container>
</template>

<script>
import {
  getFacturerList,
  getDictionaryNameList,
  getDictionaryById,
} from '@/api/dataAccess/dataAccess'
export default {
  name: 'translateRule',
  props: {
    ruleData: {
      type: Object,
      defalut: () => ({}),
    },
  },
  data() {
    return {
      factoryOptions: [],
      dictionaryOptions: [],
      dictionaryTypeOptions: [
        { value: 1, label: '编码 => 码值' },
        { value: 2, label: '码值 => 编码' },
      ],
      validRule: {
        factoryId: [
          { required: true, message: '请选择输入格式', trigger: 'change' },
        ],
        dictId: [
          { required: true, message: '请选择输出格式', trigger: 'change' },
        ],
        type: [
          { required: true, message: '请选择输出格式', trigger: 'change' },
        ],
      },
    }
  },
  mounted() {
    this.ensureProperties()
    this._getFacturerList()
    if (this.ruleData.factoryId) {
      this._getDictionaryNameList(this.ruleData.factoryId)
    }
  },
  methods: {
    ensureProperties() {
      const properties = {
        factoryId: '',
        dictId: '',
        type: '',
        dicts: [],
      }
      Object.entries(properties).forEach(([key, defaultValue]) => {
        if (!(key in this.ruleData)) {
          this.$set(this.ruleData, key, defaultValue)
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
    _getFacturerList() {
      return new Promise((resolve, reject) => {
        getFacturerList({})
          .then((response) => {
            if (response.success) {
              this.factoryOptions = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    factoryChanaged(value) {
      this._getDictionaryNameList(value)
    },
    _getDictionaryNameList(value) {
      let params = {
        facturerId: value,
      }
      return new Promise((resolve, reject) => {
        getDictionaryNameList(params)
          .then((response) => {
            if (response.success) {
              this.dictionaryOptions = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    _getDictionaryById(value) {
      let params = {
        id: value,
      }
      return new Promise((resolve, reject) => {
        getDictionaryById(params)
          .then((response) => {
            if (response.success) {
              this.ruleData.dicts = response.data
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import '../../styles/index.scss';
.el-select {
  width: 100%;
}
</style>
