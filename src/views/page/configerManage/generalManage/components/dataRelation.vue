<template>
  <div class="tab-content" v-loading="loading">
    <el-form ref="settingForm">
      <div>
        <div class="form-title">数据加工系统</div>
        <div>
          <el-table
            :data="flowSystemsTable"
            :loading="loading"
            class="table-lined"
            border
            tooltip-effect="light"
            style="width: 100%"
          >
            <el-table-column prop="sysType" label="加工平台"> </el-table-column>
            <el-table-column prop="sysId" label="平台名称"> </el-table-column>
            <el-table-column prop="sysHost" label="平台地址"> </el-table-column>
            <el-table-column align="right">
              <template #header="scope">
                <el-button size="mini" @click="showFlowSystemForm()"
                  >新增
                </el-button>
              </template>
              <template #default="scope">
                <el-button
                  size="mini"
                  @click="deleteFlowSystem(scope.$index, scope.row)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-form>

    <el-dialog title="新增加工系统" v-model="flowSystemFormVisible">
      <el-form
        class="sysConfigForm"
        :model="flowSystemForm"
        label-width="120px"
        ref="flowSystemFormRef"
      >
        <el-form-item
          label="加工平台"
          prop="sysHost"
          :rules="[
            { required: true, message: '请输入系统类型', trigger: 'blur' },
          ]"
        >
          <el-select
            v-model="flowSystemForm.sysType"
            style="width: 100%"
            placeholder="请选择系统类型"
          >
            <el-option label="dfworks" value="dfworks"></el-option>
            <el-option label="数据工坊" value="数据工坊"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="平台名称"
          prop="sysId"
          :rules="[{ required: true, message: '请输入别名', trigger: 'blur' }]"
        >
          <el-input
            placeholder="平台名称"
            v-model="flowSystemForm.sysId"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="平台地址"
          prop="sysHost"
          :rules="[
            { required: true, message: '请输入平台地址', trigger: 'blur' },
          ]"
        >
          <el-input
            placeholder="格式: http(s)://IP地址:端口(域名)"
            v-model="flowSystemForm.sysHost"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer><div>
        <el-button @click="hideFlowSystemForm()">取 消</el-button>
        <el-button
          type="primary"
          @click="confirmFlowSystem('flowSystemFormRef')"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getGeneralSetting,
  saveOrUpdateGeneralSetting,
} from '@/api/resourceManage/generalManage'

// import synTable from "@/components/df-base-table/index";
export default {
  name: 'dataRelation',
  props: {
    parentId: {
      type: null
    },
    parentName: {
      type: null
    },
    treeType: {
      type: null
    },
    isActive: {
      type: null
    }
  },

  // components: {
  //   synTable,
  // },
  created() {
    this.getSetting()
  },
  data() {
    return {
      loading: false,
      flowSystemFormVisible: false,
      flowSystemsTable: [],
      flowSystemForm: {
        sysType: '',
        sysId: '',
        sysHost: '',
      },
    }
  },
  methods: {
    showFlowSystemForm() {
      this.flowSystemFormVisible = true
    },
    hideFlowSystemForm() {
      this.flowSystemFormVisible = false
      this.flowSystemForm = {}
    },
    confirmFlowSystem(form) {
      this.$refs[form].validate((valid) => {
        if (valid) {
          let item = this.flowSystemsTable.filter(
            (e) => e.sysId === this.flowSystemForm.sysId
          )
          if (item.length > 0) {
            this.$message.error(
              '别名[' + this.flowSystemForm.sysId + ']已存在,请使用其他别名'
            )
            return
          }
          const copyItem = this.$deepcopy(this.flowSystemForm)
          this.flowSystemsTable.push(copyItem)
          this.flowSystemForm = {}
          this.dialogFormVisible = false
        } else {
          console.log('新增配置校验失败')
          return false
        }
      })
    },
    deleteFlowSystem(index, row) {
      this.flowSystemsTable.splice(index, 1)
    },
    getSetting() {
      this.loading = true
      let params = {
        parentId: 'dataRelation',
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            this.loading = false
            if (response.data && response.data.thresholdValue) {
              this.flowSystemsTable = response.data.thresholdValue.flowSystems
              console.info('this.flowSystemsTable:', this.flowSystemsTable)
            }
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    saveSetting() {
      let params = {
        parentId: this.parentId,
        name: this.parentName + '配置',
        treeType: this.treeType,
        isActive: this.isActive,
        thresholdValue: {
          flowSystems: this.flowSystemsTable,
        },
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateGeneralSetting(params)
          .then(() => {
            this.loading = false
            this.$message({
              type: 'success',
              message: this.parentName + '配置保存成功',
            })
            resolve()
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.tab-content {
  padding: 0px 30px;
}
.saveSetting {
  height: 32px;
  line-height: 22px;
  padding: 5px 20px;
  position: absolute;
  right: 20px;
}
.form-title {
  height: 32px;
  line-height: 32px;
  color: #141736;
  font-size: 16px;
  font-weight: bold;
  vertical-align: middle;
  margin-top: 15px;
  margin-bottom: 10px;
  &::before {
    content: '';
    width: 3px;
    height: 16px;
    background-color: #00c2de;
    display: inline-block;
    vertical-align: middle;
    margin-right: 8px;
  }
}
.form-label {
  font-size: 14px;
  height: 32px;
  line-height: 32px;
  color: #141736;
  font-weight: bold;
  vertical-align: middle;
}
.have-checkbox {
  margin-left: 30px;
}
.no-checkbox {
  margin-left: 50px;
}
.form-value {
  font-size: 14px;
  margin-left: 64px;
  height: 48px;
  line-height: 48px;
}
.lineheight32 {
  font-size: 14px;
  height: 36px;
  line-height: 36px;
}
.el-input__inner {
  height: 24px;
  padding: 10px;
}

:deep(.el-form-item__error){
  top: 90%;
  padding-top: 0px;
  white-space: nowrap;
}
.sysConfigForm {
  .el-form-item {
    width: 80%;
    .el-input {
      height: 50px;
    }
    .el-select {
      height: 50px;
    }
  }
}
</style>
