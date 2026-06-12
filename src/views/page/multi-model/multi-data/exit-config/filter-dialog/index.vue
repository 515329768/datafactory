<template>
  <div>
    <el-dialog
      :title="formInfo.objectId === '' ? '添加入库配置' : '编辑入库配置'"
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
          label-width="100px"
          size="small"
        >
          <el-form-item label="目标协议：" prop="objectId">
            <el-select
              style="width: 100%"
              v-model="formInfo.objectId"
              filterable
              placeholder="目标协议中英文名搜索"
              remote
              :remote-method="remoteMethod"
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

          <el-form-item label="平台类型：" prop="platInfo">
            <el-select
              style="width: 100%"
              v-model="formInfo.platInfo"
              filterable
              multiple
              default-first-option
              placeholder="请选择平台类型"
            >
              <el-option
                v-for="item in platList"
                :key="item"
                :label="item"
                :value="item"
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
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getDstTableList, getPlatList, saveExitRule } from '@/api/multiModal'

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
        objectId: '',
        platInfo: [],
        tableId: '',
        tableName: '',
        guid: '',
        id: '',
      },
      rules: {
        tableId: [
          { required: true, message: '请选择目标协议', trigger: 'blur' },
        ],
        platInfo: [
          { required: true, message: '请选择平台类型', trigger: 'blur' },
        ],
      },
      fieldData: [],
      platList: [], //原协议系统
      srcTableList: [], //原协议列表
      confirmLoad: false,
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.initFn()
      }
    },
  },
  created() {
    this.getPlatListFn()
  },
  methods: {
    initFn() {
      const val = this.filterDetail
      this.srcTableList = []

      if (!val) {
        this.formInfo = {
          objectId: '',
          platInfo: [],
          tableId: '',
          tableName: '',
          guid: '',
          id: '',
        }
        return
      }

      const { objectId, platInfo, guid, id, tableId } = val
      this.getDstTableListFn(tableId)

      this.formInfo = {
        objectId,
        platInfo: platInfo ? platInfo.split(',') : [],
        guid,
        id,
      }
    },
    remoteMethod(query) {
      if (query !== '') {
        this.getDstTableListFn(query)
      } else {
        this.srcTableList = []
      }
    },
    getDstTableListFn(search) {
      this.srcLoad = true

      getDstTableList({ sysId: -1, search })
        .then((res) => {
          const arr = res.data || []
          this.srcTableList = arr.map((item) => {
            return {
              label: item.tableName,
              value: item.objectId, //sysId  tableId tableName
            }
          })
        })
        .catch()
        .finally(() => {
          this.srcLoad = false
        })
    },
    getPlatListFn() {
      getPlatList({}).then((res) => {
        console.log(res, 'res===res')
        const arr = res.data || []
        this.platList = arr.map((item) => {
          return item.value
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
          this.confirmLoad = true
          const { platInfo, objectId } = this.formInfo

          saveExitRule({
            guid: '',
            id: '',
            tableId: '',
            tableName: '',

            objectId,
            platInfo: platInfo.join(','),
          })
            .then(() => {
              this.$message.success('保存成功')
              this.$emit('confirmDialog')
            })
            .catch()
            .finally(() => {
              this.confirmLoad = false
            })
          // 调用确认的接口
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
