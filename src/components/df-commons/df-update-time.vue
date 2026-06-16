<template>
  <div>
    <el-row v-for="(item, index) in updateRealTimes" :key="item.id">
      <el-col :span="8">
        <el-form-item label="业务时间字段：">
          <el-select
            v-model="item.inceptFieldNameEn"
            @change="(value) => inceptFieldNameEnChangeFn(value, item, index)"
            size="small"
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option
              v-for="sItem in fieldConfigList"
              :key="sItem.fieldNameEn"
              :label="`${sItem.fieldNameCh || ''}(${sItem.fieldNameEn})`"
              :value="sItem.fieldNameEn"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="时间字段格式：">
          <el-select
            v-model="item.inceptFieldFormat"
            :disabled="!item.inceptFieldNameEn"
            placeholder
            filterable
            allow-create
            default-first-option
          >
            <el-option
              v-for="sItem in timeFieldList"
              :key="sItem"
              :label="sItem"
              :value="sItem"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="权重（系数）：">
          <el-select
            v-model="item.weight"
            :disabled="!item.inceptFieldNameEn"
            placeholder
          >
            <el-option
              v-for="sItem in weightList"
              :key="sItem.key"
              :label="`${sItem.value}（${sItem.key}）`"
              :value="sItem.key"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>

      <el-col :span="8">
        <el-form-item label="变更时间字段：">
          <el-select
            v-model="item.updateFieldNameEn"
            clearable
            @change="(value) => updateFieldNameEnChangeFn(value, item, index)"
            size="small"
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option
              v-for="sItem in fieldConfigList"
              :key="sItem.fieldNameEn"
              :label="`${sItem.fieldNameCh || ''}(${sItem.fieldNameEn})`"
              :value="sItem.fieldNameEn"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="时间字段格式：">
          <el-select
            v-model="item.updateFieldFormat"
            :disabled="!item.updateFieldNameEn"
            placeholder
            filterable
            allow-create
            default-first-option
          >
            <el-option
              v-for="sItem in timeFieldList"
              :key="sItem"
              :label="sItem"
              :value="sItem"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label>
          <div>
            <el-button type="primary" @click="addFn">增加</el-button>
            <el-button
              type="warning"
              v-if="index !== 0"
              @click="() => delFn(index)"
              >删除</el-button
            >
            <el-button
              type="warning"
              v-if="index === 0 && lengthOne"
              @click="() => clearFn(item, index)"
              >清空</el-button
            >
          </div>
        </el-form-item>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import uuidv1 from 'uuid/v1'
import { quotaGetWeight } from '@/api/dataQuality/qualityManage'

export default {
  name: 'df-update-time',
  props: {
    updateRealTimes: {
      type: Array,
    },
    fieldConfigList: {
      type: Array,
    },
  },
  created() {
    this.quotaGetWeight()
  },
  data() {
    return {
      timeFieldList: [
        'yyyy/MM/dd HH:mm:ss.SSS',
        'yyyy-MM-dd HH:mm:ss.SSS',
        'yyyy/MM/dd HH:mm:ss',
        'yyyy-MM-dd HH:mm:ss',
        'yyyyMMddHHmmss',
        'yyyyMMddHHmmssSSS',
        'yyyy-MM-dd',
        'yyyyMMdd',
        'HH:mm:ss',
        'HHmmss',
        'TimeStamp(10)',
        'yyyy/MM/dd',
      ],
      weightList: [],
    }
  },
  computed: {
    lengthOne() {
      return this.updateRealTimes.length === 1
    },
  },
  mounted() {},
  methods: {
    clearFn(item, index) {
      const { id } = item
      this.updateRealTimes.splice(index, 1, {
        updateFieldNameEn: '',
        updateFieldNameCh: '',
        updateFieldFormat: '',
        inceptFieldNameEn: '',
        inceptFieldNameCh: '',
        inceptFieldFormat: '',
        weight: null,
        id,
      })
    },
    // 获取权重
    quotaGetWeight() {
      return new Promise((resolve, reject) => {
        quotaGetWeight()
          .then((response) => {
            this.weightList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            this.weightList = []
            reject(error)
          })
      })
    },
    delFn(index) {
      this.updateRealTimes.splice(index, 1)
    },
    addFn() {
      this.updateRealTimes.push({
        updateFieldNameEn: '',
        updateFieldNameCh: '',
        updateFieldFormat: '',
        inceptFieldNameEn: '',
        inceptFieldNameCh: '',
        inceptFieldFormat: '',
        weight: null,
        id: uuidv1(),
      })
    },
    inceptFieldNameEnChangeFn(value, item, index) {
      if (!value) {
        const sItem = {
          ...item,
          inceptFieldNameCh: '',
          // inceptFieldFormat: "",
          // weight: null
        }
        this.updateRealTimes.splice(index, 1, sItem)
        return
      }
      const sItem = this.fieldConfigList.find((n) => n.fieldNameEn === value)
      this.updateRealTimes.splice(index, 1, {
        ...item,
        inceptFieldNameCh: sItem.fieldNameCh,
        // weight: 2,
      })
    },
    updateFieldNameEnChangeFn(value, item, index) {
      if (!value) {
        const sItem = {
          ...item,
          updateFieldNameCh: '',
          updateFieldFormat: '',
        }
        this.updateRealTimes.splice(index, 1, sItem)
        return
      }
      const sItem = this.fieldConfigList.find((n) => n.fieldNameEn === value)

      this.updateRealTimes.splice(index, 1, {
        ...item,
        updateFieldNameCh: sItem.fieldNameCh,
      })
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
</style>
