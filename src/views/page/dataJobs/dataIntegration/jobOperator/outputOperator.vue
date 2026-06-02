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
          <span>输出算子</span>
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
              :placeholder="`必填项，默认节点类型“ ${operatorID.operatorConfigName} ”`"
              style="width: 380px"
            ></el-input>
          </el-form-item>
        </el-form>
        <div class="container">
          <el-tabs v-model="activeName">
            <el-tab-pane
              v-for="(item, index) in tabList"
              :key="index"
              :label="item.label"
              :name="item.id"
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

            <!-- jsPlumb Tab -->
            <el-tab-pane
              label="字段映射"
              name="jsPlumbTab"
              v-if="operatorID.operatorTemplateName != 'dqcWriter'"
            >
              <div class="mapBtn">
                <el-button size="mini" plain @click="dataMap"
                  >数据元映射</el-button
                >
                <el-button size="mini" plain @click="sameRowMap"
                  >同行映射</el-button
                >
                <el-button size="mini" plain @click="sameFieldMap"
                  >同名映射</el-button
                >
                <el-button size="mini" plain @click="cancelMap"
                  >清除映射</el-button
                >
              </div>
              <div class="jsPlumb-container" v-if="showJsPlumb">
                <!-- jsPlumb 字段映射 -->
                <el-row class="jsPlumb-content" id="jsPlumb-content">
                  <!-- 当前数据 -->
                  <el-col :span="10">
                    <ul class="ultable source_table">
                      <li>当前数据结构</li>
                      <li>
                        <div :class="activeMap('name')">字段名称</div>
                        <div>字段描述</div>
                        <div :class="activeMap('id')">元素编码</div>
                      </li>
                      <li
                        v-for="(el, index) in sourceTable"
                        :key="index"
                        :id="el.fieldName + '$source'"
                      >
                        <div :title="el.fieldName">{{ el.fieldName }}</div>
                        <div :title="el.fieldDescription">
                          {{ el.fieldDescription || '' }}
                        </div>
                        <div :title="el.fieldId">{{ el.fieldId }}</div>
                      </li>
                      <li
                        v-if="sourceTable.length == 0"
                        style="text-align: center"
                      >
                        暂无数据
                      </li>
                    </ul>
                  </el-col>
                  <!-- 目标数据 -->
                  <el-col :span="14" style="padding-left: 110px">
                    <ul class="ultable target_table">
                      <li>目标数据结构</li>
                      <li>
                        <div :class="activeMap('name')">字段名称</div>
                        <div>字段描述</div>
                        <div :class="activeMap('id')">元素编码</div>
                      </li>
                      <li
                        v-for="(el, index) in targetTable"
                        :key="index"
                        :id="el.fieldName + '$target'"
                      >
                        <div :title="el.fieldName">{{ el.fieldName }}</div>
                        <div :title="el.fieldDescription">
                          {{ el.fieldDescription || '' }}
                        </div>
                        <div :title="el.fieldId">{{ el.fieldId }}</div>
                      </li>
                      <li
                        v-if="targetTable.length == 0"
                        style="text-align: center"
                      >
                        暂无数据
                      </li>
                    </ul>
                  </el-col>
                </el-row>
              </div>
            </el-tab-pane>
            <el-tab-pane
              label="输出预览"
              name="exampleTable"
              v-if="operatorID.operatorTemplateName != 'dqcWriter'"
            >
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
                <el-table-column
                  v-for="(item, index) in tableHead"
                  :key="index"
                  :prop="item"
                  :label="item"
                  min-width="120"
                  show-overflow-tooltip
                >
                  <template slot="header">
                    <span>{{ item }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-tab-pane>

            <!-- 输出目标（只有数据质量输出算子存在） -->
            <el-tab-pane label="输出目标" name="outputtable" v-else>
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
import {
  getExampleData,
  saveOperatorConfig,
  getOperatorBackFill,
  getPreOperatorFields,
  getOutTableFields,
} from '@/api/dataIntegration/jobCanvas'
import { outputRule1, outputRule2 } from './rule.js'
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

      // 输出参数表格数据
      outputTableData: [],
      exampleLoading: false,
      exampleTableData: [],
      tableHead: [],

      // 字段映射
      showJsPlumb: false,
      sourceTable: [], // 源头表
      targetTable: [], // 目标表
      connectMapping: [], // 连线关系

      jsPlumbNode: null,
      instanceOptions: {
        Anchors: ['RightMiddle', 'LeftMiddle'],
        Container: 'jsPlumb-content',
        Connector: ['Straight'],
        DragOptions: { cursor: 'crosshair', zIndex: 99999 },
        PaintStyle: {
          stroke: '#00c2de',
          strokeWidth: 1,
          outlineStroke: 'transparent',
          outlineWidth: 5,
          zIndex: 99,
        }, //配置自己拖拽小点的时候连接线的默认样式
        HoverPaintStyle: { stroke: '#33cee5', zIndex: 101 }, //线的样式
        Endpoint: ['Dot', { radius: 4, cssClass: 'endpoint_dotStyle' }], //这个是控制连线终端那个小点的半径
        EndpointStyle: {
          fill: '#00c2de',
          outlineStroke: 'transparent',
          outlineWidth: 5,
        }, //这个是控制连线终端那个小点的样式
        EndpointHoverStyle: { fill: '#33cee5' }, //这个是控制连线终端那个小点的样式
        ConnectionOverlays: [
          ['Arrow', { width: 10, length: 10, location: 1 }],
          //   ["Label", {location: 0.5,visible: true, label: ''}]
        ],
        ConnectionsDetachable: false, // 拖动创建的连线，是否可再次拖动使连接断开
      },
      connectOptions: {
        //线的样式
        isSource: true,
        isTarget: true,
        anchor: 'Continuous',
        anchors: ['RightMiddle', 'LeftMiddle'],
      },
      sourceOptions: {
        // 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
        filter: '.flow-node-drag',
        filterExclude: false,
        allowLoopback: false,
        maxConnections: 1,
        anchors: ['RightMiddle'],
        isSource: true,
        isTarget: false,
      },
      targetOptions: {
        // 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
        filter: '.flow-node-drag',
        filterExclude: false,
        allowLoopback: false,
        maxConnections: 1,
        anchors: ['LeftMiddle'],
        isSource: false,
        isTarget: true,
      },
      mapType: '',
    }
  },
  created() {
    // 供外部js调用remoteMethodFun方法
    window.remoteMethodFun = this.remoteMethodFun
  },
  computed: {
    // 输出目标的数据
    inputSource() {
      let obj = this.tabList.find((item) => {
        return item.label === '输出目标'
      })
      return obj ? obj.value : { tableNameEN: { value: '' } }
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
            : 'jsPlumbTab'
          let stepArr = this.tabList.map((item) => item.id)
          // 数据质量输出算子没有 字段映射和预览数据tab
          if (this.operatorID.operatorTemplateName != 'dqcWriter') {
            this.stepList = stepArr.concat(['jsPlumbTab', 'exampleTable'])
          } else {
            this.stepList = stepArr.concat(['outputtable'])
          }

          this.connectMapping = []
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
    // 表名变动 获取预览读出数据
    'inputSource.tableNameEN.value'(val) {
      console.log('tableNameEN', val)
      if (!!val) {
        this.getExampleDataFun()
      }
    },
    // tab切换时JSPlump重新初始化
    activeName(val) {
      if (val == 'jsPlumbTab') {
        this.updataJsPlumb()
      } else if (val == 'outputtable') {
        this.$nextTick(() => {
          this.$refs.outputParameters &&
            this.$refs.outputParameters.$refs.multipleTableOutput &&
            this.$refs.outputParameters.$refs.multipleTableOutput.doLayout()
        })
      }
    },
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
                            this.$set(
                              this.src_table,
                              'tableName',
                              srcValue.tableNameEN || ''
                            )
                            if (!!srcValue.tableNameCN) {
                              this.$set(
                                this.src_table,
                                'tableNameChn',
                                srcValue.tableNameCN || ''
                              )
                            }
                          }
                        })
                    }
                  })
                })
            })

            // 回显输出参数
            let outputData = contentDisplay.filter(
              (item) => item.id == 'outputtable'
            )
            this.outputTableData =
              outputData.length > 0 ? outputData[0].value : []

            // 回显配置字段映射连线关系、当前表数据、目标表数据
            let jsPlumbValue = contentDisplay.filter(
              (item) => item.id == 'jsPlumbTab'
            )
            if (jsPlumbValue.length > 0) {
              this.sourceTable = jsPlumbValue[0].value.inputTable || []
              this.targetTable = jsPlumbValue[0].value.outputTable || []
              this.connectMapping = jsPlumbValue[0].value.connectMapping || []
              // 从上游获取来源协议
              this.src_table = Object.assign(
                {},
                {
                  tableId: jsPlumbValue[0].tableId || '',
                  tableNameChn: jsPlumbValue[0].tableNameChn || '',
                }
              )
            } else {
              this.sourceTable =
                (outputData[0] &&
                  outputData[0].value.filter(
                    (item) => item.fieldOrigin == '上游'
                  )) ||
                []
              // 从上游获取来源协议
              this.src_table = Object.assign(
                {},
                {
                  tableId: outputData[0].tableId || '',
                  tableNameChn: outputData[0].tableNameChn || '',
                }
              )
            }

            if (this.activeName == 'jsPlumbTab') {
              this.updataJsPlumb()
            }

            resolve((res && res.data) || [])
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 获取select下拉框的数据
    getSelectOptions(inject, query) {
      // console.log('getSelectOptions', inject, query)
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
      //   console.log('remoteMethodFun', inject, query)
      this.getSelectOptions(inject, query)
    },
    // 下拉框change事件
    selectChangeFun(inject) {
      console.log('selectChangeFun')

      // 表名、数据名称change时 获取字段映射中目标表的数据 (根据field == 'tableNameEN'判断)
      if (inject.self.field == 'tableNameEN' && inject.self.value != '') {
        this.getOutTableFieldsFun()
        // 获取来源协议
        this.$set(
          this.src_table,
          'tableName',
          inject.self.value.tableNameEN || ''
        )
        if (!!inject.self.value.tableNameCN) {
          this.$set(
            this.src_table,
            'tableNameChn',
            inject.self.value.tableNameCN || ''
          )
        }
      }
    },

    // 获取字段映射目标表数据
    getOutTableFieldsFun() {
      let obj = this.inputSource
      let params = {
        dataResourceId:
          (obj && obj.dataResource && obj.dataResource.value) || '',
        tableId: (obj && obj.tableNameEN && obj.tableNameEN.value) || '',
      }
      return new Promise((resolve, reject) => {
        getOutTableFields(params)
          .then((res) => {
            // 先清空上个表名的连线数据
            this.connectMapping = []
            this.targetTable = (res && res.data) || []
            if (this.activeName == 'jsPlumbTab') {
              this.updataJsPlumb()
            }

            resolve(res)
          })
          .catch((error) => {
            reject(error)
            this.connectMapping = []
            this.targetTable = []
          })
      })
    },

    // 获取预览读出数据
    getExampleDataFun() {
      this.exampleLoading = true
      let obj = this.inputSource
      let params = {
        dataResourceId:
          (obj && obj.dataResource && obj.dataResource.value) || '',
        tableId: (obj && obj.tableNameEN && obj.tableNameEN.value) || '',
        tableName: (obj && obj.tableNameEN && obj.tableNameEN.label) || '',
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
            this.exampleLoading = true
            this.exampleTableData = []
            this.tableHead = []
          })
      })
    },

    updataJsPlumb() {
      console.log('updataJsPlumb===connectMapping', this.connectMapping)
      this.jsPlumbNode && this.jsPlumbNode.deleteEveryEndpoint()
      this.showJsPlumb = false
      this.$nextTick(() => {
        this.showJsPlumb = true
        this.jsPlumbFunc()
      })
    },

    // JsPlumb 初始化
    jsPlumbFunc() {
      jsPlumb.setContainer(document.getElementById('jsPlumb-content'))
      this.jsPlumbNode = jsPlumb.getInstance(this.instanceOptions)
      this.$nextTick(() => {
        this.jsPlumbScrollTop()
        this.jsPlumbInit()
      })
    },
    jsPlumbInit() {
      let vm = this
      vm.jsPlumbNode.ready(() => {
        vm.jsPlumbNode.setSuspendDrawing(false, true)
        vm.jsPlumbNode.repaintEverything()
        // 初始化节点和连线
        vm.$nextTick(() => {
          vm.loadFlow()
        })
        // beforeDrop 拖拽创建连线
        vm.jsPlumbNode.bind('beforeDrop', function (evt) {
          console.log('创建连线:', evt)
          let from = evt.sourceId
          let to = evt.targetId
          console.log('连线数据', from, to)
          if (from === to) {
            vm.$message.warning('节点不支持连接自己')
            return false
          }
          let list = vm.connectMapping.filter((item) => {
            return (
              item.sourcefield === evt.sourceId &&
              item.targetfield === evt.targetId
            )
          })
          if (list.length > 0) {
            vm.$message.warning('不能重复连线')
            return false
          }
          // 连线数据存储
          vm.connectMapping.push({
            sourcefield: from,
            targetfield: to,
          })
          vm.jsPlumbNode.connect(
            Object.assign({}, vm.connectOptions, {
              uuids: [from, to],
              source: from,
              target: to,
            })
          )
        })

        // connectionDragStop 连接结束
        vm.jsPlumbNode.bind('connectionDragStop', function (evt) {
          vm.jsPlumbScrollTop()
        })

        // 单击连线--删除连线
        vm.jsPlumbNode.unbind('click').bind('click', function (conn) {
          vm.$confirm('确认删除?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              let connIndex = vm.connectMapping.findIndex((item, index) => {
                return (
                  item.sourcefield === conn.sourceId &&
                  item.targetfield === conn.targetId
                )
              })
              vm.connectMapping.splice(connIndex, 1)
              // 移除数据元映射、同名映射时添加的class类名
              let domSource = document.getElementById(conn.sourceId)
              let domTarget = document.getElementById(conn.targetId)
              domSource &&
                domSource.classList.remove('connectName', 'connectId')
              domTarget &&
                domTarget.classList.remove('connectName', 'connectId')
              vm.jsPlumbNode.deleteConnection(conn)
              let line = vm.jsPlumbNode.getConnections({
                source: conn.sourceId,
                target: conn.targetId,
              })
              line &&
                line.forEach((item) => {
                  vm.jsPlumbNode.deleteConnection(item)
                })
              return false
            })
            .catch(() => {})
        })
      })
    },
    loadFlow() {
      console.log('loadFlow---初始化锚点、连线')
      let vm = this
      // 初始化输入锚点
      vm.sourceTable.forEach((item) => {
        let sourceId = item.fieldName + '$source'
        vm.jsPlumbNode.makeSource(sourceId, vm.sourceOptions)
        vm.jsPlumbNode.addEndpoint(sourceId, vm.sourceOptions)
      })
      // 初始化输出锚点
      vm.targetTable.forEach((item) => {
        let targetId = item.fieldName + '$target'
        vm.jsPlumbNode.makeTarget(targetId, vm.targetOptions)
        vm.jsPlumbNode.addEndpoint(targetId, vm.targetOptions)
      })
      // 初始化连线
      vm.connectMapping.forEach((item) => {
        vm.jsPlumbNode.connect(
          Object.assign({}, vm.connectOptions, {
            uuids: [item.sourcefield, item.targetfield], //根据uuid进行连接
            source: item.sourcefield,
            target: item.targetfield,
          })
        )
      })
    },
    // jsPlumb scrollTop设为0
    jsPlumbScrollTop() {
      // let scrolltop = document.getElementsByClassName("jsPlumb-content")[0].scrollTop
      // if (scrolltop > 0) {
      //     document.getElementsByClassName("jsPlumb-content")[0].scrollTop = 0;
      // }
    },
    // 数据元映射
    dataMap() {
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // 1.清空当前已有的连线
      this.cancelMap()
      // 2.重新元素编码相同的数据进行连线
      this.sourceTable.forEach((sourceItem) => {
        if (!sourceItem.fieldId) return
        this.targetTable.forEach((targetItem) => {
          if (!targetItem.fieldId) return
          if (sourceItem.fieldId == targetItem.fieldId) {
            let sourceId = sourceItem.fieldName + '$source'
            let targetId = targetItem.fieldName + '$target'
            this.connectMapping.push({
              sourcefield: sourceId,
              targetfield: targetId,
            })
            this.jsPlumbNode.connect(
              Object.assign({}, this.connectOptions, {
                uuids: [sourceId, targetId], // 根据uuid进行连接
                source: sourceId,
                target: targetId,
              })
            )
          }
        })
      })
      // 数据元映射时添加class类名 用于标注建立映射关系的字段
      this.mapType = 'id'
      let dom = document.getElementsByClassName('jtk-connected')
      for (var i = 0; i < dom.length; i++) {
        dom[i].classList.add('connectId')
      }
    },
    // 同名映射
    sameFieldMap() {
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // 1.清空当前已有的连线
      this.cancelMap()
      // 2.重新对同名字段节点进行连线
      this.sourceTable.forEach((sourceItem) => {
        if (!sourceItem.fieldName) return
        this.targetTable.forEach((targetItem) => {
          if (!targetItem.fieldName) return
          if (
            sourceItem.fieldName.toLowerCase() ==
            targetItem.fieldName.toLowerCase()
          ) {
            let sourceId = sourceItem.fieldName + '$source'
            let targetId = targetItem.fieldName + '$target'
            this.connectMapping.push({
              sourcefield: sourceId,
              targetfield: targetId,
            })
            this.jsPlumbNode.connect(
              Object.assign({}, this.connectOptions, {
                uuids: [sourceId, targetId], // 根据uuid进行连接
                source: sourceId,
                target: targetId,
              })
            )
          }
        })
      })
      // 同名映射时添加class类名 用于标注建立映射关系的字段
      this.mapType = 'name'
      let dom = document.getElementsByClassName('jtk-connected')
      for (var i = 0; i < dom.length; i++) {
        dom[i].classList.add('connectName')
      }
    },
    // 同行映射
    sameRowMap() {
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // 1.清空当前已有的连线
      this.cancelMap()
      // 2.重新对同行字段节点进行连线
      this.sourceTable.forEach((sourceItem, sourceIndex) => {
        this.targetTable.forEach((targetItem, targetIndex) => {
          if (sourceIndex === targetIndex) {
            let sourceId = sourceItem.fieldName + '$source'
            let targetId = targetItem.fieldName + '$target'
            this.connectMapping.push({
              sourcefield: sourceId,
              targetfield: targetId,
            })
            this.jsPlumbNode.connect(
              Object.assign({}, this.connectOptions, {
                uuids: [sourceId, targetId], //根据uuid进行连接
                source: sourceId,
                target: targetId,
              })
            )
          }
        })
      })
    },
    // 取消映射
    cancelMap() {
      this.mapType = ''
      // 移除数据元映射、同名映射时添加的class类名
      let dom = document.getElementsByClassName('jtk-connected')
      for (var i = 0; i < dom.length; i++) {
        dom[i].classList.remove('connectName', 'connectId')
      }
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      let curConnections = this.jsPlumbNode.getConnections()
      for (let i = 0; i < curConnections.length; i++) {
        if (curConnections[i].connector) {
          this.jsPlumbNode.deleteConnection(curConnections[i])
        }
      }
      this.connectMapping = []
      this.jsPlumbNode && this.jsPlumbNode.deleteEveryConnection()
      this.jsPlumbNode && this.jsPlumbNode.repaintEverything()
    },

    // 标题增加高亮class
    activeMap(val) {
      if (this.mapType == val) {
        return 'active-map'
      } else {
        return ''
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

      // 字段映射连线校验
      if (
        this.operatorID.operatorTemplateName != 'dqcWriter' &&
        this.connectMapping.length < 1
      ) {
        this.activeName = 'jsPlumbTab'
        this.$message.error('字段映射至少要有一组连线！')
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

      // 处理映射数据
      if (this.operatorID.operatorTemplateName != 'dqcWriter') {
        this.sourceTable.forEach((item) => {
          this.$set(item, 'isSelect', false)
        })
        this.targetTable.forEach((item) => {
          this.$set(item, 'isSelect', false)
        })
        this.connectMapping.forEach((item) => {
          let source = item.sourcefield.split('$')[0]
          let target = item.targetfield.split('$')[0]
          this.sourceTable.forEach((sourceItem) => {
            if (sourceItem.fieldName == source) {
              this.$set(sourceItem, 'isSelect', true)
            }
          })
          this.targetTable.forEach((targetItem) => {
            if (targetItem.fieldName == target) {
              this.$set(targetItem, 'isSelect', true)
            }
          })
        })
        contentDisplay.push({
          id: 'jsPlumbTab',
          label: '字段映射',
          value: {
            connectMapping: this.connectMapping,
            inputTable: this.sourceTable,
            outputTable: this.targetTable,
          },
          tableId: this.src_table.tableId,
          tableNameChn: this.src_table.tableNameChn,
          tableName: this.src_table.tableName,
        })
      } else {
        contentDisplay.push({
          id: 'outputtable',
          label: '输出目标',
          value: this.outputTableData,
          tableId: this.src_table.tableId,
          tableNameChn: this.src_table.tableNameChn,
          tableName: this.src_table.tableName,
        })
      }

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
        id: 'jsPlumbTab',
        value: this.connectMapping,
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
      this.tabList = []
      this.activeName = ''
      this.stepList = []
      this.sourceTable = []
      this.targetTable = []
      this.connectMapping = []
      this.outputTableData = []
      this.editIndex = -1
      this.exampleTableData = []
      this.tableHead = []
      this.configDatas = ''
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
.mapBtn {
  text-align: center;
  .el-button {
    border-radius: 4px;
  }
}
.jsPlumb-content {
  position: absolute;
  width: 100%;
  height: calc(100% - 20px);
  padding: 0 10px;
  overflow: auto;
  .jtk-connected.connectName {
    div:nth-of-type(1) {
      color: #00c2de !important;
    }
  }
  .jtk-connected.connectId {
    div:nth-of-type(3) {
      color: #00c2de !important;
    }
  }
}
.jsPlumb-container {
  position: relative;
  height: calc(100% - 28px);
  padding-top: 15px;
  overflow: hidden;
  .ultable {
    display: block;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    list-style-type: none;
    border-left: 1px solid #dfdee4;
    border-bottom: 1px solid #dfdee4;
    box-sizing: border-box;
    li {
      width: 100%;
      height: 36px;
      line-height: 36px;
      color: #aaaaaa;
      background-color: #f0f4f7;
      border-top: 1px solid #dfdee4;
      border-right: 1px solid #dfdee4;
      box-sizing: border-box;
      div {
        float: left;
        padding: 0 3px;
        text-align: center;
        border-right: 1px solid #dfdee4;
        box-sizing: border-box;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        &:last-child {
          border-right: none;
        }
      }
      &:nth-child(1) {
        text-align: center;
        height: 36px;
        line-height: 36px;
        background-color: #00c2de;
        color: #f2f2f2;
        font-size: 14px;
      }
      &:nth-child(2) {
        height: 36px;
        line-height: 36px;
        background-color: #efeff3;
        color: #333;
        font-size: 14px;
      }
    }
  }
  .source_table li,
  .target_table li {
    div {
      width: calc(100% / 3);
      height: 36px;
    }
  }
  .active-map {
    color: #00c2de !important;
  }
  /deep/ .endpoint_dotStyle {
    cursor: pointer !important;
  }
  /deep/ .jtk-connector.jtk-hover {
    cursor: pointer !important;
  }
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
</style>

<style>
/* 表单中info换行 */
.el-popover.el-popper.el-popover--plain {
  white-space: pre-wrap;
}
</style>
