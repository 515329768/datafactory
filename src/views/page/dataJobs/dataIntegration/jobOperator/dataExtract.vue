<template>
  <div>
    <el-drawer
      ref="drawer"
      v-loading="loading"
      :size="760"
      :modal="false"
      :show-close="false"
      :visible.sync="drawerVisible"
      :before-close="toClose"
      @close="closeDrawer"
    >
      <div slot="title">
        <div>
          <span>数据提取</span>
          <span>{{ this.operatorID.displayName }}</span>
        </div>
        <el-icon style="cursor: pointer"><el-icon-close /></el-icon>
      </div>
      <div class="drawer_content">
        <div class="topBar nodeForm">
          <div class="titleText">
            <div
              class="titleName"
              :title="
                src_table.tableNameChn
                  ? src_table.tableNameChn
                  : src_table.tableName
              "
            >
              {{
                src_table.tableNameChn
                  ? src_table.tableNameChn
                  : src_table.tableName
              }}
            </div>
            <div v-if="src_table.tableId" :title="src_table.tableId">
              {{ src_table.tableId }}
            </div>
          </div>
          <img src="@/assets/image/jobCanvas/U.png" alt="" />
          <div class="line"></div>
          <div class="arrow"></div>
          <img src="@/assets/image/jobCanvas/U.png" alt="" />
          <el-form inline-message size="mini">
            <el-form-item
              :error="errorTips"
              style="margin-bottom: 0 !important"
            >
              <el-select
                v-model="dst_table"
                value-key="objectId"
                filterable
                remote
                :remote-method="remoteMethodDst"
                @focus="remoteMethodDst()"
                :loading="loadingSelect"
                @change="dstTableChange"
                placeholder="请选择目标协议"
                style="width: 210px"
              >
                <el-option
                  v-for="item in dstList"
                  :key="item.objectId"
                  :label="`${item.objectName}(${item.tableId})`"
                  :value="item"
                >
                </el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <!-- <img src="@/assets/image/jobCanvas/recommend.png" @click="recommendVisible=true" alt="" title="自动推荐"> -->
        </div>
        <div class="container" v-loading="jsplumpLoading">
          <el-tabs v-model="activeName" type="card" @tab-click="tabClick">
            <el-tab-pane
              v-for="(tabItem, tabIndex) in tabList"
              :key="tabIndex"
              :name="`${tabIndex}`"
            >
              <span slot="label">
                第{{ tabIndex + 1 }}组提取
                <el-icon><el-icon-close /></el-icon>
              </span>
            </el-tab-pane>
          </el-tabs>
          <el-button
            type="primary"
            size="mini"
            class="addBtn"
            @click="addExtract"
            >新增提取</el-button
          >

          <el-tabs v-model="showType" class="type-tabs" @tab-click="typeChange">
            <el-tab-pane label="字段映射" name="0"></el-tab-pane>
            <el-tab-pane label="字段处理" name="1"></el-tab-pane>
          </el-tabs>

          <!-- 字段处理 -->
          <div class="table-content" v-show="showType == 1">
            <el-table
              ref="multipleTable"
              :data="tabList[activeName].relationRule"
              :key="activeName"
              border
              size="mini"
              tooltip-effect="light"
              class="elTable"
              header-cell-class-name="header-cell"
              cell-class-name="cellClassName"
              height="100%"
              style="width: 100%"
            >
              <el-table-column
                prop="dst_field"
                label="目标数据字段"
                show-overflow-tooltip
                min-width="120"
              ></el-table-column>
              <el-table-column
                prop="src_field"
                label="来源数据字段"
                min-width="180"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.src_field"
                    multiple
                    collapse-tags
                    @change="fieldSelectChange(scope.row)"
                    size="mini"
                    placeholder=""
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.fieldName"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="constValue" label="固定值" min-width="120">
                <template slot-scope="scope">
                  <el-autocomplete
                    size="mini"
                    clearable
                    popper-class="autoCompletePopper"
                    v-model="scope.row.constValue"
                    :fetch-suggestions="constQuerySearch"
                  >
                    <template slot-scope="{ item }">
                      <div style="width: 200px">{{ item.label }}</div>
                    </template>
                  </el-autocomplete>
                </template>
              </el-table-column>
              <el-table-column
                prop="defaultValue"
                label="缺省值"
                min-width="120"
              >
                <template slot-scope="scope">
                  <el-autocomplete
                    size="mini"
                    clearable
                    popper-class="autoCompletePopper"
                    v-model="scope.row.defaultValue"
                    :fetch-suggestions="constQuerySearch"
                  >
                    <template slot-scope="{ item }">
                      <span>{{ item.label }}</span>
                    </template>
                  </el-autocomplete>
                </template>
              </el-table-column>
              <!-- <el-table-column prop="dictionary" label="字典转换">
                          <template slot-scope="scope">
                              <el-select v-model="scope.row.dictionary" size="mini" placeholder="">
                                  <el-option 
                                    v-for="item in preOperatorField" 
                                    :key="item.fieldName" 
                                    :label="item.label"
                                    :value="item.fieldName"
                                  ></el-option>
                              </el-select>
                          </template>
                      </el-table-column> -->
              <el-table-column label="字段处理" align="center" width="80px">
                <template slot-scope="scope">
                  <i
                    title="数据校验"
                    class="data-check my-icon"
                    @click="openDataRuleDialog(scope.row, scope.$index)"
                  ></i>
                  <i
                    title="清空配置"
                    class="data-clear my-icon"
                    @click="clearCurrentRow(scope.row)"
                  ></i>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <!-- 字段映射 -->
          <div class="buttonBar">
            <el-divider direction="vertical"></el-divider>
            <el-button v-if="showType == 0" size="mini" plain @click="sameIdMap"
              >数据元映射</el-button
            >
            <el-button
              v-if="showType == 0"
              size="mini"
              plain
              @click="sameRowMap"
              >同行映射</el-button
            >
            <el-button
              v-if="showType == 0"
              size="mini"
              plain
              @click="sameFieldMap"
              >同名映射</el-button
            >
            <el-button v-if="showType == 0" size="mini" plain @click="cancelMap"
              >清除映射</el-button
            >
            <el-button
              v-show="showType == 1"
              size="mini"
              plain
              @click="openValidityDialog"
              >有效性校验</el-button
            >
            <el-button
              v-show="showType == 1"
              size="mini"
              plain
              @click="clearAllTable"
              >清空配置</el-button
            >
          </div>
          <div
            class="jsPlumb-container"
            :class="showType == 0 ? '' : 'hiddenContent'"
          >
            <el-row class="jsPlumb-content" id="extract-jsPlumb">
              <el-col :span="10">
                <ul class="ultable source_table">
                  <li>
                    <div :class="activeMap('name')">字段名称</div>
                    <div>字段描述</div>
                    <div :class="activeMap('id')">元素编码</div>
                  </li>
                  <li
                    v-for="el in sourceTable"
                    :key="el.fieldName"
                    :id="el.fieldName + '$source'"
                  >
                    <div :title="el.fieldName">{{ el.fieldName }}</div>
                    <div :title="el.fieldDescription">
                      {{ el.fieldDescription || '' }}
                    </div>
                    <div :title="el.fieldId">{{ el.fieldId }}</div>
                  </li>
                  <li v-if="sourceTable.length == 0" style="text-align: center">
                    暂无数据
                  </li>
                </ul>
              </el-col>
              <el-col :span="14" style="padding-left: 110px">
                <ul class="ultable target_table">
                  <li>
                    <div :class="activeMap('name')">字段名称</div>
                    <div>字段描述</div>
                    <div :class="activeMap('id')">元素编码</div>
                  </li>
                  <li
                    v-for="el in targetTable"
                    :key="el.fieldName"
                    :id="el.fieldName + '$target'"
                  >
                    <div :title="el.fieldName">{{ el.fieldName }}</div>
                    <div :title="el.fieldChineeName">
                      {{ el.fieldChineeName || '' }}
                    </div>
                    <div :title="el.fieldId">{{ el.fieldId }}</div>
                    <el-popover
                      popper-class="connectTips"
                      placement="top-end"
                      width="320"
                      trigger="hover"
                    >
                      <div>{{ isShowTips(el) }}</div>
                      <el-icon class="tipsIcon"><el-icon-warning /></el-icon>
                    </el-popover>
                  </li>
                  <li v-if="targetTable.length == 0" style="text-align: center">
                    暂无数据
                  </li>
                </ul>
              </el-col>
            </el-row>
          </div>
        </div>

        <!-- 数据校验 -->
        <el-dialog
          title="数据校验策略配置"
          width="850px"
          :visible.sync="dataRulesCheck"
          :append-to-body="true"
          :close-on-click-modal="false"
        >
          <div>
            <el-table
              :data="dataRulesTable"
              :height="dialogHeight"
              border
              size="mini"
              class="my-table"
              style="width: 100%"
            >
              <el-table-column label="条件逻辑" prop="logicId" width="80px">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.logicId"
                    :disabled="scope.$index == 0"
                    size="mini"
                    placeholder=""
                  >
                    <el-option label="或" value="0"></el-option>
                    <el-option label="且" value="1"></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="(" prop="openParen" width="75px">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.openParen"
                    size="mini"
                    placeholder=""
                    clearable
                  >
                    <el-option label="(" value="("></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="checkOutField" label="校验字段">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.checkOutField"
                    size="mini"
                    placeholder=""
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.fieldName"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                label="校验类型"
                prop="checkOutType"
                width="100px"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.checkOutType"
                    @change="checkOutTypeChange(scope.row)"
                    size="mini"
                    placeholder=""
                  >
                    <el-option label="常量" value="0"></el-option>
                    <el-option label="字段" value="1"></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                label="校验规则"
                prop="checkOutRule"
                width="100px"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.checkOutRule"
                    size="mini"
                    placeholder=""
                  >
                    <el-option
                      v-for="item in scope.row.checkOutType == 1
                        ? ruleOptions1
                        : ruleOptions2"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                label="校验内容"
                prop="checkOutContent"
                width="140px"
              >
                <template slot-scope="scope">
                  <el-input
                    v-if="scope.row.checkOutType == '0'"
                    v-model="scope.row.checkOutContent"
                    autofocus
                    clearable
                    size="mini"
                    placeholder=""
                  ></el-input>
                  <el-select
                    v-else
                    v-model="scope.row.checkOutContent"
                    size="mini"
                    placeholder=""
                  >
                    <el-option
                      v-for="item in preOperatorField"
                      :key="item.fieldName"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label=")" prop="closeParen" width="75px">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.closeParen"
                    size="mini"
                    placeholder=""
                    clearable
                  >
                    <el-option label=")" value=")"></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="操作" align="center" width="80px">
                <template slot-scope="scope">
                  <img
                    v-if="dataRulesTable.length != 1"
                    @click="removeDataRules(scope.$index)"
                    src="@/assets/image/jobCanvas/-.png"
                    alt=""
                    title="删除"
                  />
                  <img
                    v-if="scope.$index == dataRulesTable.length - 1"
                    @click="addDataRules(scope.$index)"
                    src="@/assets/image/jobCanvas/+.png"
                    alt=""
                    title="添加"
                  />
                </template>
              </el-table-column>
            </el-table>
          </div>
          <span slot="footer" class="dialog-footer">
            <el-button @click="clearDataRulesTable">清 空</el-button>
            <el-button @click="dataRulesCheck = false">取 消</el-button>
            <el-button type="primary" @click="submitDataRules">提 交</el-button>
          </span>
        </el-dialog>
        <!-- 有效性校验 -->
        <el-dialog
          title="数据提取有效性策略配置"
          :visible.sync="validityCheck"
          width="560px"
          :append-to-body="true"
          :close-on-click-modal="false"
        >
          <div>
            <el-table
              :data="validityTable"
              :height="dialogHeight"
              border
              size="mini"
              class="my-table"
              style="width: 100%"
            >
              <el-table-column
                type="index"
                label="序号"
                width="50"
                align="center"
              ></el-table-column>
              <el-table-column
                prop="dictionary"
                label="校验字段"
                align="center"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.field"
                    multiple
                    size="mini"
                    style="width: 340px"
                  >
                    <el-option
                      v-for="item in targetTable"
                      :key="item.fieldName"
                      :label="item.label"
                      :value="item.fieldName"
                    ></el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="操作" align="center" width="80px">
                <template slot-scope="scope">
                  <img
                    v-if="validityTable.length != 1"
                    @click="removeValidity(scope.$index)"
                    src="@/assets/image/jobCanvas/-.png"
                    alt=""
                    title="删除"
                  />
                  <img
                    v-if="scope.$index == validityTable.length - 1"
                    @click="addValidity(scope.$index)"
                    src="@/assets/image/jobCanvas/+.png"
                    alt=""
                    title="添加"
                  />
                </template>
              </el-table-column>
            </el-table>
          </div>
          <span slot="footer" class="dialog-footer">
            <el-button @click="validityTable = [{ field: [] }]"
              >清 空</el-button
            >
            <el-button @click="validityCheck = false">取 消</el-button>
            <el-button type="primary" @click="submitValidity">提 交</el-button>
          </span>
        </el-dialog>
        <!-- 智能推荐 -->
        <el-dialog
          title="数据提取智能推荐"
          :visible.sync="recommendVisible"
          width="500px"
          :append-to-body="true"
          :close-on-click-modal="false"
        >
          <div>
            <el-table
              :data="validityTable"
              :height="dialogHeight"
              border
              size="mini"
              class="my-table"
              style="width: 100%"
            >
              <el-table-column
                prop="field"
                label="数据项集名称"
              ></el-table-column>
              <el-table-column
                prop="field"
                label="源字段覆盖"
              ></el-table-column>
              <el-table-column
                prop="field"
                label="数据元覆盖"
              ></el-table-column>
              <el-table-column prop="field" label="契合度"></el-table-column>
            </el-table>
          </div>
          <span slot="footer" class="dialog-footer">
            <el-button @click="recommendVisible = false">取 消</el-button>
            <el-button type="primary" @click="recommendVisible = true"
              >提 交</el-button
            >
          </span>
        </el-dialog>
      </div>
      <div class="drawer_footer">
        <el-button size="small" plain @click="toClose">取 消</el-button>
        <el-button type="primary" size="small" @click="confirm"
          >保 存</el-button
        >
      </div>
    </el-drawer>
  </div>
</template>

<script>
import {
  Close as ElIconClose,
  Warning as ElIconWarning,
} from '@element-plus/icons'
import {
  saveOperatorConfig,
  getOperatorBackFill,
  getObjectsList,
  getObjectFields,
} from '@/api/dataIntegration/jobCanvas'
export default {
  components: {
    ElIconClose,
    ElIconWarning,
  },
  props: ['dialogVisible', 'nodeID'],
  data() {
    return {
      loading: false,
      jsplumpLoading: false,
      drawerVisible: false,
      ruleForm: {
        nodeName: '',
      },
      activeName: '0',
      operatorID: {},
      configDatas: '',
      errorTips: '',

      src_table: {
        // 来源协议
        tableId: '',
        tableNameChn: '',
        tableName: '',
        dataSource: '',
      },
      dst_table: {}, // 目标协议
      loadingSelect: false,
      dstList: [], // 目标协议列表
      relationRuleArr: [], // 空字段处理表格数据
      tabList: [
        {
          connectMapping: [], // 字段映射连线关系
          relationRule: [], // 字段处理表格数据
        },
      ],
      showType: '0',

      dataRulesIndex: 0,
      dataRulesCheck: false,
      dataRulesTable: [
        {
          logicId: '',
          openParen: '',
          checkOutField: '',
          checkOutType: '',
          checkOutRule: '',
          checkOutContent: '',
          closeParen: '',
        },
      ],
      validityCheck: false,
      validityTable: [{ field: [] }],
      validity: [{ field: [] }],
      recommendVisible: false,

      sourceTable: [],
      targetTable: [],
      jsPlumbNode: null,
      instanceOptions: {
        Container: 'extract-jsPlumb', // 目标容器id
        Connector: ['Straight'], // 连接线形状
        Anchor: ['RightMiddle', 'LeftMiddle'], // 锚点位置
        Anchors: ['RightMiddle', 'LeftMiddle'], // 锚点位置
        PaintStyle: {
          stroke: '#00c2de',
          strokeWidth: 1,
          outlineStroke: 'transparent',
          outlineWidth: 5,
          zIndex: 99,
        }, //  连线样式
        HoverPaintStyle: { stroke: '#33cee5', zIndex: 101 }, // 连线hover时的样式
        Endpoint: 'Dot', // 端点(锚点)样式声明
        EndpointStyle: {
          fill: '#00c2de',
          radius: 4,
          outlineStroke: 'transparent',
          outlineWidth: 5,
        }, // 端点样式
        EndpointHoverStyle: { fill: '#33cee5' }, // 端点hover时的样式
        //   ConnectionOverlays: [     // 连线的叠加组件，如箭头、标签
        //       ["Arrow", { width: 10, length: 10, location: 1 }],
        //       ["Label", {location: 0.5, visible: true, label: 'label'}]
        //   ],
        ConnectionsDetachable: false, // 拖动创建的连线，是否可再次拖动使连接断开
        //   DragOptions: { cursor: "crosshair", zIndex: 9999 }, // 通过jsplump.draggable拖拽元素时的默认参数设置
      },
      connectOptions: {
        //线的样式
        isSource: true,
        isTarget: true,
        anchor: 'Continuous',
        anchors: ['RightMiddle', 'LeftMiddle'],
        // overlays: [     // 连线的叠加组件，如箭头、标签
        //     ["Arrow", { width: 10, length: 10, location: 1 }],
        //     ["Label", {location: 0.3, visible: true, label: ''}]
        // ],
      },
      sourceOptions: {
        // 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
        filter: '.flow-node-drag',
        filterExclude: false,
        allowLoopback: false,
        maxConnections: -1, // 设置连接点最多可以连接几条线(-1 不限制连接数量)
        anchors: ['RightMiddle'],
        isSource: true,
        isTarget: false,
      },
      targetOptions: {
        // 设置可以拖拽的类名，只要鼠标移动到该类名上的DOM，就可以拖拽连线
        filter: '.flow-node-drag',
        filterExclude: false,
        allowLoopback: false,
        maxConnections: -1, // 设置连接点最多可以连接几条线
        anchors: ['LeftMiddle'],
        isSource: false,
        isTarget: true,
      },
      mapType: '',

      // 上游字段信息
      preOperatorField: [],

      ruleOptions1: [
        {
          label: '=',
          value: '0',
        },
        {
          label: '<',
          value: '1',
        },
        {
          label: '>',
          value: '2',
        },
        {
          label: '<=',
          value: '3',
        },
        {
          label: '>=',
          value: '4',
        },
        {
          label: '!=',
          value: '5',
        },
        {
          label: 'find',
          value: '6',
        },
        {
          label: '=(kvTokv)',
          value: '7',
        },
        {
          label: '<(kvTokv)',
          value: '8',
        },
        {
          label: '>(kvTokv)',
          value: '9',
        },
        {
          label: '<=(kvTokv)',
          value: '10',
        },
        {
          label: '>=(kvTokv)',
          value: '11',
        },
        {
          label: '!=(kvTokv)',
          value: '12',
        },
        {
          label: '!=(Head*)',
          value: '13',
        },
        {
          label: 'not in',
          value: '14',
        },
        {
          label: 'in',
          value: '15',
        },
      ],
      ruleOptions2: [
        {
          label: '=',
          value: '0',
        },
        {
          label: '<',
          value: '1',
        },
        {
          label: '>',
          value: '2',
        },
        {
          label: '<=',
          value: '3',
        },
        {
          label: '>=',
          value: '4',
        },
        {
          label: '!=',
          value: '5',
        },
        {
          label: 'find',
          value: '6',
        },
        {
          label: '!=(Head*)',
          value: '13',
        },
      ],
      constDefaultList: [
        {
          label: '当前时间绝对秒值',
          value: '当前时间绝对秒值',
        },
        {
          label: '本地机构代码',
          value: '本地机构代码',
        },
        {
          label: '输入协议系统代码',
          value: '输入协议系统代码',
        },
        {
          label: '当前时间(年月日时分秒)',
          value: '当前时间(年月日时分秒)',
        },
        {
          label: '当前日期(年月日)',
          value: '当前日期(年月日)',
        },
        {
          label: '从文件名获取采集地',
          value: '从文件名获取采集地',
        },
        {
          label: '数据来源主题名称',
          value: '数据来源主题名称',
        },
      ],
    }
  },
  computed: {
    dialogHeight: function () {
      return window.innerHeight - 380 + 'px'
    },
  },
  watch: {
    dialogVisible: {
      handler(val) {
        this.drawerVisible = val
        if (val) {
          this.activeName = '0'
          this.operatorID = Object.assign({}, this.nodeID)
          this.getInit()
        }
      },
      immediate: true,
    },
  },
  methods: {
    getInit() {
      this.loading = true
      Promise.all([this.getOperatorBackFillFun(), this.remoteMethodDst()])
        .then((res) => {
          this.loading = false
          // 保存初始化时的配置数据
          this.$nextTick(() => {
            this.configDatas = this.getConfigDatas()
          })
        })
        .catch((err) => {
          this.loading = false
          // 保存初始化时的配置数据
          this.$nextTick(() => {
            this.configDatas = this.getConfigDatas()
          })
        })
    },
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

            // 回显数据
            let data = contentDisplay.filter(
              (item) => item.id == 'relationRuleConfig'
            )
            if (data.length > 0) {
              Object.assign(this.src_table, data[0].src_table)
              this.dst_table = Object.assign({}, data[0].dst_table)
              this.validity = data[0].validity
              this.tabList = data[0].label
              this.sourceTable = data[0].inputTable || []
              this.targetTable = data[0].outputTable || []
              this.preOperatorField = this.$deepcopy(this.sourceTable)
              this.getTableArr()
              // jsplump初始化
              this.initJsPlumb()
            } else {
              // 第一次打开时，从配置输出参数中获取上游算子
              let outputData = contentDisplay.filter(
                (item) => item.id == 'outputtable'
              )
              // 获取上游字段信息
              if (outputData.length > 0) {
                let preOperatorData =
                  outputData[0].value.filter(
                    (item) => item.fieldOrigin == '上游'
                  ) || []
                this.sourceTable = this.$deepcopy(preOperatorData)
                this.preOperatorField = this.$deepcopy(preOperatorData)
                Object.assign(this.src_table, {
                  tableId: outputData[0].tableId || '',
                  tableNameChn: outputData[0].tableNameChn || '',
                  tableName: outputData[0].tableName || '',
                })
              }
            }

            resolve((res && res.data) || [])
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取目标协议列表接口
    remoteMethodDst(query) {
      this.loadingSelect = true
      let params = {
        tableName: query,
      }
      return new Promise((resolve, reject) => {
        getObjectsList(params)
          .then((res) => {
            this.dstList = (res.data && res.data.objects) || []
            // 为了目标协议在远程搜索的情况下能够回填值
            if (
              !query &&
              Object.keys(this.dst_table).length > 0 &&
              this.dstList.findIndex(
                (item) => item.objectId == this.dst_table.objectId
              ) == -1
            ) {
              this.dstList.unshift(this.dst_table)
            }

            this.loadingSelect = false
            resolve((res && res.data && res.data.objects) || [])
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 目标协议change时 获取目标表的信息
    dstTableChange() {
      this.jsplumpLoading = true
      this.errorTips = ''
      let params = {
        objectId: this.dst_table.objectId,
      }
      return new Promise((resolve, reject) => {
        getObjectFields(params)
          .then((res) => {
            // 目标表数据
            this.targetTable = (res.data && res.data.fields) || []
            // 获取空的字段处理表格数据
            this.getTableArr()
            // 目标数据源改变 数据重置
            this.tabList.forEach((tabItem) => {
              this.$set(tabItem, 'connectMapping', [])
              this.$set(
                tabItem,
                'relationRule',
                this.$deepcopy(this.relationRuleArr)
              )
            })
            // 目标字段改变 需要重绘Jsplump端点和连线
            this.initJsPlumb()
            this.$forceUpdate()

            this.jsplumpLoading = false
          })
          .catch((error) => {
            this.jsplumpLoading = false
            reject(error)
          })
      })
    },

    // 字段映射、字段处理切换
    typeChange() {
      if (this.showType == 0) {
        // 更新连线数据
        this.jsPlumbNode && this.updateConnection()
      } else {
        this.$nextTick(() => {
          this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
        })
      }
      this.$forceUpdate()
    },

    // 提取tab页切换
    tabClick() {
      this.$forceUpdate()
      if (this.showType == 0) {
        // 更新连线数据
        this.jsPlumbNode && this.updateConnection()
      }
    },

    // 更新连线数据
    updateConnection() {
      console.log(
        'update===Connection',
        this.tabList[this.activeName].connectMapping
      )
      // 清空上个tab页的连线
      this.cancelMap(false)
      // 更新当前tab页的连线数据
      this.tabList[this.activeName].connectMapping &&
        this.tabList[this.activeName].connectMapping.forEach((item) => {
          this.jsPlumbNode.connect(
            Object.assign(
              {},
              this.connectOptions,
              {
                // uuids: [item.sourcefield, item.targetfield],
                source: item.sourcefield,
                target: item.targetfield,
              },
              {
                overlays: [
                  ['Arrow', { width: 10, length: 10, location: 1 }],
                  [
                    'Label',
                    {
                      label: !!item.priority ? item.priority + '' : '',
                      id: `${item.sourcefield}_${item.targetfield}`,
                      location: 0.3,
                      cssClass: 'indexLabel',
                    },
                  ],
                ],
              }
            )
          )
        })
    },

    // 增加提取
    addExtract() {
      let relationRule = this.$deepcopy(this.relationRuleArr)
      this.tabList.push({
        connectMapping: [], // 字段映射连线关系
        relationRule: relationRule, // 字段处理表格数据
      })
      this.$forceUpdate()
    },
    // 删除提取tab页
    removeTab(index) {
      this.tabList.splice(index, 1)
      if (this.activeName >= index) {
        this.activeName = this.activeName * 1 - 1 + ''
      }
      this.$forceUpdate()
    },

    // 获取字段处理空表格数据
    getTableArr() {
      this.relationRuleArr = []
      for (var i = 0; i < this.targetTable.length; i++) {
        this.relationRuleArr.push({
          src_field: [],
          dst_field: this.targetTable[i].fieldName,
          defaultValue: '',
          constValue: '',
          dictionary: '',
          checkOutRules: [
            {
              logicId: '',
              openParen: '',
              checkOutField: '',
              checkOutType: '',
              checkOutRule: '',
              checkOutContent: '',
              closeParen: '',
            },
          ],
        })
      }
      console.log('getTableArr===end')
    },

    // 字段处理来源表选择字段时 需同步字段映射的连线关系
    fieldSelectChange(row) {
      console.log('fieldSelectChange===row', row)
      let connectMapping = this.tabList[this.activeName].connectMapping
      let len = this.tabList[this.activeName].connectMapping.length - 1
      for (var i = len; i >= 0; i--) {
        let target = connectMapping[i].targetfield.split('$')[0]
        if (target == row.dst_field) {
          this.tabList[this.activeName].connectMapping.splice(i, 1)
        }
        connectMapping = this.tabList[this.activeName].connectMapping
        len = this.tabList[this.activeName].connectMapping.length - 1
      }
      let srcLen = row && row.src_field.length
      row &&
        row.src_field.forEach((item, index) => {
          if (srcLen > 1) {
            this.tabList[this.activeName].connectMapping.push({
              priority: index + 1,
              sourcefield: item + '$source',
              targetfield: row.dst_field + '$target',
            })
          } else {
            this.tabList[this.activeName].connectMapping.push({
              sourcefield: item + '$source',
              targetfield: row.dst_field + '$target',
            })
          }
        })
    },

    // 打开有效性策略配置弹框
    openValidityDialog() {
      this.validityTable = this.$deepcopy(this.validity)
      this.validityCheck = true
    },
    submitValidity() {
      this.validity = this.$deepcopy(this.validityTable)
      this.validityCheck = false
    },

    // 清空字段处理配置
    clearAllTable() {
      this.tabList[this.activeName].relationRule.forEach((item) => {
        Object.assign(item, {
          src_field: [],
          defaultValue: '',
          constValue: '',
          dictionary: '',
          checkOutRules: [
            {
              logicId: '',
              openParen: '',
              checkOutField: '',
              checkOutType: '',
              checkOutRule: '',
              checkOutContent: '',
              closeParen: '',
            },
          ],
        })
      })
      this.tabList[this.activeName].connectMapping = []
    },

    // 清空当前行配置
    clearCurrentRow(row) {
      // 同时也清空字段映射中当前连线
      if (row.src_field.length > 0) {
        let connectMapping = this.tabList[this.activeName].connectMapping
        let len = this.tabList[this.activeName].connectMapping.length - 1
        for (var i = len; i >= 0; i--) {
          let target = connectMapping[i].targetfield.split('$')[0]
          if (target == row.dst_field) {
            this.tabList[this.activeName].connectMapping.splice(i, 1)
          }
          connectMapping = this.tabList[this.activeName].connectMapping
          len = this.tabList[this.activeName].connectMapping.length - 1
        }
      }
      Object.assign(row, {
        src_field: [],
        defaultValue: '',
        constValue: '',
        dictionary: '',
        checkOutRules: [
          {
            logicId: '',
            openParen: '',
            checkOutField: '',
            checkOutType: '',
            checkOutRule: '',
            checkOutContent: '',
            closeParen: '',
          },
        ],
      })
    },

    // 打开数据校验弹框
    openDataRuleDialog(row, index) {
      this.dataRulesCheck = true
      this.dataRulesIndex = index
      this.dataRulesTable = this.$deepcopy(row.checkOutRules)
    },
    checkOutTypeChange(row) {
      this.$set(row, 'checkOutRule', '')
      this.$set(row, 'checkOutContent', '')
    },
    addDataRules() {
      this.dataRulesTable.push({
        logicId: '',
        openParen: '',
        checkOutField: '',
        checkOutType: '',
        checkOutRule: '',
        checkOutContent: '',
        closeParen: '',
      })
    },
    removeDataRules(index) {
      this.dataRulesTable.splice(index, 1)
    },
    clearDataRulesTable() {
      this.dataRulesTable = [
        {
          logicId: '',
          openParen: '',
          checkOutField: '',
          checkOutType: '',
          checkOutRule: '',
          checkOutContent: '',
          closeParen: '',
        },
      ]
    },
    submitDataRules() {
      this.$set(
        this.tabList[this.activeName].relationRule[this.dataRulesIndex],
        'checkOutRules',
        this.dataRulesTable
      )
      this.dataRulesCheck = false
    },

    // 有效性校验弹框
    addValidity() {
      this.validityTable.push({ field: [] })
    },
    removeValidity(index) {
      this.validityTable.splice(index, 1)
    },

    constQuerySearch(queryString, cb) {
      var restaurants = this.constDefaultList
      var results = queryString
        ? restaurants.filter(this.createFilter(queryString))
        : restaurants
      cb(results)
    },
    createFilter(queryString) {
      return (restaurant) => {
        return (
          restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) ===
          0
        )
      }
    },

    /** JSplumb连线部分 S */

    // 初始化jsPlumb 创建jsplump实例
    initJsPlumb() {
      // jsPlumb.setContainer(document.getElementById("extract-jsPlumb"))
      this.jsPlumbNode && this.jsPlumbNode.reset() // 清除连线缓存
      this.jsPlumbNode && this.jsPlumbNode.deleteEveryEndpoint() // 删除所有端点
      this.jsPlumbNode = jsPlumb.getInstance(this.instanceOptions)
      this.$nextTick(() => {
        this.jsPlumbScrollTop()
        this.jsPlumbFunc()
      })
    },
    jsPlumbFunc() {
      let vm = this
      vm.jsPlumbNode.ready(() => {
        vm.jsPlumbNode.setSuspendDrawing(false, true)
        vm.jsPlumbNode.repaintEverything()

        // 初始化节点和连线
        vm.initEndPointsAndConnect()

        // beforeDrop 拖拽创建连线
        vm.jsPlumbNode.bind('beforeDrop', function (evt) {
          let sourceId = evt.sourceId
          let targetId = evt.targetId
          if (sourceId === targetId) {
            vm.$message.warning('节点不支持连接自己')
            return false
          }
          let list = vm.tabList[vm.activeName].connectMapping.filter((item) => {
            return (
              item.sourcefield === sourceId && item.targetfield === targetId
            )
          })
          if (list.length > 0) {
            vm.$message.warning('不能重复连线')
            return false
          }

          // let sourceItem = vm.sourceTable.filter(item => item.fieldName === sourceId.split("$")[0])
          // let targetItem = vm.targetTable.filter(item => item.fieldName === targetId.split("$")[0])
          // 连线数据存储
          vm.tabList[vm.activeName].connectMapping.push({
            sourcefield: sourceId,
            targetfield: targetId,
            // 'sourceObj': sourceItem[0],
            // 'targetObj': targetItem[0]
          })

          vm.jsPlumbNode.connect(
            Object.assign(
              {},
              vm.connectOptions,
              {
                // uuids: [sourceId, targetId],
                source: sourceId,
                target: targetId,
              },
              {
                overlays: [
                  // 连线的叠加组件，如箭头、标签
                  ['Arrow', { width: 10, length: 10, location: 1 }],
                  [
                    'Label',
                    {
                      label: '',
                      id: `${sourceId}_${targetId}`,
                      location: 0.3,
                      cssClass: 'indexLabel',
                    },
                  ],
                ],
              }
            )
          )
          // 设置连线上的优先级序号
          vm.setConnectLabel(targetId)

          // 同时选择字段处理中的来源数据字段
          vm.tabList[vm.activeName].relationRule.forEach((item) => {
            if (item.dst_field == targetId.split('$')[0]) {
              item.src_field.push(sourceId.split('$')[0])
            }
          })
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
              // 移除数据元映射、同名映射时添加的class类名
              let domSource = document.getElementById(conn.sourceId)
              let domTarget = document.getElementById(conn.targetId)
              domSource &&
                domSource.classList.remove('connectName', 'connectId')
              domTarget &&
                domTarget.classList.remove('connectName', 'connectId')

              let connIndex = vm.tabList[
                vm.activeName
              ].connectMapping.findIndex((item) => {
                return (
                  item.sourcefield === conn.sourceId &&
                  item.targetfield === conn.targetId
                )
              })
              vm.tabList[vm.activeName].connectMapping.splice(connIndex, 1)
              vm.jsPlumbNode.deleteConnection(conn)

              // 删除连线后 重新设置连线上的优先级序号
              vm.setConnectLabel(conn.targetId)

              // 同时删除字段处理中来源数据字段的值
              vm.tabList[vm.activeName].relationRule.forEach((item) => {
                if (item.dst_field == conn.targetId.split('$')[0]) {
                  let index = item.src_field.indexOf(
                    conn.sourceId.split('$')[0]
                  )
                  item.src_field.splice(index, 1)
                }
              })
              return false
            })
            .catch(() => {})
        })
      })
    },

    initEndPointsAndConnect() {
      console.log('初始化锚点、连线')
      // 初始化输入锚点
      for (var i = 0; i < this.sourceTable.length; i++) {
        let sourceId = this.sourceTable[i].fieldName + '$source'
        this.jsPlumbNode.makeSource(sourceId, this.sourceOptions)
        this.jsPlumbNode.addEndpoint(sourceId, this.sourceOptions)
      }
      console.log('sourceTable循环完成')
      // 初始化输出锚点
      for (var j = 0; j < this.targetTable.length; j++) {
        let targetId = this.targetTable[j].fieldName + '$target'
        this.jsPlumbNode.makeSource(targetId, this.targetOptions)
        this.jsPlumbNode.addEndpoint(targetId, this.targetOptions)
      }
      console.log('targetTable循环完成')
      // 初始化连线
      for (
        var k = 0;
        k < this.tabList[this.activeName].connectMapping.length;
        k++
      ) {
        let item = this.tabList[this.activeName].connectMapping[k]
        this.jsPlumbNode.connect(
          Object.assign(
            {},
            this.connectOptions,
            {
              // uuids: [item.sourcefield, item.targetfield],
              source: item.sourcefield,
              target: item.targetfield,
            },
            {
              overlays: [
                ['Arrow', { width: 10, length: 10, location: 1 }],
                [
                  'Label',
                  {
                    label: !!item.priority ? item.priority + '' : '',
                    id: `${item.sourcefield}_${item.targetfield}`,
                    location: 0.3,
                    cssClass: 'indexLabel',
                  },
                ],
              ],
            }
          )
        )
      }
      console.log('初始化锚点、连线====end')
      // this.sourceTable.forEach(item => {
      //     let sourceId = item.fieldName + '$source'
      //     this.jsPlumbNode.makeSource(sourceId, this.sourceOptions);
      //     this.jsPlumbNode.addEndpoint(sourceId, this.sourceOptions)
      // });
      // console.log('sourceTable循环完成')
      // this.targetTable.forEach(item => {
      //     let targetId = item.fieldName + '$target'
      //     this.jsPlumbNode.makeTarget(targetId, this.targetOptions);
      //     this.jsPlumbNode.addEndpoint(targetId, this.targetOptions)
      // });
      // console.log('targetTable循环完成')
      // this.tabList[this.activeName].connectMapping.forEach(item => {
      //     this.jsPlumbNode.connect(Object.assign({}, this.connectOptions, {
      //         uuids: [item.sourcefield, item.targetfield],
      //         source: item.sourcefield,
      //         target: item.targetfield,
      //     },{
      //         overlays: [
      //             ["Arrow", { width: 10, length: 10, location: 1 }],
      //             ["Label", { label: !!item.priority ? item.priority+'' : '', id: `${item.sourcefield}_${item.targetfield}`, location: 0.3, cssClass: 'indexLabel'}]
      //         ]
      //     }));
      // });
    },
    // 重绘连线上的label
    setConnectLabel(targetId) {
      let vm = this
      let commonTarget =
        vm.tabList[vm.activeName].connectMapping.filter(
          (item) => item.targetfield == targetId
        ) || []
      // 连线上设置优先级序号
      commonTarget.forEach((item, index) => {
        let connection = vm.jsPlumbNode.getConnections({
          source: item.sourcefield,
          target: item.targetfield,
        })
        if (commonTarget.length > 1) {
          this.$set(item, 'priority', index + 1)
          connection[0]
            .getOverlay(`${item.sourcefield}_${item.targetfield}`)
            .setLabel(`${index + 1}`)
        } else {
          delete item.priority
          connection[0]
            .getOverlay(`${item.sourcefield}_${item.targetfield}`)
            .setLabel('')
        }
      })
    },

    // jsPlumb scrollTop设为0
    jsPlumbScrollTop() {
      // let scrolltop = document.getElementById("extract-jsPlumb").scrollTop
      // if (scrolltop > 0) {
      //     document.getElementById("extract-jsPlumb").scrollTop = 0;
      // }
    },

    // 字符长度、字符类型提示
    isShowTips(el) {
      if (!el.fieldName) return null
      let lineList = this.tabList[this.activeName].connectMapping.filter(
        (item) => {
          return item.targetfield == el.fieldName + '$target'
        }
      )
      if (lineList.length == 0) return null

      let strArr = []
      lineList.forEach((item) => {
        let sourceItem = this.sourceTable.filter(
          (sourceItem) =>
            sourceItem.fieldName === item.sourcefield.split('$')[0]
        )[0]
        let targetItem = this.targetTable.filter(
          (targetItem) =>
            targetItem.fieldName === item.targetfield.split('$')[0]
        )[0]
        if (sourceItem.fieldLength > targetItem.fieldLength) {
          strArr.push(
            `(${sourceItem.fieldName})字段长度不符：【${sourceItem.fieldLength}】-->【${targetItem.fieldLength}】`
          )
        }
        if (
          sourceItem.fieldType.toLowerCase() !=
          targetItem.fieldType.toLowerCase()
        ) {
          strArr.push(
            `(${sourceItem.fieldName})字段类型不符：【${sourceItem.fieldType}】-->【${targetItem.fieldType}】`
          )
        }
      })
      if (strArr.length == 0) return null
      return strArr.join('\n')
    },

    // 数据元映射、同名、同行映射时需同步处理字段映射中的来源数据字段中的值
    dealTableMap() {
      // 先清空
      this.tabList[this.activeName].relationRule.forEach((item) => {
        Object.assign(item, { src_field: [] })
      })
      this.tabList[this.activeName].connectMapping.forEach((item) => {
        let source = item.sourcefield.split('$')[0]
        let target = item.targetfield.split('$')[0]
        this.tabList[this.activeName].relationRule.forEach((relationItem) => {
          if (relationItem.dst_field == target) {
            relationItem.src_field.push(source)
          }
        })
      })
    },

    // 数据元映射
    sameIdMap() {
      this.mapType = 'id'
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // // 1.清空当前已有的连线
      // this.cancelMap();
      // 2.对元素编码相同的数据进行连线
      this.sourceTable.forEach((sourceItem) => {
        if (!sourceItem.fieldId) return
        this.targetTable.forEach((targetItem) => {
          if (!targetItem.fieldId) return
          if (sourceItem.fieldId == targetItem.fieldId) {
            let sourceId = sourceItem.fieldName + '$source'
            let targetId = targetItem.fieldName + '$target'
            // （只对目标协议里尚无映射关系的字段进行操作）
            let isConnect = this.tabList[this.activeName].connectMapping.filter(
              (item) => {
                return item.targetfield === targetId
              }
            )
            if (isConnect.length > 0) return
            // 连线
            this.tabList[this.activeName].connectMapping.push({
              sourcefield: sourceId,
              targetfield: targetId,
            })
            this.jsPlumbNode.connect(
              Object.assign(
                {},
                this.connectOptions,
                {
                  // uuids: [sourceId, targetId],
                  source: sourceId,
                  target: targetId,
                },
                {
                  overlays: [
                    // 连线的叠加组件，如箭头、标签
                    ['Arrow', { width: 10, length: 10, location: 1 }],
                    [
                      'Label',
                      {
                        label: '',
                        id: `${sourceId}_${targetId}`,
                        location: 0.3,
                        cssClass: 'indexLabel',
                      },
                    ],
                  ],
                }
              )
            )
            // 数据元映射时添加class类名 用于标注建立映射关系的字段
            let domSource = document.getElementById(sourceId)
            let domTarget = document.getElementById(targetId)
            domSource.classList.add('connectId')
            domTarget.classList.add('connectId')
          }
        })
      })
      // 同时处理表格数据
      this.dealTableMap()
    },
    // 同行映射
    sameRowMap() {
      this.mapType = ''
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // // 1.清空当前已有的连线
      // this.cancelMap();
      // 2.重新对同行字段节点进行连线
      this.sourceTable.forEach((sourceItem, sourceIndex) => {
        if (!sourceItem.fieldName) return
        this.targetTable.forEach((targetItem, targetIndex) => {
          if (!targetItem.fieldName) return
          if (sourceIndex === targetIndex) {
            let sourceId = sourceItem.fieldName + '$source'
            let targetId = targetItem.fieldName + '$target'
            // （只对目标协议里尚无映射关系的字段进行操作）
            let isConnect = this.tabList[this.activeName].connectMapping.filter(
              (item) => {
                return item.targetfield === targetId
              }
            )
            if (isConnect.length > 0) return
            this.tabList[this.activeName].connectMapping.push({
              sourcefield: sourceId,
              targetfield: targetId,
            })
            this.jsPlumbNode.connect(
              Object.assign(
                {},
                this.connectOptions,
                {
                  // uuids: [sourceId, targetId],
                  source: sourceId,
                  target: targetId,
                },
                {
                  overlays: [
                    // 连线的叠加组件，如箭头、标签
                    ['Arrow', { width: 10, length: 10, location: 1 }],
                    [
                      'Label',
                      {
                        label: '',
                        id: `${sourceId}_${targetId}`,
                        location: 0.3,
                        cssClass: 'indexLabel',
                      },
                    ],
                  ],
                }
              )
            )
          }
        })
      })
      this.dealTableMap()
    },
    // 同名映射
    sameFieldMap() {
      this.mapType = 'name'
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // // 1.清空当前已有的连线
      // this.cancelMap();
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
            // （只对目标协议里尚无映射关系的字段进行操作）
            let isConnect = this.tabList[this.activeName].connectMapping.filter(
              (item) => {
                return item.targetfield === targetId
              }
            )
            if (isConnect.length > 0) return
            // 连线
            this.tabList[this.activeName].connectMapping.push({
              sourcefield: sourceId,
              targetfield: targetId,
            })
            this.jsPlumbNode.connect(
              Object.assign(
                {},
                this.connectOptions,
                {
                  // uuids: [sourceId, targetId],
                  source: sourceId,
                  target: targetId,
                },
                {
                  overlays: [
                    // 连线的叠加组件，如箭头、标签
                    ['Arrow', { width: 10, length: 10, location: 1 }],
                    [
                      'Label',
                      {
                        label: '',
                        id: `${sourceId}_${targetId}`,
                        location: 0.3,
                        cssClass: 'indexLabel',
                      },
                    ],
                  ],
                }
              )
            )
            // 同名映射时添加class类名 用于标注建立映射关系的字段
            let domSource = document.getElementById(sourceId)
            let domTarget = document.getElementById(targetId)
            domSource.classList.add('connectName')
            domTarget.classList.add('connectName')
          }
        })
      })
      // 同时处理表格数据
      this.dealTableMap()
    },
    // 清除映射
    cancelMap(flag = true) {
      // 移除数据元映射、同名映射时添加的class类名
      this.mapType = ''
      let dom = document.getElementsByClassName('jtk-connected')
      for (var i = 0; i < dom.length; i++) {
        dom[i].classList.remove('connectName', 'connectId')
      }
      // jsPlumb滚动设置
      this.jsPlumbScrollTop()
      // 删除连线
      let curConnections =
        (this.jsPlumbNode && this.jsPlumbNode.getConnections()) || []
      for (let i = 0; i < curConnections.length; i++) {
        if (curConnections[i].connector) {
          this.jsPlumbNode.deleteConnection(curConnections[i])
        }
      }
      this.jsPlumbNode && this.jsPlumbNode.deleteEveryConnection()
      this.jsPlumbNode && this.jsPlumbNode.repaintEverything()
      if (flag) {
        this.tabList[this.activeName].connectMapping = []
        // 同时清除字段映射中的来源数据字段
        this.tabList[this.activeName].relationRule.forEach((item) => {
          Object.assign(item, { src_field: [] })
        })
      }
    },

    /** JSplumb连线部分 E */

    // 标题增加高亮class
    activeMap(val) {
      if (this.mapType == val) {
        return 'active-map'
      } else {
        return ''
      }
    },

    confirm() {
      if (Object.keys(this.dst_table).length == 0) {
        this.errorTips = '请选择目标协议'
        return
      }
      // 连线验证
      let validArr = []
      this.tabList.forEach((item, index) => {
        if (item.connectMapping.length == 0) {
          validArr.push(index)
        }
      })
      if (validArr.length == this.tabList.length) {
        this.$message.error('请进行提取配置')
        return
      }
      this.saveOperatorConfigFun()
    },
    saveOperatorConfigFun() {
      let contentDisplay = [
        {
          src_table: this.src_table,
          dst_table: this.dst_table,
          id: 'relationRuleConfig',
          label: this.tabList,
          validity: this.validityTable,
          inputTable: this.sourceTable,
          outputTable: this.targetTable,
        },
        {
          id: 'outputtable',
          label: '配置输出参数',
          value: this.targetTable,
          tableId: this.dst_table.tableId,
          tableNameChn: this.dst_table.objectName,
          tableName: this.dst_table.tableName,
        },
      ]
      console.log('contentDisplay', contentDisplay)
      let params = {
        userName: this.getUserName(),
        tableId: this.dst_table.tableId,
        tableNameChn: this.dst_table.objectName,
        tableName: this.dst_table.tableName,
        taskId: this.operatorID.taskId, // 任务id
        operatorConfigId: this.operatorID.operatorConfigId, // 节点id
        operatorTemplateId: this.operatorID.operatorTemplateId, // 算子id
        contentDisplay: JSON.stringify(contentDisplay), // 配置内容
      }
      return new Promise((resolve, reject) => {
        saveOperatorConfig(this.operatorID.taskType, params)
          .then((res) => {
            let node = Object.assign({ label: '数据提取' }, this.operatorID)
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
        label: this.tabList,
        validity: this.validityTable,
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
      this.jsPlumbNode && this.jsPlumbNode.reset() // 清除连线缓存
      this.jsPlumbNode && this.jsPlumbNode.deleteEveryEndpoint() // 删除所有端点
      Object.assign(this.$data, this.$options.data.call(this))
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
@import './jobOperator.scss';
.container {
  position: relative;
  height: calc(100% - 38px) !important;
  padding: 10px 10px 0 !important;
  .addBtn {
    height: 30px;
    position: absolute;
    right: 10px;
    top: 10px;
  }
  .buttonBar {
    position: absolute;
    top: 49px;
    left: 170px;
    .el-button--text {
      color: #818590;
      padding: 12px 10px;
      font-size: 14px;
    }
    .el-divider {
      background-color: #cccdcf;
      margin: 0 15px 0 8px;
    }
    .el-divider--vertical {
      height: 2em;
    }
  }
}
.topBar {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-bottom: 10px;
  .titleText {
    width: 210px;
  }
  .titleName {
    color: #333333;
    font-weight: bold;
    font-size: 14px;
    text-align: right;
    // max-width: 280px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    & + div {
      margin-top: 5px;
      color: #b0b1b4;
      font-size: 12px;
      // max-width: 280px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }
  .line {
    width: 120px;
    height: 2px;
    background-color: #00c2de;
  }
  .arrow {
    display: inline-block;
    width: 0;
    height: 0;
    border-top: 5px solid transparent;
    border-bottom: 5px solid transparent;
    border-left: 8px solid #00c2de;
  }
  img {
    margin: 0 10px;
    &:last-child {
      cursor: pointer;
    }
  }
}
.jsPlumb-content {
  position: absolute;
  width: 100%;
  height: calc(100% - 20px);
  padding-right: 6px;
  overflow-y: auto;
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
  height: calc(100% - 74px);
  padding-top: 15px;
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
        background-color: #efeff3;
        color: #333333;
      }
    }
    .tipsIcon {
      cursor: pointer;
      font-size: 14px;
      color: #f2ab46;
      position: relative;
      left: 293px;
      top: -35px;
      z-index: 9;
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
  /deep/ .indexLabel {
    color: #00c2de !important;
  }
  /deep/ .jtk-endpoint {
    cursor: pointer !important;
  }
  /deep/ .jtk-connector.jtk-hover {
    cursor: pointer !important;
  }
}
.hiddenContent {
  visibility: hidden;
}
.table-content {
  height: calc(100% - 74px);
  padding-top: 15px;
}
.data-check {
  background: url(~@/assets/image/jobCanvas/datacheck.png) center center
    no-repeat;
  &:hover {
    background: url(~@/assets/image/jobCanvas/datacheck2.png) center center
      no-repeat;
  }
}
.data-clear {
  margin-left: 10px;
  background: url(~@/assets/image/jobCanvas/clean.png) center center no-repeat;
  &:hover {
    background: url(~@/assets/image/jobCanvas/clean2.png) center center
      no-repeat;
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

/deep/ .el-tabs.el-tabs--card.el-tabs--top {
  height: 32px;
  & > .el-tabs__header {
    background-color: #e2e6ed;
    padding: 0 80px 0 0;
    .el-tabs__item.is-active {
      background-color: #00c2de;
      color: #ffffff;
      .el-icon-close:hover {
        background-color: #fff;
        color: #00c2de;
      }
    }
    .el-tabs__item {
      height: 32px;
      line-height: 32px;
      background-color: #ffffff;
      color: #595959;
    }
    .el-tabs__nav-prev,
    .el-tabs__nav-next {
      line-height: 32px;
      width: 25px;
      display: inline-block;
      background-color: #ffffff;
    }
    .el-tabs__nav-prev {
      padding-left: 5px;
    }
    .el-tabs__nav-next {
      padding-left: 8px;
    }
    .el-icon-close {
      width: 16px;
      height: 16px;
      vertical-align: 2px;
      border-radius: 50%;
      text-align: center;
      transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
      transform-origin: 100% 50%;
      vertical-align: middle;
      font-size: 16px;
      &:before {
        transform: scale(0.6);
        display: inline-block;
      }
      &:hover {
        background-color: #b4bccc;
        color: #fff;
      }
    }
  }
  & > .el-tabs__content {
    height: 0;
    padding: 0;
  }
}
/deep/ .type-tabs.el-tabs.el-tabs--top {
  height: 42px;
  .el-tabs__header {
    padding-left: 0;
    .el-tabs__nav {
      height: 42px;
    }
    .el-tabs__item {
      width: 80px;
      height: 42px;
      line-height: 42px;
    }
  }
  .el-tabs__content {
    height: 0;
    padding: 0;
  }
}
/deep/ .el-select__tags-text {
  max-width: 88px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
}
/deep/ .el-tag__close.el-icon-close {
  top: -6px;
}
</style>

<style lang="scss">
.el-autocomplete-suggestion.el-popper.autoCompletePopper {
  width: 190px !important;
}
/* popper中换行 */
.connectTips.el-popover.el-popper {
  white-space: pre-wrap;
}
</style>
