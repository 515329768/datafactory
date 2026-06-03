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
          <span>字段拆分</span>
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
            <el-tab-pane name="splitRule" label="拆分规则">
              <el-form
                :model="splitForm"
                :rules="splitRules"
                label-width="200px"
                size="mini"
                ref="splitForm"
                class="split-box"
              >
                <el-form-item label="选择字段：" prop="splitField">
                  <el-select
                    v-model="splitForm.splitField"
                    size="mini"
                    placeholder=""
                    style="width: 360px"
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                      :disabled="splitFieldDisabled(item.value)"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="拆分策略：" prop="splitStrategy">
                  <el-radio-group v-model="splitForm.splitStrategy">
                    <el-radio :label="0">生成单记录</el-radio>
                    <el-radio :label="1">生成多记录</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item
                  v-if="splitForm.splitStrategy == 1"
                  label="记录拆分分隔符："
                  prop="recordSeparator"
                >
                  <el-select
                    v-model="splitForm.recordSeparator"
                    size="mini"
                    placeholder=""
                    style="width: 360px"
                  >
                    <el-option
                      v-for="item in symbolList"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="字段拆分分隔符：" prop="fieldSeparator">
                  <el-select
                    v-model="splitForm.fieldSeparator"
                    multiple
                    filterable
                    allow-create
                    default-first-option
                    size="mini"
                    placeholder=""
                    style="width: 360px"
                  >
                    <el-option
                      v-for="item in symbolList"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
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
                :model="splitTableData"
                ref="splitRuleTable"
                size="mini"
                style="padding: 15px 10px 0"
              >
                <el-table
                  ref="multipleSplit"
                  border
                  :data="splitTableData.data"
                  :span-method="objectSpanMethod"
                  size="mini"
                  tooltip-effect="light"
                  class="elTable"
                  header-cell-class-name="header-cell"
                  cell-class-name="cellClassName"
                  style="width: 100%"
                >
                  <el-table-column
                    prop="splitField"
                    label="拆分字段及规则"
                    min-width="180px"
                  >
                    <template slot-scope="scope">
                      <div class="fieldRow">
                        <el-tooltip
                          :content="scope.row.splitField"
                          placement="top"
                          effect="light"
                        >
                          <span class="fieldSpan">{{
                            preOperatorField.find(
                              (item) => item.value == scope.row.splitField
                            ).label
                          }}</span>
                        </el-tooltip>
                        <el-icon><el-icon-info /></el-icon>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="splitPosition"
                    label="截断"
                    width="120px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <el-autocomplete
                        v-model="scope.row.splitPosition"
                        :fetch-suggestions="querySearch"
                        oninput="value=value.replace(/[^\d]/g, '')"
                        size="mini"
                        placeholder=""
                      ></el-autocomplete>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="outPattern"
                    label="输出方式"
                    width="120px"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <el-select
                        v-model="scope.row.outPattern"
                        size="mini"
                        placeholder=""
                        @change="
                          outPatternChange($event, scope.row, scope.$index)
                        "
                      >
                        <el-option label="选择" value="选择"></el-option>
                        <el-option
                          label="新增"
                          value="新增"
                          :disabled="outPatternDisabled(scope.row)"
                        ></el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="outField"
                    label="输出字段"
                    min-width="120px"
                    :render-header="addRedStar"
                    show-overflow-tooltip
                  >
                    <template slot-scope="scope">
                      <el-form-item
                        v-if="scope.row.outPattern == '选择'"
                        :prop="`data.${scope.$index}.outField`"
                        :rules="[
                          {
                            required: true,
                            message: '请选择',
                            trigger: 'change',
                          },
                        ]"
                        :inline-message="true"
                      >
                        <el-select
                          v-model="scope.row.outField"
                          size="mini"
                          placeholder=""
                        >
                          <el-option
                            v-for="item in preOperatorField"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                            :disabled="outFieldDisabled(item.label)"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                      <span v-if="scope.row.outPattern == '新增'">{{
                        scope.row.outField
                      }}</span>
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
                      <img
                        v-show="isLastLine(scope.row, scope.$index)"
                        @click="handleAddLine(scope.row, scope.$index)"
                        src="@/assets/image/jobCanvas/+.png"
                        alt=""
                        title="添加"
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
                @fieldNameChange="fieldNameChange"
              ></outputParameters-table>
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button
          v-show="activeName != 'splitRule'"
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
    <el-dialog
      title="拆分规则查看"
      :visible.sync="infoVisible"
      :append-to-body="true"
      width="400px"
      class="detail-rule"
    >
      <div>
        <el-row :gutter="20">
          <el-col :span="8">拆分策略：</el-col>
          <el-col :span="16">{{
            ruleDetail.splitStrategy == 0 ? '单记录拆分' : '多记录拆分'
          }}</el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">记录拆分分隔符：</el-col>
          <el-col :span="16">{{ recordSeparator }}</el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">字段拆分分隔符：</el-col>
          <el-col :span="16">{{ fieldSeparator }}</el-col>
        </el-row>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="infoVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { Close as ElIconClose, InfoFilled as ElIconInfo } from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
import uuidv1 from 'uuid/v1'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
    ElIconInfo,
  },
  props: ['dialogVisible', 'nodeID'],
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      operatorID: {},
      stepList: ['splitRule', 'outputtable'],
      activeName: 'splitRule',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },
      splitForm: {
        splitField: '',
        splitStrategy: 0,
        recordSeparator: '',
        fieldSeparator: [],
      },
      splitRules: {
        splitField: [
          { required: true, message: '请选择字段', trigger: 'change' },
        ],
        splitStrategy: [
          { required: true, message: '请选择拆分策略', trigger: 'change' },
        ],
        recordSeparator: [
          { required: true, message: '请选择分隔符', trigger: 'change' },
        ],
        fieldSeparator: [
          { required: true, message: '请选择分隔符', trigger: 'change' },
        ],
      },
      symbolList: [
        {
          label: '制表符(@tab)',
          value: '@tab',
        },
        {
          label: '空格(@space)',
          value: '@space',
        },
        {
          label: '单引号(@sq)',
          value: '@sq',
        },
        {
          label: '连接线(-)',
          value: '-',
        },
        {
          label: '下划线(_)',
          value: '_',
        },
        {
          label: '分号(;)',
          value: ';',
        },
        {
          label: '逗号(,)',
          value: ',',
        },
        {
          label: '冒号(:)',
          value: ':',
        },
      ],
      splitTableData: {
        data: [],
      },
      infoVisible: false,
      ruleDetail: {},
      preOperatorField: [],
      outputTableData: [],
      configDatas: '',
    }
  },
  computed: {
    recordSeparator() {
      if (!this.ruleDetail.recordSeparator) return ''
      return this.symbolList.find(
        (item) => item.value == this.ruleDetail.recordSeparator
      ).label
    },
    fieldSeparator() {
      if (
        !this.ruleDetail.fieldSeparator ||
        this.ruleDetail.fieldSeparator.length == 0
      )
        return ''
      let arr = []
      this.ruleDetail.fieldSeparator.forEach((item) => {
        let labelObj = this.symbolList.find((item2) => item2.value == item)
        if (labelObj) {
          arr.push(labelObj.label)
        } else {
          arr.push(item)
        }
      })
      return arr.join(',')
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.activeName = 'splitRule'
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
            this.$refs.multipleSplit && this.$refs.multipleSplit.doLayout()
          })
        }
      },
      immediate: true,
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == 'splitRule') {
        this.$nextTick(() => {
          this.$refs.multipleSplit && this.$refs.multipleSplit.doLayout()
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
            // 回显拆分规则
            let fieldSplitConfig = contentDisplay.find(
              (item) => item.id == 'fieldSplitConfig'
            )
            this.$set(
              this.splitTableData,
              'data',
              (fieldSplitConfig && fieldSplitConfig.value) || []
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

    // 一个字段拆分算子中，一个字段只允许添加一条拆分规则
    splitFieldDisabled(val) {
      return this.splitTableData.data.some((item) => item.splitField == val)
    },
    // 一个字段拆分算子中，所有拆分规则的输出字段不允许重复
    outFieldDisabled(val) {
      return this.splitTableData.data.some((item) => item.outField == val)
    },
    // 同个拆分字段，允许将同一个截段赋值到多个字段中，但只允许赋值到一个新增字段里
    outPatternDisabled(row) {
      let arr = this.splitTableData.data
        .filter((item) => item.uuid == row.uuid)
        .filter((item2) => item2.splitPosition == row.splitPosition)
      return arr.some((item) => item.outPattern == '新增')
    },

    openDetail(row) {
      this.infoVisible = true
      this.ruleDetail = Object.assign({}, row)
    },

    querySearch(queryString, cb) {
      var restaurants = [
        { value: '1' },
        { value: '2' },
        { value: '3' },
        { value: '4' },
        { value: '5' },
        { value: '6' },
        { value: '7' },
        { value: '8' },
        { value: '9' },
      ]
      // 调用 callback 返回建议列表的数据
      cb(restaurants)
    },
    // 输出方式change
    outPatternChange(val, row, index) {
      if (val == '新增') {
        // 新增字段命名为时间戳
        let fieldName = 'split_' + new Date().getTime()
        this.$set(row, 'outField', fieldName)
        // 新增字段添加到输出参数列表中
        let maxSeq =
          this.outputTableData.length == 0
            ? 0
            : this.outputTableData[this.outputTableData.length - 1].seq
        this.outputTableData.push({
          seq: maxSeq + 1,
          fieldName: fieldName,
          fieldDescription: '',
          fieldType: 'STRING',
          fieldLength: 200,
          fieldOrigin: '新增',
          isSelect: true,
        })
      } else {
        // 从新增切换到选择时，原来的新增的字段要从输出参数中删除
        if (!!row.outField) {
          this.outputTableData = this.outputTableData.filter(
            (item) => item.fieldName != row.outField
          )
        }
        this.$set(row, 'outField', '')
      }
    },
    // 操作列+号显示控制
    isLastLine(row, index) {
      let currentFieldArr = this.splitTableData.data.filter(
        (item) => item.uuid == row.uuid
      )
      let uuidIndex = this.splitTableData.data.findIndex(
        (item) => item.uuid == row.uuid
      )
      return uuidIndex + currentFieldArr.length - 1 == index
    },
    // 添加行
    handleAddLine(row, index) {
      let obj = {
        uuid: row.uuid,
        splitField: row.splitField,
        splitPosition: row.splitPosition * 1 + 1 + '',
        outPattern: '选择',
        outField: '',
        splitStrategy: row.splitStrategy,
        recordSeparator: row.recordSeparator,
        fieldSeparator: row.fieldSeparator,
      }
      this.splitTableData.data.splice(index + 1, 0, obj)
    },
    // 行删除
    handleDelete(row, index) {
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.splitTableData.data.splice(index, 1)
          // 删除的是新增字段时，输出参数中同步删除
          if (row.outPattern == '新增') {
            this.outputTableData = this.outputTableData.filter(
              (item) => item.fieldName != row.outField
            )
          }
        })
        .catch(() => {})
    },
    // 添加拆分规则
    handleAdd() {
      this.$refs.splitForm.validate((valid, fail) => {
        if (valid) {
          let uuid = uuidv1()
          this.splitTableData.data.push({
            uuid: uuid,
            splitField: this.splitForm.splitField,
            splitPosition: '1',
            outPattern: '选择',
            outField: '',
            splitStrategy: this.splitForm.splitStrategy,
            recordSeparator: this.splitForm.recordSeparator,
            fieldSeparator: this.splitForm.fieldSeparator,
          })
          this.$refs.splitForm.resetFields()
        }
      })
    },
    // 清空拆分规则
    handleClear() {
      this.$refs.splitForm.resetFields()
    },

    // 行合并
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0) {
        let _row = this.filterData()[rowIndex]
        let _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col,
        }
      }
    },
    filterData() {
      let spanOneArr = []
      let cancatOne = 0
      this.splitTableData.data.forEach((item, index, arr) => {
        if (index == 0) {
          spanOneArr.push(1)
        } else {
          if (item.uuid === arr[index - 1].uuid) {
            spanOneArr[cancatOne] += 1
            spanOneArr.push(0)
          } else {
            spanOneArr.push(1)
            cancatOne = index
          }
        }
      })
      return spanOneArr
    },

    // 输出参数中新增字段名称的修改与合并内容输出字段名称同步
    fieldNameChange(oldName, newName) {
      this.splitTableData.data.forEach((item) => {
        if (item.outField == oldName) {
          this.$set(item, 'outField', newName)
        }
      })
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

      // 拆分规则校验
      if (this.splitTableData.data.length == 0) {
        this.activeName = 'splitRule'
        this.$message.warning('请添加拆分规则！')
        return
      }
      let splitFlag = true
      this.$refs.splitRuleTable.validate((valid) => {
        if (valid) {
          splitFlag = true
        } else {
          splitFlag = false
          this.activeName = 'splitRule'
          return false
        }
      })
      if (!splitFlag) return

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      // 拆分规则、输出参数
      let contentDisplay = [
        {
          id: 'fieldSplitConfig',
          label: '拆分规则',
          value: this.splitTableData.data,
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
          value: this.splitTableData.data,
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
        this.$refs.splitForm && this.$refs.splitForm.clearValidate()
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.split-box {
  padding: 10px;
  border: 1px dashed #cccccc;
}
.fieldRow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  i {
    cursor: pointer;
  }
}
.fieldSpan {
  width: calc(100% - 30px);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.detail-rule .el-row {
  margin-bottom: 15px;
  .el-col:nth-of-type(1) {
    text-align: right;
    color: #9a9a9a;
  }
  .el-col:nth-of-type(2) {
    text-align: left;
    color: #666666;
    font-weight: bold;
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
