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
          <span>输入算子</span>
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
            <el-tab-pane
              v-for="item in tabList"
              :key="item.id"
              :label="item.label"
              :name="item.id"
            >
              <!-- monaco tab -->
              <sql-tab
                v-if="item.type === 'sql'"
                ref="sqlTab"
                :opts="opts"
                :inputSource="inputSource"
                :columnname="columnname"
              ></sql-tab>

              <!-- 动态form表单 -->
              <form-create
                v-else
                :ref="`rule_${item.id}`"
                :rule="item.rule"
                :option="options"
                :value.sync="item.value"
                v-model="item.fApi"
                @select-focus="getSelectOptions"
                @select-change="selectChangeFun"
              />
            </el-tab-pane>
            <el-tab-pane name="outputtable" label="输出参数">
              <outputParameters-table
                ref="outputParameters"
                :data="outputTableData"
              ></outputParameters-table>
            </el-tab-pane>
            <el-tab-pane label="输出预览" name="exampleTable">
              <el-table
                ref="multipleExample"
                key="exampleTable"
                :data="exampleTableData"
                v-loading="exampleLoading"
                size="mini"
                border
                tooltip-effect="light"
                height="100%"
                class="elTable"
                header-cell-class-name="header-cell"
                cell-class-name="cellClassName"
              >
                <!-- <el-table-column
                                  v-for="(item, index) in tableHead"
                                  :key="index"
                                  :prop="item.fieldName"
                                  :label="item.fieldDescription ? item.fieldDescription : item.fieldName"
                                  min-width="120"
                                  show-overflow-tooltip
                              ></el-table-column> -->
                <el-table-column
                  v-for="(item, index) in tableHead"
                  :key="index"
                  :prop="item"
                  :label="item"
                  min-width="120"
                  show-overflow-tooltip
                >
                  <template #header>
                    <span>{{ item }}</span>
                  </template>
                </el-table-column>
              </el-table>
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
          v-show="activeName != stepList[stepList.length - 1]"
          type="primary"
          size="small"
          @click="nextStep"
          >下一步</el-button
        >
        <el-button
          v-show="activeName == stepList[stepList.length - 1]"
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
import { rule1, rule2, oracleRule1, oracleRule2 } from './rule.js'
import {
  getTableFields,
  getExampleData,
  saveOperatorConfig,
  getOperatorBackFill,
} from '@/api/dataIntegration/jobCanvas'
import sqlTab from './components/sqlTab.vue'
import outputParametersTable from './components/outputParametersTable'
export default {
  components: {
    sqlTab,
    outputParametersTable,
    ElIconClose,
  },
  props: {
    dialogVisible: {
      type: null
    },
    rule: {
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
      stepList: [],
      activeName: '',
      tabList: [],
      operatorID: {},
      configDatas: '',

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
      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
      },

      outputTableData: [],
      exampleLoading: false,
      exampleTableData: [],
      tableHead: [],
      columnname: [], // 输出参数的字段信息
      opts: {
        value: '',
      },
    }
  },
  computed: {
    // 输入来源的数据
    inputSource() {
      let obj = this.tabList.find((item) => {
        return item.label === '输入来源'
      })
      return obj ? obj.value : {}
    },
    // 读取策略的数据
    fetchTactics() {
      let obj = this.tabList.find((item) => {
        return item.label === '读取策略'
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
          this.stepList = stepArr.concat(['outputtable', 'exampleTable'])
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
    // 统计账单修改 控制向输出参数中增加数据
    'fetchTactics.report'(val) {
      console.log('fetchTactics.report===', val)
      if (val === 1) {
        let maxSeq =
          this.outputTableData.length == 0
            ? 0
            : this.outputTableData[this.outputTableData.length - 1].seq
        let arr = [
          {
            fieldName: 'syn_incept_data_id',
            fieldDescription: '数据读取ID',
            fieldType: 'STRING',
            fieldLength: 20,
            fieldOrigin: '系统',
            seq: maxSeq * 1 + 1,
            isSelect: true,
          },
          {
            fieldName: 'syn_incept_data_time',
            fieldDescription: '数据读取时间',
            fieldType: 'DATETIME',
            fieldLength: 14,
            fieldOrigin: '系统',
            seq: maxSeq * 1 + 2,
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
            item.fieldName != 'syn_incept_data_id' &&
            item.fieldName != 'syn_incept_data_time'
          )
        })
      }
    },
    // tab切换时对表格重新布局
    activeName(val) {
      if (val == 'exampleTable') {
        this.$nextTick(() => {
          this.$refs.multipleExample && this.$refs.multipleExample.doLayout()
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

                      // 回显来源协议、预览数据
                      item.type == 'form' &&
                        item.rule &&
                        item.rule.forEach((ruleItem) => {
                          if (
                            ruleItem.url == 'jobmng/operator/getTableName' ||
                            ruleItem.url == '/jobmng/operator/getTableName'
                          ) {
                            let srcValue = item.value[ruleItem.field] || {}
                            this.src_table = Object.assign(
                              {},
                              {
                                tableId: srcValue.sourceCode || '',
                                tableNameChn: srcValue.tableNameCN || '',
                                tableName: srcValue.tableNameEN || '',
                              }
                            )
                            this.getExampleDataFun(srcValue.value)
                          }
                        })
                    }
                  })
                })

              // 回显读取范围
              let sqlTab = this.tabList.filter((item) => item.type == 'sql')
              let sqlText =
                sqlTab.length > 0 ? sqlTab[0].value.sqlCondition : ''
              this.opts.value = sqlText
            })

            // 回显输出参数
            let outputTableData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData =
              outputTableData.length > 0 ? outputTableData[0].value : []
            // 回显配置参数相关数据
            this.getTableFieldsData()

            resolve(res)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 获取select下拉框的数据
    getSelectOptions(inject, query) {
      // console.log('getSelectOptions', inject, query)

      /**
       *  【 kafka2.0输入 ==》 输入来源---读取策略tab数据交互】
       *  读取策略tab下
       *  消费分区(指定分区) field='partitions' 下拉数据 来自 输入来源tab页 主题名称所选值的partitionList字段
       *  1、partitions focus时获取下拉数据
       */
      if (inject.self.field == 'partitions') {
        if (
          this.inputSource &&
          this.inputSource.tableNameEN &&
          this.inputSource.tableNameEN.partitionList
        ) {
          inject.$f.getRule('partitions').options =
            this.inputSource.tableNameEN.partitionList
        }
        return
      }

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
      // console.log('remoteMethodFun', inject, query)
      this.getSelectOptions(inject, query)
    },
    // 下拉框change事件
    selectChangeFun(inject, val) {
      console.log('selectChangeFun', inject, val)

      /**
       *  【 kafka2.0输入 ==》 输入来源 -- 读取策略tab数据交互】
       *  读取策略tab下
       *  消费分区(指定分区) field='partitions' 下拉数据 来自 输入来源tab页中 主题名称所选值的partitionList字段
       *  1、在主题字段change时 置空 partitions的value值
       */
      if (inject.self.field == 'tableNameEN') {
        this.tabList.length &&
          this.tabList.forEach((item) => {
            if (item.label == '读取策略' && !!item.fApi.getRule('partitions')) {
              item.fApi.updateRule('partitions', {
                value: [],
              })
            }
          })
      }

      // 表名change、数据名称change 时，获取输出参数、预览读出数据、来源协议 (url == 'jobmng/operator/getTableName'判断)
      if (
        inject.self.value != '' &&
        (inject.self.url == 'jobmng/operator/getTableName' ||
          inject.self.url == '/jobmng/operator/getTableName')
      ) {
        let tableId = val.value || ''
        // 获取输出参数
        this.getTableFieldsFun(tableId)
        // 获取预览数据
        this.getExampleDataFun(tableId)
        // 获取来源协议
        this.src_table = Object.assign(
          {},
          {
            tableId: inject.self.value.sourceCode || '',
            tableNameChn: inject.self.value.tableNameCN || '',
            tableName: inject.self.value.tableNameEN || '',
          }
        )
      }
    },

    // 获取输出参数
    getTableFieldsFun(tableId) {
      let obj = this.inputSource
      let params = {
        resTypes: (obj && obj.type && obj.type.value) || '',
        dataResourceId:
          (obj && obj.dataResource && obj.dataResource.value) || '',
        tableId: tableId,
      }
      return new Promise((resolve, reject) => {
        getTableFields(params)
          .then((res) => {
            this.outputTableData = res.data || []
            this.getTableFieldsData()

            // 获取输出参数表格数据
            if (
              this.fetchTactics &&
              this.fetchTactics.report &&
              this.fetchTactics.report === 1
            ) {
              let arr = [
                {
                  isSelect: true,
                  fieldName: 'syn_incept_data_id',
                  fieldDescription: '数据读取ID',
                  fieldType: 'STRING',
                  fieldLength: 20,
                  fieldOrigin: '系统',
                  seq: this.outputTableData.length * 1 + 1,
                },
                {
                  isSelect: true,
                  fieldName: 'syn_incept_data_time',
                  fieldDescription: '数据读取时间',
                  fieldType: 'DATETIME',
                  fieldLength: 14,
                  fieldOrigin: '系统',
                  seq: this.outputTableData.length * 1 + 2,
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
            }

            resolve(res)
          })
          .catch((error) => {
            reject(error)
            this.outputTableData = []
            // this.tableHead = []
            this.columnname = []
          })
      })
    },
    // 根据输出参数获取相关数据
    getTableFieldsData() {
      // this.tableHead = JSON.parse(JSON.stringify(this.outputTableData))
      let fieldOrigin =
        this.outputTableData.filter((item) => item.fieldOrigin != '系统') || []
      let dataArr = JSON.parse(JSON.stringify(fieldOrigin))
      this.columnname = []
      let optionsList = []
      dataArr.forEach((item) => {
        if (!!item.fieldName) {
          this.columnname.push(item.fieldName)
          optionsList.push({
            label: item.fieldName,
            value: item.fieldName,
          })
        }
      })

      // 获取读取策略tab页下 分片字段、增量字段的option列表
      this.tabList.forEach((item) => {
        if (item.label === '读取策略') {
          this.$nextTick(() => {
            if (
              item.rule &&
              item.rule.length > 0 &&
              this.$refs[`rule_${item.id}`] &&
              this.$refs[`rule_${item.id}`][0]
            ) {
              if (this.$refs[`rule_${item.id}`][0].$f.getRule('splitPk')) {
                this.$refs[`rule_${item.id}`][0].$f.getRule('splitPk').options =
                  optionsList
              }
              if (
                this.$refs[`rule_${item.id}`][0].$f.getRule('incrementField')
              ) {
                this.$refs[`rule_${item.id}`][0].$f.getRule(
                  'incrementField'
                ).options = optionsList
              }
            }
          })
        }
      })
    },
    // 获取预览读出数据
    getExampleDataFun(tableId) {
      this.exampleLoading = true
      let obj = this.inputSource
      let params = {
        dataResourceId:
          (obj && obj.dataResource && obj.dataResource.value) || '',
        tableId: tableId,
      }
      return new Promise((resolve, reject) => {
        getExampleData(params)
          .then((res) => {
            this.exampleLoading = false
            this.exampleTableData = res.data || []
            this.tableHead =
              res.data.length > 0
                ? Object.keys(this.exampleTableData[0] || {})
                : []
            this.$nextTick(() => {
              this.$refs.multipleExample &&
                this.$refs.multipleExample.doLayout()
            })
            resolve(res)
          })
          .catch((error) => {
            reject(error)
            this.exampleLoading = false
            this.exampleTableData = []
            this.tableHead = []
          })
      })
    },
    // 计算字符串宽度
    getLength(str) {
      return str.replace(/[\u0391-\uFFE5]/g, 'aa').length * 15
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
        this.$message.warning('表单验证未通过！')
        return
      }

      // 输出参数校验
      if (this.$refs.outputParameters && this.$refs.outputParameters.isSave()) {
        this.activeName = 'outputtable'
        return
      }

      let contentDisplay = []
      this.tabList.forEach((item) => {
        let value = item.value
        if (item.type == 'sql') {
          let monacoValue = this.$refs.sqlTab[0].$refs.monaco.getValue() || ''
          value = {
            sqlCondition: monacoValue,
          }
        }
        contentDisplay.push({
          id: item.id,
          label: item.label,
          value: value,
        })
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
        let value = item.value
        if (item.type == 'sql') {
          value = this.$refs.sqlTab[0].$refs.monaco.getValue() || ''
        }
        datas.push({
          id: item.id,
          value: value,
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
      this.activeName = ''
      this.stepList = []
      this.outputTableData = []
      this.exampleTableData = []
      this.tableHead = []
      this.columnname = []
      Object.assign(this.src_table, {
        tableId: '',
        tableNameChn: '',
        tableName: '',
      })
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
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
