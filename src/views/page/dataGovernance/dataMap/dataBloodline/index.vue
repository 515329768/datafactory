<template>
  <div class="data-bloodline">
    <div
      class="left-container"
      v-show="boxshow"
      :class="{ noShow: treeIsVisible === true }"
    >
      <div class="input-wrap">
        <el-input
          size="small"
          placeholder="输入表中/英文名关键字"
          clearable
          v-model.trim="inputSearchVal"
          @keyup.enter.native="queryInputContent"
        >
          <el-select
            v-model="searchType"
            slot="prepend"
            placeholder="请选择"
            style="width: 75px"
          >
            <el-option label="模糊" value="like"></el-option>
            <el-option label="精确" value="exact"></el-option>
          </el-select>
        </el-input>
      </div>

      <el-tabs class="leftTabs" v-model="activeTab" @tab-click="leftTabClick">
        <el-tab-pane label="接入" name="accessTab">
          <el-table
            class="nodeMenuTable processTable"
            :height="tableHeight"
            :show-header="false"
            highlight-current-row
            :data="access.dataList"
            v-loading="loading"
            @row-click="rowNodeClick"
          >
            <el-table-column
              prop="nodeId"
              label="nodeId"
              v-if="false"
            ></el-table-column>
            <el-table-column
              prop="protocalCode"
              label="协议ID"
              v-if="false"
            ></el-table-column>
            <el-table-column prop="nodeName" label="协议名">
              <template slot-scope="scope">
                <el-tooltip
                  effect="light"
                  placement="right"
                  :content="scope.row.protocalCode"
                >
                  <div style="font-size: 12px">{{ scope.row.nodeName }}</div>
                </el-tooltip>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            small
            class="nodeMenuPagination"
            @current-change="accessPageChange"
            layout="prev, pager, next"
            :current-page="access.curPage"
            :page-size="leftPageSize"
            :pager-count="5"
            :total="access.total"
          >
          </el-pagination>
        </el-tab-pane>

        <el-tab-pane label="处理" name="processTab">
          <el-table
            class="nodeMenuTable processTable"
            :height="tableHeight"
            :show-header="false"
            ref="singleTable"
            :data="process.dataList"
            @row-click="rowNodeClick"
            v-loading="loading"
            highlight-current-row
          >
            <el-table-column
              prop="nodeId"
              label="nodeId"
              v-if="false"
            ></el-table-column>
            <el-table-column label="协议名称">
              <template slot-scope="scope">
                <el-tooltip effect="light" trigger="hover" placement="right">
                  <div slot="content">
                    <P>协议编码：{{ scope.row.protocalCode }}</P>
                  </div>
                  <div style="font-size: 12px">{{ scope.row.nodeName }}</div>
                </el-tooltip>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            small
            class="nodeMenuPagination"
            @current-change="processPageChange"
            layout="prev, pager, next"
            :current-page="process.curPage"
            :page-size="leftPageSize"
            :pager-count="5"
            :total="process.total"
          >
          </el-pagination>
        </el-tab-pane>

        <el-tab-pane label="加工" name="oprateTab">
          <el-table
            class="nodeMenuTable processTable"
            :height="tableHeight"
            :data="inprocess.dataList"
            :show-header="false"
            ref="singleTable"
            v-loading="loading"
            @row-click="rowNodeClick"
            highlight-current-row
          >
            <el-table-column
              prop="nodeId"
              label="nodeId"
              v-if="false"
            ></el-table-column>
            <el-table-column>
              <template slot-scope="scope">
                <el-row>
                  <el-col :span="24">
                    <div style="font-size: 12px; padding-left: 5px">
                      {{ scope.row.nodeName }}
                    </div>
                  </el-col>
                </el-row>
                <el-row style="font-size: 10px">
                  <el-col
                    :span="5"
                    style="
                      text-align: center;
                      color: #76cb4e;
                      background: radial-gradient(
                        circle,
                        #f0f9eb,
                        #f0f9eb 50%,
                        transparent 100%
                      );
                    "
                  >
                    <div>{{ scope.row.flowSysType }}</div>
                  </el-col>
                  <el-col
                    :span="19"
                    style="
                      text-align: center;
                      color: #76cb4e;
                      background: radial-gradient(
                        circle,
                        #f0f9eb,
                        #f0f9eb 50%,
                        transparent 100%
                      );
                    "
                  >
                    <div>{{ scope.row.flowSysId }}</div>
                  </el-col>
                </el-row>
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            small
            class="nodeMenuPagination"
            @current-change="inprocessPageChange"
            layout="prev, pager, next"
            :current-page="inprocess.curPage"
            :page-size="leftPageSize"
            :total="inprocess.total"
            :pager-count="5"
          >
          </el-pagination>
        </el-tab-pane>

        <el-tab-pane label="应用" name="appTab">
          <div
            class="nodeMenuTree"
            :style="{ height: scrollerHeight + 10 + 'px' }"
          >
            <el-tree
              v-if="treeData.length > 0"
              :data="treeData"
              node-key="nodeId"
              class="custom-tree"
              v-loading="loading"
              :props="defaultProps"
              :default-expanded-keys="expandArr"
              :default-checked-keys="checkedArr"
              :highlight-current="true"
              :expand-on-click-node="true"
              ref="organizationTree"
              @node-click="treeNodeClick"
            >
              <div slot-scope="{ node }" class="tree-content">
                <img
                  v-if="node.level == 1"
                  src="@/assets/image/icon-datacenter.png"
                  alt=""
                  class="img-icon"
                />
                <span
                  :class="['tree-text', node.level == 2 ? 'second-text' : '']"
                  >{{ node.label }}</span
                >
              </div>
            </el-tree>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>

    <div
      class="right-content"
      :class="{ allScreen: boxshow === false || treeIsVisible === true }"
    >
      <div
        v-if="!treeIsVisible"
        class="handle-btn"
        :title="boxshow ? '收起' : '展开'"
        :class="{ expand: boxshow === false }"
        @click="expandAndClose"
      ></div>
      <div class="memo-wrap">
        <div class="memo-line-wrap">
          <div class="memo-list">
            生产阶段：
            <span
              class="cstage-item"
              style="border: 1px solid #fdb91a; background-color: #fff2d5"
              >接入</span
            >
            <span
              class="cstage-item"
              style="border: 1px solid #ff5c35; background-color: #ffeeea"
              >处理</span
            >
            <span
              class="cstage-item"
              style="border: 1px solid #c178f9; background-color: #f9f1fe"
              >加工</span
            >
            <span
              class="cstage-item"
              style="border: 1px solid #34c29f; background-color: #eaf9f5"
              >应用系统</span
            >
          </div>
          <div class="memo-list">
            组织分类：
            <div v-for="(item, index) in orgTagList" :key="index">
              <div class="classify-item">
                <span :style="{ background: item.usecolor }"></span>
                <div>{{ item.title }}</div>
              </div>
            </div>
          </div>
        </div>
        <!-- <div class="memo-line-wrap">
            <div class="memo-list" >
              数据流向：
              <el-radio-group  size="small" v-model="directionVal" @change="changeDataTrackFlow">
                <el-radio-button label="LR">数据流向</el-radio-button>
                <el-radio-button label="RL">加工流向</el-radio-button>
              </el-radio-group>
            </div>
          </div> -->
      </div>
      <div class="image-icon">
        <span
          class="el-icon-zoom-out my-icon-class"
          title="缩小"
          style="color: #e2064b"
          @click="changeZoom($event, 'close')"
        ></span>
        <span
          class="el-icon-zoom-in my-icon-class"
          title="放大"
          style="color: #8700ff"
          @click="changeZoom($event, 'open')"
        ></span>
        <img
          src="~@/assets/image/dataBlood/icon1.png"
          title="聚焦"
          @click="focusAll"
        />
        <img
          src="~@/assets/image/dataBlood/icon2.png"
          title="刷新"
          @click="refreshAll"
        />
        <img
          src="~@/assets/image/dataBlood/icon3.png"
          title="轨迹搜索"
          @click="showTravel"
        />
        <img
          src="~@/assets/image/dataBlood/生成图片.png"
          title="生成图片"
          @click="downImage"
        />
        <img
          src="~@/assets/image/dataBlood/nameTransform.png"
          title="中英文转换"
          @click="enChTrans"
        />
      </div>
      <div
        class="initG6Div"
        :style="{
          height: scrollerHeight + 20 + 'px',
          width: boxshow ? 'calc(100% - 5px)' : 'calc(100% - 5px)',
        }"
        @scroll="getScroll"
        ref="containerWrap"
      >
        <div
          id="g6TableContainer"
          v-loading="gridLoading"
          :style="{
            height: scrollerHeight + 'px',
            width: boxshow ? '100%' : '100%',
          }"
        ></div>
      </div>
    </div>
    <div v-show="nodeOptionMenu.visible">
      <ul
        id="nodeOptionMenu"
        class="nodeOptionMenu menu"
        :style="{
          left: nodeOptionMenu.left,
          top: nodeOptionMenu.top,
          width: nodeOptionMenu.width,
          borderRadius: '4px',
          borderColor: nodeOptionMenu.borderColor,
          backgroundColor: '#fff',
        }"
      >
        <li
          v-for="(item, index) in menuItems"
          :key="index"
          v-bind:name="item.name"
          @mouseenter="showSubItem(index)"
          @click="nodeMenuClick(item.name, index)"
          :style="{ borderColor: nodeOptionMenu.borderColor }"
        >
          <el-icon class="rectAngle_menu"><el-icon-setting /></el-icon>
          <a class="contemuA">{{ item.value }}</a>
        </li>
      </ul>
    </div>
    <div v-show="workFlowMenu.visible">
      <ul
        id="workFlowMenu"
        class="menu"
        :style="{
          left: workFlowMenu.left,
          top: workFlowMenu.top,
          width: workFlowMenu.width,
          borderRadius: '4px',
          borderColor: workFlowMenu.borderColor,
          backgroundColor: '#fff',
        }"
      >
        <li :style="{ borderColor: workFlowMenu.borderColor }">
          <el-icon class="rectAngle_menu"><el-icon-setting /></el-icon>
          <a class="contemuA" style="display: inline-block"
            >工作流名称：{{ workFlowMenu.flowName }}</a
          >
        </li>
        <li :style="{ borderColor: workFlowMenu.borderColor }">
          <el-icon class="rectAngle_menu"><el-icon-setting /></el-icon>
          <a class="contemuA" style="display: inline-block"
            >工作流类型：{{ workFlowMenu.flowNodeType }}</a
          >
        </li>
        <li :style="{ borderColor: workFlowMenu.borderColor }">
          <el-icon class="rectAngle_menu"><el-icon-setting /></el-icon>
          <a class="contemuA" style="display: inline-block"
            >工作流空间：{{ workFlowMenu.flowProject }}</a
          >
        </li>
        <li :style="{ borderColor: workFlowMenu.borderColor }">
          <el-icon class="rectAngle_menu"><el-icon-setting /></el-icon>
          <a class="contemuA" style="display: inline-block"
            >加工平台：{{ workFlowMenu.flowSysType }}</a
          >
        </li>
        <li :style="{ borderColor: workFlowMenu.borderColor }">
          <el-icon class="rectAngle_menu"><el-icon-setting /></el-icon>
          <a class="contemuA" style="display: inline-block"
            >平台名称：{{ workFlowMenu.flowSysId }}</a
          >
        </li>
      </ul>
    </div>
    <div class="travel-box" :class="{ isShow: travelSearchVisible == true }">
      <div class="title mb-m">
        <span>轨迹搜索</span>
        <span
          class="el-icon-close"
          title="关闭"
          @click="closeTravelSearchDialog"
        ></span>
      </div>
      <div style="padding: 0 15px">
        <span>来源表：</span>
        <el-select
          v-model="sourceNode.nodeId"
          popper-class="travel-pop"
          @change="originTableChanged"
          style="width: 280px; font-size: 13px"
          size="small"
          class="travel-select"
          filterable
          clearable
          placeholder="请选择来源表："
        >
          <el-option
            v-for="(item, index) in relationOrgData.nodeNameList"
            :title="item.nodeName"
            :key="index"
            :label="item.nodeName"
            :value="item.nodeId"
          >
          </el-option>
        </el-select>
      </div>
      <div style="margin: 8px 0 0 0; padding: 0 15px">
        <span>目标表：</span>
        <el-select
          v-model="targetNode.nodeId"
          popper-class="travel-pop"
          @change="targetTableChanged"
          size="small"
          style="width: 280px; font-size: 13px"
          filterable
          clearable
          placeholder="请选择目标表"
        >
          <el-option
            v-for="(item, index) in relationOrgData.nodeNameList"
            :title="item.nodeName"
            :key="index"
            :label="item.nodeName"
            :value="item.nodeId"
          >
          </el-option>
        </el-select>
      </div>
      <div class="travel-btn">
        <el-button
          class="footer-btn-submit"
          type="primary"
          size="mini"
          @click="comfireTravelSearch"
          >搜 索
        </el-button>
        <el-button
          class="footer-btn"
          size="mini"
          @click="cancelTravelSearchDialog"
          >清 空</el-button
        >
      </div>
    </div>
  </div>
</template>

<script>
import { Setting as ElIconSetting } from '@element-plus/icons'
import G6 from '@antv/g6'
import {
  getAccessNode,
  getProcessNode,
  getInProcessNode,
  getAppNode,
  getNodeRelation,
  getSectionNodeRelation,
} from '@/api/dataBloodline'
import { ElMessage as Message } from 'element-plus'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import SearchInput from '@/components/SearchInp'
import ImpactAnalysis from './ImpactAnalysis/index'
import lingXing from '@/assets/image/dataBlood/lingxing.png'
import { createDom } from '@antv/dom-util'
import { Canvas as GCanvas } from '@antv/g-canvas'
import { Canvas as GSVGCanvas } from '@antv/g-svg'
import { clone, deepMix, each, isString, isNumber } from '@antv/util'
import { transform as transformExt } from '@antv/matrix-util'
import { isNotBlank } from '@/utils/dqcUtil'
import isEqual from 'lodash/isEqual'

export default {
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    SearchInput,
    ImpactAnalysis,
    ElIconSetting,
  },
  name: 'dataBloodline',
  mounted() {
    this.initG6()
    this.initData()
    this.initEvent()

    // 另一套逻辑，  资产，生命周期跳转  回填表名查询显示加工列表   别的跳转和直接打开 都是 默认应用
  },
  activated() {
    if (this.$route.query && this.$route.query.tableNameEn) {
      this.inputSearchVal = this.$route.query.tableNameEn
      this.activeTab = 'oprateTab'
      this.$route.query.tableNameEn = null
      //更新页面
      this.clearData()
      this.clearAllStats()
      this.initData()
      this.initCanvasSize()
      this.queryInputContent()
    } else {
      if (this.activeTab === 'appTab' && this.treeData.length == 0) {
        this.queryInputContent()
      }
    }
  },
  deactivated() {},
  data() {
    return {
      activeTab: 'appTab',
      leftPageSize: 30,
      access: {
        dataList: [],
        pages: 1,
        curPage: 1,
        total: 0,
      },
      process: {
        dataList: [],
        pages: 1,
        curPage: 1,
        total: 0,
      },
      inprocess: {
        dataList: [],
        pages: 1,
        curPage: 1,
        total: 0,
      },
      dataBaseType: 'odps',
      isIndeterminate: true,
      bloodSelect: {
        dataBloodLinkType: 'app',
        dataBloodSelect: [
          { id: 'access', name: '数据接入' },
          { id: 'process', name: '数据处理' },
          { id: 'inprocess', name: '数据加工' },
          { id: 'app', name: '应用血缘' },
        ],
      },
      queryId: '',
      pageId: '',
      inputTable: '',
      tagClickList: [],
      lingXing: lingXing,
      selectedNode: null,
      menuItems: [],
      loading: false,
      gridLoading: false,
      graphLoading: false,
      treeData: [],
      treeHeight: '',
      expandArr: [1], //展开
      checkedArr: [], //选择
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      scrollDict: {
        scrollTop: 0,
        scrollX: 0,
      },
      inputSearchVal: '',
      nodeOptionMenu: {
        visible: false,
        left: '0px',
        top: '0px',
        width: '0px',
        borderColor: '#34f3f3',
      },
      workFlowMenu: {
        visible: false,
        left: '0px',
        top: '0px',
        width: '0px',
        borderColor: '#34f3f3',
        flowId: '',
        flowName: '',
        flowType: '',
        flowNodeType: '',
        flowNodeId: '',
        flowNodeName: '',
        flowProject: '',
        flowSysId: '',
        flowSysType: '',
      },
      ERROR_COLOR: '#F5222D',
      SIMPLE_TREE_NODE: 'simple-tree-node',
      TREE_NODE: 'tree-node',
      graph: null,
      // relationData: { nodes: [], edges: [], nodeNameList: []},
      // 点击＋号之后显示隐藏节点的存储数据信息
      addNodeShowDict: {
        needShowNodeIdList: [],
        needShowEdgeList: [],
      },
      // 存储中心点的相关信息
      mainNode: {
        id: '',
      },
      impactTableName: '', // 影响分析传递的表名
      impactTableNameCh: '',
      travelSearchVisible: false,
      sourceNode: {
        nodeId: '',
        nodeName: '',
      },
      targetNode: {
        nodeId: '',
        nodeName: '',
      },
      allTableNameEnOptions: [],
      treeIsVisible: false,
      searchType: 'like',
      orgTagList: [
        {
          title: '原始库',
          usecolor: '#fd3e3e',
        },
        {
          title: '业务库',
          usecolor: '#fb6c0b',
        },
        {
          title: '资源库',
          usecolor: '#0085fb',
        },
        {
          title: '主题库',
          usecolor: '#ac05e2',
        },
        {
          title: '其他',
          usecolor: '#00ca0a',
        },
      ],
      organizationType: '全部',
      classifyList: [],
      directionVal: 'LR',
      relationOrgData: { nodes: [], edges: [], nodeNameList: [] },
      currentIndex: null,
      boxshow: true,
      lockingList: [],
      queryNode: {},
      focusMainId: '',
      lockFocusId: '',
      activeOpeneds: ['0'],
      activeIndex: null,
      focusTreeNode: {},
      platFormType: window.platFormType,
      diamondIsShow: true,
      circleFocusItem: '',
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 175
    },
    tableHeight: function () {
      return window.innerHeight - 200
    },
    pageWidth: function () {
      if (this.treeIsVisible) {
        return window.innerWidth + 270
      } else {
        return window.innerWidth - 10
      }
    },
    routeQuery() {
      return this.$route.query
    },
  },
  methods: {
    initData() {
      this.graph.clear()
      let data = this.$deepcopy(this.relationOrgData)
      this.graph.read(data)
      this.graph.fitView(20)
      this.graph.zoomTo(0.84)
    },
    leftTabClick(tab, event) {
      var tabName = tab.name
      let queryParams = {
        content: this.inputSearchVal,
        searchType: this.searchType,
        pageNum: 1,
        pageSize: this.leftPageSize,
      }
      if (tabName === 'accessTab') {
        this._getAccessNode(queryParams)
      } else if (tabName === 'processTab') {
        this._getProcessNode(queryParams)
      } else if (tabName === 'oprateTab') {
        this._getInProcessNode(queryParams)
      } else if (tabName === 'appTab') {
        this._getAppNode(queryParams)
      }
    },
    queryInputContent() {
      this.accessCurPage = 1
      let params = {
        content: this.inputSearchVal,
        searchType: this.searchType,
        pageNum: 1,
        pageSize: this.leftPageSize,
      }
      if (this.activeTab === 'accessTab') {
        this._getAccessNode(params)
      } else if (this.activeTab === 'processTab') {
        this._getProcessNode(params)
      } else if (this.activeTab === 'oprateTab') {
        this._getInProcessNode(params)
      } else if (this.activeTab === 'appTab') {
        this._getAppNode(params)
      }
    },
    accessPageChange(num) {
      let queryParams = {
        content: this.inputSearchVal,
        searchType: this.searchType,
        pageNum: num,
        pageSize: this.leftPageSize,
      }
      this._getAccessNode(queryParams)
    },
    _getAccessNode(params) {
      return new Promise((resolve, reject) => {
        getAccessNode(params)
          .then((response) => {
            resolve(response)
            if (response.status === 1) {
              this.access.dataList = response.data.records
              this.access.total = response.data.total
            } else {
              this.access.dataList = []
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    processPageChange(num) {
      let queryParams = {
        content: this.inputSearchVal,
        searchType: this.searchType,
        pageNum: num,
        pageSize: this.leftPageSize,
      }
      this._getProcessNode(queryParams)
    },
    _getProcessNode(params) {
      return new Promise((resolve, reject) => {
        getProcessNode(params)
          .then((response) => {
            resolve(response)
            if (response.status === 1) {
              this.process.dataList = response.data.records
              this.process.total = response.data.total
            } else {
              this.process.dataList = []
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    inprocessPageChange(num) {
      let queryParams = {
        content: this.inputSearchVal,
        searchType: this.searchType,
        pageNum: num,
        pageSize: this.leftPageSize,
      }
      this._getInProcessNode(queryParams)
    },
    _getInProcessNode(params) {
      return new Promise((resolve, reject) => {
        getInProcessNode(params)
          .then((response) => {
            resolve(response)
            if (response.status === 1) {
              this.inprocess.dataList = response.data.records
              this.inprocess.total = response.data.total
            } else {
              this.inprocess.dataList = []
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    _getAppNode(params) {
      this.treeData = []
      return new Promise((resolve, reject) => {
        getAppNode(params)
          .then((response) => {
            resolve(response)
            if (response.status === 1) {
              this.treeData = response.data
            } else {
              this.treeData = []
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    focusHandle(id) {
      let item = this.graph.findById(id)
      if (item === undefined) {
        return
      }
      let oldWidth = ''
      let oldHeight = ''
      if (this.boxshow) {
        oldWidth = this.pageWidth - 300
        oldHeight = this.scrollerHeight - 20
      } else {
        oldWidth = window.innerWidth - 30
        oldHeight = this.scrollerHeight - 10
      }
      this.graph.changeSize(oldWidth, oldHeight)
      document.getElementsByClassName('g6-grid')[0].style.width =
        oldWidth + 'px'
      document.getElementsByClassName('g6-grid')[0].style.height =
        oldHeight + 'px'
      this.graph.focusItem(id)
      const height = this.graph.get('group').getBBox().height
      const width = this.graph.get('group').getBBox().width
      let newWidth = oldWidth > width ? oldWidth : width
      let newHeight = oldHeight > height ? oldHeight : height
      newWidth = newWidth > 2500 ? 2500 : newWidth
      newHeight = newHeight > 3500 ? 3500 : newHeight

      // 不是整数会出现模糊的情况
      newWidth = parseInt(newWidth)
      newHeight = parseInt(newHeight)
      this.graph.changeSize(newWidth, newHeight)
      document.getElementsByClassName('g6-grid')[0].style.width =
        newWidth + 'px'
      document.getElementsByClassName('g6-grid')[0].style.height =
        newHeight + 'px'
      this.$nextTick(() => {
        if (this.$refs.containerWrap.scrollTop != undefined) {
          this.$refs.containerWrap.scrollTop = 0
        }
        if (this.$refs.containerWrap.scrollLeft != undefined) {
          this.$refs.containerWrap.scrollLeft = 0
        }
      })
    },
    focusAll() {
      let nodeId = this.queryNode.nodeId
      if (nodeId != undefined) {
        let graphData = this.graph.save()
        let flag = this.checkMainNodesIsExist(nodeId, graphData.nodes)
        if (flag) {
          this.focusHandle(nodeId)
        }
      } else {
        this.$message.warning('请选择查询节点')
      }
    },
    checkMainNodesIsExist(nodeId, nodeArray) {
      let flag = false
      let i = 0
      for (i = 0; i < nodeArray.length; i++) {
        const data = nodeArray[i]
        if (nodeId === data.id) {
          flag = true
          break
        }
      }
      return flag
    },
    refreshAll() {
      this.directionVal = 'LR'
      if (this.queryNode.nodeId === undefined) {
        return
      }
      let params = {
        nodeId: this.queryNode.nodeId,
        druction: 'all',
      }
      this._getNodeRelation(params)
    },
    showTravel() {
      this.travelSearchVisible = true
    },
    enChTrans() {
      this.graph.find('node', (node) => {
        if (isNotBlank(node._cfg.model.nodeNameEn)) {
          let nodeName = node._cfg.model.nodeName
          node._cfg.model.nodeName = node._cfg.model.nodeNameEn
          node._cfg.model.nodeNameEn = nodeName
        }
      })
      this.graph.render()
      this.graph.fitView()
      this.graph.zoomTo(0.84)
    },
    downImage() {
      // 如果里面存在 dark: true  状态的节点 则需要将其隐藏掉
      const hideItemList = []
      this.graph.find('node', (node) => {
        if (node.hasState('dark')) {
          hideItemList.push(node)
          this.graph.hideItem(node)
        }
      })
      this.downloadFullImage('血缘图片', 'image/png', {
        backgroundColor: '#fff',
        padding: 100,
      })
      hideItemList.forEach((d) => {
        this.graph.showItem(d)
      })
    },
    downloadFullImage(name, type, imageConfig) {
      const bbox = this.graph.get('group').getCanvasBBox()
      const height = bbox.height
      const width = bbox.width
      const renderer = this.graph.get('renderer')
      const vContainerDOM = createDom('<id="virtual-image"></div>')
      const watermarker = document.querySelector('.g6-graph-watermarker')

      const backgroundColor = imageConfig
        ? imageConfig.backgroundColor
        : undefined
      let padding = imageConfig ? imageConfig.padding : undefined
      if (!padding) padding = [0, 0, 0, 0]
      else if (isNumber(padding)) padding = [padding, padding, padding, padding]

      let vHeight = height + padding[0] + padding[2]
      let vWidth = width + padding[1] + padding[3]
      if (watermarker) {
        const { width: wmWidth, height: wmHeight } =
          this.get('graphWaterMarker').cfg || {}
        vHeight = Math.ceil(vHeight / wmHeight) * wmHeight
        vWidth = Math.ceil(vWidth / wmWidth) * wmWidth
      }
      const canvasOptions = {
        container: vContainerDOM,
        height: vHeight,
        width: vWidth,
      }
      const vCanvas =
        renderer === 'svg'
          ? new GSVGCanvas(canvasOptions)
          : new GCanvas(canvasOptions)

      const group = this.graph.get('group')
      const vGroup = group.clone()

      let matrix = clone(vGroup.getMatrix())
      if (!matrix) matrix = [1, 0, 0, 0, 1, 0, 0, 0, 1]
      const centerX = (bbox.maxX + bbox.minX) / 2
      const centerY = (bbox.maxY + bbox.minY) / 2
      matrix = transformExt(matrix, [
        ['t', -centerX, -centerY],
        ['t', width / 2 + padding[3], height / 2 + padding[0]],
      ])

      vGroup.resetMatrix()
      vGroup.setMatrix(matrix)
      vCanvas.add(vGroup)

      const vCanvasEl = vCanvas.get('el')

      if (!type) type = 'image/png'
      this.asyncToDataUrl(
        type,
        backgroundColor,
        (dataURL) => {
          const link = document.createElement('a')
          const fileName =
            (name || 'graph') +
            (renderer === 'svg' ? '.svg' : `.${type.split('/')[1]}`)
          this.dataURLToImage(dataURL, renderer, link, fileName)
          const e = document.createEvent('MouseEvents')
          e.initEvent('click', false, false)
          link.dispatchEvent(e)
        },
        vWidth,
        vHeight,
        vCanvasEl
      )
    },
    asyncToDataUrl(
      type,
      backgroundColor,
      callback,
      widths,
      heights,
      vCanvasEl
    ) {
      const watermarker = document.querySelector('.g6-graph-watermarker')
      const canvas = this.graph.get('canvas')
      const renderer = canvas.getRenderer()
      const canvasDom = vCanvasEl || canvas.get('el')

      let dataURL = ''
      if (!type) type = 'image/png'

      setTimeout(async () => {
        if (renderer === 'svg') {
          const cloneNode = canvasDom.cloneNode(true)
          const svgDocType = document.implementation.createDocumentType(
            'svg',
            '-//W3C//DTD SVG 1.1//EN',
            'http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd'
          )
          const svgDoc = document.implementation.createDocument(
            'http://www.w3.org/2000/svg',
            'svg',
            svgDocType
          )
          svgDoc.replaceChild(cloneNode, svgDoc.documentElement)
          const svgData = new XMLSerializer().serializeToString(svgDoc)
          dataURL = `data:image/svg+xml;charset=utf8,${encodeURIComponent(
            svgData
          )}`
        } else {
          let imageData
          const context = canvasDom.getContext('2d')
          const width = widths || this.graph.get('width')
          const height = heights || this.graph.get('height')
          let compositeOperation
          if (watermarker)
            await this.downloadImageWatermark(
              watermarker,
              context,
              width,
              height
            )
          if (backgroundColor) {
            const pixelRatio =
              typeof window !== 'undefined' ? window.devicePixelRatio : 1
            imageData = context.getImageData(
              0,
              0,
              width * pixelRatio,
              height * pixelRatio
            )
            compositeOperation = context.globalCompositeOperation
            context.globalCompositeOperation = 'destination-over'
            context.fillStyle = backgroundColor
            context.fillRect(0, 0, width, height)
          }
          dataURL = canvasDom.toDataURL(type)
          if (backgroundColor) {
            context.clearRect(0, 0, width, height)
            context.putImageData(imageData, 0, 0)
            context.globalCompositeOperation = compositeOperation
          }
        }
        if (callback) callback(dataURL)
      }, 16)
    },
    dataURLToImage(dataURL, renderer, link, fileName) {
      if (typeof window !== 'undefined') {
        if (window.Blob && window.URL && renderer !== 'svg') {
          const arr = dataURL.split(',')
          let mime = ''
          if (arr && arr.length > 0) {
            const match = arr[0].match(/:(.*?);/)
            if (match && match.length >= 2) mime = match[1]
          }
          const bstr = atob(arr[1])
          let n = bstr.length
          const u8arr = new Uint8Array(n)
          while (n--) {
            u8arr[n] = bstr.charCodeAt(n)
          }
          const blobObj = new Blob([u8arr], { type: mime })
          if (window.navigator.msSaveBlob) {
            window.navigator.msSaveBlob(blobObj, fileName)
          } else {
            link.addEventListener('click', () => {
              link.download = fileName
              link.href = window.URL.createObjectURL(blobObj)
            })
          }
        } else {
          link.addEventListener('click', () => {
            link.download = fileName
            link.href = dataURL
          })
        }
      }
    },
    expandAndClose(arrow) {
      if (
        document.getElementsByClassName('g6-node-tooltip')[0] &&
        document.getElementsByClassName('g6-node-tooltip')[0].style
          .visibility == 'visible'
      ) {
        document.getElementsByClassName('g6-node-tooltip')[0].style.visibility =
          'hidden'
      }
      this.boxshow = !this.boxshow
      this.nodeOptionMenu.visible = false
      this.workFlowMenu.visible = false
      this.currentIndex = null
      let oldWidth = ''
      let oldHeight = ''

      if (this.boxshow) {
        oldWidth = this.pageWidth - 400
        oldHeight = this.scrollerHeight - 20
      } else {
        oldWidth = window.innerWidth - 30
        oldHeight = this.scrollerHeight - 14
      }
      this.expandAndCloseChangeSize(oldWidth, oldHeight)
    },
    // 折叠展开改变大小
    expandAndCloseChangeSize(oldWidth, oldHeight) {
      const height = this.graph.get('group').getBBox().height
      const width = this.graph.get('group').getBBox().width
      let newWidth = oldWidth > width ? oldWidth : width
      let newHeight = oldHeight > height ? oldHeight : height
      newWidth = newWidth > 2500 ? 2500 : newWidth
      newHeight = newHeight > 3500 ? 3500 : newHeight
      newWidth = parseInt(newWidth)
      newHeight = parseInt(newHeight)
      this.graph.changeSize(newWidth, newHeight)
      document.getElementsByClassName('g6-grid')[0].style.width =
        newWidth + 'px'
      document.getElementsByClassName('g6-grid')[0].style.height =
        newHeight + 'px'
    },
    showSubItem(index) {
      this.currentIndex = index
    },
    getNeedHighLightNodeList(
      needHighLightNodeList,
      needHighLightEdgeList,
      node
    ) {
      let nodeAllEdges = node.getOutEdges()
      if (nodeAllEdges.length > 0) {
        nodeAllEdges.forEach((e) => {
          let currentNode = e.getTarget()
          if (needHighLightNodeList.indexOf(currentNode) === -1) {
            needHighLightEdgeList.push(e)
            needHighLightNodeList.push(currentNode)
            // 继续查找
            this.getNeedHighLightNodeList(
              needHighLightNodeList,
              needHighLightEdgeList,
              currentNode
            )
          }
        })
      }
    },
    getSourceNeedHighLightNodeList(
      needHighLightNodeList,
      needHighLightEdgeList,
      node
    ) {
      let nodeAllEdges = node.getInEdges()
      if (nodeAllEdges.length > 0) {
        nodeAllEdges.forEach((e) => {
          let currentNode = e.getSource()
          if (needHighLightNodeList.indexOf(currentNode) === -1) {
            needHighLightEdgeList.push(e)
            needHighLightNodeList.push(currentNode)
            // 继续查找
            this.getSourceNeedHighLightNodeList(
              needHighLightNodeList,
              needHighLightEdgeList,
              currentNode
            )
          }
        })
      }
    },
    originTableChanged(val) {
      this.sourceNode.nodeId = val
      if (val != '') {
        this.graph.focusItem(val, true, { duration: 700 })
      }
    },
    targetTableChanged(val) {
      this.targetNode.nodeId = val
      if (val != '') {
        this.graph.focusItem(val, true, { duration: 700 })
      }
    },
    comfireTravelSearch() {
      if (
        this.sourceNode === undefined ||
        this.targetNode === undefined ||
        this.sourceNode.nodeId === undefined ||
        this.targetNode.nodeId === undefined ||
        this.sourceNode.nodeId === '' ||
        this.targetNode.nodeId === ''
      ) {
        return
      }
      var _this = this
      _this.graph.getNodes().forEach(function (node) {
        _this.graph.clearItemStates(node)
        _this.graph.setItemState(node, 'dark', true)
      })
      _this.graph.getEdges().forEach(function (edge) {
        _this.graph.clearItemStates(edge)
        _this.graph.setItemState(edge, 'dark', true)
      })
      _this.graph.setAutoPaint(false)
      if (this.sourceNode.nodeName !== '' && this.targetNode.nodeName == '') {
        let needHighLightNodeList = []
        let needHighLightEdgeList = []
        let originNode = _this.graph.findById(this.sourceNode.nodeId)
        if (!originNode) {
          return
        }
        needHighLightNodeList.push(originNode)
        let nodeAllEdges = originNode.getOutEdges()
        if (nodeAllEdges.length > 0) {
          nodeAllEdges.forEach((element) => {
            let currentNode = element.getTarget()
            needHighLightEdgeList.push(element)
            needHighLightNodeList.push(currentNode)
            _this.getNeedHighLightNodeList(
              needHighLightNodeList,
              needHighLightEdgeList,
              currentNode
            )
          })
        }
        needHighLightNodeList.forEach((element) => {
          _this.graph.setItemState(element, 'dark', false)
          _this.graph.setItemState(element, 'highlight', true)
        })
        needHighLightEdgeList.forEach((element) => {
          _this.graph.setItemState(element, 'dark', false)
          _this.graph.setItemState(element, 'highlight', true)
        })
      } else if (
        this.sourceNode.nodeName == '' &&
        this.targetNode.nodeName !== ''
      ) {
        var needHighLightNodeList = []
        var needHighLightEdgeList = []
        var targetNode = _this.graph.findById(this.targetNode.nodeId)
        if (!targetNode) {
          return
        }
        needHighLightNodeList.push(targetNode)
        let nodeAllEdges = targetNode.getInEdges()
        if (nodeAllEdges.length > 0) {
          nodeAllEdges.forEach((element) => {
            let currentNode = element.getSource()
            needHighLightEdgeList.push(element)
            needHighLightNodeList.push(currentNode)
            _this.getSourceNeedHighLightNodeList(
              needHighLightNodeList,
              needHighLightEdgeList,
              currentNode
            )
          })
        }
        needHighLightNodeList.forEach((element) => {
          _this.graph.setItemState(element, 'dark', false)
          _this.graph.setItemState(element, 'highlight', true)
        })
        needHighLightEdgeList.forEach((element) => {
          _this.graph.setItemState(element, 'dark', false)
          _this.graph.setItemState(element, 'highlight', true)
        })
      } else if (
        this.sourceNode.nodeName !== '' &&
        this.targetNode.nodeName !== ''
      ) {
        var allPathId = []
        var isExchangeFlag = false
        allPathId = this.findAllPath(
          this.sourceNode.nodeId,
          this.targetNode.nodeId
        )
        if (allPathId && allPathId.length < 1) {
          isExchangeFlag = true
          allPathId = this.findAllPath(
            this.targetNode.nodeId,
            this.sourceNode.nodeId
          )
        }
        if (allPathId) {
          allPathId.forEach((element) => {
            element.forEach((e) => {
              _this.graph.setItemState(_this.graph.findById(e), 'dark', false)
              _this.graph.setItemState(
                _this.graph.findById(e),
                'highlight',
                true
              )
            })
          })
        }
        if (this.sourceNode.nodeId !== this.targetNode.nodeId) {
          // 将边至高亮
          if (!allPathId) {
            return
          }
          if (!isExchangeFlag) {
            allPathId.forEach((element) => {
              element.forEach((e) => {
                var outEdges = []
                outEdges = _this.graph.findById(e).getOutEdges()
                outEdges.forEach((item) => {
                  var id = item.getTarget().get('id')
                  if (element.includes(id)) {
                    _this.graph.setItemState(item, 'dark', false)
                    _this.graph.setItemState(item, 'highlight', true)
                  }
                })
              })
            })
          } else {
            allPathId.forEach((element) => {
              element.forEach((e) => {
                var outEdges = []
                outEdges = _this.graph.findById(e).getInEdges()
                outEdges.forEach((item) => {
                  var id = item.getSource().get('id')
                  if (element.includes(id)) {
                    _this.graph.setItemState(item, 'dark', false)
                    _this.graph.setItemState(item, 'highlight', true)
                  }
                })
              })
            })
          }
        }
      }
      this.graph.paint()
      this.graph.setAutoPaint(true)
    },
    findAllPath(start, end) {
      let startNode = this.graph.findById(start)
      let endNode = this.graph.findById(end)
      if (!startNode || !endNode) {
        return
      }
      if (startNode === endNode) {
        return [[start]]
      }
      const visited = [startNode]
      const isVisited = { [start]: true }
      const stack = []
      const allPaths = []
      let outPutNodes = this.getOutputNodeId(startNode)
      stack.push(outPutNodes)
      while (visited.length > 0 && stack.length > 0) {
        const children = stack[stack.length - 1]
        if (children.length) {
          const child = children.shift()
          if (child) {
            visited.push(child)
            isVisited[child.get('id')] = true
            outPutNodes = this.getOutputNodeId(child)
            stack.push(
              outPutNodes.filter(
                (outPutNode) => !isVisited[outPutNode.get('id')]
              )
            )
          }
        } else {
          const node = visited.pop()
          isVisited[node.get('id')] = false
          stack.pop()
          continue
        }
        if (visited[visited.length - 1] === endNode) {
          const path = visited.map((node) => node.get('id'))
          allPaths.push(path)
          const node = visited.pop()
          isVisited[node.get('id')] = false
          stack.pop()
        }
      }
      return allPaths
    },
    // 获取指定节点的 输出节点信息
    getOutputNodeId(startNode) {
      const outPutNodes = []
      const outEdgeList = startNode.getOutEdges()
      if (outEdgeList.length > 0) {
        outEdgeList.forEach((edge) => {
          const targetNodeId = edge.getModel().target
          const node = this.graph.findById(targetNodeId)
          outPutNodes.push(node)
        })
      }
      return outPutNodes
    },
    clearAllStats() {
      let _this = this
      _this.graph.setAutoPaint(false)
      _this.graph.getNodes().forEach(function (node) {
        _this.graph.clearItemStates(node, 'dark')
      })
      _this.graph.getEdges().forEach(function (edge) {
        _this.graph.clearItemStates(edge, 'dark')
        _this.graph.clearItemStates(edge, 'highlight')
      })
      _this.graph.paint()
      _this.graph.setAutoPaint(true)
    },
    cancelTravelSearchDialog() {
      this.targetNode = {}
      this.sourceNode = {}
      this.clearAllStats()
    },
    closeTravelSearchDialog() {
      this.travelSearchVisible = false
      this.cancelTravelSearchDialog()
    },
    // 右键菜单栏里面单个li的点击事件
    nodeMenuClick(data, index) {
      if (this.selectedNode === null) {
        return
      }
      // 点击之后隐藏右键菜单栏
      this.nodeOptionMenu.visible = false
      this.currentIndex = null
      // 获取节点的点击数据
      let selected = this.selectedNode
      // console.info("跳转数据字段节点,nodeId:" + selected.id);
      // 节点的类型
      let nodeType = selected.dataType
      // let dataGovernaceWeb = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB;
      // 当右键菜单栏点击之后跳转对应的页面
      switch (data) {
        case 'fieldRelation':
          // 字段血缘
          try {
            this.$router.push({
              name: 'columnBlood',
              query: {
                nodeId: selected.id,
              },
            })
          } catch (e) {
            console.log(e)
            this.sendMessage('解析数据报错，跳转失败' + e, 'error')
          }
          break
        case 'impactAnalysis':
          try {
            this.$router.push({
              name: 'impactAnalysis',
              query: {
                nodeId: selected.id,
              },
            })
          } catch (e) {
            console.log(e)
            this.sendMessage('跳转影响分析节点失败：' + e, 'error')
          }
          break
        case 'assetInformation':
          // 资产信息
          try {
            this.$router.push({
              name: 'organizationDetail',
              query: {
                tableNameEn: selected.tableEn,
                tableId: selected.protocalCode,
                tableProject: selected.project,
                tableType: '',
              },
            })
          } catch (e) {
            console.error(e)
            this.sendMessage('解析数据报错，跳转失败' + e, 'error')
          }
          break
      }
      this.selectedNode = null
    },
    changeDataTrackFlow() {
      this.graph.updateLayout({
        rankdir: this.directionVal,
      })
      this.changeCanvas()
    },
    // 排序
    sortHandle(list, key, order) {
      list.sort(function (a, b) {
        if (order === 'asc') {
          return a[key] ? a[key].localeCompare(b[key]) : b[key] ? -1 : 0
        } else if (order === 'desc') {
          return b[key] ? b[key].localeCompare(a[key]) : a[key] ? -1 : 0
        } else {
          return 0
        }
      })
    },
    rowNodeClick(row, event, column) {
      let params = {
        nodeId: row.nodeId,
        druction: 'all',
      }

      this._getNodeRelation(params)
    },
    treeNodeClick(data, node, type) {
      let params = {
        nodeId: data.nodeId,
        druction: 'all',
      }

      this._getNodeRelation(params)
    },
    _getNodeRelation(params) {
      try {
        if (this.gridLoading === true) {
          return
        }
        this.gridLoading = true
        this.queryNode = params
        this.nodeOptionMenu.visible = false
        this.currentIndex = null
        this.diamondIsShow = true
        // 初始化画布
        this.initCanvasSize()
        // 点击左侧列表中的一行数据 查询出具体的节点信息
        return new Promise((resolve, reject) => {
          getSectionNodeRelation(params)
            .then((response) => {
              this.clearData()
              let relationData = response.data
              if (
                relationData &&
                relationData.nodes.length < 1 &&
                relationData.edges.length < 1
              ) {
                this.sendMessage('此表无血缘关系', 'info')
              }
              // 深拷贝
              this.relationOrgData = this.$deepcopy(relationData)
              this.initData()
              this.focusHandle(this.queryNode.nodeId)
            })
            .catch((error) => {
              this.initData()
              this.clearData()
              reject(error)
            })
        })
      } catch (error) {
        console.error('查血缘失败:', e)
      } finally {
        this.gridLoading = false
      }
    },
    async _getSectionNodeRelation(params) {
      try {
        if (this.gridLoading === true) {
          return
        }
        this.gridLoading = true
        // 点击左侧列表中的一行数据 查询出具体的节点信息
        let response = await getSectionNodeRelation(params)
        return response.data
      } catch (error) {
        console.error('查血缘失败:', e)
      } finally {
        this.gridLoading = false
      }
    },
    initEvent() {
      this.graph.on('canvas:mousedown', (evt) => {
        if (this.checkCtrlKey(evt, 0)) {
          return
        }
        this.initNodeState()
        evt.preventDefault()
        evt.stopPropagation()
      })
      // this.graph.on("node:click", (evt) => {
      // console.info("node click quit", evt)
      // this.nodeClickEvent(evt);
      // });
      this.graph.on('canvas:click', (evt) => {
        if (this.checkCtrlKey(evt, 0)) {
          return
        }
        this.initNodeState()
      })
    },
    initNodeState() {
      this.nodeOptionMenu.visible = false
      this.workFlowMenu.visible = false
    },
    // 改变图的大小
    changeCanvas() {
      // 目前发现宽度改变不了 所以只改变高度
      // 改变之后左侧tree也要改变
      //  因为 页面的高度发生了变化 就不再能用视口中间这个方法 ，定位到点击的位置
      //
      let oldWidth = ''
      let oldHeight = ''
      if (this.boxshow) {
        oldWidth = this.pageWidth - 300
        oldHeight = this.scrollerHeight - 20
      } else {
        oldWidth = window.innerWidth - 30
        oldHeight = this.scrollerHeight - 10
      }
      const height = this.graph.get('group').getBBox().height
      const width = this.graph.get('group').getBBox().width
      let newWidth = oldWidth > width ? oldWidth : width
      let newHeight = oldHeight > height ? oldHeight : height
      newWidth = newWidth > 2500 ? 2500 : newWidth
      newHeight = newHeight > 3500 ? 3500 : newHeight
      // 不是整数会出现模糊的情况
      newWidth = parseInt(newWidth)
      newHeight = parseInt(newHeight)
      this.graph.changeSize(newWidth, newHeight)
      document.getElementsByClassName('g6-grid')[0].style.width =
        newWidth + 'px'
      document.getElementsByClassName('g6-grid')[0].style.height =
        newHeight + 'px'
      this.graph.refresh()
      // this.graph.changeData();
    },
    // 重新点击搜索之后，重画 canvas
    initCanvasSize() {
      this.graph.clear()
      let oldWidth = ''
      let oldHeight = ''
      if (this.boxshow) {
        oldWidth = this.pageWidth - 300
        oldHeight = this.scrollerHeight - 20
      } else {
        oldWidth = window.innerWidth - 30
        oldHeight = this.scrollerHeight - 10
      }
      this.graph.changeSize(oldWidth, oldHeight)
      document.getElementsByClassName('g6-grid')[0].style.width =
        oldWidth + 'px'
      document.getElementsByClassName('g6-grid')[0].style.height =
        oldHeight + 'px'
      this.graph.changeData()
    },
    changeZoom(e, type) {
      if (
        document.getElementsByClassName('g6-node-tooltip')[0] &&
        document.getElementsByClassName('g6-node-tooltip')[0].style
          .visibility == 'visible'
      ) {
        document.getElementsByClassName('g6-node-tooltip')[0].style.visibility =
          'hidden'
      }
      let DELTA = 0.05
      let graph = this.graph
      let thisI = graph.get('modeController').currentBehaves[2]
      if (!thisI.shouldUpdate.call(thisI, e)) {
        return
      }
      e.preventDefault()
      const canvas = graph.get('canvas')
      const point = canvas.getPointByClient(e.clientX, e.clientY)
      const sensitivity = thisI.get('sensitivity')
      let ratio = graph.getZoom() // 兼容IE、Firefox及Chrome
      if (type == 'close') {
        ratio = 1 - DELTA * sensitivity
      } else {
        ratio = 1 + DELTA * sensitivity
      }
      const zoom = ratio * graph.getZoom()
      if (zoom > thisI.get('maxZoom') || zoom < thisI.get('minZoom')) {
        return
      }
      const enableOptimize = thisI.get('enableOptimize')
      if (enableOptimize) {
        const optimizeZoom = thisI.get('optimizeZoom')
        const currentZoom = graph.getZoom()
        if (currentZoom < optimizeZoom) {
          const nodes = graph.getNodes()
          const edges = graph.getEdges()
          nodes.map(function (node) {
            if (!node.destroyed) {
              var children = node.getContainer().get('children')
              children.map(function (shape) {
                if (!shape.destoryed && !shape.get('isKeyShape')) {
                  shape.hide()
                }
              })
            }
          })
          edges.map(function (edge) {
            const children = edge.getContainer().get('children')
            children.map(function (shape) {
              if (!shape.get('isKeyShape')) {
                shape.hide()
              }
            })
          })
        } else {
          const nodes = graph.getNodes()
          var edges = graph.getEdges()
          nodes.map(function (node) {
            var children = node.getContainer().get('children')
            children.map(function (shape) {
              if (!shape.get('visible')) {
                shape.show()
              }
            })
          })
          edges.map(function (edge) {
            const children = edge.getContainer().get('children')
            children.map(function (shape) {
              if (!shape.get('visible')) {
                shape.show()
              }
            })
          })
        }
      }
      graph.zoom(ratio, {
        x: point.x,
        y: point.y,
      })
      graph.emit('wheelzoom', e)
    },
    initG6() {
      // 自定义缩放事件，只有当按住 crtl 再按滚动轮，才能缩放图
      G6.registerBehavior('click-zoom-canvas', {
        getDefaultCfg: function getDefaultCfg() {
          // 默认的配置信息
          return {
            sensitivity: 2,
            minZoom: 0.2,
            maxZoom: 10,
            enableOptimize: false,
            optimizeZoom: 0.2,
          }
        },
        getEvents: function getEvents() {
          return {
            wheel: 'onWheel',
            keyup: 'onKeyUp',
            keydown: 'onKeyDown',
          }
        },
        onWheel: function onWheel(e) {
          let DELTA = 0.05
          let graph = this.graph
          if (!this.keydown) {
            // 隐藏所有的提示框
            return
          }
          if (!this.shouldUpdate.call(this, e)) {
            return
          }
          e.preventDefault()
          const canvas = graph.get('canvas')
          const point = canvas.getPointByClient(e.clientX, e.clientY)
          const sensitivity = this.get('sensitivity')
          let ratio = graph.getZoom() // 兼容IE、Firefox及Chrome
          if (e.wheelDelta < 0) {
            ratio = 1 - DELTA * sensitivity
          } else {
            ratio = 1 + DELTA * sensitivity
          }
          const zoom = ratio * graph.getZoom()
          if (zoom > this.get('maxZoom') || zoom < this.get('minZoom')) {
            return
          }
          const enableOptimize = this.get('enableOptimize')
          if (enableOptimize) {
            const optimizeZoom = this.get('optimizeZoom')
            const currentZoom = graph.getZoom()
            if (currentZoom < optimizeZoom) {
              const nodes = graph.getNodes()
              const edges = graph.getEdges()
              nodes.map(function (node) {
                if (!node.destroyed) {
                  var children = node.getContainer().get('children')
                  children.map(function (shape) {
                    if (!shape.destoryed && !shape.get('isKeyShape')) {
                      shape.hide()
                    }
                  })
                }
              })
              edges.map(function (edge) {
                const children = edge.getContainer().get('children')
                children.map(function (shape) {
                  if (!shape.get('isKeyShape')) {
                    shape.hide()
                  }
                })
              })
            } else {
              const nodes = graph.getNodes()
              var edges = graph.getEdges()
              nodes.map(function (node) {
                var children = node.getContainer().get('children')
                children.map(function (shape) {
                  if (!shape.get('visible')) {
                    shape.show()
                  }
                })
              })
              edges.map(function (edge) {
                const children = edge.getContainer().get('children')
                children.map(function (shape) {
                  if (!shape.get('visible')) {
                    shape.show()
                  }
                })
              })
            }
          }
          graph.zoom(ratio, {
            x: point.x,
            y: point.y,
          })
          graph.emit('wheelzoom', e)
        },
        onKeyDown: function onKeyDown(e) {
          let self = this
          let code = e.key
          if (!code) {
            return
          }
          code = code.toLowerCase()
          if (code === 'control') {
            self.keydown = true
          } else {
            self.keydown = false
          }
        },
        onKeyUp: function onKeyUp() {
          this.keydown = false
        },
      })
      const tableGrid = new G6.Grid()
      this.graph = new G6.Graph({
        container: 'g6TableContainer',
        width: this.pageWidth * 1.5,
        height: this.scrollerHeight,
        // width: this.pageWidth - 300,
        // height: this.scrollerHeight - 14,
        // 节点的全局配置项
        defaultNode: {
          type: 'card-node',
          anchorPoints: [
            [0, 0.5],
            [0.9, 0.5],
          ],
        },
        defaultEdge: {
          type: 'card-edge',
          targetAnchor: 2,
        },
        //  布局相关  数据怎么布局
        layout: {
          // 树图布局相关
          type: 'dagre',
          rankdir: this.directionVal,
          align: 'DL',
          nodesepFunc: () => 0,
          ranksepFunc: () => 80,
        },
        plugins: [tableGrid],
        modes: {
          default: [
            {
              type: 'tooltip',
              formatText: function formatText(nodeData) {
                let nodeType = nodeData.dataType
                let protocalCode =
                  nodeData.protocalCode == null ? '无' : nodeData.protocalCode
                let protocalName =
                  nodeData.protocalName == null ? '无' : nodeData.protocalName
                if (nodeType === 'inprocess') {
                  return `
              数据库类型：${nodeData.resType}<br/>
              项目空间：${nodeData.project}<br/>
              表英文名：${nodeData.tableEn}<br/>
              协议编码：${protocalCode}<br/>
              协议中文名：${protocalName}<br/>
              加工平台：${nodeData.flowSysType}<br/>
              平台名称：${nodeData.flowSysId}<br/>
              `
                } else if (nodeType === 'process') {
                  if (isNotBlank(protocalCode)) {
                    if (
                      protocalCode.startsWith('ga_source') ||
                      protocalCode.startsWith('jz_source')
                    ) {
                      return `协议编码：${protocalCode}<br/>
                  协议中文名：${protocalName}<br/>`
                    } else {
                      let sysId = nodeData.sysId == null ? '无' : nodeData.sysId
                      let sysName =
                        nodeData.sysId == null ? '无' : nodeData.sysName
                      let resType =
                        nodeData.resType == null ? '无' : nodeData.resType
                      let project =
                        nodeData.project == null ? '无' : nodeData.project
                      let tableEn =
                        nodeData.tableEn == null ? '无' : nodeData.tableEn
                      return `
                  数据库类型：${resType}<br/>
                  项目空间：${project}<br/>
                  表英文名：${tableEn}<br/>
                  协议编码：${protocalCode}<br/>
                  系统代号：${sysId}<br/>
                  系统名称：${sysName}<br/>
                  `
                    }
                  }
                } else if (nodeType === 'access') {
                  return `<div>
                  协议编码：${nodeData.protocalCode}<br/>
                </div>`
                } else if (nodeType === 'app') {
                  if (nodeData.appType === 1) {
                    return `类型： 应用<br/>`
                  } else if (nodeData.appType === 2) {
                    return `类型： 子模块<br/>`
                  } else if (nodeData.appType === 3) {
                    return `表英文名： ${nodeData.tableNameEn}<br/>`
                  }
                }
              },
            },
            'drag-canvas',
            'click-zoom-canvas',
            'click-brush-select',
            {
              type: 'brush-select',
              trigger: 'ctrl',
              includeEdges: true,
              onSelect: function onSelect(nodes) {
                if (nodes === null || nodes.length === 0) {
                  return
                }
                // 这个是选中的状态
                this.graph.setAutoPaint(false)
                this.graph.find('node', (node) => {
                  this.graph.setItemState(node, 'dark', true)
                })
                nodes.forEach((node) => {
                  this.graph.clearItemStates(node, 'dark')
                  this.graph.setItemState(node, 'highlight', true)
                })
                this.graph.paint()
                this.graph.setAutoPaint(true)
              },
            },
          ],
        },
      })
      /* 自定义节点的相关信息 */
      G6.registerNode('card-node', {
        setState(name, value, item) {
          const group = item.getContainer()
          group.get('children').forEach(function (shape) {
            if (name === 'dark') {
              if (value) {
                shape.attr('opacity', 0.1)
                shape.attr('fillOpacity', 0.1)
              } else {
                shape.attr('opacity', 1)
                shape.attr('fillOpacity', 1)
              }
            } else if (name === 'highlight') {
              if (value) {
                shape.attr('opacity', 1)
                shape.attr('fillOpacity', 1)
              } else {
                shape.attr('opacity', 0.04)
                shape.attr('fillOpacity', 0.04)
              }
            }
          })
        },
        /**
         * 绘制node节点形状
         * @param cfg  节点的配置项
         * @param group
         */
        draw: (cfg, group) => {
          // console.info("registerNode : draw");
          const { name = '' } = cfg
          let nodeData = cfg
          let dataType = nodeData.dataType.toLowerCase()
          let nodeBgColor = '#ffffff'
          let leftRectColor = '#fcfcfc'
          let nodeBorderColor = ''
          // 每个节点类型的颜色不同
          switch (dataType) {
            case 'access': // 数据接入
              nodeBgColor = '#fff2d5'
              nodeBorderColor = '#fdb91a'
              break
            case 'process': // 数据处理
              nodeBgColor = '#ffeeea'
              nodeBorderColor = '#ff5c35'
              break
            case 'inprocess': // 数据加工
              nodeBgColor = '#f9f1fe'
              nodeBorderColor = '#c178f9'
              break
            case 'app': // 应用系统
              nodeBgColor = '#eaf9f5'
              nodeBorderColor = '#34c29f'
              break
          }
          if (nodeData.classify != '') {
            switch (nodeData.classify) {
              case '原始库': // 原始库
                leftRectColor = '#ff0000'
                break
              case '业务库': // 业务库
                leftRectColor = '#ff8431'
                break
              case '资源库': // 资源库
                leftRectColor = '#0085fb'
                break
              case '主题库': // 主题库
                leftRectColor = '#ac05e2'
                break
              case '其他': // 其他
                leftRectColor = '#00ca0a'
                break
            }
          }
          const grey = '#CED4D9'
          const rectConfig = {
            width: 202,
            height: 36,
            lineWidth: 1,
            fontSize: 13,
            fill: '#fff',
            stroke: grey,
            opacity: 1,
            basicColor: '#409eff',
            fontColor: '#777',
            leftRectColor: leftRectColor,
            borderColor: nodeBorderColor,
            bgColor: nodeBgColor,
            borderRadius: 7,
          }
          const nodeOrigin = {
            x: -rectConfig.width / 2,
            y: -rectConfig.height / 2,
          }
          //应用系统名称
          if (dataType === 'app' && nodeData.appType === 1) {
            // 当appType是1时，表示这个是应用名
            let r = 10
            let back1 = group.addShape('circle', {
              zIndex: -3,
              attrs: {
                x: 0,
                y: 0,
                r: r,
                fill: rectConfig.borderColor,
                opacity: 0.6,
                cursor: 'pointer',
              },
              name: 'circle-shape-module-back1',
            })
            let back2 = group.addShape('circle', {
              zIndex: -2,
              attrs: {
                x: 0,
                y: 0,
                r: r,
                fill: rectConfig.borderColor, // 为了显示清晰，随意设置了颜色
                opacity: 0.6,
                cursor: 'pointer',
              },
              name: 'circle-shape-module-back2',
            })
            let back3 = group.addShape('circle', {
              zIndex: -1,
              attrs: {
                x: 0,
                y: 0,
                r: r,
                fill: rectConfig.borderColor,
                opacity: 0.6,
                cursor: 'pointer',
              },
              name: 'circle-shape-module-back3',
            })
            group.sort() // 排序，根据zIndex 排序
            back1.animate(
              {
                // 逐渐放大，并消失
                r: r + 12,
                opacity: 0.2,
              },
              {
                repeat: true, // 循环
                duration: 3000,
                easing: 'easeCubic',
                delay: 0,
              }
            ) // 无延迟
            back2.animate(
              {
                // 逐渐放大，并消失
                r: r + 12,
                opacity: 0.2,
              },
              {
                repeat: true, // 循环
                duration: 3000,
                easing: 'easeCubic',
                delay: 1000,
              }
            ) // 1 秒延迟
            back3.animate(
              {
                // 逐渐放大，并消失
                r: r + 12,
                opacity: 0.2,
              },
              {
                repeat: true, // 循环
                duration: 3000,
                easing: 'easeCubic',
                delay: 2000,
              }
            ) // 2 秒延迟
            group.addShape('text', {
              attrs: {
                text: this.fittingString(nodeData.nodeName, 175, 13),
                x: 0,
                y: 36,

                width: rectConfig.width,
                height: rectConfig.height - 72,
                fontSize: 13,
                fontWeight: 10,
                textAlign: 'center',
                textBaseline: 'middle',
                fill: '#000',
                cursor: 'pointer',
                lineHeight: 20,
              },
              name: 'bottom-text-shape',
            })
            if (nodeData.id === this.queryNode.nodeId) {
              group.addShape('circle', {
                attrs: {
                  x: 0,
                  y: 0,
                  r: 24,
                  stroke: rectConfig.borderColor,
                  lineWidth: 2,
                  lineDash: [4, 4],
                  cursor: 'pointer',
                },
                name: 'rect-shape-all',
              })
            }
            return back1, back2, back3
          } else if (dataType === 'app' && nodeData.appType === 2) {
            //应用模块名节点
            const width = 40
            const height = 40
            const color = rectConfig.basicColor
            const container1 = group.addShape('path', {
              attrs: {
                path: this.getPathDiamond(width, height),
                stroke: color,
                fill: color,
                cursor: 'pointer',
              },
              name: 'diamod-shape-module',
              draggable: true,
            })
            group.addShape('text', {
              attrs: {
                x: 0,
                y: 0,
                width: rectConfig.width,
                height: rectConfig.height,
                textAlign: 'center',
                textBaseline: 'middle',
                lineHeight: 32,
                fontSize: 13,
                fontWeight: 'normal',
                text: 'L' + nodeData.level,
                fill: '#FFF',
                cursor: 'pointer',
              },
              name: 'diamond-text-module',
              draggable: true,
            })
            group.addShape('text', {
              attrs: {
                x: 0,
                y: 35,
                width: rectConfig.width,
                height: rectConfig.height - 70,
                textAlign: 'center',
                textBaseline: 'middle',
                fontSize: rectConfig.fontSize,
                text: this.fittingString(nodeData.nodeName, 175, 13),
                fill: rectConfig.fontColor,
              },
              name: 'diamond-text-module-btoom',
            })
            if (nodeData.id === this.queryNode.nodeId) {
              group.addShape('rect', {
                attrs: {
                  x: -20,
                  y: -20,
                  width: 40,
                  height: 40,
                  stroke: rectConfig.basicColor,
                  lineWidth: 2,
                  radius: 12,
                  lineDash: [4, 4],
                },
                name: 'rect-shape-all',
              })
            }
            return container1
          } else {
            // 长方形节点
            let nodeRect
            //查询节点样式
            if (nodeData.id === this.queryNode.nodeId) {
              nodeRect = group.addShape('rect', {
                attrs: {
                  x: nodeOrigin.x,
                  y: nodeOrigin.y,
                  width: rectConfig.width,
                  height: rectConfig.height,
                  stroke: rectConfig.borderColor,
                  radius: rectConfig.borderRadius,
                  fill: rectConfig.bgColor,
                  lineWidth: 2,
                  lineDash: [10, 4],
                },
                name: 'node-rect-shape',
              })
            } else {
              nodeRect = group.addShape('rect', {
                attrs: {
                  x: nodeOrigin.x,
                  y: nodeOrigin.y,
                  width: rectConfig.width,
                  height: rectConfig.height,
                  stroke: rectConfig.borderColor,
                  radius: rectConfig.borderRadius,
                  fill: rectConfig.bgColor,
                },
                name: 'node-rect-shape',
              })
            }
            //左侧分类标识颜色
            if (rectConfig.leftRectColor != '#fcfcfc') {
              const leftTitle = group.addShape('rect', {
                attrs: {
                  x: nodeOrigin.x,
                  y: nodeOrigin.y,
                  height: rectConfig.height,
                  width: 4,
                  fill: rectConfig.leftRectColor,
                  radius: [
                    rectConfig.borderRadius,
                    0,
                    0,
                    rectConfig.borderRadius,
                  ],
                },
                name: 'left-title-rect',
              })
            }
            if (
              nodeData.nodeName === undefined ||
              nodeData.nodeName === null ||
              nodeData.nodeName === ''
            ) {
              console.error('nodeName为空值的NodeId：' + nodeData.nodeId)
            }
            //判断name长度是否需要换行
            let nodeName = this.fittingNewLine(
              nodeData.nodeName,
              rectConfig.width - 10,
              rectConfig.fontSize
            )
            const rectBBox = nodeRect.getBBox()
            var textY = rectBBox.maxY - 10
            if (nodeName.includes('\n')) {
              textY = rectBBox.maxY - 2
            }
            //显示内容
            group.addShape('text', {
              attrs: {
                x: 10 + nodeOrigin.x,
                y: textY,
                text: nodeName,
                fill: rectConfig.fontColor,
                fontSize: rectConfig.fontSize,
                opacity: 1.0,
                cursor: 'pointer',

                width: rectConfig.width - 2 * (10 + nodeOrigin.x),
                height: rectConfig.height - 2 * textY,
              },
              name: 'node-name-text',
            })
            const collpaseConfig = {
              width: 12,
              height: 12,
              bgColor: '#ffffff',
              radius: 6,
              fontSize: 14,
            }
            if (nodeData.hasSource) {
              // 左侧+-符号的圆圈
              let leftCicle = group.addShape('rect', {
                attrs: {
                  x: nodeOrigin.x - collpaseConfig.width,
                  y:
                    nodeOrigin.y +
                    rectConfig.height / 2 -
                    collpaseConfig.height / 2,
                  width: collpaseConfig.width,
                  height: collpaseConfig.height,
                  stroke: rectConfig.borderColor,
                  fill: collpaseConfig.bgColor,
                  radius: collpaseConfig.radius,
                  cursor: 'pointer',
                },
                name: 'collapse-left-rect',
                modelId: cfg.id,
              })
              // 左侧+-符号
              let leftcollpase = group.addShape('text', {
                attrs: {
                  x: nodeOrigin.x - collpaseConfig.width / 2,
                  y: nodeOrigin.y + rectConfig.height / 2 + 0.5,
                  textAlign: 'center',
                  textBaseline: 'middle',
                  text: nodeData.collapseSource ? '+' : '-',
                  fontSize: collpaseConfig.fontSize,
                  fill: rectConfig.borderColor,
                  cursor: 'pointer',
                  width:
                    collpaseConfig.width -
                    2 * (nodeOrigin.x - collpaseConfig.width / 2),
                  height:
                    collpaseConfig.height -
                    2 * (nodeOrigin.y + rectConfig.height / 2 + 0.5),
                },
                name: 'collapse-left-text',
                modelId: cfg.id,
              })
            }
            if (nodeData.hasTarget) {
              // 右侧+-符号的圆圈
              let rightCicle = group.addShape('rect', {
                attrs: {
                  x: nodeOrigin.x + rectConfig.width,
                  y:
                    nodeOrigin.y +
                    rectConfig.height / 2 -
                    collpaseConfig.height / 2,
                  width: collpaseConfig.width,
                  height: collpaseConfig.height,
                  stroke: rectConfig.borderColor,
                  fill: collpaseConfig.bgColor,
                  radius: collpaseConfig.radius,
                  cursor: 'pointer',
                },
                name: 'collapse-right-rect',
                modelId: cfg.id,
              })
              // 右侧+-符号
              let rightcollpase = group.addShape('text', {
                attrs: {
                  x: nodeOrigin.x + rectConfig.width + collpaseConfig.width / 2,
                  y: nodeOrigin.y + rectConfig.height / 2 + 0.5,
                  textAlign: 'center',
                  textBaseline: 'middle',
                  text: nodeData.collapseTarget === true ? '+' : '-',
                  fontSize: collpaseConfig.fontSize,
                  fill: rectConfig.borderColor,
                  cursor: 'pointer',
                  width:
                    collpaseConfig.width -
                    2 *
                      (nodeOrigin.x +
                        rectConfig.width +
                        collpaseConfig.width / 2),
                  height:
                    collpaseConfig.height -
                    2 * (nodeOrigin.y + rectConfig.height / 2 + 0.5),
                },
                className: 'collapse-right-text',
                name: 'collapse-right-text',
                modelId: cfg.id,
              })
            }
            return nodeRect
          }
        },
        update(cfg, item) {},
        afterDraw: (cfg, group) => {
          const leftCollapseText = group.find(
            (element) => element.get('name') === 'collapse-left-text'
          )
          if (leftCollapseText != null) {
            leftCollapseText.on('click', (evt) => {
              if (this.checkCtrlKey(evt, 0)) {
                return
              }
              try {
                let darks = this.graph.findAllByState('edge', 'highlight')
                if (darks.length > 0) {
                  this.sendMessage('轨迹搜索模式下不支持收缩与展开功能', 'info')
                  return
                }
                this.graphLoading = true
                let nodeCfg = cfg
                if (leftCollapseText.attrs.text === '+') {
                  this.showSourceNodes(nodeCfg, 1)
                  leftCollapseText.attrs.text = '-'
                } else if (leftCollapseText.attrs.text === '-') {
                  this.hideSourceNodes(nodeCfg.id)
                  leftCollapseText.attrs.text = '+'
                }
              } catch (error) {
                console.error('leftCollapseText click:', error)
              } finally {
                this.graphLoading = false
              }
            })
          }
          const rightCollapseText = group.find(
            (element) => element.get('name') === 'collapse-right-text'
          )
          if (rightCollapseText) {
            rightCollapseText.on('click', (evt) => {
              if (this.checkCtrlKey(evt, 0) || this.graphLoading) {
                return
              }
              try {
                let darks = this.graph.findAllByState('node', 'dark')
                if (darks.length > 0) {
                  this.sendMessage('轨迹搜索模式下不支持收缩与展开功能', 'info')
                  return
                }
                this.graphLoading = true
                let nodeCfg = cfg
                if (rightCollapseText.attrs.text === '+') {
                  this.showTargetNodes(nodeCfg, 1)
                  rightCollapseText.attrs.text = '-'
                } else if (rightCollapseText.attrs.text === '-') {
                  this.hideTargetNodes(nodeCfg.id)
                  rightCollapseText.attrs.text = '+'
                }
              } catch (error) {
                console.error('rightCollapseText click:', error)
              } finally {
                this.graphLoading = false
              }
            })
          }

          //node click
          const nodeRect = group.find(
            (element) => element.get('name') === 'node-rect-shape'
          )
          if (nodeRect != null) {
            nodeRect.on('click', (evt) => {
              if (this.checkCtrlKey(evt, 0)) {
                return
              }
              this.showNodeMenu(group, cfg)
            })
          }
          const nodeTextShape = group.find(
            (element) => element.get('name') === 'node-name-text'
          )
          if (nodeTextShape != null) {
            nodeTextShape.on('click', (evt) => {
              if (this.checkCtrlKey(evt, 0)) {
                return
              }
              this.showNodeMenu(group, cfg)
            })
          }
        },
      })

      G6.registerEdge(
        'card-edge',
        {
          draw: function draw(cfg, group) {
            // console.info("registerEdge : draw");
            let _cfg = cfg
            // 如果不是所属应用系统的边，则结束箭头的位置需要往左偏移 14 先获取缩小数量
            let { startPoint, endPoint } = _cfg
            let controlPoints = this.getControlPoints(_cfg)
            let points = [startPoint] // 添加起始点
            // 添加控制点
            if (controlPoints) {
              points = points.concat(controlPoints)
            }
            // 添加结束点
            points.push(endPoint)
            const path = this.getPath(points)
            let lineType = _cfg.lineType
            let edgeLineDash = [0, 0]
            if (lineType == 'dottedLine') {
              edgeLineDash = [4, 4]
            }
            const keyShape = group.addShape('path', {
              attrs: {
                path,
                stroke: '#a1c8f7',
                zIndex: 5,
                lineAppendWidth: 15,
                endArrow: true,
                lineDash: edgeLineDash,
                cursor: 'pointer',
              },
              edgeError: false,
              name: 'path-shape',
            })
            return keyShape
          },
          afterDraw: (cfg, group) => {
            // console.info("registerEdge : afterDraw");
            // 点击边之后的响应事件  点击之后跳出一个模态框 里面显示工作流信息和工作流节点信息，
            // 点击工作流信息之后跳转到 模型血缘页面中
            const linePath = group.find(
              (element) => element.get('name') === 'path-shape'
            )
            if (linePath !== null) {
              linePath.on('click', (evt) => {
                if (this.checkCtrlKey(evt, 0)) {
                  return
                }
                if (cfg.edgeType === 'inprocess') {
                  this.initNodeState()
                  let clickNodeX = group.cfg.cacheCanvasBBox.maxX
                  let clickNodeY = group.cfg.cacheCanvasBBox.maxY
                  clickNodeX = clickNodeX - this.scrollDict.scrollX
                  clickNodeY = clickNodeY - this.scrollDict.scrollTop

                  this.workFlowMenu.flowId = cfg.targetNode._cfg.model.flowId
                  this.workFlowMenu.flowName =
                    cfg.targetNode._cfg.model.flowName
                  this.workFlowMenu.flowNodeId =
                    cfg.targetNode._cfg.model.flowNodeId
                  this.workFlowMenu.flowNodeName =
                    cfg.targetNode._cfg.model.flowNodeName
                  this.workFlowMenu.flowProject =
                    cfg.targetNode._cfg.model.flowProject
                  this.workFlowMenu.flowType =
                    cfg.targetNode._cfg.model.flowType
                  this.workFlowMenu.flowSysId =
                    cfg.targetNode._cfg.model.flowSysId
                  this.workFlowMenu.flowSysType =
                    cfg.targetNode._cfg.model.flowSysType
                  if (cfg.targetNode._cfg.model.flowNodeType === 'sql') {
                    this.workFlowMenu.flowNodeType = 'sql任务'
                  } else {
                    this.workFlowMenu.flowNodeType = '数据同步'
                  }
                  this.workFlowMenu.top = `${clickNodeY + 20}px`
                  // 如果是别的应用点击，则不需要有左侧的tree
                  if (this.treeIsVisible) {
                    this.workFlowMenu.left = `${clickNodeX - 40}px`
                  } else {
                    this.workFlowMenu.left = `${clickNodeX + 300}px`
                  }
                  if (!this.boxshow) {
                    this.workFlowMenu.left = `${clickNodeX - 40}px`
                  } else {
                    this.workFlowMenu.left = `${clickNodeX + 300}px`
                  }
                  this.workFlowMenu.width = '300px'
                  this.workFlowMenu.borderColor = '#4d9df2'
                  this.workFlowMenu.visible = true
                  // 出现弹出框之前先去除其它所有的效果
                }
              })
              linePath.on('mouseenter', (evt) => {
                if (group.cfg.item.hasState('dark')) {
                } else {
                  linePath.attr('stroke', '#0273e8')
                }
              })
              linePath.on('mouseleave', (evt) => {
                if (group.cfg.item.hasState('dark')) {
                } else {
                  linePath.attr('stroke', '#a1c8f7')
                }
              })
            }
            //节点连线上的流动光点
            const shape = group.get('children')[0]
            const startPoint = shape.getPoint(0)
            const circle = group.addShape('circle', {
              attrs: {
                x: startPoint.x,
                y: startPoint.y,
                fill: '#9dc4f3',
                shadowColor: '#97c5fc',
                shadowBlur: 4,
                r: 2,
              },
              name: 'circle-shape',
            })

            circle.animate(
              (ratio) => {
                const tmpPoint = shape.getPoint(ratio)
                return {
                  x: tmpPoint.x,
                  y: tmpPoint.y,
                }
              },
              {
                repeat: true,
                duration: 3000,
              }
            )
          },
          setState(name, value, item) {
            const group = item.getContainer()
            group.get('children').forEach(function (shape) {
              if (name === 'dark') {
                if (value) {
                  shape.attr('stroke', 'rgba(180,208,241,0.15)')
                  shape.attr('r', 0)
                } else {
                  shape.attr('stroke', '#a1c8f7')
                  shape.attr('r', 2)
                }
              } else if (name === 'highlight') {
                if (value) {
                  shape.attr('stroke', '#0273e8')
                  shape.attr('r', 2)
                } else {
                  shape.attr('stroke', '#a1c8f7')
                  shape.attr('r', 2)
                }
              }
            })
          },
        },
        'cubic-horizontal'
      )
    },
    hideTooltips() {
      if (
        document.getElementsByClassName('g6-node-tooltip')[0] &&
        document.getElementsByClassName('g6-node-tooltip')[0].style
          .visibility == 'visible'
      ) {
        document.getElementsByClassName('g6-node-tooltip')[0].style.visibility =
          'hidden'
      }
    },
    async showSourceNodes(cfg, lvl) {
      if (cfg.hasSource) {
        let nodeId = cfg.id
        let params = {
          nodeId: nodeId,
          druction: 'source',
        }
        try {
          let data = await this._getSectionNodeRelation(params)
          if (data && data.nodes.length > 0 && data.edges.length > 0) {
            //合并后去重
            this.relationOrgData.edges = this.relationOrgData.edges
              .concat(data.edges)
              .filter((item, index, self) => {
                return self.indexOf(item) === index
              })
            //合并后去重
            this.relationOrgData.nodeNameList =
              this.relationOrgData.nodeNameList
                .concat(data.nodeNameList)
                .filter((item, index, self) => {
                  return self.indexOf(item) === index
                })
            //合并后去重
            this.relationOrgData.nodes = this.relationOrgData.nodes
              .concat(data.nodes)
              .filter((item, index, self) => {
                return self.indexOf(item) === index
              })
            let relationData = this.$deepcopy(this.relationOrgData)
            this.graph.changeData(relationData, false)
            this.graph.focusItem(cfg.id, true, { duration: 700 })
          } else {
            this.sendMessage('未查到更多关系', 'info')
          }
        } catch (error) {
          console.error('showSourceNodes error:', error)
          this.sendMessage('查询更多血缘关系失败：', 'error')
        }
      }
    },
    hideSourceNodes(nodeId) {
      let removeEdges = this.findSources(nodeId)
      if (removeEdges.length > 0) {
        this.relationOrgData.edges = this.relationOrgData.edges.filter(
          (item) => !removeEdges.includes(item)
        )
        this.relationOrgData.nodes = this.relationOrgData.nodes.filter(
          (item) => {
            let exists = false
            for (let f = 0; f < this.relationOrgData.edges.length; f++) {
              let edge = this.relationOrgData.edges[f]
              if (edge.source === item.id || edge.target === item.id) {
                exists = true
                break
              }
            }
            return exists
          }
        )
        this.relationOrgData.nodeNameList =
          this.relationOrgData.nodeNameList.filter((item) => {
            let exists = false
            for (let f = 0; f < this.relationOrgData.nodes.length; f++) {
              let node = this.relationOrgData.nodes[f]
              if (node.id === item.nodeId) {
                exists = true
                break
              }
            }
            return exists
          })
        let relationData = this.$deepcopy(this.relationOrgData)
        this.graph.changeData(relationData, false)
      }
    },
    findSources(nodeId) {
      let removeEdges = []
      this.relationOrgData.edges.forEach((edge) => {
        let targetId = edge.target
        if (targetId && edge.source && targetId === nodeId) {
          let sourceEdges = this.findSources(edge.source)
          if (sourceEdges && sourceEdges.length > 0) {
            removeEdges = removeEdges.concat(sourceEdges)
          }
          //加到列表
          removeEdges.push(edge)
        }
      })
      return removeEdges
    },
    async showTargetNodes(cfg, lvl) {
      if (cfg.hasTarget) {
        let nodeId = cfg.id
        let params = {
          nodeId: nodeId,
          druction: 'target',
        }
        try {
          let data = await this._getSectionNodeRelation(params)
          if (data && data.nodes.length > 0 && data.edges.length > 0) {
            this.relationOrgData.edges = this.relationOrgData.edges
              .concat(data.edges)
              .filter((item, index, self) => {
                return self.indexOf(item) === index
              })
            this.relationOrgData.nodeNameList =
              this.relationOrgData.nodeNameList
                .concat(data.nodeNameList)
                .filter((item, index, self) => {
                  return self.indexOf(item) === index
                })
            this.relationOrgData.nodes = this.relationOrgData.nodes
              .concat(data.nodes)
              .filter((item, index, self) => {
                return self.indexOf(item) === index
              })
            let relationData = this.$deepcopy(this.relationOrgData)
            this.graph.changeData(relationData, false)
            this.graph.focusItem(cfg.id, true, { duration: 700 })
          } else {
            this.sendMessage('未查到更多关系', 'info')
          }
        } catch (error) {
          console.error('showTargetNodes error:', error)
          this.sendMessage('查询更多血缘关系失败：', 'error')
        }
      }
    },
    hideTargetNodes(nodeId) {
      let toRemove = this.findTargets(nodeId)
      if (toRemove.length > 0) {
        this.relationOrgData.edges = this.relationOrgData.edges.filter(
          (item) => !toRemove.includes(item)
        )
        this.relationOrgData.nodes = this.relationOrgData.nodes.filter(
          (item) => {
            let exists = false
            for (let f = 0; f < this.relationOrgData.edges.length; f++) {
              let edge = this.relationOrgData.edges[f]
              if (edge.source === item.id || edge.target === item.id) {
                exists = true
                break
              }
            }
            return exists
          }
        )
        let relationData = this.$deepcopy(this.relationOrgData)
        this.graph.changeData(relationData, false)
      }
    },
    findTargets(nodeId) {
      let removeEdge = []
      if (this.relationOrgData && this.relationOrgData.edges) {
        this.relationOrgData.edges.forEach((edge) => {
          if (edge && edge.source && edge.target && edge.source === nodeId) {
            let targetEdge = this.findTargets(edge.target)
            if (targetEdge && targetEdge.length > 0) {
              removeEdge = removeEdge.concat(targetEdge)
            }
            //加到列表
            removeEdge.push(edge)
          }
        })
      }
      return removeEdge
    },
    getPathDiamond(width, height) {
      const path = [
        ['M', 0, 0 - height / 2],
        ['L', width / 2, 0],
        ['L', 0, height / 2],
        ['L', -width / 2, 0],
        ['Z'],
      ]
      return path
    },
    getPath(ponits) {
      const startPoint = ponits[0]
      const endPonit = ponits[1]
      return [
        ['M', startPoint.x, startPoint.y],
        ['L', endPonit.x, endPonit.y],
      ]
    },
    fittingNewLine(str, maxWidth, fontSize) {
      var index = 0
      let byteCount = 0
      let lowStr = str.toLowerCase()
      for (let i = 0; i < lowStr.length; i++) {
        const code = lowStr.charCodeAt(i)
        if ((code >= 91 && code <= 96) || (code >= 0 && code <= 64)) {
          //特殊字符
          byteCount += 1.6
        } else if (code > 127) {
          //英文
          byteCount += 2
        } else {
          //中文
          byteCount += 1
        }
        if (byteCount * fontSize > maxWidth * 2) {
          index = i
          break
        }
      }
      if (index > 0) {
        if (str.length > index * 2) {
          return (
            str.substring(0, index) +
            '\n' +
            str.substring(index, index * 2 - 3) +
            '...'
          )
        } else {
          return (
            str.substring(0, index) + '\n' + str.substring(index, str.length)
          )
        }
      } else {
        return str
      }
    },
    fittingString(str, maxWidth, fontSize) {
      // 判断展示的是中文还是英文，中文和英文的字号和边距不一样
      let fontWidth = fontSize
      let num = 1
      if (/.*[\u4e00-\u9fa5]+.*$/.test(str)) {
        num = 1.8 // 字号+边距
      }
      maxWidth *= 2 // 需要根据自己项目调整
      const width = str ? this.strLen(str, fontSize) : 0
      const ellipsis = '…'
      if (width > maxWidth) {
        const actualLen = Math.floor((maxWidth - 10) / fontWidth / num)
        const result = str.substring(0, actualLen) + ellipsis
        return result
      }
      return str
    },
    strLen(str, fontSize) {
      let len = 0
      for (let i = 0; i < str.length; i += 1) {
        if (str.charCodeAt(i) > 0 && str.charCodeAt(i) < 128) {
          len += 1.1 * fontSize // 字号+边距
        } else {
          len += 1.8 * fontSize
        }
      }
      return len
    },
    clearData() {
      // this.relationData = { nodes: [], edges: [], nodeNameList:[] };
      this.relationOrgData = { nodes: [], edges: [], nodeNameList: [] }
      this.travelSearchVisible = false
      this.organizationType = '全部'
      this.directionVal = 'LR'
      this.sourceNode = {}
      this.targetNode = {}
      this.classifyList = ['原始库', '业务库', '资源库', '主题库', '其他']
    },
    checkCtrlKey(evt, type) {
      // 1：判断点击事件里面是否加了  ctrl
      // 2：如果 节点中存在 dark 则不让 触发事件
      try {
        if (type === 1) {
          return evt.originalEvent.ctrlKey
        }
        if (evt.originalEvent.ctrlKey) {
          return true
        }
        this.graph.find('node', (node) => {
          if (node.hasState('dark')) {
            return true
          }
        })
      } catch (e) {
        console.log(e)
      }
      return false
    },
    showNodeMenu(group, cfg) {
      let clickNodeId = cfg.id
      // 因为虚线框的问题 需要减去 10 * 缩放比例
      // 画布窗口和视图窗口的坐标不一致
      const zoom = this.graph.getZoom()
      let clickNodeX = group.cfg.cacheCanvasBBox.minX + 10 * zoom
      let clickNodeY = group.cfg.cacheCanvasBBox.maxY - 20 * zoom
      // 需要获取滚动条的滚动距离 往左还是往右
      clickNodeX = clickNodeX - this.scrollDict.scrollX
      clickNodeY = clickNodeY - this.scrollDict.scrollTop
      let width = group.cfg.cacheCanvasBBox.width - 10 * zoom

      const states = group.cfg.item._cfg.states
      states.forEach((state) => {
        if (
          state.split(':').length > 1 &&
          (state.split(':')[0].toLowerCase() === 'clicknodeadd') !== -1 &&
          state.split(':')[1].toLowerCase() !== 'false'
        ) {
          clickNodeY = clickNodeY - 40 * zoom
          clickNodeX = clickNodeX + 40 * zoom
          width = width - 80 * zoom
        }
      })
      this.nodeOptionMenu.visible = false
      this.currentIndex = null
      this.graph.find('node', (node) => {
        let nodeID = node._cfg.id
        if (nodeID === clickNodeId) {
          this.initNodeMenu(clickNodeX, clickNodeY, node._cfg.model, width)
        }
      })
    },
    initNodeMenu(x, y, nodeInfo, width) {
      // 如果是别的应用查看这个页面，会没有左侧树，所以这个位置不能加上 272
      if (this.treeIsVisible) {
        this.nodeOptionMenu.left = `${x}px`
      } else {
        this.nodeOptionMenu.left = `${x + 285}px`
      }
      if (!this.boxshow) {
        this.nodeOptionMenu.left = `${x}px`
      } else {
        this.nodeOptionMenu.left = `${x + 285}px`
      }
      this.nodeOptionMenu.top = `${y + 70}px`
      this.nodeOptionMenu.width = `${width}px`
      switch (nodeInfo.dataType) {
        case 'access':
          this.nodeOptionMenu.borderColor = '#5c67ff'
          break
        case 'process':
          this.nodeOptionMenu.borderColor = '#ff5c35'
          break
        case 'inprocess':
          this.nodeOptionMenu.borderColor = '#c178f9'
          break
        case 'app':
          this.nodeOptionMenu.borderColor = 'rgb(28, 187, 147)'
          break
      }
      //  根据选择的节点类型不同，右键菜单栏的展示数据也不同
      // 存储右键点击的节点信息
      let preDataProcessList = nodeInfo.preDataProcessList
      let nodeFlowArray = []
      let nodeFlowList = nodeInfo.nodeFlowList
      let obj = {}
      if (nodeFlowList && nodeFlowList.length > 0) {
        nodeFlowList.forEach((element) => {
          obj.showName = element
          nodeFlowArray.push(obj)
        })
      }
      switch (nodeInfo.dataType) {
        case 'access':
          this.menuItems = [{ name: 'accessTask', value: '数据接入' }]
          break
        case 'process':
          this.menuItems = [
            { name: 'fieldRelation', value: '字段血缘' },
            { name: 'impactAnalysis', value: '影响分析' },
          ]
          break
        case 'inprocess':
          this.menuItems = [
            { name: 'fieldRelation', value: '字段血缘' },
            { name: 'impactAnalysis', value: '影响分析' },
          ]
          break
        case 'app':
          break
      }
      this.selectedNode = nodeInfo
      this.nodeOptionMenu.visible = true
    },
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else if (type === 'success') {
        return Message({
          message: messageText,
          type: 'success',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
    getScroll(event) {
      this.scrollDict.scrollTop = event.target.scrollTop
      this.scrollDict.scrollX = event.target.scrollLeft
      this.initNodeState()
    },
  },
  watch: {},
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
.data-bloodline {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
}
.left-container {
  width: 280px;
  height: calc(100% - 5px);
  padding: 5px 0px 0px 5px;
}
.leftTabs {
  width: 100%;
  height: calc(100% - 30px);
  border: 1px solid #eee;
}
.nodeMenuTable {
  width: 100%;
  overflow-y: auto;
}
.processTable .el-table__cell {
  padding: 8px;
}
.nodeOptionMenu {
  position: absolute;
  font-family: '微软雅黑';
  z-index: 9999;
  width: 150px;
  /*height: 220px;*/
  list-style-type: none;
  padding: 0px 0px;
  /*background-color: rgba(255, 255, 255, 0.9);*/
  border: 1px solid;
  border-bottom: none;
  border-radius: 1px;
  font-size: 14px;
  color: #545454;
}
.nodeOptionMenu li {
  border-bottom: 1px solid;
  cursor: pointer;
  margin-left: 0px;
  height: 29px;
  position: relative;
  .menu-item {
    position: absolute;
    top: 0px;
    right: -155px;
    display: none;
    &.active {
      display: block;
    }
    p {
      padding: 7px 10px;
      border: 1px solid $mainColor;
      font-size: 12px;
      margin: 0;
      margin-top: -1px;
      background-color: #fff;
      width: 150px;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;

      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
}
.nodeOptionMenu li a {
  position: absolute;
  margin-left: 25px;
  margin-top: 5px;
}
.nodeOptionMenu li:hover {
  background-color: #f5f7fa;
}
.nodeMenuTree {
  width: 100%;
  height: 98%;
  position: relative;
  overflow-y: auto;
}
.nodeMenuPagination {
  margin-top: 2px;
  text-align: center;
}
.radio-wrap {
  padding: 0 10px 5px 10px;
}
.memo-wrap {
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-size: 13px;
  color: #666666;
  height: 56px;
  margin-left: 50px;
}
.memo-line-wrap {
  display: flex;
  flex-direction: row;
  padding-bottom: 3px;
}
.memo-list {
  height: 25px;
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  color: #666666;
}
.stage-item {
  height: 20px;
  width: 60px;
  text-align: center;
  line-height: 20px;
  margin: 0 10px;
  font-size: 12px;
  border-radius: 5px;
}
.classify-item {
  height: 20px;
  width: 60px;
  display: flex;
  margin: 0 10px;
  flex-direction: row;
  line-height: 20px;
  text-align: center;
  align-items: center;
  span {
    line-height: 15px;
    height: 15px;
    width: 5px;
  }
  div {
    width: 55px;
    text-align: center;
  }
}
.image-icon {
  position: absolute;
  right: 30px;
  top: 70px;
  cursor: pointer;
  user-select: none;
  z-index: 50;
  img {
    padding: 0 7px;
    vertical-align: top;
  }
  .my-icon-class {
    font-size: 20px;
    font-weight: 700;
    color: #888888;
    vertical-align: top;
    padding: 0 6px;
  }
}
.headerFont {
  position: absolute;
  margin-left: 14px;
  margin-top: -10px;
  font-weight: bold;
  font-size: 14px;
}
.pageAddress {
  position: absolute;
  margin-left: 80px;
  margin-top: -10px;
  font-size: 14px;
  span {
    cursor: pointer;
    color: $mainColor;
  }
}
.colorTagDiv {
  position: absolute;
  top: 0;
  margin-top: 20px;
  margin-left: 300px;
  .oneColorDiv {
    display: inline-block;
    margin-left: 20px;
    .colorDiv {
      width: 16px;
      height: 5px;
      position: absolute;
      margin-top: 4px;
      border-radius: 1px;
    }
    .colorSpan {
      margin-left: 20px;
      width: 55px;
      height: 12px;
      font-family: MicrosoftYaHei;
      font-size: 14px;
      font-weight: normal;
      font-stretch: normal;
      line-height: 23px;
      letter-spacing: 0px;
      color: #303133;
    }
  }
}
.register-btn-and-search {
  position: absolute;
  float: right;
  top: 0;
  margin-top: 18px;
  right: 10px;
  margin-bottom: 15px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  .nodeSearchInput {
    height: 32px;
    margin-right: 5px;
  }
  .btn-group {
    border-radius: 2px;
    border: 1px solid $mainColor;
  }
}
.contemuA {
  height: 13px;
  // font-family: MicrosoftYaHei;
  // font-size: 12px;
  // font-weight: normal;
  // font-stretch: normal;
  // line-height: 18px;
  // letter-spacing: 0px;
  // color: #303133;
}
.rectAngle_menu {
  width: 12px;
  height: 12px;
  position: absolute;
  margin-left: 8px;
  margin-right: 5px;
  margin-top: 8px;
}
#workFlowMenu {
  position: absolute;
  font-family: '微软雅黑';
  z-index: 9999;
  width: 150px;
  list-style-type: none;
  padding: 0px 0px;
  border: 1px solid;
  border-bottom: none;
  border-radius: 1px;
  font-size: 14px;
  color: #545454;
}
.clickA {
  font-family: MicrosoftYaHei;
  font-size: 12px;
  font-weight: normal;
  font-stretch: normal;
  line-height: 18px;
  letter-spacing: 0px;
  color: #303133;
}
#workFlowMenu li {
  border-bottom: 1px solid;
  margin-left: 0px;
  height: 29px;
}
#workFlowMenu li a {
  position: absolute;
  margin-left: 25px;
  margin-top: 5px;
  font-size: 12px;
}
.clickA:hover {
  cursor: pointer;
  color: $mainColor;
}
.travel-box {
  position: absolute;
  top: 0px;
  right: 20px;
  padding: 10px;
  box-shadow: 0 1px 4px #dce0e4;
  border-radius: 5px;
  z-index: 100;
  background: #fff;
  display: none;
  &.isShow {
    display: block;
  }
  .cstage-item {
    height: 20px;
    width: 60px;
    text-align: center;
    line-height: 20px;
    margin: 0 10px;
    font-size: 12px;
    border-radius: 5px;
    color: #666666;
  }
  .title {
    span {
      font-size: 15px;
      color: #4c4c4c;

      &.el-icon-close {
        float: right;
        font-size: 16px;

        &:hover {
          color: $mainColor;
          cursor: pointer;
        }
      }
    }
  }
  span {
    font-size: 13px;
    color: #606266;
  }
  .travel-btn {
    margin-top: 10px;
    text-align: center;
  }
}
.noShow {
  display: none;
}
.lock-icon {
  position: fixed;
  top: 140px;
  right: 20px;
  cursor: pointer;
}
.lock-wrap {
  position: fixed;
  top: 124px;
  right: 10px;
  padding: 10px;
  box-shadow: 0 1px 4px #dce0e4;
  border-radius: 5px;
  z-index: 3;
  background: #fff;
  width: 400px;
  padding-right: 0px;
  .title {
    font-size: 15px;
    color: #333333;
    margin-bottom: 15px;

    .el-icon-close {
      float: right;
      font-size: 16px;
      margin-right: 10px;

      &:hover {
        color: $mainColor;
        cursor: pointer;
      }
    }
  }
  .lock-hand-area {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;

    .btn-group {
      border-radius: 2px;
      border: 1px solid $mainColor;
    }
  }
  .lock-content {
    padding: 0;
    margin: 0;
    overflow-y: auto;
    padding-right: 10px;
    padding-bottom: 5px;
    li {
      list-style: none;
      font-size: 13px;
      color: #606266;
      border-bottom: 1px solid #eee;

      &:last-child {
        border: 0;
      }

      .lock-list {
        padding-right: 5px;
        height: 30px;
        line-height: 30px;
        padding-left: 20px !important;

        &.is-active {
          color: $mainColor;
        }

        &:hover {
          color: $mainColor;
          cursor: pointer;
        }

        .lock-item {
          display: inline-block;
          width: 320px;
          text-overflow: ellipsis;
          overflow: hidden;
          white-space: nowrap;
        }
      }
      .el-icon-delete {
        font-size: 15px;
        color: $mainColor;
        cursor: pointer;
      }
    }
  }
}
.right-content {
  width: calc(100% - 280px);
  float: right;
  position: relative;
  padding: 5px 0px 0px 5px;
  .handle-btn {
    width: 20px;
    height: 20px;
    cursor: pointer;
    background-size: 100%;
    background-image: url(~@/assets/image/icon/expand.svg);
    transform: rotateY(180deg);
    transform-origin: center;
    position: absolute;
    top: 7px;
    left: 8px;
    &:hover {
      background-image: url(~@/assets/image/icon/expand-a.svg);
    }
    &.expand {
      transform: rotateY(0deg);
      background-image: url(~@/assets/image/icon/expand.svg);

      &:hover {
        background-image: url(~@/assets/image/icon/expand-a.svg);
      }
    }
  }
  .el-checkbox-button__inner:hover {
    color: #606266;
  }
}
.initG6Div {
  overflow: auto;
  border-radius: 3px;
  border: 1px solid #eee;
  box-shadow: 0 1px 1px #ccc;
  position: relative;
}
/deep/ .el-tree > .el-tree-node {
  display: inline-block !important;
  min-width: 100%;
}
.right-content {
  .el-checkbox-button__inner {
    border: 0px;
    padding: 0px;
  }
}
.el-checkbox-button.is-checked .el-checkbox-button__inner {
  color: $mainColor;
  background-color: #ffffff;
}
.el-checkbox-button:first-child:last-child .el-checkbox-button__inner {
  border-left: 0px;
}

.g6-minimap-container {
  border: 1px solid #e2e2e2;
}
.g6-minimap-viewport {
  border: 2px solid rgb(25, 128, 255);
}
.g6-minimap {
  margin-top: -150px;
  float: right;
}
.allScreen {
  width: 100%;
  padding: 0;
}
.draw-enter-active,
.draw-leave-active {
  transition: all 0.3s ease;
}
.draw-enter,
.draw-leave-to {
  margin-left: -270px;
}
.lockAnim-enter-active,
.lockAnim-leave-active {
  transition: all 0.3s ease;
}
.lockAnim-enter,
.lockAnim-leave-to {
  margin-right: -400px;
}
.column-cell-class-name {
  cursor: pointer;
}
.high-dialog .el-dialog__body {
  padding: 10px 0;
}
.travel-btn {
  .el-button--small {
    width: 70px;
  }
}
.travel-pop {
  max-width: 220px;
}
.memo-list {
  .el-radio-button__inner {
    border: 0;
    font-size: 13px;
  }
  .el-radio-button__orig-radio:checked + .el-radio-button__inner {
    border: 0;
    background: none;
    color: $mainColor;
    box-shadow: none;
  }
  .el-radio-button:first-child .el-radio-button__inner {
    border: 0;
  }
  .el-radio-button:focus:not(.is-focus):not(:active):not(.is-disabled) {
    box-shadow: none;
  }
  .el-checkbox-button.is-checked .el-checkbox-button__inner {
    border: 0;
    box-shadow: none;
  }
  .el-checkbox-button--small .el-checkbox-button__inner {
    padding: 6px;
  }
  .organization-radio {
    label {
      width: 84px;
      text-align: center;
    }
  }
}
.lock-content {
  .el-submenu__title {
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
    height: 40px;
    line-height: 40px;
    padding-left: 8px !important;
  }
}
.g6-grid {
  transform: none !important;
}
#g6TableContainer {
  position: relative;
}
#g6TableContainer > :first-child {
  overflow: visible !important;
}

.tag-wrap {
  height: 40px;
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  color: #666666;
  padding-left: 20px;
}
.tag-list {
  height: 25px;
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  text-align: center;
}

.cstage-item {
  height: 20px;
  width: 60px;
  text-align: center;
  line-height: 20px;
  margin: 0 10px;
  font-size: 12px;
  border-radius: 5px;
  color: #666666;
}
.classify-item {
  height: 30px;
  width: 60px;
  display: flex;
  margin: 0 6px;
  flex-direction: row;
  line-height: 20px;
  text-align: center;
  align-items: center;
  color: #666666;
  span {
    line-height: 15px;
    height: 15px;
    width: 5px;
  }
  div {
    width: 55px;
    text-align: center;
  }
}

.input-wrap {
  display: flex;
  height: 40px;
  align-items: center;
}
</style>

<style>
.g6-tooltip {
  border: 1px solid #e2e2e2;
  border-radius: 4px;
  font-size: 12px;
  color: #545454;
  line-height: 20px;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 10px 8px;
  box-shadow: rgb(174, 174, 174) 0px 0px 10px;
}
</style>
