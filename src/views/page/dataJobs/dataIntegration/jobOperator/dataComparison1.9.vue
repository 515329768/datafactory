<template>
  <div>
    <el-drawer
      ref="drawer"
      :size="760"
      :modal="false"
      :show-close="false"
      v-model="drawerVisible"
      :before-close="toClose"
      @close="closeDrawer"
    >
      <template #title><div>
        <div>
          <span>比对算子</span>
          <span>{{ this.operatorID.displayName }}</span>
        </div>
        <el-icon style="cursor: pointer"><el-icon-close /></el-icon>
      </div></template>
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
            <el-tab-pane name="matchResource" label="比对资源">
              <el-row :gutter="20" class="text-line">
                <el-col :span="12">数据名称：{{ dataSetName }}</el-col>
                <el-col :span="12">数据项集：{{ dataSet }}</el-col>
              </el-row>
              <el-table
                ref="multipleResource"
                key="resource"
                :data="resourceData"
                size="mini"
                border
                tooltip-effect="light"
                height="calc(100% - 35px)"
                class="elTable"
                header-cell-class-name="header-cell"
                cell-class-name="cellClassName"
              >
                <el-table-column
                  label="序号"
                  type="index"
                  align="center"
                  width="50"
                >
                </el-table-column>
                <el-table-column
                  prop="fieldId"
                  label="数据元标识"
                  show-overflow-tooltip
                >
                </el-table-column>
                <el-table-column
                  prop="fieldName"
                  label="字段名称"
                  show-overflow-tooltip
                >
                </el-table-column>
                <el-table-column
                  prop="fieldDescription"
                  label="字段描述"
                  show-overflow-tooltip
                >
                </el-table-column>
                <el-table-column
                  prop="fieldType"
                  label="类型"
                  width="90px"
                  show-overflow-tooltip
                ></el-table-column>
                <el-table-column
                  prop="fieldLength"
                  label="长度"
                  width="80px"
                  show-overflow-tooltip
                >
                </el-table-column>
                <el-table-column
                  prop="fieldIsContorl"
                  label="是否订阅条件"
                  width="100px"
                  align="center"
                  show-overflow-tooltip
                >
                  <template #default="scope">
                    <el-link type="primary" :underline="false">{{
                      scope.row.fieldIsContorl
                    }}</el-link>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane name="matchStrategy" label="比对策略">
              <el-form
                :model="matchStrategyForm"
                ref="matchStrategyForm"
                size="mini"
                label-width="180px"
              >
                <div class="titleBar">
                  <el-icon><el-icon-setting /></el-icon>
                  比对信息设置
                </div>
                <el-form-item
                  label="线索布控ID："
                  prop="clueid"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                  :inline-message="true"
                >
                  <el-select
                    v-model="matchStrategyForm.clueid"
                    size="mini"
                    placeholder=""
                    clearable
                    style="width: 260px"
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.label"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item
                  label="线索布控来源地："
                  prop="cluesrcsys"
                  :rules="[
                    { required: false, message: '请选择', trigger: 'change' },
                  ]"
                  :inline-message="true"
                >
                  <el-select
                    v-model="matchStrategyForm.cluesrcsys"
                    clearable
                    size="mini"
                    placeholder=""
                    style="width: 260px"
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.label"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item
                  label="线索布控目的地："
                  prop="cluedstsys"
                  :rules="[
                    { required: false, message: '请选择', trigger: 'change' },
                  ]"
                  :inline-message="true"
                >
                  <el-select
                    v-model="matchStrategyForm.cluedstsys"
                    clearable
                    size="mini"
                    placeholder=""
                    style="width: 260px"
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.label"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <div class="titleBar">
                  <el-icon><el-icon-setting /></el-icon>
                  比对附注开关
                </div>
                <el-form-item label="">
                  <el-radio-group
                    v-model="matchStrategyForm.matchappendswitch"
                    @change="radioChange"
                  >
                    <el-radio :label="1">开启</el-radio>
                    <el-radio :label="0">关闭</el-radio>
                  </el-radio-group>
                  <div v-if="matchStrategyForm.matchappendswitch == 1">
                    输出比对时间、区县标识和分区
                  </div>
                </el-form-item>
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
          v-show="activeName != 'matchResource'"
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
import {
  Close as ElIconClose,
  Setting as ElIconSetting,
} from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
  getTagInfoList,
  getTagRules,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
    ElIconSetting,
  },
  props: {
    dialogVisible: {
      type: null
    },
    nodeID: {
      type: null
    }
  },
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      operatorID: {},
      stepList: ['matchResource', 'matchStrategy', 'outputtable'],
      activeName: 'matchResource',
      activeCollapse: '',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },
      dataSetName: '', // 数据名称
      dataSet: '', // 数据项集
      resourceData: [],
      matchStrategyForm: {
        clueid: '',
        cluesrcsys: '',
        cluedstsys: '',
        matchappendswitch: 1,
      },
      preOperatorField: [],
      outputTableData: [],
      configDatas: '',
    }
  },
  computed: {},
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.activeName = 'matchResource'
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
            this.$refs.multipleResource &&
              this.$refs.multipleResource.doLayout()
          })
        }
      },
      immediate: true,
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == 'matchResource') {
        this.$nextTick(() => {
          this.$refs.multipleResource && this.$refs.multipleResource.doLayout()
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
      }
      return new Promise((resolve, reject) => {
        getOperatorBackFill(this.operatorID.taskType, params)
          .then((res) => {
            let contentDisplay = (res && res.data) || []
            if (contentDisplay.length == 0) {
              resolve(res)
              return
            }

            // 回显比对资源
            let resourceData = contentDisplay.filter(
              (item) => item.id == 'matchResource'
            )
            this.resourceData =
              resourceData.length > 0 ? resourceData[0].value : []
            this.dataSetName =
              resourceData.length > 0 ? resourceData[0].dataSetName : ''
            this.dataSet =
              resourceData.length > 0 ? resourceData[0].dataSet : ''

            // 回显比对策略
            let matchStrategyData = contentDisplay.filter(
              (item) => item.id == 'matchStrategy'
            )
            let obj =
              matchStrategyData.length > 0 ? matchStrategyData[0].value : {}
            Object.assign(this.matchStrategyForm, obj)

            // 回显输出参数、来源协议
            let outputData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData =
              outputData.length > 0 ? outputData[0].value || [] : []
            // 比对开关默认开启
            if (matchStrategyData.length == 0) {
              this.radioChange(1)
            }
            // 获取上游字段信息
            this.preOperatorField =
              this.outputTableData.filter(
                (item) => item.fieldOrigin == '上游'
              ) || []
            Object.assign(this.src_table, {
              tableId: outputData[0].tableId || '',
              tableNameChn: outputData[0].tableNameChn || '',
              tableName: outputData[0].tableName || '',
            })
            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 比对附注开关change
    radioChange(val) {
      if (val == 1) {
        let maxSeq =
          this.outputTableData.length == 0
            ? 0
            : this.outputTableData[this.outputTableData.length - 1].seq
        let arr = [
          {
            fieldName: 'DISTRICT_ID',
            fieldDescription: '区县标识',
            fieldType: 'BigInt',
            fieldLength: 32,
            fieldOrigin: '新增',
            seq: maxSeq * 1 + 1,
            isSelect: true,
          },
          {
            fieldName: 'INSERT_TIME',
            fieldDescription: '插入时间',
            fieldType: 'BigInt',
            fieldLength: 32,
            fieldOrigin: '新增',
            seq: maxSeq * 1 + 2,
            isSelect: true,
          },
          {
            fieldName: 'DT',
            fieldDescription: 'DT',
            fieldType: 'String',
            fieldLength: 8,
            fieldOrigin: '新增',
            seq: maxSeq * 1 + 3,
            isSelect: true,
          },
        ]
        arr.forEach((item) => {
          let flag = this.outputTableData.some(
            (outputItem) => outputItem.fieldName === item.fieldName
          )
          if (!flag) {
            this.outputTableData.push(item)
          }
        })
      } else {
        this.outputTableData = this.outputTableData.filter((item) => {
          return (
            item.fieldName != 'DISTRICT_ID' &&
            item.fieldName != 'INSERT_TIME' &&
            item.fieldName != 'DT'
          )
        })
      }
    },

    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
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

      // 标识规则必填校验
      let matchStrategyFlag = true
      this.$refs.matchStrategyForm.validate((valid) => {
        if (valid) {
          matchStrategyFlag = true
        } else {
          matchStrategyFlag = false
          this.activeName = 'matchStrategy'
          console.log('error submit!!')
          return false
        }
      })
      if (!matchStrategyFlag) return

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      // 标识资源、标识规则、输出参数
      let contentDisplay = [
        {
          dataSet: this.dataSet,
          dataSetName: this.dataSetName,
          id: 'matchResource',
          label: '比对资源',
          value: this.resourceData,
        },
        {
          id: 'matchStrategy',
          label: '比对策略',
          value: this.matchStrategyForm,
        },
        {
          id: 'outputtable',
          label: '配置输出参数',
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
          dataSet: this.dataSet,
          dataSetName: this.dataSetName,
          id: 'matchResource',
          value: this.resourceData,
        },
        {
          id: 'matchStrategy',
          value: this.matchStrategyForm,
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
        this.$refs.matchStrategyForm &&
          this.$refs.matchStrategyForm.clearValidate()
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.text-line {
  margin: 0 20px 5px 20px !important;
  height: 30px;
  line-height: 30px;
}
.titleBar {
  height: 32px;
  line-height: 32px;
  font-size: 14px;
}
.el-table :deep(.selectText .cell .el-checkbox__inner){
  margin-left: -30px;
  position: relative;
}
.el-table :deep(.selectText .cell:before){
  content: '输出';
  position: absolute;
  right: 10px;
}
</style>

<style>
/* 表单中info换行 */
.el-popover.el-popper.el-popover--plain {
  white-space: pre-wrap;
}
</style>
