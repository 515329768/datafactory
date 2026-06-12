<template>
  <div>
    <el-dialog
      :title="
        formInfo.id === '' ? '添加数据筛选配置条件' : '编辑数据筛选配置条件'
      "
      v-model="isShow"
      width="700px"
      top="4vh"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div class="content">
        <el-form
          :model="formInfo"
          :rules="rules"
          ref="ruleForm"
          label-width="140px"
          size="small"
        >
          <el-form-item label="源协议系统：" prop="srcSysId">
            <el-select
              style="width: 100%"
              v-model="formInfo.srcSysId"
              filterable
              @change="srcSysChange"
              default-first-option
              placeholder="请选择源协议系统"
            >
              <el-option
                v-for="item in srcSysList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="源协议中文名：" prop="srcEngName">
            <el-select
              style="width: 100%"
              v-model="formInfo.srcEngName"
              filterable
              default-first-option
              placeholder="请选择源协议中文名"
              @change="srcEngNameChange"
            >
              <el-option
                v-for="item in srcTableList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="字段名：" prop="fieldId">
            <el-select
              style="width: 100%"
              v-model="formInfo.fieldId"
              filterable
              default-first-option
              placeholder="请选择字段名"
              @change="fieldIdChange"
            >
              <el-option
                v-for="item in srcFieldList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="筛选条件：" prop="filterRule">
            <el-input
              type="textarea"
              placeholder="请输入值，多个值之间用','隔开"
              v-model="formInfo.filterRule"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button class="footer-btn" @click="closeDialog">取 消</el-button>
        <el-button class="footer-btn-submit" type="primary" @click="confirm"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import cloneDeep from 'lodash/cloneDeep'

import {
  getSrcTableList,
  getSrcSysList,
  getSrcFieldList,
  saveFilter,
} from '@/api/multiModal'

export default {
  props: {
    dialogVisible: {
      type: null
    },
    filterDetail: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      formInfo: {
        fieldName: '',
        filterRule: '',
        id: '',
        srcEngName: '',
        srcSysId: '',
        srcSysName: '',
      },
      rules: {
        srcSysId: [
          { required: true, message: '请选择源协议系统', trigger: 'blur' },
        ],
        srcEngName: [
          { required: true, message: '请选择源协议中文名', trigger: 'blur' },
        ],
        fieldName: [
          { required: true, message: '请选择字段名', trigger: 'blur' },
        ],
        filterRule: [
          { required: true, message: '请输入筛选条件', trigger: 'blur' },
        ],
      },
      fieldData: [],
      srcFieldList: [], // 原协议字段
      srcSysList: [], //原协议系统
      srcTableList: [], //原协议列表
    }
  },
  computed: {
    formObj() {
      const { srcSysId, srcEngName } = this.formInfo
      return {
        srcSysId,
        srcEngName,
      }
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.isShow = val
        this.initFn(val)
      },
      deep: true,
      immediate: true,
    },
  },
  created() {
    this.getSrcSysListFn()
  },
  methods: {
    async initFn() {
      const val = this.filterDetail
      if (!val) {
        this.formInfo = {
          fieldName: '',
          filterRule: '',
          id: '',
          srcEngName: '',
          srcSysId: '',
          srcSysName: '',
        }
        return
      }

      const { srcSysId } = val
      await this.getSrcTableListFn(srcSysId)
      await this.getSrcFieldListFn(val)

      this.formInfo = cloneDeep(val)
    },
    fieldIdChange(val) {
      const sItem = this.srcFieldList.find((item) => item.value === val)
      this.formInfo.fieldName = sItem.label
    },
    srcSysChange(value) {
      const sItem = this.srcSysList.find((item) => item.value === value)
      this.formInfo.srcSysName = sItem ? sItem.label : ''
      this.getSrcTableListFn(value)
      if (!this.formInfo.srcSysId) {
        return
      }
    },
    srcEngNameChange(value) {
      if (!value) {
        return
      }
      if (!this.formInfo.srcEngName) {
        return
      }
      this.getSrcFieldListFn()
    },
    getSrcTableListFn(sysId) {
      getSrcTableList({ sysId }).then((res) => {
        const arr = res.data || []
        this.srcTableList = arr.map((item) => {
          return {
            label: item.tableName,
            value: item.tableId, //sysId  tableId tableName
          }
        })
      })
    },
    getSrcSysListFn() {
      getSrcSysList({}).then((res) => {
        const arr = res.data || []
        this.srcSysList = arr.map((item) => {
          return {
            label: item.sysName,
            value: item.sysId,
          }
        })
      })
    },
    getSrcFieldListFn(val) {
      const { srcEngName: initSrcName, srcSysId: initSysId } =
        val || this.formInfo

      getSrcFieldList({
        tableId: initSrcName,
        sysId: initSysId,
      }).then((res) => {
        const arr = res.data || []

        this.srcFieldList = arr.map((item) => {
          return {
            label: `${item.fieldChnName}(${item.fieldEngName})`,
            value: item.filedId,
          }
        })
      })
    },
    closeDialog() {
      this.$refs.ruleForm.resetFields()
      this.isShow = false
      this.$emit('hideDialog')
    },
    confirm() {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          // 调用确认的接口

          const {
            fieldName,
            srcSysName,
            srcSysId,
            srcEngName,
            filterRule,
            fieldId,
            id,
          } = this.formInfo || {
            fieldChnName: '',
            fieldId: '',
            id: '',
          }

          saveFilter({
            fieldId,
            fieldName,
            filterRule,
            id,
            srcChnName: '',
            srcEngName,
            srcSysId,
            srcSysName,
          }).then((res) => {
            this.$message.success('保存成功')
            this.$refs.ruleForm.resetFields()
            this.isShow = false
            this.$emit('confirmDialog')
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.content {
  padding-right: 5px;
  overflow-y: auto;
  :deep(.el-form-item){
    .el-form-item__label {
      color: #333;
    }
  }
}
</style>
