<template>
  <div class="relation">
    <el-form :model="form" ref="relationForm" size="small" :rules="rules">
      <el-form-item
        label="中文字段名"
        :label-width="formLabelWidth"
        prop="fieldNameZH"
      >
        <el-select
          clearable
          remote
          size="small"
          style="width: 60%"
          placeholder="请选择中文字段名"
          v-model="form.fieldNameZH"
        >
          <el-option
            v-for="item in fieldNameList"
            :key="item.$index"
            :label="item.fieldNameZH"
            :value="item.fieldNameZH"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        label="关联数据源"
        :label-width="formLabelWidth"
        prop="relatedDataSource"
      >
        <el-select
          filterable
          clearable
          remote
          size="small"
          style="width: 60%"
          placeholder="请选择关联数据源"
          v-model="form.relatedDataSource"
          :loading="loading"
          :remote-method="handleSource"
          value-key="tableNameEN"
          @change="listenDataSource(form.relatedDataSource)"
        >
          <el-option
            v-for="(item, index) in sourceList"
            :key="item.index"
            :label="item.dataName"
            :value="item.needs"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        label="关联表名"
        :label-width="formLabelWidth"
        prop="relatedTable"
      >
        <el-select
          filterable
          clearable
          remote
          size="small"
          style="width: 60%"
          placeholder="请选择关联表名"
          :disabled="disabled"
          v-model="form.relatedTable"
          :loading="loading"
          @change="listenTable(form.relatedTable)"
        >
          <el-option
            v-for="(item, index) in tableNameList"
            :key="item.index"
            :label="item.tableNameEN"
            :value="item.needs"
          ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        label="关联字段"
        :label-width="formLabelWidth"
        prop="relatedField"
      >
        <el-select
          filterable
          clearable
          remote
          size="small"
          style="width: 60%"
          placeholder="请选择关联字段"
          :disabled="allDisabled"
          v-model="form.relatedField"
          :loading="loading"
          :remote-method="getRelatedFieldList"
          @change="listenField(form.relatedField)"
        >
          <el-option
            v-for="(item, index) in relatedFieldList"
            :key="item.index"
            :label="item.fieldNameZH"
            :value="item.fieldNameZH"
          ></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button
        class="footer-btn-submit"
        type="primary"
        @click="submit('relationForm')"
        >确 定</el-button
      >
      <el-button class="footer-btn" @click="cancelDialog('relationForm')"
        >取 消</el-button
      >
    </div>
  </div>
</template>

<script>
import {
  fieldNameList,
  getAllDataReSource,
  getFields,
  addOrUpdateRelationCompletion,
} from '@/api/config'
export default {
  name: 'relationModel',
  props: {
    form: {
      type: Object,
      default: {},
    },
    fieldNameList: {
      type: Array,
      default: [],
    },
  },
  data() {
    return {
      formLabelWidth: '100px',
      loading: false,
      sourceList: [],
      tableNameList: [],
      relatedFieldList: [],
      tableName: '',
      disabled: false,
      allDisabled: false,

      dataSourceType: '', //数据来源 类型

      oracleTableID: '',
      tableNameEN: '',
      version: '',

      sourceItem: '',
      tableItem: '',
      rules: {
        fieldNameZH: [
          { required: true, message: '请选择中文字段名', trigger: 'change' },
        ],
        relatedDataSource: [
          { required: true, message: '请选择关联数据源', trigger: 'change' },
        ],
        relatedTable: [
          { required: true, message: '请选择关联表名', trigger: 'change' },
        ],
        relatedField: [
          { required: true, message: '请选择关联字段', trigger: 'change' },
        ],
      },
    }
  },
  mounted() {
    this.disabled = true
    this.allDisabled = true
  },
  computed: {
    listenForm() {
      return this.form
    },
    listenfieldNameZH() {
      return this.form.fieldNameZH
    },
  },
  watch: {
    listenForm(val) {
      this.disabled = this.form.relatedDataSource ? false : true
      this.allDisabled = this.form.relatedTable ? false : true
    },
    listenfieldNameZH(val) {
      if (val) {
        this.form.fieldNameEN = this.fieldNameList.find(
          (item) => item.fieldNameZH === val
        ).fieldNameEN
      }
    },
  },
  methods: {
    listenDataSource(val) {
      if (val) {
        this.form.relatedDataSource = val.split(',')[0]
        this.dataSourceType = val.split(',')[1]
        this.disabled = false
        this.allDisabled = true
      } else {
        this.disabled = true
        this.allDisabled = true
        this.form.relatedTable = ''
        this.form.relatedField = ''
        this.sourceList = []
        this.tableNameList = []
        this.relatedFieldList = []
      }
    },
    listenTable(val) {
      if (val) {
        this.oracleTableID = val.split(',')[0]
        this.form.relatedTable = val.split(',')[1]
        this.tableNameEN = val.split(',')[1]
        this.version = val.split(',')[2]
        this.allDisabled = false
      } else {
        this.allDisabled = true
        this.form.relatedField = ''
        this.tableNameList = []
        this.relatedFieldList = []
      }
    },
    listenField(val) {
      if (val) {
      } else {
        this.relatedFieldList = []
      }
    },
    /*关联数据源*/
    handleSource(query) {
      let _this = this
      if (query !== '') {
        _this.loading = true
        let params = {}
        return new Promise((resolve, reject) => {
          getAllDataReSource(params)
            .then((response) => {
              _this.loading = false
              _this.sourceList = [...response.data].map((item) => {
                return {
                  ...item,
                  needs: `${item.dataName},${item.dataType},${item.dataId}`,
                }
              })
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      } else {
        _this.sourceList = []
      }
    },
    getRelatedFieldList(query) {
      let _this = this
      if (query !== '') {
        _this.loading = true
        let params = {
          type: _this.dataSourceType,
          version: _this.version,
          tableName: _this.tableNameEN,
          oracleTableID: _this.oracleTableID,
        }
        return new Promise((resolve, reject) => {
          getFields(params)
            .then((response) => {
              _this.loading = false
              _this.relatedFieldList = [...response.data].slice(0, 6)
              resolve(response)
            })
            .catch((error) => {
              reject(error)
            })
        })
      } else {
        _this.relatedFieldList = []
      }
    },
    cancelDialog(formName) {
      this.$refs[formName].resetFields()
      this.$emit('cancelModel')
    },
    submit(formName) {
      let _this = this
      this.$emit('submit', formName)
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped></style>
