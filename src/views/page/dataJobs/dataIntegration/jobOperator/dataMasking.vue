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
          <span>数据脱敏</span>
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
            <el-tab-pane name="dataMaskingRuleConfig" label="脱敏规则">
              <el-form
                :model="selectRuleForm"
                label-width="110px"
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
                <el-form-item
                  label="脱敏方式："
                  prop="maskingType"
                  :rules="[{ required: true, message: '请选择' }]"
                >
                  <el-radio-group v-model="selectRuleForm.maskingType">
                    <el-radio :label="1">掩码遮蔽</el-radio>
                    <el-radio :label="2">数据替换</el-radio>
                    <el-radio :label="3">加密截取</el-radio>
                  </el-radio-group>
                </el-form-item>

                <el-row v-if="selectRuleForm.maskingType == 1">
                  <el-col :span="8">
                    <el-form-item
                      label="遮掩符："
                      prop="symbol1"
                      :rules="[{ required: true, message: '请输入' }]"
                    >
                      <el-input
                        v-model="selectRuleForm.symbol1"
                        maxlength="1"
                        clearable
                        placeholder="请输入"
                        size="mini"
                        style="width: 120px"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item
                      label="遮掩位置："
                      prop="maskingType"
                      :rules="[{ required: true, message: '请选择' }]"
                    >
                      <el-radio-group
                        v-model="selectRuleForm.selectedType1"
                        class="radio-line"
                      >
                        <el-radio :label="1">全部遮掩</el-radio>
                        <el-radio :label="2">
                          遮掩第
                          <el-input-number
                            v-model="selectRuleForm.startPosRange"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          到第
                          <el-input-number
                            v-model="selectRuleForm.endPosRange"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                        <el-radio :label="3">
                          遮掩前
                          <el-input-number
                            v-model="selectRuleForm.startPosBefore"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          和后
                          <el-input-number
                            v-model="selectRuleForm.endPosAfter"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                        <el-radio :label="4">
                          遮掩前
                          <el-input-number
                            v-model="selectRuleForm.startPos"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                        <el-radio :label="5">
                          遮掩后
                          <el-input-number
                            v-model="selectRuleForm.endPos"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                      </el-radio-group>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row v-if="selectRuleForm.maskingType == 2">
                  <el-col :span="8">
                    <el-form-item
                      label="替换内容："
                      prop="symbol2"
                      :rules="[{ required: true, message: '请输入' }]"
                    >
                      <el-input
                        v-model="selectRuleForm.symbol2"
                        clearable
                        placeholder="请输入"
                        size="mini"
                        style="width: 120px"
                      ></el-input>
                    </el-form-item>
                  </el-col>
                  <el-col :span="16">
                    <el-form-item
                      label="替换位置："
                      prop="selectedType2"
                      :rules="[{ required: true, message: '请选择' }]"
                    >
                      <el-radio-group
                        v-model="selectRuleForm.selectedType2"
                        class="radio-line"
                      >
                        <div>
                          <el-radio :label="1">全部替换</el-radio>
                        </div>
                        <el-radio :label="2">
                          替换前
                          <el-input-number
                            v-model="selectRuleForm.startPosBefore2"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                        <el-radio :label="3">
                          替换后
                          <el-input-number
                            v-model="selectRuleForm.endPosAfter2"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                        <el-radio :label="4">
                          替换第
                          <el-input-number
                            v-model="selectRuleForm.startPosRange2"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          到第
                          <el-input-number
                            v-model="selectRuleForm.endPosRange2"
                            :min="1"
                            controls-position="right"
                            size="mini"
                            style="width: 100px"
                          ></el-input-number>
                          位
                        </el-radio>
                      </el-radio-group>
                    </el-form-item>
                  </el-col>
                </el-row>

                <div v-if="selectRuleForm.maskingType == 3">
                  <el-form-item
                    label="加密方式："
                    prop="selectedType3"
                    :rules="[{ required: true, message: '请选择' }]"
                  >
                    <el-radio-group v-model="selectRuleForm.selectedType3">
                      <el-radio :label="1">MD5加密</el-radio>
                      <el-radio :label="2">BASE64加密</el-radio>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item
                    label="截取长度："
                    prop="cuttingLength"
                    :rules="[{ required: true, message: '请选择' }]"
                  >
                    <el-radio-group v-model="selectRuleForm.isCuttingLength">
                      <el-radio :label="-1">不截取</el-radio>
                      <el-radio :label="1">
                        截取长度
                        <el-input-number
                          v-model="selectRuleForm.cuttingLength"
                          controls-position="right"
                          :min="1"
                        ></el-input-number>
                      </el-radio>
                    </el-radio-group>
                  </el-form-item>
                </div>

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
                style="padding: 15px 10px 5px"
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
                  style="width: 100%"
                >
                  <el-table-column
                    prop="selectField"
                    label="脱敏字段"
                    min-width="100px"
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
                    prop="splitPosition"
                    label="脱敏规则"
                    min-width="120px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <span>{{ getRuleLabel(scope.row) }}</span>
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
          v-show="activeName != 'dataMaskingRuleConfig'"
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
      stepList: ['dataMaskingRuleConfig', 'outputtable'],
      activeName: 'dataMaskingRuleConfig',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },
      selectRuleForm: {
        selectedField: '',
        maskingType: 1,
        selectedType1: 1,
        symbol1: '*',
        startPosRange: '',
        endPosRange: '',
        startPosBefore: '',
        endPosAfter: '',
        startPos: '',
        endPos: '',
        selectedType2: 1,
        symbol2: '',
        startPosBefore2: '',
        endPosAfter2: '',
        startPosRange2: '',
        endPosRange2: '',
        selectedType3: 1,
        isCuttingLength: -1,
        cuttingLength: 32,
      },
      ruleTableData: {
        data: [],
      },
      preOperatorField: [],
      outputTableData: [],
      configDatas: '',
    }
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.activeName = 'dataMaskingRuleConfig'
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
      if (val == 'dataMaskingRuleConfig') {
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
            let ruleConfig = contentDisplay.find(
              (item) => item.id == 'dataMaskingRuleConfig'
            )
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

    // 一个脱敏算子中，一个字段只允许添加一条规则
    selectFieldDisabled(val) {
      return this.ruleTableData.data.some((item) => item.selectedField == val)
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
          if (
            this.selectRuleForm.maskingType == 1 &&
            this.selectRuleForm.selectedType1 == 2 &&
            this.selectRuleForm.startPosRange > this.selectRuleForm.endPosRange
          ) {
            this.$message.warning('请设置正确的脱敏位置!')
            return
          }
          if (
            this.selectRuleForm.maskingType == 2 &&
            this.selectRuleForm.selectedType2 == 4 &&
            this.selectRuleForm.startPosRange2 >
              this.selectRuleForm.endPosRange2
          ) {
            this.$message.warning('请设置正确的替换位置!')
            return
          }

          let selectedType =
            this.selectRuleForm[
              `selectedType${this.selectRuleForm.maskingType}`
            ]
          let symbol =
            this.selectRuleForm.maskingType == 3
              ? ''
              : this.selectRuleForm.maskingType == 1
              ? this.selectRuleForm.symbol1
              : this.selectRuleForm.symbol2
          let cuttingLength =
            this.selectRuleForm.maskingType != 3
              ? -1
              : this.selectRuleForm.isCuttingLength == -1
              ? -1
              : this.selectRuleForm.cuttingLength
          // 截取/替换位置
          let startPos = -1,
            endPos = -1
          if (this.selectRuleForm.maskingType == 1) {
            switch (this.selectRuleForm.selectedType1) {
              case 2:
                startPos = this.selectRuleForm.startPosRange
                endPos = this.selectRuleForm.endPosRange
                break
              case 3:
                startPos = this.selectRuleForm.startPosBefore
                endPos = this.selectRuleForm.endPosAfter
                break
              case 4:
                startPos = this.selectRuleForm.startPos
                break
              case 5:
                endPos = this.selectRuleForm.endPos
                break
              default:
                break
            }
          }
          if (this.selectRuleForm.maskingType == 2) {
            switch (this.selectRuleForm.selectedType2) {
              case 2:
                startPos = this.selectRuleForm.startPosBefore2
                break
              case 3:
                endPos = this.selectRuleForm.endPosAfter2
                break
              case 4:
                startPos = this.selectRuleForm.startPosRange2
                endPos = this.selectRuleForm.endPosRange2
                break
              default:
                break
            }
          }

          this.ruleTableData.data.push({
            selectedField: this.selectRuleForm.selectedField,
            maskingType: this.selectRuleForm.maskingType,
            selectedType: selectedType,
            symbol: symbol,
            startPos: startPos,
            endPos: endPos,
            cuttingLength: cuttingLength,
          })
          this.$refs.selectRuleForm.resetFields()
        }
      })
    },
    // 清空拆分规则
    handleClear() {
      this.$refs.selectRuleForm.resetFields()
    },
    // 脱敏规则
    getRuleLabel(row) {
      let maskingTypeMap = {
        1: '掩码遮蔽',
        2: '数据替换',
        3: '加密截取',
      }
      let selectMap1 = {
        1: '全部遮掩，脱敏遮掩符 ',
        2:
          '遮掩第' +
          row.startPos +
          '到第' +
          row.endPos +
          '位，其余保留，脱敏遮掩符 ',
        3:
          '遮掩前' +
          row.startPos +
          '和后' +
          row.endPos +
          '位，其余保留，脱敏遮掩符 ',
        4: '遮掩前' + row.startPos + '位，其余保留，脱敏遮掩符 ',
        5: '遮掩后' + row.endPos + '位，其余保留，脱敏遮掩符 ',
      }
      let selectMap2 = {
        1: '全部替换，内容替换为',
        2: '替换前' + row.startPos + '位，内容替换为',
        3: '替换后' + row.endPos + '位，内容替换为',
        4: '替换' + row.startPos + '到第' + row.endPos + '位，内容替换为',
      }
      let selectedTypeMap3 = {
        1: 'MD5加密',
        2: 'BASE64加密',
      }
      let maskingType = maskingTypeMap[row.maskingType]
      if (row.maskingType == 1) {
        return maskingType + '：' + selectMap1[row.selectedType] + row.symbol
      } else if (row.maskingType == 2) {
        return (
          maskingType + '：' + selectMap2[row.selectedType] + ' ' + row.symbol
        )
      } else {
        let lengthStr =
          row.cuttingLength == -1 ? '不截取' : '截取长度' + row.cuttingLength
        return (
          maskingType +
          '：' +
          selectedTypeMap3[row.selectedType] +
          '，' +
          lengthStr
        )
      }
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
        this.activeName = 'dataMaskingRuleConfig'
        this.$message.warning('请添加脱敏规则！')
        return
      }

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      // 脱敏规则、输出参数
      let contentDisplay = [
        {
          id: 'dataMaskingRuleConfig',
          label: '脱敏规则',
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
          id: 'dataMaskingRuleConfig',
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
.el-radio-group.radio-line {
  .el-radio {
    margin-top: 5px;
  }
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
