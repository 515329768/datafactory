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
              <div class="titleBar">
                <el-icon><el-icon-setting /></el-icon>
                通知平台类型
                <el-icon><el-icon-edit-outline /></el-icon>
              </div>
              <el-checkbox-group
                v-model="matchStrategyForm.notifySwitch"
                style="margin: 10px 0 20px 160px"
              >
                <el-checkbox label="FTP"></el-checkbox>
                <el-checkbox label="KAFKA"></el-checkbox>
                <el-checkbox label="DATAHUB"></el-checkbox>
              </el-checkbox-group>
              <div class="titleBar">
                <el-icon><el-icon-setting /></el-icon>
                比对统计开关
              </div>
              <el-radio-group
                v-model="matchStrategyForm.statSwitch"
                style="margin: 10px 0 20px 160px"
              >
                <el-radio :label="true">开启</el-radio>
                <el-radio :label="false">关闭</el-radio>
              </el-radio-group>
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
          v-show="activeName != 'matchStrategy'"
          type="primary"
          size="small"
          @click="nextStep"
          >下一步</el-button
        >
        <el-button
          v-show="activeName == 'matchStrategy'"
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
  Edit as ElIconEditOutline,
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
    ElIconEditOutline,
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
      stepList: ['matchResource', 'matchStrategy'],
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
        notifySwitch: [],
        statSwitch: true,
      },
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

            // 回显比对资源
            let resourceData = contentDisplay.find(
              (item) => item.id == 'matchResource'
            )
            this.resourceData = (resourceData && resourceData.value) || []
            this.dataSetName = (resourceData && resourceData.dataSetName) || ''
            this.dataSet = (resourceData && resourceData.dataSet) || ''

            // 回显比对策略
            let matchStrategyData = contentDisplay.find(
              (item) => item.id == 'matchStrategy'
            )
            let obj = (matchStrategyData && matchStrategyData.value) || {}
            Object.assign(this.matchStrategyForm, obj)

            // 回显来源协议
            Object.assign(this.src_table, {
              tableId: this.dataSet,
              tableNameChn: '',
              tableName: '',
            })

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    jumpPage() {
      this.$router.push({
        name: 'platformInfo',
      })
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

      // 比对资源、比对策略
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
  i:nth-of-type(2) {
    margin-left: 5px;
    cursor: pointer;
  }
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
