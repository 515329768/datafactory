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
          <span>关联算子</span>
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
              v-for="item in tabList"
              :key="item.id"
              :name="item.id"
              :label="item.label"
            >
              <!-- 动态form表单 -->
              <form-create
                v-if="item.type === 'form'"
                :ref="`rule_${item.id}`"
                :rule="item.rule"
                :option="options"
                :value.sync="item.value"
                v-model="item.fApi"
                @select-focus="getSelectOptions"
                @select-change="selectChangeFun"
              />
            </el-tab-pane>

            <!-- 自定义关联算子(oracle,redis) 关联规则 -->
            <el-tab-pane label="关联规则" name="rules">
              <el-form
                :model="associationRule"
                ref="ruleForm"
                size="mini"
                style="height: 100%"
              >
                <el-row>
                  <el-col :span="12" style="padding-right: 10px">
                    <el-table
                      ref="multipleTable"
                      class="elTable"
                      header-cell-class-name="header-cell"
                      cell-class-name="cellClassName"
                      size="mini"
                      border
                      :data="associationRule.inputTable"
                      tooltip-effect="light"
                      height="calc(100%)"
                    >
                      <el-table-column label="条件输入" align="center">
                        <el-table-column
                          prop="key"
                          label="条件"
                          align="center"
                          min-width="120px"
                        >
                          <template slot-scope="scope">
                            <el-form-item
                              v-if="isOracle"
                              :prop="`inputTable.${scope.$index}.key`"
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
                                v-model="scope.row.key"
                                placeholder="请选择"
                                clearable
                                size="mini"
                              >
                                <el-option
                                  v-for="item in ruleList"
                                  :key="item.fieldName"
                                  :label="item.fieldName"
                                  :value="item.fieldName"
                                ></el-option>
                              </el-select>
                            </el-form-item>
                            <span v-else>{{ scope.row.key }}</span>
                          </template>
                        </el-table-column>
                        <el-table-column
                          prop="value"
                          label="输入"
                          align="center"
                          min-width="120"
                        >
                          <template slot-scope="scope">
                            <el-form-item
                              :prop="`inputTable.${scope.$index}.value`"
                              :rules="[
                                {
                                  required: isOracle,
                                  message: '请选择',
                                  trigger: 'change',
                                },
                              ]"
                              :inline-message="true"
                            >
                              <el-select
                                v-model="scope.row.value"
                                placeholder="请选择"
                                clearable
                                size="mini"
                              >
                                <el-option
                                  v-for="item in outputTableData"
                                  :key="item.fieldName"
                                  :label="item.fieldName"
                                  :value="item.fieldName"
                                ></el-option>
                              </el-select>
                            </el-form-item>
                          </template>
                        </el-table-column>
                        <el-table-column
                          label="操作"
                          align="center"
                          width="80"
                          v-if="isOracle"
                        >
                          <template slot-scope="scope">
                            <img
                              v-if="associationRule.inputTable.length != 1"
                              @click="removeInput(scope.$index)"
                              src="@/assets/image/jobCanvas/-.png"
                              alt=""
                              title="删除"
                            />
                            <img
                              v-if="
                                scope.$index ==
                                associationRule.inputTable.length - 1
                              "
                              @click="addInput(scope.$index)"
                              src="@/assets/image/jobCanvas/+.png"
                              alt=""
                              title="添加"
                            />
                          </template>
                        </el-table-column>
                      </el-table-column>
                      <template slot="empty">
                        <el-empty
                          :image-size="150"
                          :image="require(`@/assets/image/nodata.png`)"
                        ></el-empty>
                      </template>
                    </el-table>
                  </el-col>
                  <el-col :span="12" style="padding-left: 10px">
                    <el-table
                      class="elTable"
                      header-cell-class-name="header-cell"
                      cell-class-name="cellClassName"
                      ref="multipleTable"
                      border
                      size="mini"
                      :data="associationRule.targetTable"
                      tooltip-effect="light"
                      height="100%"
                    >
                      <el-table-column label="目标输出" align="center">
                        <el-table-column
                          prop="key"
                          label="目标"
                          align="center"
                          min-width="120px"
                        >
                          <template slot-scope="scope">
                            <el-form-item
                              v-if="isOracle"
                              :prop="`targetTable.${scope.$index}.key`"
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
                                v-model="scope.row.key"
                                placeholder="请选择"
                                size="mini"
                              >
                                <el-option
                                  v-for="item in ruleList"
                                  :key="item.fieldName"
                                  :label="item.fieldName"
                                  :value="item.fieldName"
                                ></el-option>
                              </el-select>
                            </el-form-item>
                            <span v-else>{{ scope.row.key }}</span>
                          </template>
                        </el-table-column>
                        <el-table-column
                          prop="value"
                          label="输出"
                          align="center"
                          min-width="120"
                        >
                          <template slot-scope="scope">
                            <el-form-item
                              :prop="`targetTable.${scope.$index}.value`"
                              :rules="[
                                {
                                  required: isOracle,
                                  message: '请选择',
                                  trigger: 'change',
                                },
                              ]"
                              :inline-message="true"
                            >
                              <el-select
                                v-model="scope.row.value"
                                placeholder="请选择"
                                clearable
                                size="mini"
                              >
                                <el-option
                                  v-for="item in outputTableData"
                                  :key="item.fieldName"
                                  :label="item.fieldName"
                                  :value="item.fieldName"
                                ></el-option>
                              </el-select>
                            </el-form-item>
                          </template>
                        </el-table-column>
                        <el-table-column
                          label="操作"
                          align="center"
                          min-width="100"
                          v-if="isOracle"
                        >
                          <template slot-scope="scope">
                            <img
                              v-if="associationRule.targetTable.length != 1"
                              @click="removeTarget(scope.$index)"
                              src="@/assets/image/jobCanvas/-.png"
                              alt=""
                              title="删除"
                            />
                            <img
                              v-if="
                                scope.$index ==
                                associationRule.targetTable.length - 1
                              "
                              @click="addTarget(scope.$index)"
                              src="@/assets/image/jobCanvas/+.png"
                              alt=""
                              title="添加"
                            />
                          </template>
                        </el-table-column>
                      </el-table-column>
                      <template slot="empty">
                        <el-empty
                          :image-size="150"
                          :image="require(`@/assets/image/nodata.png`)"
                        ></el-empty>
                      </template>
                    </el-table>
                  </el-col>
                </el-row>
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
          v-show="activeName != stepList[0]"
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
import { associateRule1, associateRule2 } from './rule.js'
import {
  saveOperatorConfig,
  getOperatorBackFill,
  getTableFields,
  getRedisTableKeyInfo,
  getRedisTableValueInfo,
} from '@/api/dataIntegration/jobCanvas'
import outputParametersTable from './components/outputParametersTable'
export default {
  components: {
    outputParametersTable,
    ElIconClose,
  },
  props: ['dialogVisible', 'rule', 'nodeID'],
  data() {
    return {
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      stepList: [],
      activeName: 'outputtable',
      tabList: [],
      operatorID: {},
      configDatas: '',
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },

      // 表单参数配置
      options: {
        form: {
          size: 'mini', // 表单内组价尺寸
          labelWidth: '180px',
        },
        row: {
          gutter: 10,
        },
        injectEvent: true, // 开启事件中注入自定义参数
        submitBtn: false,
      },

      outputTableData: [],
      opts: {
        value: '',
      },

      associationRule: {
        inputTable: [],
        targetTable: [],
      },
      ruleList: [],
    }
  },
  computed: {
    isOracle() {
      return this.operatorID.operatorsamllType == 22
    },
    // 关联依赖的数据
    linkedEdpendentData() {
      let obj = this.tabList.find((item) => {
        return item.label === '关联依赖'
      })
      return obj ? obj.value : {}
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.operatorID = Object.assign({}, this.nodeID)
          this.ruleForm.nodeName = this.operatorID.operatorConfigName
          this.tabList = this.rule || []
          this.activeName = this.tabList.length
            ? this.tabList[0].id
            : 'outputtable'
          let stepArr = this.tabList.map((item) => item.id)
          this.stepList = stepArr.concat(['rules', 'outputtable'])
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
        }
      },
      immediate: true,
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == 'outputtable') {
        this.$nextTick(() => {
          this.$refs.outputParameters &&
            this.$refs.outputParameters.$refs.multipleTableOutput &&
            this.$refs.outputParameters.$refs.multipleTableOutput.doLayout()
        })
      }
    },
  },
  created() {
    // 供外部js调用remoteMethodFun方法
    window.remoteMethodFun = this.remoteMethodFun
  },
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

            // 用fApi来回显 表单的value 和select中的options
            this.$nextTick(() => {
              this.tabList.length &&
                this.tabList.forEach((item) => {
                  contentDisplay.forEach((item2) => {
                    if (item.id == item2.id) {
                      /**
                       *  select 下拉数据在 focus 时才获取，options 为空时 select 回显为空
                       *  要回显select的选中值应先把当前回显数据push到 options
                       */
                      if (item.type == 'form') {
                        let arrKey = Object.keys(item2.value)
                        arrKey.forEach((keyItem) => {
                          if (
                            item.fApi &&
                            item.fApi.getRule(keyItem) &&
                            item.fApi.getRule(keyItem).url &&
                            item.fApi.getRule(keyItem).url != '' &&
                            item2.value[keyItem] != ''
                          ) {
                            let options = []
                            // 多选select
                            if (item.fApi.getRule(keyItem).props.multiple) {
                              item2.value[keyItem].length &&
                                item2.value[keyItem].forEach((valueItem) => {
                                  options.push({
                                    label: valueItem.label,
                                    value: valueItem,
                                  })
                                })
                            }
                            // 单选select
                            else {
                              options.push({
                                label: item2.value[keyItem].label,
                                value: item2.value[keyItem],
                              })
                            }
                            item.fApi.getRule(keyItem).options = options
                          }
                        })
                      }
                      // 回显表单value值
                      Object.assign(item.value, item2.value)
                    }
                  })
                })
              let isSave = contentDisplay.some(
                (item) => item.label == '关联依赖'
              )
              if (this.isOracle && isSave) {
                this.getTableFieldsFun() // 回显条件、目标下拉list
              }
            })

            // 回显关联规则
            let data =
              contentDisplay.filter((item) => item.id == 'associationRule') ||
              []
            if (data.length > 0) {
              this.$set(
                this.associationRule,
                'inputTable',
                data[0].value.inputTable
              )
              this.$set(
                this.associationRule,
                'targetTable',
                data[0].value.targetTable
              )
            } else {
              if (this.isOracle) {
                this.$set(this.associationRule, 'inputTable', [
                  {
                    key: '',
                    value: '',
                  },
                ])
                this.$set(this.associationRule, 'targetTable', [
                  {
                    key: '',
                    value: '',
                  },
                ])
              }
            }

            // 回显输出参数、来源协议
            let outputData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData =
              outputData.length > 0 ? outputData[0].value : []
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

    // 获取select下拉框的数据
    getSelectOptions(inject, query) {
      console.log('getSelectOptions', inject, query)
      // 开启loading
      inject.$f.getRule([inject.self.field]).props.loading = true
      // 处理参数
      let params = {}
      let _params = inject.self.params
      if (!!_params) {
        for (let key in _params) {
          params[key] =
            (inject.$f.getValue([_params[key]]) &&
              inject.$f.getValue([_params[key]]).value) ||
            ''
        }
      }
      // 输入字符查找时，添加过滤参数，过滤数据
      if (typeof query === 'string') {
        params['searchVal'] = query
      }
      // 参数需取表单外部的值
      // if(inject.self.externalParam) {
      //   params = Object.assign({}, params, {
      //     "operatorConfigId": this.operatorID.operatorConfigId,
      //     "preOperatorConfigId": this.operatorID.sourceId,
      //   })
      // }
      // 获取当前算子字段信息接口 所需参数
      if (
        inject.self.url == 'jobmng/operator/getOperatorFields' ||
        inject.self.url == '/jobmng/operator/getOperatorFields'
      ) {
        params = Object.assign({}, params, {
          operatorConfigId: this.operatorID.operatorConfigId, // 当前段子id
          preOperatorConfigId: this.operatorID.sourceId, // 上游算子id
        })
      }
      // 获取上游算子字段信息接口 所需参数
      if (
        inject.self.url == 'jobmng/operator/getPreOperatorFields' ||
        inject.self.url == '/jobmng/operator/getPreOperatorFields'
      ) {
        params = Object.assign({}, params, {
          operatorConfigId: this.operatorID.sourceId, // 上游算子id
        })
      }
      // 拼接url前缀
      // const dev = process.env.NODE_ENV === "development";
      const dev = false
      const jobCanvasCurl = dev ? '/jobCanvasCurl/' : `/factorygateway/jobmng/`
      this.$http
        .get(`${jobCanvasCurl}${inject.self.url}`, params, 'json')
        .then((res) => {
          let options = res.data.map((item) => {
            return Object.assign({}, item, {
              label: item.label || '',
              // value: {'label': item.label || '', 'value': item.value}
              value: item,
            })
          })
          inject.$f.getRule([inject.self.field]).options = options
          inject.$f.getRule([inject.self.field]).props.loading = false
        })
        .catch(() => {
          if (inject.$f.getRule([inject.self.field])) {
            inject.$f.getRule([inject.self.field]).options = []
            inject.$f.getRule([inject.self.field]).props.loading = false
          }
        })
    },
    // 下拉框远程搜索
    remoteMethodFun(inject, query) {
      console.log('remoteMethodFun', inject, query)
      this.getSelectOptions(inject, query)
    },
    selectChangeFun(inject) {
      console.log('selectChangeFun', inject)
      // 获取关联规则中下拉数据
      if (this.isOracle) {
        this.getTableFieldsFun('clear')
      } else {
        this.getRedisTableKeyInfo()
        this.getRedisTableValueInfo()
      }
    },

    // 获取数据关联数据
    getTableFieldsFun(type) {
      if (type == 'clear') {
        // 先重置关联规则数据
        this.$set(this.associationRule, 'inputTable', [
          {
            key: '',
            value: '',
          },
        ])
        this.$set(this.associationRule, 'targetTable', [
          {
            key: '',
            value: '',
          },
        ])
      }
      let params = {
        resTypes:
          this.linkedEdpendentData && this.linkedEdpendentData.type.value,
        dataResourceId:
          (this.linkedEdpendentData &&
            this.linkedEdpendentData.dataResource &&
            this.linkedEdpendentData.dataResource.value) ||
          '',
        tableId:
          this.linkedEdpendentData &&
          this.linkedEdpendentData.tableNameEN.value,
      }
      return new Promise((resolve, reject) => {
        getTableFields(params)
          .then((res) => {
            this.ruleList = res.data || []

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getRedisTableKeyInfo() {
      // 先重置关联规则数据
      this.$set(this.associationRule, 'inputTable', [])
      let obj = this.linkedEdpendentData
      let params = {
        dataResourceId:
          (this.linkedEdpendentData &&
            this.linkedEdpendentData.dataResource &&
            this.linkedEdpendentData.dataResource.value) ||
          '',
        tableName:
          this.linkedEdpendentData &&
          this.linkedEdpendentData.tableNameEN.value,
      }
      return new Promise((resolve, reject) => {
        getRedisTableKeyInfo(params)
          .then((res) => {
            let data = res.data || [],
              arr = []
            data.forEach((item) => {
              arr.push({
                key: item,
                value: '',
              })
            })
            this.$set(this.associationRule, 'inputTable', arr)
            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getRedisTableValueInfo() {
      // 先重置关联规则数据
      this.$set(this.associationRule, 'targetTable', [])
      let obj = this.linkedEdpendentData
      let params = {
        dataResourceId:
          (this.linkedEdpendentData &&
            this.linkedEdpendentData.dataResource &&
            this.linkedEdpendentData.dataResource.value) ||
          '',
        tableName:
          this.linkedEdpendentData &&
          this.linkedEdpendentData.tableNameEN.value,
      }
      return new Promise((resolve, reject) => {
        getRedisTableValueInfo(params)
          .then((res) => {
            let data = res.data || [],
              arr = []
            data.forEach((item) => {
              arr.push({
                key: item,
                value: '',
              })
            })
            this.$set(this.associationRule, 'targetTable', arr)

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    addInput() {
      let obj = {
        key: '',
        value: '',
      }
      this.associationRule.inputTable.push(obj)
    },
    removeInput(index) {
      this.associationRule.inputTable.splice(index, 1)
    },
    addTarget() {
      let obj = {
        key: '',
        value: '',
      }
      this.associationRule.targetTable.push(obj)
    },
    removeTarget(index) {
      this.associationRule.targetTable.splice(index, 1)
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
      console.log('tabList', this.tabList)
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

      // 表单验证
      let validArr = []
      this.tabList.forEach((item) => {
        this.$refs[`rule_${item.id}`] &&
          this.$refs[`rule_${item.id}`][0] &&
          this.$refs[`rule_${item.id}`][0].$f.validate((valid, fail) => {
            if (valid) {
              console.log('success')
            } else {
              console.log('未通过', item)
              validArr.push(item.id)
            }
          })
      })
      if (validArr.length > 0) {
        this.activeName = validArr[0]
        this.$message.error('表单验证未通过！')
        return
      }

      // 关联规则必填校验
      let ruleFlag = true
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          ruleFlag = true
        } else {
          ruleFlag = false
          this.activeName = 'rules'
          console.log('error submit!!')
          return false
        }
      })
      if (!ruleFlag) return

      // 条件输入、目标输出都至少有一组有值
      let inputLen =
        this.associationRule.inputTable.filter((item) => item.value) || []
      let targetLen =
        this.associationRule.targetTable.filter((item) => item.value) || []
      if (!this.isOracle && (inputLen.length == 0 || targetLen.length == 0)) {
        this.$message.warning('条件输入、目标输出都至少填写一组值！')
        this.activeName = 'rules'
        return
      }

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      let contentDisplay = []
      this.tabList.forEach((item) => {
        contentDisplay.push({
          id: item.id,
          label: item.label,
          value: item.value,
        })
      })
      contentDisplay.push({
        id: 'associationRule',
        label: '关联规则',
        value: {
          inputTable: this.associationRule.inputTable,
          targetTable: this.associationRule.targetTable,
        },
      })
      contentDisplay.push({
        id: 'outputtable',
        label: '输出参数',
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
      this.tabList.forEach((item) => {
        datas.push({
          id: item.id,
          value: item.value,
        })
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
      this.configDatas = ''
      this.tabList = []
      this.activeName = 'outputtable'
      this.stepList = []
      this.outputTableData = []
      Object.assign(this.src_table, {
        tableId: '',
        tableNameChn: '',
        tableName: '',
      })
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.el-table /deep/ .selectText .cell .el-checkbox__inner {
  margin-left: -30px;
  position: relative;
}
.el-table /deep/ .selectText .cell:before {
  content: '输出';
  position: absolute;
  right: 10px;
}
// 多选文字超出隐藏
/deep/ .el-select .el-select__tags > span {
  width: 100%;
  .el-tag.el-tag--info {
    width: 100%;
    .el-select__tags-text {
      width: calc(100% - 25px);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      display: inline-block;
    }
    .el-tag__close.el-icon-close {
      top: -6px;
    }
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
.el-row,
.el-col {
  height: 100%;
}
</style>

<style>
/* 表单中info换行 */
.el-popover.el-popper.el-popover--plain {
  white-space: pre-wrap;
}
</style>
