<template>
  <div>
    <el-dialog
      title="创建数据映射"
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
          label-width="130px"
          size="small"
        >
          <el-form-item label="源协议系统：" prop="srcSysId">
            <el-select
              style="width: 100%"
              v-model="formInfo.srcSysId"
              filterable
              default-first-option
              @change="getSrcTableListFn"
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
          <el-form-item label="源协议中文名称：" prop="srcTableId">
            <el-select
              style="width: 100%"
              v-model="formInfo.srcTableId"
              filterable
              default-first-option
              placeholder="请选择源协议中文名称"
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

          <el-form-item label="目标协议系统：" prop="dstSysId">
            <el-select
              style="width: 100%"
              v-model="formInfo.dstSysId"
              filterable
              default-first-option
              placeholder="请选择目标协议系统"
              @change="getDstTableListFn"
            >
              <el-option
                v-for="item in dstSysList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="目标协议中文名称：" prop="dstTableId">
            <el-select
              style="width: 100%"
              v-model="formInfo.dstTableId"
              filterable
              default-first-option
              placeholder="请选择目标协议中文名称"
            >
              <el-option
                v-for="item in dstTableList"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button class="footer-btn" @click="closeDialog">取 消</el-button>
        <el-button
          class="footer-btn-submit"
          type="primary"
          :loading="confirmLoad"
          @click="confirm"
          >建立映射</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getSrcTableList,
  getSrcSysList,
  getDstSysList,
  getDstTableList,
  saveRelate,
} from '@/api/multiModal'

export default {
  props: {
    dialogVisible: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      formInfo: {
        dstSysId: '',
        dstTableId: '',
        srcSysId: '',
        srcTableId: '',
      },
      fieldData: [],
      rules: {
        srcSysId: [
          { required: true, message: '请选择源协议系统', trigger: 'blur' },
        ],
        srcTableId: [
          { required: true, message: '请选择源协议中文名称', trigger: 'blur' },
        ],
        dstSysId: [
          { required: true, message: '请选择目标协议系统', trigger: 'blur' },
        ],
        dstTableId: [
          {
            required: true,
            message: '请选择目标协议中文名称',
            trigger: 'blur',
          },
        ],
      },
      srcSysList: [], //原协议系统
      srcTableList: [], //原协议列表
      dstSysList: [], //目标协议系统
      dstTableList: [], //目标协议列表
      confirmLoad: false,
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
    },
  },
  created() {
    this.getSrcSysListFn()
    this.getDstSysListFn()
  },
  methods: {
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

    getDstTableListFn(sysId) {
      getDstTableList({ sysId }).then((res) => {
        const arr = res.data || []
        this.dstTableList = arr.map((item) => {
          return {
            label: item.tableName,
            value: item.tableId, //sysId  tableId tableName
          }
        })
      })
    },
    getDstSysListFn() {
      getDstSysList({}).then((res) => {
        const arr = res.data || []
        this.dstSysList = arr.map((item) => {
          return {
            label: item.sysName,
            value: item.sysId,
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
          this.confirmLoad = true

          saveRelate({
            ...this.formInfo,
            guid: '',
          })
            .then((res) => {
              if (res.status === 1) {
                this.$message.success('创建数据映射成功！')
                this.$emit('confirmDialog')
              }
            })
            .catch()
            .finally(() => {
              this.confirmLoad = false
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
