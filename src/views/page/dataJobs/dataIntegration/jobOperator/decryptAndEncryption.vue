<template>
  <div>
    <el-drawer
      ref="drawer"
      :size="760"
      :modal="false"
      :show-close="false"
      :visible.sync="drawerVisible"
      :before-close="toClose"
      @close="closeDrawer"
    >
      <div slot="title">
        <div>
          <span>数据{{ typeLabel }}</span>
          <span>{{ this.operatorID.displayName }}</span>
        </div>
        <el-icon style="cursor: pointer"><el-icon-close /></el-icon>
      </div>
      <div class="drawer_content">
        <el-form
          :model="ruleForm"
          size="mini"
          :inline-message="true"
          label-width="110px"
          ref="nodeRuleForm"
          class="nodeForm"
        >
          <el-form-item
            label="节点名称："
            prop="nodeName"
            :rules="[{ required: true, message: '请输入' }]"
          >
            <el-input
              type="text"
              v-model="ruleForm.nodeName"
              :placeholder="`必填项，默认为 “${operatorID.operatorConfigName}”`"
              style="width: 380px"
            ></el-input>
          </el-form-item>
        </el-form>
        <div class="container">
          <el-tabs v-model="activeName">
            <el-tab-pane
              name="dataEncryptionRuleConfig"
              :label="`${typeLabel}规则`"
            >
              <el-form
                :model="selectRuleForm"
                label-width="120px"
                size="mini"
                ref="selectRuleForm"
                class="rule-box"
              >
                <el-form-item
                  label="选择字段："
                  prop="selectedField"
                  :rules="[{ required: true, message: '请选择' }]"
                >
                  <el-select
                    v-model="selectRuleForm.selectedField"
                    size="mini"
                    placeholder=""
                    style="width: 360px"
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                      :disabled="selectFieldDisabled(item.value)"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item :label="`${typeLabel}方式：`" prop="type">
                  <el-radio-group v-model="selectRuleForm.type">
                    <el-radio :label="1">AES+BASE64{{ typeLabel }}</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item
                  label="密匙内容："
                  prop="key"
                  :rules="[
                    {
                      required: selectRuleForm.keyType == 2,
                      message: '请输入',
                    },
                  ]"
                  :inline-message="true"
                >
                  <el-radio-group
                    v-model="selectRuleForm.keyType"
                    @change="keyTypeChange"
                  >
                    <el-radio :label="1">密钥管理中心获取</el-radio>
                    <el-radio :label="2">
                      自定义
                      <el-input
                        v-model="selectRuleForm.key"
                        clearable
                        placeholder="请输入"
                        style="width: 120px"
                      ></el-input>
                    </el-radio>
                  </el-radio-group>
                </el-form-item>
                <div style="text-align: center">
                  <el-button plain size="mini" @click="handleClear"
                    >清 空</el-button
                  >
                  <el-button type="primary" size="mini" @click="handleAdd"
                    >添 加</el-button
                  >
                </div>
              </el-form>
              <el-form
                :model="ruleTableData"
                ref="ruleTable"
                size="mini"
                style="padding: 15px 10px 0"
              >
                <el-table
                  ref="multipleRule"
                  border
                  :data="ruleTableData.data"
                  size="mini"
                  tooltip-effect="light"
                  class="elTable"
                  header-cell-class-name="header-cell"
                  cell-class-name="cellClassName"
                  height="calc(100vh - 540px)"
                  style="width: 100%"
                >
                  <el-table-column
                    prop="selectedField"
                    :label="`${typeLabel}字段`"
                    min-width="120px"
                  >
                    <template slot-scope="scope">
                      <span>{{
                        preOperatorField.find(
                          (item) => item.value == scope.row.selectedField
                        ).label
                      }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="outField"
                    :label="`${typeLabel}规则`"
                    min-width="120px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span>AES+BASE64{{ typeLabel }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" align="center" width="90px">
                    <template slot-scope="scope">
                      <img
                        @click="handleDelete(scope.row, scope.$index)"
                        src="@/assets/image/jobCanvas/-.png"
                        alt=""
                        title="删除"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </el-form>
            </el-tab-pane>
            <el-tab-pane label="输出参数" name="outputtable">
              <outputParameters-table
                ref="outputParameters"
                :data="outputTableData"
              ></outputParameters-table>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button
          v-show="activeName != 'dataEncryptionRuleConfig'"
          type="primary"
          size="small"
          @click="preStep"
          >上一步</el-button
        >
        <el-button
          v-show="activeName != 'outputtable'"
          type="primary"
          size="small"
          @click="nextStep"
          >下一步</el-button
        >
        <el-button
          v-show="activeName == 'outputtable'"
          type="primary"
          size="small"
          @click="confirm"
          >保 存</el-button
        >
      </div>
    </el-drawer>
  </div>
</template>

<script>
import { Close as ElIconClose } from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
import { getCopyName } from '@/utils/index'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
  },
  props: ['dialogVisible', 'nodeID'],
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      operatorID: {},
      stepList: ['dataEncryptionRuleConfig', 'outputtable'],
      activeName: 'dataEncryptionRuleConfig',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },
      selectRuleForm: {
        selectedField: '',
        type: 1,
        keyType: 1,
        key: '',
      },
      ruleTableData: {
        data: [],
      },
      preOperatorField: [],
      outputTableData: [],
      configDatas: '',
    }
  },
  computed: {
    // 加密or解密算子
    isEncryption() {
      return this.operatorID.operatorsamllType == '1'
    },
    // 加密or解密算子
    typeLabel() {
      if (this.operatorID.operatorsamllType == '1') {
        return '加密'
      } else {
        return '解密'
      }
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.activeName = 'dataEncryptionRuleConfig'
          this.getOperatorBackFillFun()
            .then((val) => {
              // 保存初始化时的配置数据
              this.$nextTick(() => {
                this.configDatas = this.getConfigDatas()
              })
            })
            .catch(() => {
              // 保存初始化时的配置数据
              this.$nextTick(() => {
                this.configDatas = this.getConfigDatas()
              })
            })
          this.$nextTick(() => {
            this.$refs.multipleRule && this.$refs.multipleRule.doLayout()
          })
        }
      },
      immediate: true,
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == 'dataEncryptionRuleConfig') {
        this.$nextTick(() => {
          this.$refs.multipleRule && this.$refs.multipleRule.doLayout()
        })
      } else if (val == 'outputtable') {
        this.$nextTick(() => {
          this.$refs.outputParameters &&
            this.$refs.outputParameters.$refs.multipleTableOutput &&
            this.$refs.outputParameters.$refs.multipleTableOutput.doLayout()
        })
      }
    },
  },
  created() {},
  methods: {
    // 回显算子信息
    getOperatorBackFillFun() {
      let params = {
        preOperatorConfigId: this.operatorID.sourceId,
        operatorConfigId: this.operatorID.operatorConfigId,
        operatorType: this.operatorID.operatorType,
        isChange: this.operatorID.isChange,
        jobVersion: this.operatorID.jobVersion,
      }
      return new Promise((resolve, reject) => {
        getOperatorBackFill(this.operatorID.taskType, params)
          .then((res) => {
            let contentDisplay = (res && res.data) || []
            if (contentDisplay.length == 0) {
              resolve(res)
              return
            }
            // 回显规则
            let id = this.isEncryption
              ? 'dataEncryptionRuleConfig'
              : 'dataDecryptionRuleConfig'
            let ruleConfig = contentDisplay.find((item) => item.id == id)
            this.$set(
              this.ruleTableData,
              'data',
              (ruleConfig && ruleConfig.value) || []
            )
            // 回显输出参数
            let outputData = contentDisplay.find(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData = (outputData && outputData.value) || []
            // 获取上游字段信息
            this.preOperatorField =
              this.outputTableData.filter(
                (item) => item.fieldOrigin == '上游'
              ) || []
            // 来源协议
            Object.assign(this.src_table, {
              tableId: outputData.tableId || '',
              tableNameChn: outputData.tableNameChn || '',
              tableName: outputData.tableName || '',
            })

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 一个加解密算子中，一个字段只允许添加一条规则
    selectFieldDisabled(val) {
      return this.ruleTableData.data.some((item) => item.selectedField == val)
    },
    // 密匙change
    keyTypeChange(val) {
      this.selectRuleForm.key = ''
      this.$refs.selectRuleForm.clearValidate('key')
    },

    // 行删除
    handleDelete(row, index) {
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.ruleTableData.data.splice(index, 1)
        })
        .catch(() => {})
    },
    // 添加规则
    handleAdd() {
      this.$refs.selectRuleForm.validate((valid, fail) => {
        if (valid) {
          this.ruleTableData.data.push({
            selectedField: this.selectRuleForm.selectedField,
            type: this.selectRuleForm.type,
            keyType: this.selectRuleForm.keyType,
            key: this.selectRuleForm.key,
          })
          this.$refs.selectRuleForm.resetFields()
        }
      })
    },
    // 清空规则
    handleClear() {
      this.$refs.selectRuleForm.resetFields()
    },

    // 下一步
    nextStep() {
      let curIndex = this.stepList.findIndex((item) => item == this.activeName)
      this.activeName = this.stepList[curIndex * 1 + 1]
    },
    // 上一步
    preStep() {
      let curIndex = this.stepList.findIndex((item) => item == this.activeName)
      this.activeName = this.stepList[curIndex * 1 - 1]
    },

    confirm() {
      // 节点名称必填校验
      let flag = true
      this.$refs.nodeRuleForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return

      // 规则校验
      if (this.ruleTableData.data.length == 0) {
        this.activeName = 'dataEncryptionRuleConfig'
        this.$message.warning(`请添加${this.typeLabel}规则！`)
        return
      }

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      // 拆分规则、输出参数
      let contentDisplay = [
        {
          id: this.isEncryption
            ? 'dataEncryptionRuleConfig'
            : 'dataDecryptionRuleConfig',
          label: `${this.typeLabel}规则`,
          value: this.ruleTableData.data,
        },
        {
          id: 'outputtable',
          label: '输出参数',
          value: this.outputTableData,
          tableId: this.src_table.tableId,
          tableNameChn: this.src_table.tableNameChn,
          tableName: this.src_table.tableName,
        },
      ]
      console.log('contentDisplay', contentDisplay)

      let params = {
        userName: this.getUserName(),
        tableId: this.src_table.tableId,
        tableNameChn: this.src_table.tableNameChn,
        tableName: this.src_table.tableName,
        taskId: this.operatorID.taskId, // 任务id
        operatorConfigId: this.operatorID.operatorConfigId, // 节点id
        operatorTemplateId: this.operatorID.operatorTemplateId, // 算子id
        contentDisplay: JSON.stringify(contentDisplay), // 配置内容
      }
      return new Promise((resolve, reject) => {
        saveOperatorConfig(this.operatorID.taskType, params)
          .then((res) => {
            let node = Object.assign(
              { label: this.ruleForm.nodeName },
              this.operatorID
            )
            this.$emit('configOk', node)
            this.closeDrawer()

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },

    // 获取弹框中的配置数据
    getConfigDatas() {
      let datas = [
        {
          id: 'fieldSplitConfig',
          value: this.ruleTableData.data,
        },
        {
          id: 'outputtable',
          value: this.outputTableData,
        },
      ]
      return JSON.stringify(datas)
    },

    // 关闭弹框前校验是否有未保存的内容
    toClose() {
      let datasNow = this.getConfigDatas()
      if (this.configDatas != datasNow) {
        this.$confirm(
          '检测到未保存的内容，是否在关闭弹窗前保存修改？',
          '提示',
          {
            distinguishCancelAndClose: true,
            confirmButtonText: '保存',
            cancelButtonText: '放弃修改',
            type: 'warning',
          }
        )
          .then(() => {
            this.confirm()
          })
          .catch((action) => {
            if (action === 'cancel') {
              this.closeDrawer()
            }
          })
      } else {
        this.closeDrawer()
      }
    },

    closeDrawer() {
      Object.assign(this.$data, this.$options.data.call(this))
      this.$nextTick(() => {
        this.$refs.nodeRuleForm && this.$refs.nodeRuleForm.clearValidate()
        this.$refs.selectRuleForm && this.$refs.selectRuleForm.clearValidate()
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.rule-box {
  padding: 10px;
  border: 1px dashed #cccccc;
}
.el-table.elTable.el-table--mini .cell {
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
  }
}
.el-table {
  .cell {
    img {
      vertical-align: middle;
      cursor: pointer;
      & + img {
        margin-left: 10px;
      }
    }
  }
}
</style>

<style>
/* 表单中info换行 */
.el-popover.el-popper.el-popover--plain {
  white-space: pre-wrap;
}
</style>
