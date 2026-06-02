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
          <span>标识算子</span>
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
            <el-tab-pane name="tagResource" label="标识资源">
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
                  prop="propertyType"
                  label="属性类型"
                  width="100px"
                  align="center"
                  show-overflow-tooltip
                >
                  <template slot-scope="scope">
                    <el-link type="primary" :underline="false">{{
                      scope.row.propertyType
                    }}</el-link>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>
            <el-tab-pane name="tagRuleConfig" label="标识规则">
              <div class="button-line">
                <el-button size="mini" plain @click="getRecommendTagRules"
                  >智能推荐</el-button
                >
                <el-button size="mini" plain @click="addRuleList"
                  >新增</el-button
                >
                <el-button size="mini" plain @click="resetRuleList"
                  >清空</el-button
                >
              </div>
              <el-form
                :model="tagRuleConfigData"
                ref="tagRuleConfigForm"
                size="mini"
                class="rule-form"
              >
                <el-collapse v-model="activeCollapse">
                  <el-collapse-item
                    v-for="(item, index) in tagRuleConfigData.data"
                    :key="index"
                    :name="index"
                  >
                    <template slot="title">
                      数据标识
                      <span v-if="!!item.tagName">（{{ item.tagName }}）</span>
                      <el-icon><el-icon-minus /></el-icon>
                    </template>
                    <div class="collapse-content">
                      <el-form-item
                        label="标识名称："
                        label-width="90px"
                        :prop="`data.${index}.tagId`"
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
                          v-model="item.tagId"
                          @change="tagChange(item)"
                          size="mini"
                          placeholder=""
                          style="width: 310px"
                        >
                          <el-option
                            v-for="item in tagList"
                            :key="item.tagId"
                            :label="item.tagName"
                            :value="item.tagId"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                      <el-form-item label="标识状态：" label-width="90px">
                        {{ item.tagStatus }}
                      </el-form-item>
                      <el-form-item
                        label="回填字段："
                        label-width="90px"
                        :prop="`data.${index}.outField`"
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
                          v-model="item.outField"
                          @change="outFieldChange($event, item)"
                          size="mini"
                          placeholder=""
                          style="width: 310px"
                        >
                          <el-option
                            v-for="item in tagFieldList"
                            :key="item.label"
                            :label="item.label"
                            :value="item.fieldName"
                          ></el-option>
                        </el-select>
                      </el-form-item>
                      <el-form-item label="规则策略：" label-width="90px">
                        {{ item.ruleOption }}
                      </el-form-item>
                      <el-table
                        :key="index"
                        ref="multipleTable"
                        class="elTable"
                        :data="item.rules"
                        align="center"
                        style="width: calc(100% - 10px); margin-left: 10px"
                        size="mini"
                        border
                        :header-cell-style="{
                          backgroundColor: '#bfe7ef',
                          border: 'none',
                        }"
                        :cell-style="{
                          backgroundColor: '#eff0f3',
                          padding: '3px 0',
                        }"
                      >
                        <el-table-column
                          type="index"
                          label="序号"
                          align="center"
                          width="50"
                        ></el-table-column>
                        <el-table-column
                          prop="ruleName"
                          label="规则名称"
                          min-width="120px"
                          show-overflow-tooltip
                        >
                        </el-table-column>
                        <el-table-column
                          prop="semanticsName"
                          label="规则对象"
                          min-width="120px"
                          show-overflow-tooltip
                        >
                        </el-table-column>
                        <el-table-column
                          label="关联数据项"
                          prop="associateField"
                          width="180px"
                          align="center"
                          :render-header="addRedStar"
                        >
                          <template slot-scope="scope">
                            <el-form-item
                              :prop="`data.${index}.rules.${scope.$index}.associateField`"
                              :rules="[
                                {
                                  required: true,
                                  message: '请选择',
                                  trigger: 'change',
                                },
                              ]"
                              :inline-message="true"
                              style="margin-bottom: 0 !important; margin-top: 0"
                            >
                              <el-select
                                v-model="scope.row.associateField"
                                size="mini"
                                placeholder=""
                              >
                                <el-option
                                  v-for="item in outputTableData"
                                  :key="item.label"
                                  :label="item.label"
                                  :value="item.value"
                                ></el-option>
                              </el-select>
                            </el-form-item>
                          </template>
                        </el-table-column>
                        <el-table-column label="操作" width="60" align="center">
                          <template slot-scope="scope">
                            <el-icon class="my-icon"><el-icon-view /></el-icon>
                          </template>
                        </el-table-column>
                      </el-table>
                    </div>
                  </el-collapse-item>
                </el-collapse>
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
        <el-dialog
          title="标识规则查看"
          :visible.sync="infoVisible"
          :append-to-body="true"
          class="detail-rule"
        >
          <div>
            <el-row :gutter="20">
              <el-col :span="6">规则名称：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.ruleName) || ''
              }}</el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">所属标签：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.tagName) || ''
              }}</el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">规则状态：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.tagStatus) || ''
              }}</el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">规则类型：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.ruleTypeName) || ''
              }}</el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">规则对象：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.semanticsName) || ''
              }}</el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">规则描述：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.ruleDesc) || ''
              }}</el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">规则内容：</el-col>
              <el-col :span="18">{{
                (ruleDetail && ruleDetail.rule) || ''
              }}</el-col>
            </el-row>
          </div>
          <span slot="footer" class="dialog-footer">
            <el-button @click="infoVisible = false">关 闭</el-button>
          </span>
        </el-dialog>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button
          v-show="activeName != 'tagResource'"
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
  Minus as ElIconMinus,
  View as ElIconView,
} from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
  getTagInfoList,
  getTagRules,
  getRecommendTagRules,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
    ElIconMinus,
    ElIconView,
  },
  props: ['dialogVisible', 'nodeID'],
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      operatorID: {},
      stepList: ['tagResource', 'tagRuleConfig', 'outputtable'],
      activeName: 'tagResource',
      activeCollapse: [],
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },

      dataSetName: '', // 数据名称
      dataSet: '', // 数据项集
      resourceData: [],

      tagList: [],
      tagRuleConfigData: {
        data: [
          {
            tagId: '',
            tagName: '',
            tagStatus: '',
            tagValue: '',
            ruleOption: '',
            outField: '',
            outFieldChn: '',
            rules: [],
          },
        ],
      },
      infoVisible: false,
      ruleDetail: {},
      configDatas: '',

      outputTableData: [],
      tagFieldList: [],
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
          this.activeName = 'tagResource'
          this.getTagInfoListFun()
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
      if (val == 'tagResource') {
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

            // 回显标识资源
            let resourceData = contentDisplay.filter(
              (item) => item.id == 'tagResource'
            )
            this.resourceData =
              resourceData.length > 0 ? resourceData[0].value : []
            this.dataSetName =
              resourceData.length > 0 ? resourceData[0].dataSetName : ''
            this.dataSet =
              resourceData.length > 0 ? resourceData[0].dataSet : ''

            // 回显标识规则
            let tagRule = contentDisplay.filter(
              (item) => item.id == 'tagRuleConfig'
            )
            let data = tagRule.length > 0 ? tagRule[0].value : []
            this.$set(
              this.tagRuleConfigData,
              'data',
              data.length > 0 ? data : this.tagRuleConfigData.data
            )
            this.tagRuleConfigData.data.forEach((item, index) => {
              this.activeCollapse.push(index)
            })

            // 回显输出参数、来源协议
            let outputData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData =
              outputData.length > 0 ? outputData[0].value : []
            this.tagFieldList =
              this.outputTableData.filter(
                (item) => item.fieldPropertyType == '标签值'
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

    // 获取标识名称列表
    getTagInfoListFun() {
      return new Promise((resolve, reject) => {
        getTagInfoList()
          .then((res) => {
            this.tagList = res.data || []
            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 根据标识名称获取标识规则信息
    getTagRulesFun(item) {
      let params = { tagId: item.tagId }
      return new Promise((resolve, reject) => {
        getTagRules(params)
          .then((res) => {
            if (res.data) {
              this.$set(item, 'tagName', res.data.tagName || '')
              this.$set(item, 'tagStatus', res.data.tagStatus || '')
              this.$set(item, 'tagValue', res.data.tagValue || '')
              this.$set(item, 'ruleOption', res.data.ruleOption || '')
              this.$set(item, 'rules', res.data.rules || [])
            }
            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 标签名称选择
    tagChange(item) {
      this.getTagRulesFun(item)
    },
    // 回填字段change
    outFieldChange(val, row) {
      let outFieldChn = this.tagFieldList.find((item) => item.fieldName == val)
      this.$set(
        row,
        'outFieldChn',
        (outFieldChn && outFieldChn.fieldDescription) || ''
      )
    },

    openDetail(item, row, index) {
      this.infoVisible = true
      this.ruleDetail = Object.assign({}, row, {
        tagName: item.tagName,
        tagStatus: item.tagStatus,
      })
    },

    // 智能推荐
    getRecommendTagRules() {
      let params = { TableId: this.dataSet }
      return new Promise((resolve, reject) => {
        getRecommendTagRules(params)
          .then((res) => {
            if (res.data) {
              let recommendArr = res.data || []
              // 智能推荐有数据时，之前增加的未填写的删除
              if (recommendArr.length > 0) {
                this.tagRuleConfigData.data =
                  this.tagRuleConfigData.data.filter((item, index) => {
                    if (!item.tagId) {
                      this.activeCollapse = this.activeCollapse.filter(
                        (item) => item != index
                      )
                    }
                    return !!item.tagId
                  })
              }
              let oldLength = this.tagRuleConfigData.data.length
              // 推荐目前没有的标签(根据tagId去重)
              let arr = [] // 去重后的数组
              recommendArr.forEach((item) => {
                let isHas = this.tagRuleConfigData.data.some(
                  (dataItem) => dataItem.tagId == item.tagId
                )
                if (!isHas) {
                  arr.push(item)
                }
              })
              this.tagRuleConfigData.data =
                this.tagRuleConfigData.data.concat(arr)
              // 推荐的标签默认打开
              arr.forEach((item, index) => {
                this.activeCollapse.push(index + oldLength)
              })
            }
            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 增加标识规则
    addRuleList() {
      this.tagRuleConfigData.data.unshift({
        tagId: '',
        tagName: '',
        tagStatus: '',
        tagValue: '',
        ruleOption: '',
        outField: '',
        outFieldChn: '',
        rules: [],
      })
      // 新增默认打开配置项
      this.activeCollapse = this.activeCollapse.map((item) => item + 1)
      this.activeCollapse.push(0)
      this.$nextTick(() => {
        this.$refs.tagRuleConfigForm &&
          this.$refs.tagRuleConfigForm.clearValidate()
      })
    },
    // 删除标识规则
    deleteRuleList(index) {
      this.tagRuleConfigData.data.splice(index, 1)
      // 删除后，其他标签保持原来的打开状态
      this.activeCollapse = this.activeCollapse.filter((item) => item != index)
      this.activeCollapse = this.activeCollapse.map((item) => {
        if (item > index) {
          return item - 1
        } else {
          return item
        }
      })
    },
    // 清空标识规则
    resetRuleList() {
      this.tagRuleConfigData.data = [
        {
          tagId: '',
          tagName: '',
          tagStatus: '',
          tagValue: '',
          ruleOption: '',
          outField: '',
          outFieldChn: '',
          rules: [],
        },
      ]
      this.activeCollapse = [0]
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
      let tagRuleFlag = true
      this.$refs.tagRuleConfigForm.validate((valid) => {
        if (valid) {
          tagRuleFlag = true
        } else {
          tagRuleFlag = false
          this.activeName = 'tagRuleConfig'
          this.$message.warning('请进行标识规则必填项填写！')
          console.log('error submit!!')
          return false
        }
      })
      if (!tagRuleFlag) return

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      let contentDisplay = []
      // 标识资源
      contentDisplay.push({
        dataSet: this.dataSet,
        dataSetName: this.dataSetName,
        id: 'tagResource',
        label: '标识资源',
        value: this.resourceData,
      })
      // 标识规则
      contentDisplay.push({
        id: 'tagRuleConfig',
        label: '标识规则',
        value: this.tagRuleConfigData.data,
      })
      // 输出参数
      contentDisplay.push({
        id: 'outputtable',
        label: '配置输出参数',
        value: this.outputTableData,
        tableId: this.src_table.tableId,
        tableNameChn: this.src_table.tableNameChn,
        tableName: this.src_table.tableName,
      })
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
      let datas = []
      datas.push({
        dataSet: this.dataSet,
        dataSetName: this.dataSetName,
        id: 'tagResource',
        value: this.resourceData,
      })
      datas.push({
        id: 'tagRuleConfig',
        value: this.tagRuleConfigData.data,
      })
      datas.push({
        id: 'outputtable',
        value: this.outputTableData,
      })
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
        this.$refs.tagRuleConfigForm &&
          this.$refs.tagRuleConfigForm.clearValidate()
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
  // border-bottom: 1px solid #ccc;
}
.button-line {
  padding: 5px 0 15px 15px;
}
.rule-form {
  height: calc(100% - 48px);
  overflow: auto;
  padding: 0 10px;
}
.collapse-content {
  padding: 10px 20px 10px 15px;
}
.el-table /deep/ .selectText .cell .el-checkbox__inner {
  margin-left: -30px;
  position: relative;
}
.el-table /deep/ .selectText .cell:before {
  content: '输出';
  position: absolute;
  right: 10px;
}

/deep/ .el-collapse {
  border: none;
  .el-collapse-item {
    margin-bottom: 8px;
    .el-collapse-item__header {
      position: relative;
      height: 32px;
      line-height: 1;
      padding: 0 0 0 15px;
      background-color: #e7e9ea;
      color: #333333;
      border: none;
      border-radius: 4px;
    }
    .el-collapse-item__wrap {
      border: none;
      .el-collapse-item__content {
        padding-bottom: 0;
        background-color: #eff0f3;
      }
    }
  }
  .el-collapse-item__arrow.el-icon-arrow-right {
    margin-right: 40px;
  }
  .el-icon-minus {
    position: absolute;
    right: 15px;
    bottom: 9px;
  }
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
</style>

<style>
/* 表单中info换行 */
.el-popover.el-popper.el-popover--plain {
  white-space: pre-wrap;
}
</style>
