<template>
  <div class="content-wrap">
    <SplitPane v-model="splitWidth" min="50px">
      <div slot="left" class="leftCon" v-loading="navLoading">
        <div class="topNav">
          <div
            v-for="item in navData"
            :key="item.key"
            :class="typeActive == item.key ? 'active-style' : ''"
            @click="typeClick(item.key)"
          >
            <img
              v-if="typeActive == item.key"
              :src="require(`@/assets/image/jobCanvas/${item.activeImg}`)"
              alt=""
            />
            <img
              v-else
              :src="require(`@/assets/image/jobCanvas/${item.img}`)"
              alt=""
            />
            <p>{{ item.label }}</p>
          </div>
        </div>
        <div class="libCon">
          <operator-lib
            v-show="typeActive === 'operator'"
            :operatorData="operatorList"
            @dragstartHandler="dragstartHandler"
            @dragendHandler="dragendHandler"
            @updateOperator="updateOperator"
          ></operator-lib>
          <my-job
            v-show="typeActive === 'job'"
            ref="jobTree"
            :activeName="activeTab"
            @dbClickTree="dbClickTree"
            @meauClick="rightClickTree"
          ></my-job>
          <!-- <template-job
              v-show="typeActive === 'template'" ref="templateTree"
              :activeName="activeTab"
              @dbClickTree="dbClickTree"
              @meauClick="rightClickTree"
            ></template-job> -->
        </div>
      </div>
      <div slot="right" style="height: 100%" v-loading="fullscreenLoading">
        <div class="rightCon" v-if="tabList.length > 0">
          <SplitPane 
            v-model="splitHeight"
            min="0"
            mode="vertical"
            @on-move-start="moveStart"
          >
            <div style="height: 100%; position: relative" slot="top">
              <el-tabs
                v-model="activeTab"
                type="card"
                @tab-click="tabClick"
                class="headTab"
              >
                <!--  && jobinfoObj[activeTab].jobdata.graphInfoVO.vertexLst && jobinfoObj[activeTab].jobdata.graphInfoVO.vertexLst.length > 0 -->
                <toolbar-edit
                  class="toolbar"
                  v-if="
                    jobinfoObj[activeTab] &&
                    jobinfoObj[activeTab].jobdata &&
                    jobinfoObj[activeTab].jobdata.graphInfoVO
                  "
                  :jobStatus="
                    jobinfoObj[activeTab] &&
                    jobinfoObj[activeTab].jobdata &&
                    jobinfoObj[activeTab].jobdata.jobStatus
                  "
                  :taskType="
                    jobinfoObj[activeTab] && jobinfoObj[activeTab].taskType
                  "
                ></toolbar-edit>
                <el-tab-pane
                  v-for="el in tabList"
                  :key="el.jobId"
                  :label="el.jobName"
                  :name="el.jobId"
                  style="height: 100%"
                >
                  <span slot="label" :title="el.jobName" class="slot-label">
                    <i
                      v-show="
                        jobinfoObj[el.jobId] &&
                        jobinfoObj[el.jobId].editStatus === 1
                      "
                      class="editSign"
                    ></i>
                    {{ titleLength(el.jobName) }}
                    <el-icon><el-icon-close /></el-icon>
                  </span>
                  <!-- 作业版本 -->
                  <div
                    class="version-tip"
                    v-if="jobinfoObj[activeTab].taskType === 0"
                  >
                    V.{{
                      jobinfoObj[activeTab] &&
                      jobinfoObj[activeTab].jobdata &&
                      jobinfoObj[activeTab].jobdata.jobVersion
                    }}
                  </div>
                  <!-- 流程图 -->
                  <div
                    class="graph-container"
                    :ref="el.jobId + 'graphContainer'"
                    v-loading="loading"
                  >
                    <div
                      class="mount-topology"
                      :id="el.jobId + 'mount-topology'"
                      @dragenter="dragenterHandler"
                      @dragover="dragoverHandler"
                      @drop="dropHandler"
                    ></div>
                  </div>
                </el-tab-pane>
              </el-tabs>
              <div class="addtabBtn" @click="addTabClick">
                新建作业 <el-icon><el-icon-plus /></el-icon>
              </div>
            </div>
            <div slot="bottom" class="infoContent">
              <infoWrap
                ref="infoWrap"
                :jobData="
                  jobinfoObj[activeTab] && jobinfoObj[activeTab].jobdata
                "
                :taskType="
                  jobinfoObj[activeTab] && jobinfoObj[activeTab].taskType
                "
                :splitHeight.sync="splitHeight"
              ></infoWrap>
            </div>
          </SplitPane>
          <!-- 画布的右键菜单内容 -->
          <div
            v-show="canvasMenuShow"
            ref="canvasMenu"
            id="canvasMenu"
            class="model_right_menu"
            @contextmenu.prevent.prevent
          >
            <canvas-rightmenu
              v-show="canvasMenuShow"
              :taskType="
                jobinfoObj[activeTab] && jobinfoObj[activeTab].taskType
              "
              @canvasMenuHandler="canvasMenuHandler"
            ></canvas-rightmenu>
          </div>
        </div>
        <div v-else class="rightCon rightCon-nodata">
          <el-empty
            :image-size="500"
            :image="require(`@/assets/image/notext.png`)"
          >
            <el-button type="primary" size="small" @click="addTabClick"
              >新建作业</el-button
            >
          </el-empty>
        </div>
      </div>
    </SplitPane>
    <createJob
      :dialogVisible="createDialogShow"
      @getCreateInfo="getCreateInfo"
      :jobDetail="jobDetail"
      :quoteId="quoteId"
      @hideDialog="createDialogShow = false; quoteId = ''"
    ></createJob>
    <setTemplate
      :dialogVisible="templateDialogShow"
      @getTemplateInfo="getTemplateInfo"
      :templateDetail="templateDetail"
      @hideDialog="templateDialogShow = false"
    ></setTemplate>

    <!-- 输入算子 -->
    <importOperator
      ref="importDrawer"
      v-if="importOperator"
      :dialogVisible.sync="importOperator"
      :rule="formRule"
      :nodeID="operatorID"
      @configOk="configOk"
    ></importOperator>
    <!-- 输出算子 -->
    <outputOperator
      ref="outputDrawer"
      v-if="outputOperator"
      :dialogVisible.sync="outputOperator"
      :rule="formRule"
      :nodeID="operatorID"
      @configOk="configOk"
    ></outputOperator>
    <!-- 数据关联 -->
    <associateOperator
      ref="associateDrawer"
      v-if="associateOperator"
      :dialogVisible.sync="associateOperator"
      :rule="formRule"
      :nodeID="operatorID"
      @configOk="configOk"
    ></associateOperator>
    <!-- 自定义关联 -->
    <customAssociate
      ref="customAssociateDrawer"
      v-if="customAssociate"
      :dialogVisible.sync="customAssociate"
      :rule="formRule"
      :nodeID="operatorID"
      @configOk="configOk"
    ></customAssociate>
    <!-- 数据清洗 -->
    <dataCleaning
      ref="cleanDrawer"
      v-if="dataCleaning"
      :dialogVisible.sync="dataCleaning"
      :nodeID="operatorID"
      @configOk="configOk"
    ></dataCleaning>
    <!-- 数据转换 -->
    <dataTransform
      ref="transformDrawer"
      v-if="dataTransform"
      :dialogVisible.sync="dataTransform"
      :nodeID="operatorID"
      @configOk="configOk"
    ></dataTransform>
    <!-- 数据标识 -->
    <dataIdentification
      ref="tagDrawer"
      v-if="dataIdentification"
      :dialogVisible.sync="dataIdentification"
      :nodeID="operatorID"
      @configOk="configOk"
    ></dataIdentification>
    <!-- 数据比对 -->
    <dataComparison
      ref="comparisonDrawer"
      v-if="dataComparison"
      :dialogVisible.sync="dataComparison"
      :nodeID="operatorID"
      @configOk="configOk"
    ></dataComparison>
    <!-- 数据提取 -->
    <dataExtract
      ref="extractDrawer"
      v-if="dataExtract"
      :dialogVisible.sync="dataExtract"
      :nodeID="operatorID"
      @configOk="configOk"
    ></dataExtract>
    <!-- 字段合并 -->
    <fieldMerge
      ref="mergeDrawer"
      v-if="fieldMerge"
      :dialogVisible.sync="fieldMerge"
      :nodeID="operatorID"
      @configOk="configOk"
    ></fieldMerge>
    <!-- 字段拆分 -->
    <fieldSplit
      ref="splitDrawer"
      v-if="fieldSplit"
      :dialogVisible.sync="fieldSplit"
      :nodeID="operatorID"
      @configOk="configOk"
    ></fieldSplit>
    <!-- 数据加密、解密 -->
    <decryptAndEncryption
      ref="decryptAndEncryptDrawer"
      v-if="decryptAndEncryption"
      :dialogVisible.sync="decryptAndEncryption"
      :nodeID="operatorID"
      @configOk="configOk"
    ></decryptAndEncryption>
    <!-- 数据脱敏 -->
    <dataMasking
      ref="maskingDrawer"
      v-if="dataMasking"
      :dialogVisible.sync="dataMasking"
      :nodeID="operatorID"
      @configOk="configOk"
    ></dataMasking>
  </div>
</template>

<script>
import { Close as ElIconClose, Plus as ElIconPlus } from '@element-plus/icons'
import { Split } from 'iview'
if (window.__vue_app__) {
  window.__vue_app__.component('Split', Split)
}
import 'iview/dist/styles/iview.css'
import isEqual from 'lodash/isEqual'
import cloneDeep from 'lodash/cloneDeep'
import remove from 'lodash/remove'
import now from 'lodash/now'

import {
  getOperatorTemplateCategory,
  getjobInfoData,
  deleteJobData,
  exportJobData,
  gettemplateInfoData,
  savejobData,
  testRunJobData,
  testStopJobData,
  templateDeleteData,
  templateExportData,
  templateSaveAsData,
  canvasOpenData,
  canvasCloseData,
  canvasListData,
  jobCheck,
  operatorCheck,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
import { getAllInfo } from '@/utils/auth'

import myJob from './jobCanvasBox/myJob/index'
import operatorLib from './jobCanvasBox/operatorLib/index'
import templateJob from './jobCanvasBox/templateJob/index'
import createJob from './jobCanvasBox/createJob'
import setTemplate from './jobCanvasBox/setTemplate'
import infoWrap from './jobCanvasBox/infoWrap/index'
import canvasRightmenu from './jobCanvasBox/canvasRightmenu'
import importOperator from './jobOperator/importOperator' // 输入算子
import outputOperator from './jobOperator/outputOperator' // 输出算子
import dataCleaning from './jobOperator/dataCleaning' // 数据清洗算子
import associateOperator from './jobOperator/associateOperator' // 关联算子
import customAssociate from './jobOperator/customAssociate' // 自定义关联算子
import dataIdentification from './jobOperator/dataIdentification' // 数据标识
import dataExtract from './jobOperator/dataExtract' // 数据提取
import dataTransform from './jobOperator/dataTransform' // 数据转换
import dataComparison from './jobOperator/dataComparison' // 数据比对
import fieldMerge from './jobOperator/fieldMerge' // 字段合并
import fieldSplit from './jobOperator/fieldSplit' // 字段拆分
import decryptAndEncryption from './jobOperator/decryptAndEncryption' // 数据加密、解密
import dataMasking from './jobOperator/dataMasking' // 数据脱敏

import G6 from '@antv/g6'
import ToolbarEdit from './jobCanvasBox/antvg6/toolbar-edit' // 工具栏
import registerEdge from './jobCanvasBox/antvg6/edge'
import ccNode from './jobCanvasBox/antvg6/node'
import ccBehavior from './jobCanvasBox/antvg6/behavior'
import config from './jobCanvasBox/antvg6/config'
import theme from './jobCanvasBox/antvg6/theme'
import initGraph from './jobCanvasBox/antvg6/graph'
import utils from './jobCanvasBox/antvg6/utils'
import { setTimeout } from 'timers'
import { testRule } from './jobOperator/rule.js'

export default {
  components: {
    SplitPane,
    myJob,
    operatorLib,
    templateJob,
    ToolbarEdit,
    createJob,
    setTemplate,
    infoWrap,
    canvasRightmenu,
    importOperator,
    outputOperator,
    dataCleaning,
    associateOperator,
    customAssociate,
    dataIdentification,
    dataExtract,
    dataTransform,
    dataComparison,
    fieldMerge,
    fieldSplit,
    decryptAndEncryption,
    dataMasking,
    ElIconClose,
    ElIconPlus,
  },
  name: 'jobCanvas',
  data() {
    return {
      splitWidth: '212px',
      splitHeight: 1,
      // 左侧tab控制
      typeActive: 'operator',
      navData: [
        {
          key: 'operator',
          label: '算子',
          activeImg: 'operator_2.png',
          img: 'operator.png',
        },
        {
          key: 'job',
          label: '作业',
          activeImg: 'template_2.png',
          img: 'template.png',
        },
      ],

      activeTab: '', // 当前画布的id
      tabList: [],
      tabMap: {}, // 作业tab栏的canvasesId、jobId、jobName、taskType数据
      jobinfoObj: {}, // 已打开过的作业tab栏的数据
      navLoading: true,
      fullscreenLoading: true,
      // G6
      loading: true,
      loadingText: '请稍候，正在加载数据中...',
      graphMode: 'edit',
      graph: null,
      nodeMenuShow: false,
      canvasMenuShow: false,
      selectedNode: null,
      noteNodeIds: [],
      edgeMenuShow: false,
      selectedEdge: null,
      onresizeTimeout: null,
      nodesInClipboard: [],
      edgesInClipboard: [],
      jobGraphHistory: {}, // 撤销/还原的数据
      graphHistoryData: {},
      jobGraphLayout: {},
      layoutTypeList: [
        { guid: 'dagre', label: '层次布局', icon: '#icon-cengci' },
        { guid: 'grid', label: 'Grid布局', icon: '#icon-grid' },
        { guid: 'concentric', label: '同心圆布局', icon: '#icon-yuanxing' },
        { guid: 'circular', label: '环形布局', icon: '#icon-huanxing' },
      ],
      // 弹窗：作业新建，模板新建
      createDialogShow: false,
      jobDetail: {},
      quoteId: '',
      templateDialogShow: false,
      templateDetail: {},
      rightTreeOpr: '',

      operatorList: [],
      operatorID: {},
      formRule: [],
      importOperator: false,
      outputOperator: false,
      dataCleaning: false,
      associateOperator: false,
      customAssociate: false,
      dataIdentification: false,
      dataExtract: false,
      dataTransform: false,
      dataComparison: false,
      fieldMerge: false,
      fieldSplit: false,
      decryptAndEncryption: false,
      dataMasking: false,
      drawerMap: {
        // dialogVisible : ref
        importOperator: 'importDrawer',
        outputOperator: 'outputDrawer',
        dataCleaning: 'cleanDrawer',
        dataTransform: 'transformDrawer',
        associateOperator: 'associateDrawer',
        customAssociate: 'customAssociateDrawer',
        dataIdentification: 'tagDrawer',
        dataExtract: 'extractDrawer',
        dataComparison: 'comparisonDrawer',
        fieldMerge: 'mergeDrawer',
        fieldSplit: 'splitDrawer',
        decryptAndEncryption: 'decryptAndEncryptDrawer',
        dataMasking: 'maskingDrawer',
      },

      loadFlag: true, // 判断当前页面是否为首次加载
      queryValue: {}, // 页面中携带的参数信息
    }
  },
  computed: {
    selectedNodes() {
      let self = this
      let graph = self.graph
      if (graph && !graph.destroyed) {
        return graph.findAllByState('node', 'selected') || []
      } else {
        return []
      }
    },
    selectedEdges() {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        return graph.findAllByState('edge', 'selected') || []
      } else {
        return []
      }
    },
  },
  created() {
    this.setSplitWidth()
    // Promise.all ==》 要先获取到表单，再点开画布中的算子，以防拿不到表单规则
    Promise.all([
      this.getCanvasList(), // 获取当前已打开的任务列表
      this.getOperatorData(), // 获取算子目录 用于筛选表单规则
    ])
      .then((res) => {
        this.fullscreenLoading = false
        this.jumpPage() // 处理跳转事件
      })
      .catch((err) => {
        this.fullscreenLoading = false
      })

    // 键盘操作
    document.addEventListener('keydown', this.keydownFunc)
    let _this = this
    document.addEventListener('click', function () {
      _this.canvasMenuShow = false
    })
  },
  mounted() {
    ccNode.obj.ccCircle.sendThis(this)
    registerEdge(G6)
    ccNode.register(G6)
    ccBehavior.register(G6, this)
    this.clearHistoryData()
    window.onresize = () => {
      return (() => {
        this.onresizeHandler()
      })()
    }
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    // 重新获取打开的任务列表数据，移除在作业管理中进行删除的任务
    this.refreshCanvasList()
      .then((res) => {
        this.fullscreenLoading = false
        if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
          this.jumpPage() // 处理跳转事件
        }
      })
      .catch((err) => {
        this.fullscreenLoading = false
      })

    // 同时刷新作业tab栏数据，获取最新作业列表
    this.$refs.jobTree && this.$refs.jobTree.getTreeData()
    // 键盘操作
    document.addEventListener('keydown', this.keydownFunc)
  },
  deactivated() {
    this.loadFlag = true

    // 关闭作业窗口
    if (this.$refs.infoWrap) {
      this.splitHeightChange()
    }
    // 解除键盘监听事件
    document.removeEventListener('keydown', this.keydownFunc)
  },
  beforeDestroy() {
    // 解除键盘监听事件
    document.removeEventListener('keydown', this.keydownFunc)
  },
  methods: {
    setSplitWidth() {
      this.$nextTick(() => {
        if (
          document.getElementsByClassName('content-wrap') &&
          document.getElementsByClassName('content-wrap')[0]
        ) {
          let wrapWidth =
            document.getElementsByClassName('content-wrap')[0].clientWidth
          this.splitWidth = 212 / wrapWidth || '212px'
        }
      })
    },

    // 更新已打开tab页数据（对在作业管理中删除过的进行移除，防止操作报错）
    refreshCanvasList() {
      this.fullscreenLoading = true
      return new Promise((resolve, reject) => {
        canvasListData({
          userId: getAllInfo('userId'),
        })
          .then((response) => {
            let canvasList = response.data || []
            // 更新tabList的数据
            this.tabList = this.tabList.filter((itemTab) => {
              let flag = canvasList.some((item) => item.taskId == itemTab.jobId)
              console.log(flag)
              if (flag) {
                return true
              } else {
                // 删除与该模型相关的数据
                let jobId = itemTab.jobId
                delete this.jobinfoObj[jobId]
                delete this.tabMap[jobId]
                delete this.jobGraphHistory[jobId]
                delete this.jobGraphLayout[jobId]
                return false
              }
            })
            if (this.tabList.length === 0) {
              this.splitHeightChange()
            }

            // active中的tab页被移除时，打开新的tab页
            let isActiveExist = canvasList.some(
              (item) => item.taskId == this.activeTab
            )
            if (!isActiveExist && this.tabList.length > 0) {
              this.tabClick({ name: this.tabList[0].jobId })
            }

            // 正在打开的算子所在tab页若被移除，关闭算子
            let drawerVisible = Object.keys(this.drawerMap)
            drawerVisible.forEach((item) => {
              if (!this[item]) return
              let drawerRef = this.$refs[this.drawerMap[item]] // 当前打开的drawer
              let currentNode = canvasList.some(
                (item) => item.taskId == drawerRef.operatorID.taskId
              )
              if (!currentNode) {
                // 算子所在的tab页已移除，则关闭
                drawerRef.configDatas = drawerRef.getConfigDatas()
                this.closeCurrentDrawer()
              }
            })

            resolve(response)
          })
          .catch((error) => {
            reject('刷新任务模板接口报错' + error)
          })
      })
    },

    // 页面跳转
    jumpPage() {
      let params = this.$route.query || {}
      if (Object.keys(params).length == 0) return
      let isOpen = false
      isOpen =
        this.jobinfoObj[params.jobId] &&
        this.jobinfoObj[params.jobId].jobdata &&
        this.jobinfoObj[params.jobId].jobdata.jobId
          ? true
          : false

      /** 跳转来源: 1.作业管理 2.模板管理  */
      // (1)新增作业
      if (params.type == 'add') {
        this.addTabClick()
      }
      // (2)编辑(作业、模板)
      if (params.type == 'edit') {
        if (this.tabMap[params.jobId]) {
          // 已经在任务列表中
          this.activeTab = params.jobId
          if (isOpen) {
            // 已打开过
            this.flowFunc()
          } else {
            // 未打开过
            this.getCurJob()
          }
        } else {
          // 当前任务不在tabList中
          this.dbClickTree(params.jobId, params.jobName, params.taskType)
        }
      }
      // (3)查看作业执行记录(打开作业任务tab页，再打开信息窗口)
      if (params.type == 'history') {
        if (this.tabMap[params.jobId]) {
          this.activeTab = params.jobId
          if (isOpen) {
            // 已打开过
            this.flowFunc()
            this.jumpToHistory('history')
          } else {
            // 未打开过
            this.getCurJob().then((res) => {
              this.jumpToHistory('history')
            })
          }
        } else {
          console.log('当前任务不在tabList中')
          this.dbClickTree(
            params.jobId,
            params.jobName,
            params.taskType,
            'history'
          )
        }
      }
      // (4)模板引用(打开模板任务tab页，再打开新建任务弹框)
      if (params.type == 'quote') {
        if (this.tabMap[params.jobId]) {
          this.activeTab = params.jobId
          if (isOpen) {
            // 已打开过
            this.flowFunc()
          } else {
            // 未打开过
            this.getCurJob()
          }
        } else {
          this.dbClickTree(params.jobId, params.jobName, params.taskType)
        }
        this.jobDetail = {}
        this.quoteId = params.jobId || ''
        this.createDialogShow = true
      }

      this.$router.replace({}) // 清空地址栏的传参
      this.queryValue = Object.assign({}, this.$route.query)
    },
    // 监听键盘事件
    keydownFunc(e) {
      let _that = this
      _that.keyCode = e.keyCode
      _that.ctrlKey = e.ctrlKey
      // // F8--全部运行
      // if (e.keyCode === 119) {
      //   e.preventDefault();
      //   _that.runallHandler();
      // }
      // // F10--终止运行
      // if (e.keyCode === 121) {
      //   e.preventDefault();
      //   _that.stopallHandler();
      // }
      // // F7--框选
      // if (e.keyCode === 118) {
      //   e.preventDefault();
      //   _that.multiSelectHandler(event);
      // }
      // Ctrl+Z -- 撤销
      if (e.ctrlKey && e.keyCode === 90) {
        e.preventDefault()
        _that.undoHandler()
      }
      // Ctrl+Y -- 重做
      if (e.ctrlKey && e.keyCode === 89) {
        e.preventDefault()
        _that.redoHandler()
      }
      // Ctrl+S -- 保存
      if (e.ctrlKey && e.keyCode === 83) {
        e.preventDefault()
        _that.saveHandler()
      }
      // Ctrl+Del -- 清空
      if (e.ctrlKey && e.keyCode === 46) {
        e.preventDefault()
        _that.clearHandler()
      }
      // Ctrl+A键--全选
      if (e.ctrlKey && e.keyCode === 65) {
        e.preventDefault()
        let nodesAll = _that.graph.getNodes()
        nodesAll.forEach((node) => {
          node.setState('selected', true)
        })
        let edgesAll = _that.graph.getEdges()
        edgesAll.forEach((edge) => {
          edge.setState('selected', true)
        })
      }
      // Del键--删除  快捷键冲突
      if (
        (_that.selectedNodes.length > 0 || _that.selectedEdges.length > 0) &&
        e.keyCode === 46
      ) {
        e.preventDefault()
        _that.deleteHandler()
      }
      // Ctrl+C键--复制
      if (e.ctrlKey && e.keyCode === 67) {
        let text_c = window.getSelection().toString()
        if (text_c.length === 0 && _that.selectedNodes.length > 0) {
          e.preventDefault()
          _that.copyHandler()
        }
      }
      // Ctrl+V键--粘贴
      if (e.ctrlKey && e.keyCode === 86) {
        console.log(e.target.nodeName) // INPUT BODY
        let text_v = window.getSelection().toString()
        if (
          text_v.length === 0 &&
          e.target.nodeName !== 'INPUT' &&
          e.target.nodeName !== 'TEXTAREA' &&
          _that.nodesInClipboard.length > 0
        ) {
          e.preventDefault()
          _that.pasteHandler('component')
        }
      }
    },
    typeClick(key) {
      this.typeActive = key
    },
    // 算子目录
    getOperatorData() {
      return new Promise((resolve, reject) => {
        getOperatorTemplateCategory({})
          .then((response) => {
            resolve(response)
            this.navLoading = false
            this.operatorList = response.data || []
          })
          .catch((error) => {
            this.navLoading = false
            reject(error)
          })
      })
    },
    // 算子目录数据刷新
    updateOperator(val) {
      this.operatorList = val
    },
    // 新建作业
    addTabClick() {
      this.quoteId = ''
      this.jobDetail = {}
      this.createDialogShow = true
    },
    getCreateInfo(data, type) {
      this.quoteId = ''
      this.$refs.jobTree && this.$refs.jobTree.getTreeData()
      // 判断该tab页是否打开过
      let isOpen = false
      isOpen =
        this.jobinfoObj[data.jobId] &&
        this.jobinfoObj[data.jobId].jobdata &&
        this.jobinfoObj[data.jobId].jobdata.jobId
          ? true
          : false
      if (isOpen) {
        this.jobinfoObj[data.jobId].jobdata = data
        // 编辑任务成功后去除作业编辑状态
        this.jobinfoObj[data.jobId].editStatus = 0
        this.$forceUpdate()
        // 清除算子的编辑和校验图标
        this.jobinfoObj[data.jobId].jobdata &&
          this.jobinfoObj[data.jobId].jobdata.graphInfoVO.vertexLst &&
          this.jobinfoObj[data.jobId].jobdata.graphInfoVO.vertexLst.forEach(
            (item) => {
              this.$set(item, 'isChange', 0)
              this.$set(item, 'checkStatus', null)
              let nodeItem = this.graph.findById(item.id)
              if (!!nodeItem) {
                nodeItem.update(item)
              }
            }
          )
      }
      this.dbClickTree(data.jobId, data.jobName, type)
    },
    getTemplateInfo(data, type) {
      this.$refs.templateTree && this.$refs.templateTree.getTreeData()
      this.dbClickTree(data.jobId, data.jobName, type)
    },
    // 鼠标右键点击tree
    rightClickTree(opr, treeNode, type) {
      console.log(treeNode)
      this.rightTreeOpr = opr
      switch (opr) {
        case 'open':
        case 'edit':
          this.dbClickTree(treeNode.data, treeNode.name, type)
          break
        case 'remove':
          let isExited = false
          this.tabList.map((item) => {
            if (treeNode.data === item.jobId) {
              isExited = true
            }
          })
          if (isExited) {
            this.removeTab(treeNode.data)
            this.delJob(treeNode.data, type)
          } else {
            this.delJob(treeNode.data, type)
          }
          break
        case 'export':
          this.exportJob(treeNode.data, treeNode.name, type)
          break
        default:
          break
      }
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
    // 删除任务
    delJob(jobId, type) {
      let API =
        type === 0
          ? deleteJobData({ jobList: [jobId], userName: this.getUserName() })
          : templateDeleteData({ list: [jobId] })
      return new Promise((resolve, reject) => {
        API.then((response) => {
          resolve(response)
          this.$message.success('删除成功')
          type === 0
            ? this.$refs.jobTree.getTreeData()
            : this.$refs.templateTree.getTreeData()
        }).catch((error) => {
          reject('删除接口报错' + error)
        })
      })
    },
    // 导出任务
    exportJob(jobId, jobName, type) {
      let API =
        type === 0
          ? exportJobData({ jobList: [jobId] })
          : templateExportData({ list: [jobId] })
      return new Promise((resolve, reject) => {
        API.then((response) => {
          resolve(response)
          const blob = new Blob([response], {
            type: 'application/binary;charset=utf-8',
          })
          let fileName =
            type === 0 ? `${jobName}-1.job` : `${jobName}-1.template`
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        }).catch((error) => {
          reject('导出接口报错' + error)
        })
      })
    },

    // 打开标签页
    dbClickTree(data, label, type, jumpType) {
      console.log('dbClickTree', data, label, type, jumpType)
      let isExited = false
      this.tabList.map((item) => {
        if (data === item.jobId) {
          isExited = true
          item.jobName = label
          item.taskType = type
        }
      })
      console.log('isExited', isExited)
      if (!isExited) {
        this.openCanvas(data, label, type, jumpType)
      } else {
        this.tabClick({ name: data }, jumpType)
      }
    },
    // 关闭标签页
    removeTab(jobId) {
      if (
        this.jobinfoObj[jobId] &&
        this.jobinfoObj[jobId].editStatus &&
        this.jobinfoObj[jobId].editStatus === 1
      ) {
        this.$confirm('是否保存已编辑内容?', '提示', {
          confirmButtonText: '去保存',
          cancelButtonText: '不保存',
          type: 'warning',
        })
          .then(() => {})
          .catch(() => {
            this.closeTabFunc(jobId)
          })
      } else {
        this.closeTabFunc(jobId)
      }
    },
    closeTabFunc(jobId) {
      let canvasesId = this.tabMap[jobId].canvasesId
      return new Promise((resolve, reject) => {
        canvasCloseData({
          canvasesId: canvasesId,
        })
          .then((response) => {
            resolve(response)
            if (this.activeTab === jobId) {
              this.tabList.forEach((tab, index) => {
                if (tab.jobId === jobId) {
                  let nextTab =
                    this.tabList[index + 1] || this.tabList[index - 1]
                  if (nextTab) {
                    this.activeTab = nextTab.jobId
                    this.tabClick({ name: nextTab.jobId })
                  }
                }
              })
              // 删除与该模型相关的数据
              delete this.jobinfoObj[jobId]
              delete this.tabMap[jobId]
              delete this.jobGraphHistory[jobId]
              delete this.jobGraphLayout[jobId]
            }
            this.tabList = this.tabList.filter((tab) => tab.jobId !== jobId)
            if (this.tabList.length === 0) {
              this.splitHeightChange()
            }
          })
          .catch((error) => {
            reject('打开任务模板接口报错' + error)
          })
      })
    },
    // 格式化标签名称显示
    titleLength(val) {
      if (val && val.length > 10) {
        let str = ''
        str = val.substring(0, 10) + '...'
        return str
      }
      return val
    },

    // 关闭作业信息窗口
    splitHeightChange() {
      this.$refs.infoWrap && (this.$refs.infoWrap.infoIndex = '')
      this.$refs.infoWrap && (this.$refs.infoWrap.fieldBloodVisible = false)
      this.splitHeight = 1
      this.onresizeHandler() // 解决画布高度不还原的情况，重新计算
    },

    // 切换标签页
    tabClick(tab, jumpType) {
      // 关闭作业窗口
      this.splitHeightChange()
      this.activeTab = tab.name
      // 判断该tab页是否打开过
      let isOpen = false
      isOpen =
        this.jobinfoObj[this.activeTab] &&
        this.jobinfoObj[this.activeTab].jobdata &&
        this.jobinfoObj[this.activeTab].jobdata.jobId
          ? true
          : false
      // console.log(isOpen)
      if (!isOpen) {
        // 未打开过
        this.getCurJob().then((res) => {
          this.jumpToHistory(jumpType)
        })
      } else {
        // 已打开过
        this.flowFunc()
        if (this.rightTreeOpr === 'edit') {
          this.editHandler()
        }
        this.jumpToHistory(jumpType)
      }
    },
    // 从作业管理执行记录跳转过来(要在打开tab页获取到数据后再打开执行记录)
    jumpToHistory(jumpType) {
      if (jumpType && jumpType == 'history') {
        this.setSplitWidth()
        this.$nextTick(() => {
          this.splitHeight = 0.6
          this.$refs.infoWrap.infoIndex = 'record'
          this.$refs.infoWrap.fieldBloodVisible = false
        })
      }
    },
    // 获取单个标签页数据
    getCurJob(type) {
      this.loading = true
      let api = null
      if (this.jobinfoObj[this.activeTab].taskType === 0) {
        api = getjobInfoData({
          jobId: this.activeTab,
          userName: this.getUserName(),
        })
      } else {
        api = gettemplateInfoData({
          jobId: this.activeTab,
        })
      }
      return new Promise((resolve, reject) => {
        api
          .then((response) => {
            if (response.data) {
              this.$nextTick(() => {
                this.$set(this.jobinfoObj[this.activeTab], 'jobdata', {})
                this.jobinfoObj[this.activeTab].jobdata = response.data
                this.flowFunc()
                // “rightClickTree”--tree右键编辑时，需要先打开该任务获取到信息，再打开编辑弹窗
                if (this.rightTreeOpr === 'edit') {
                  this.editHandler()
                }
                this.$forceUpdate()
              })
              if (type && type === 'refresh') {
                this.$message.success('刷新成功')
                this.$nextTick(() => {
                  this.jobinfoObj[this.activeTab].editStatus = 0
                  this.$forceUpdate()
                })
              }
            }

            resolve(response)
            this.loading = false
          })
          .catch((error) => {
            this.$set(this.jobinfoObj[this.activeTab], 'jobdata', null)
            this.loading = false
            reject('任务查询接口报错' + error)
          })
      })
    },
    flowFunc() {
      console.log(this.jobinfoObj[this.activeTab])
      this.$nextTick(() => {
        let graphData = {
          nodes: this.jobinfoObj[this.activeTab].jobdata.graphInfoVO.vertexLst,
          edges: this.jobinfoObj[this.activeTab].jobdata.graphInfoVO.edges,
        }
        this.initG6(this.activeTab, graphData)
        // 更新graph的zoom
        if (
          this.jobinfoObj[this.activeTab].zoomRatio &&
          this.jobinfoObj[this.activeTab].zoomRatio !== 1
        ) {
          this.graph.zoomTo(this.jobinfoObj[this.activeTab].zoomRatio)
        }
      })
    },

    // 获取已打开的画布列表
    getCanvasList() {
      this.fullscreenLoading = true
      let arr = []
      this.tabList = []
      return new Promise((resolve, reject) => {
        canvasListData({
          userId: getAllInfo('userId'),
        })
          .then((response) => {
            this.tabMap = {}
            response.data &&
              response.data.forEach((item) => {
                // 数据组装
                this.jobinfoObj[item.taskId] = Object.assign(
                  {},
                  {
                    editStatus: 0,
                    zoomRatio: 1,
                    jobId: item.taskId,
                    taskType: item.type,
                    jobdata: {},
                  }
                )
                this.$set(this.jobGraphLayout, item.taskId, {
                  guid: '',
                  label: '',
                })
                this.$set(this.jobGraphHistory, item.taskId, {
                  historyData: '',
                  historyIndex: 0,
                  undoCount: 0,
                  pasteCount: 0,
                })
                arr.push({
                  jobId: item.taskId,
                  jobName: item.taskName,
                  taskType: item.type,
                })
                this.tabMap[item.taskId] = {
                  canvasesId: item.canvasesId,
                  jobId: item.taskId,
                  jobName: item.taskName,
                  taskType: item.type,
                }
              })
            this.tabList = arr
            // 默认打开第一个标签页
            if (this.tabList.length > 0) {
              this.activeTab = this.tabList[0].jobId
              // 获取当前tab内容
              this.getCurJob()
            }

            resolve(response)
          })
          .catch((error) => {
            reject('打开任务模板接口报错' + error)
          })
      })
    },
    // 打开画布
    openCanvas(id, name, type, jumpType) {
      return new Promise((resolve, reject) => {
        canvasOpenData({
          taskId: id,
          taskName: name,
          type: type,
          userId: getAllInfo('userId'),
          userName: getAllInfo('userName'),
        })
          .then((response) => {
            resolve(response)
            this.activeTab = id
            this.tabList.unshift({
              jobId: id,
              jobName: name,
              taskType: type,
            })
            this.tabMap[id] = {
              canvasesId: response.data,
              jobId: id,
              jobName: name,
              taskType: type,
            }
            this.jobinfoObj[id] = {
              editStatus: 0,
              zoomRatio: 1,
              jobId: id,
              taskType: type,
              jobdata: {},
            }
            this.$set(this.jobGraphLayout, this.activeTab, {
              guid: '',
              label: '',
            })
            this.$set(this.jobGraphHistory, this.activeTab, {
              historyData: '',
              historyIndex: 0,
              undoCount: 0,
              pasteCount: 0,
            })
            this.tabClick({ name: id }, jumpType)
            console.log(this.tabList)
          })
          .catch((error) => {
            reject('打开任务模板接口报错' + error)
          })
      })
    },
    /* 初始化G6 */
    initG6(id, graphData) {
      let self = this
      if (self.graph) {
        self.graph.destroy()
      }
      // 图画布的定义
      let graphContainer =
        self.$refs[id + 'graphContainer'] &&
        self.$refs[id + 'graphContainer'][0]
      // console.log(graphContainer, graphContainer.clientWidth, graphContainer.clientHeight)
      let graphWidth = graphContainer.clientWidth
      let graphHeight =
        graphContainer.clientHeight === 0
          ? window.innerHeight
          : graphContainer.clientHeight

      // 算子右键菜单
      const contextMenu = new G6.Menu({
        className: 'node-right-menu',
        itemTypes: ['node'],
        getContent(evt, graph) {
          let clickNode = evt.item
          /** 1. 右键节点时对该节点添加上选中效果 */
          // window.event.ctrlKey/evt.originalEvent.ctrlKey 判断当前是否有按下ctrl键执行多选操作
          if (!window.event.ctrlKey) {
            self.graph.findAllByState('node', 'selected').forEach((node) => {
              node.setState('selected', false)
            })
          }
          clickNode.setState('selected', true)
          // 隐藏画布菜单
          self.canvasMenuShow = false

          let node = evt.item.getModel()
          let menuStr = ''
          // 选择单个节点时
          if (self.selectedNodes.length <= 1) {
            menuStr = `
        <ul class='one-node'>
          <li type='edit'><i class='el-icon-edit-outline'></i>编辑</li>
          <li type='copy'><i class='el-icon-copy-document'></i>复制</li>
          <li type='delete'><i class='el-icon-delete'></i>删除</li>
        </ul>
      `
          }
          // 选择多个节点时
          if (self.selectedNodes.length > 1) {
            menuStr = `
        <ul class='more-nodes'>
          <li type='copy'><i class='el-icon-copy-document'></i>复制</li>
          <li type='delete'><i class='el-icon-delete'></i>删除</li>
          <li class='line'></li>
          <li type='horizontal'><i class='el-icon-circle-check'></i>横向对齐</li>
          <li type='vertical'><i class='el-icon-circle-check'></i>纵向对齐</li>
        </ul>
      `
          }
          return menuStr
        },
        handleMenuClick: (target, item) => {
          let node = item.getModel()
          switch (target.type) {
            case 'edit':
              self.nodeDbShow(node)
              break
            case 'copy':
              self.copyHandler()
              break
            case 'delete':
              self.deleteHandler()
              break
            // case "check":
            //   /**
            //    * 算子校验
            //    * params: taskId, operatorConfigId
            //    */
            //   this.operatorCheck(id, node.id)
            //   break;
            case 'horizontal':
              let horizontalObj = {
                type: 'dagre',
                rankdir: 'LR',
                nodesep: 20,
                ranksep: 20,
                controlPoints: true,
              }
              self.graph.updateLayout(horizontalObj)
              break
            case 'vertical':
              let verticalObj = {
                type: 'dagre',
                rankdir: 'TB',
                nodesep: 20,
                ranksep: 20,
                controlPoints: true,
              }
              self.graph.updateLayout(verticalObj)
              break
            default:
              break
          }
        },
      })
      let plugins = [contextMenu]
      // Modes
      let modes = {
        edit: [
          'drag-node',
          'drag-canvas',
          {
            type: 'tooltip', // 校验结果提示
            formatText(model) {
              return model.checkMessage
            },
            shouldBegin(e) {
              let model = e.item.getModel()
              return model.checkStatus == 2
            },
          },
          {
            type: 'activate-relations',
            trigger: 'mouseenter',
            activeState: 'highlight',
            inactiveState: 'inhighlight',
          }, // 相邻节点高亮配置
          'zoom-canvas',
          {
            type: 'click-select',
            trigger: 'ctrl',
            multiple: true,
          },
          {
            type: 'brush-select',
            trigger: 'control', // FIXME... G6 bug: ['ctrl', 'control'] only 'control' effetcs
            includeEdges: false,
          },
          // 自定义Behavior
          'hover-event-edit',
          'click-event-edit',
          'keyup-event',
          'drag-event-edit',
          'keyup-event-edit',
          'drag-add-edge',
        ],
        multiSelect: [
          {
            type: 'brush-select',
            trigger: 'drag',
            onSelect(nodes) {
              console.log(nodes)
              this.graph.setMode('edit')
            },
          },
        ],
      }
      /* 生成图 */
      console.log(self.jobGraphLayout)
      self.graph = initGraph.commonGraph(G6, {
        container: id + 'mount-topology',
        width: graphWidth, // 600, // graphWidth
        height: graphHeight, // 500, // graphHeight
        graphData: graphData,
        graphMode: self.graphMode,
        modes: modes,
        plugins: plugins,
        // layout: {
        //   type: self.jobGraphLayout[id].guid
        // }
      })
      console.log(self.graph)
      // 监听鼠标滚轮事件
      self.graph.on('wheelzoom', (e) => {
        if (e) {
          self.jobinfoObj[id].zoomRatio = self.graph.getZoom()
        }
      })
      self.graph.$C = config
      self.graph.setMode(self.graphMode)
      self.graph.refresh()
      self.getCurNodeEdge()
      self.graph.get('canvas').set('localRefresh', false) // 关闭局部渲染，为了解决拖拽节点时label文字出现阴影
    },
    // G6暴露给外部的接口
    refreshGraph() {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        graph.refresh()
      }
    },
    getGraphData() {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        // FIXME... graph.uncombo() 后，combos 依旧存在 graph.save() 中。
        let { nodes, edges, groups, combos } = graph.save()
        let nodeComboIds = []
        nodes.forEach((node) => {
          let nodeComboId = node.comboId
          if (
            typeof nodeComboId !== 'undefined' &&
            nodeComboIds.indexOf(nodeComboId) < 0
          ) {
            nodeComboIds.push(nodeComboId)
          }
        })
        graph.findAll('combo', (combo) => {
          let comboId = combo.get('model').id
          if (nodeComboIds.indexOf(comboId) < 0) {
            console.log('G6 bug')
            remove(combos, (combo) => {
              return combo.id === comboId
            })
          }
        })
        return { nodes: nodes, edges: edges, groups: groups, combos: combos }
      } else {
        return { nodes: [], edges: [], groups: [], combos: [] }
      }
    },
    changeGraphData(data) {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        graph.changeData(data)
      }
    },
    // 实时监听窗口大小变化
    onresizeHandler() {
      this.onresizeTimeout && clearTimeout(this.onresizeTimeout)
      this.onresizeTimeout = setTimeout(() => {
        let graph = this.graph
        if (graph && !graph.destroyed) {
          let graphContainer = this.$refs[this.activeTab + 'graphContainer'][0]
          if (
            !graphContainer ||
            !graphContainer.scrollWidth ||
            !graphContainer.scrollHeight
          )
            return
          // console.log(graphContainer)
          let graphWidth = graphContainer.clientWidth
          let graphHeight = graphContainer.clientHeight
          graph.changeSize(graphWidth, graphHeight)
        }
      })
    },
    // 获取当前页面中的节点和边
    getCurNodeEdge() {
      let node_edge = this.getGraphData()
      console.log('getGraphData节点和边', node_edge)
      this.jobinfoObj[this.activeTab].jobdata.graphInfoVO.vertexLst =
        node_edge.nodes
      this.jobinfoObj[this.activeTab].jobdata.graphInfoVO.edges =
        node_edge.edges
    },
    // 画布右键菜单中的操作事件
    canvasMenuHandler(type) {
      switch (type) {
        case 'refresh':
          this.refreshHandler()
          break
        case 'edit':
          this.editHandler()
          break
        case 'save':
          this.saveHandler()
          break
        case 'check':
          this.jobCheckHandler()
          break
        case 'paste':
          this.pasteHandler()
          break
        case 'multiselect':
          this.multiselectHandler()
          break
        case 'clear':
          this.clearHandler()
          break
        case 'saveImg':
          this.savetoimageHandler()
          break
        case 'template':
          this.settotemplateHandler()
          break
        default:
          break
      }
    },

    // 记录每一次动作
    addHistoryData(key, value) {
      this.graphHistoryData[key] = value
    },
    getHistoryData(key) {
      return this.graphHistoryData[key]
    },
    removeHistoryData(key) {
      delete this.graphHistoryData[key]
    },
    clearHistoryData() {
      this.graphHistoryData = {}
    },

    // 拖拽
    dragstartHandler(event, nodeType) {
      event.dataTransfer.setData('Text', JSON.stringify(nodeType))
    },
    dragendHandler() {},
    dragenterHandler(event) {
      event.preventDefault()
    },
    dragoverHandler(event) {
      event.preventDefault()
    },
    dropHandler(event) {
      event.preventDefault()
      let nodeTypeStr = event.dataTransfer.getData('Text')
      try {
        if (nodeTypeStr) {
          let nodeType = JSON.parse(nodeTypeStr)
          console.log('nodeType', nodeType)
          let clientX = event.clientX
          let clientY = event.clientY
          this.addNode(clientX, clientY, nodeType)
        }
      } catch (error) {
        console.log(error)
      }
    },
    addNode(clientX, clientY, nodeType) {
      let graph = this.graph
      let anchorPoints = [
        [0.5, 0],
        [1, 0.5],
        [0.5, 1],
        [0, 0.5],
      ]
      if (graph && !graph.destroyed) {
        // ************** 记录【添加节点】前的数据状态 start **************
        this.jobGraphHistory[this.activeTab].historyData = JSON.stringify(
          graph.save()
        )
        let key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex
        }`
        this.addHistoryData(
          key,
          this.jobGraphHistory[this.activeTab].historyData
        )
        // ********* 记录【添加节点】前的数据状态 end **********

        let droppoint = graph.getPointByClient(clientX, clientY)
        let labelArr = this.jobinfoObj[
          this.activeTab
        ].jobdata.graphInfoVO.vertexLst.map((el) => {
          return el.label
        })
        let label = this.getCopyedName(nodeType.displayName, labelArr)
        let node = graph.addItem('node', {
          id: utils.generateUUID(),
          x: droppoint.x,
          y: droppoint.y,
          type: 'cc-circle',
          size: [45, 45],
          img: nodeType.img,
          icon: {
            img: nodeType.img,
            show: true,
            width: 44,
            height: 44,
            cursor: 'pointer',
          },
          width: 46,
          height: 46,
          anchorPoints: anchorPoints,
          label: label,
          labelCfg: {
            position: 'bottom',
            style: {
              fill: '#96b2c3',
            },
          },
          style: {
            fill: !nodeType.img ? nodeType.backgroundColor || '#FF9999' : '',
          },
          opeType: nodeType.opeType, // 算子大类型
          smallOpeType: nodeType.smallOpeType, // 算子小类(格转中)
          temId: nodeType.temId,
          temName: nodeType.temName,
          displayName: nodeType.displayName,
          // dynamicFields: nodeType.dynamicFields,    // 算子的form配置规则
        })
        if (node) {
          this.$nextTick(() => {
            this.jobinfoObj[this.activeTab].editStatus = 1
            this.$forceUpdate()
          })

          this.getCurNodeEdge()
          graph.refreshItem(node)
          // this.newNode = node;

          //********* 记录【添加节点】后的数据状态 start ***********
          // 如果当前点过【撤销】了，【添加节点】后将取消【重做】功能
          // 重置undoCount，【添加节点】后的数据状态给(当前所在historyIndex + 1)，且清空这个时间点之后的记录
          if (this.jobGraphHistory[this.activeTab].undoCount > 0) {
            this.jobGraphHistory[this.activeTab].historyIndex =
              this.jobGraphHistory[this.activeTab].historyIndex -
              this.jobGraphHistory[this.activeTab].undoCount // 此时的historyIndex应当更新为【撤销】后所在的索引位置
            for (
              let i = 1;
              i <= this.jobGraphHistory[this.activeTab].undoCount;
              i++
            ) {
              let key = `graph_history_${this.activeTab}_${
                this.jobGraphHistory[this.activeTab].historyIndex + i
              }`
              this.removeHistoryData(key)
            }
            this.jobGraphHistory[this.activeTab].undoCount = 0
          }
          // 记录【添加节点】后的数据状态
          this.jobGraphHistory[this.activeTab].historyIndex += 1
          let key = `graph_history_${this.activeTab}_${
            this.jobGraphHistory[this.activeTab].historyIndex
          }`
          this.jobGraphHistory[this.activeTab].historyData = JSON.stringify(
            graph.save()
          )
          this.addHistoryData(
            key,
            this.jobGraphHistory[this.activeTab].historyData
          )
          //********* 记录【添加节点】后的数据状态 start ***********
        }
      }
    },
    // 节点label名称不重复
    getCopyedName(oName, filenames, suffix = '-') {
      if (filenames.indexOf(oName) > -1) {
        oName += '-'
        let index, root
        let match = new RegExp(`${suffix}(\\d+)?$`).exec(oName)
        // 1、求出oName的索引值和词根（不含后缀和索引的源文件名）
        if (match) {
          if (match[1]) index = parseInt(match[1])
          else index = 0

          root = oName.slice(0, match.index)
        } else {
          index = 0
          root = oName
        }
        console.log('被复制的词根：', root, '被复制的索引：', index)

        // 2、根据词根，获得的当前数组下的相同词根 索引列表，纯词根（没有后缀）不在范围内，因为复制的新名字必然有词根
        const reg = new RegExp(`^${root}${suffix}([1-9][0-9]*)?$`)
        let indexs = []
        // console.log(filenames)
        filenames &&
          filenames.forEach((item) => {
            match = reg.exec(item)
            // console.log(match)
            if (match) {
              const i = match[1] ? parseInt(match[1]) : 1
              indexs.push(i)
            }
          })
        // indexs理论上不会有重复的值，若原数组中有重名的，需做"去重"处理

        // 3、寻找可用的index
        // 从indexs找出与index+1相等的值  如果不存在，新的文件名即为root+suffix+(index+1)；如果存在，继续找出index+2的值，直到发现一个index+n在数组中不存在
        indexs.sort((a, b) => a - b)
        index++
        for (let i = 0, len = indexs.length; i < len; i++) {
          if (indexs[i] === index) index++
          else if (indexs[i] > index) break
        }
        // console.log(index)
        return root + suffix + index
      } else {
        return oName
      }
    },

    /**
     * 工具栏相关方法
     */
    // 作业运行
    testrunHandler() {
      // 1、编辑状态的作业 需要先保存，保存成功后再校验，全部校验成功后才能运行
      if (
        this.jobinfoObj[this.activeTab] &&
        this.jobinfoObj[this.activeTab].editStatus &&
        this.jobinfoObj[this.activeTab].editStatus === 1
      ) {
        this.$confirm(
          '当前作业处于编辑状态，需要保存并校验成功后才能发起运行，是否保存已编辑内容?',
          '提示',
          {
            confirmButtonText: '去保存',
            cancelButtonText: '不保存',
            type: 'warning',
          }
        )
          .then(() => {
            // 保存并校验成功后再运行
            this.saveHandler()
              .then((response) => {
                console.log('response', response)
                // 全部校验成功，去运行
                if (response.data.suc) {
                  this.jobRun(response.data.taskId)
                } else {
                  setTimeout(() => {
                    this.$message.error('作业流程存在异常：不能运行')
                  }, 1000)
                }
              })
              .catch((err) => {
                // 保存异常
                console.log('err', err)
              })
          })
          .catch(() => {
            // 不保存
          })
      }
      // 2、已保存的作业，先校验，全部成功之后才能运行
      else {
        this.jobCheckFun(this.activeTab).then((response) => {
          if (response.data.suc) {
            // 全部校验成功
            this.jobRun(response.data.taskId)
          } else {
            setTimeout(() => {
              this.$message.error('作业流程存在异常：不能运行')
            }, 1000)
          }
        })
      }
    },
    jobRun(jobId) {
      if (
        this.jobinfoObj[jobId].taskType === 0 &&
        this.jobinfoObj[jobId].jobdata.jobStatus === 0
      ) {
        return new Promise((resolve, reject) => {
          testRunJobData({
            jobId: jobId,
          })
            .then((response) => {
              resolve(response)
              this.$message.success('作业运行成功')
              this.$set(this.jobinfoObj[jobId].jobdata, 'jobStatus', 1)
              this.$forceUpdate()
            })
            .catch((error) => {
              reject('测试运行接口报错' + error)
            })
        })
      }
    },
    // 运行终止
    teststopHandler() {
      if (
        this.jobinfoObj[this.activeTab].taskType === 0 &&
        this.jobinfoObj[this.activeTab].jobdata.jobStatus === 1
      ) {
        return new Promise((resolve, reject) => {
          testStopJobData({
            jobId: this.activeTab,
          })
            .then((response) => {
              resolve(response)
              this.$message.success('终止运行成功')
              this.$set(this.jobinfoObj[this.activeTab].jobdata, 'jobStatus', 0)
              this.$forceUpdate()
            })
            .catch((error) => {
              reject('测试终止接口报错' + error)
            })
        })
      }
    },
    testlogHandler() {},
    undoHandler() {
      if (
        this.jobGraphHistory[this.activeTab].historyIndex > 0 &&
        this.jobGraphHistory[this.activeTab].historyIndex -
          (this.jobGraphHistory[this.activeTab].undoCount + 1) >=
          0
      ) {
        this.jobinfoObj[this.activeTab].editStatus = 1
        this.jobGraphHistory[this.activeTab].undoCount += 1
        let key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex -
          this.jobGraphHistory[this.activeTab].undoCount
        }`
        this.jobGraphHistory[this.activeTab].historyData = JSON.parse(
          this.getHistoryData(key)
        )
        this.changeGraphData(this.jobGraphHistory[this.activeTab].historyData)
        this.refreshGraph()
        this.getCurNodeEdge()
      }
    },
    redoHandler() {
      if (this.jobGraphHistory[this.activeTab].undoCount > 0) {
        this.jobinfoObj[this.activeTab].editStatus = 1
        let key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex -
          this.jobGraphHistory[this.activeTab].undoCount +
          1
        }`
        this.jobGraphHistory[this.activeTab].historyData = (this.getHistoryData(
          key
        ) &&
          JSON.parse(this.getHistoryData(key))) || { nodes: [], edges: [] }
        this.changeGraphData(this.jobGraphHistory[this.activeTab].historyData)
        this.jobGraphHistory[this.activeTab].undoCount -= 1
        this.refreshGraph()
        this.getCurNodeEdge()
      }
    },
    multiselectHandler() {
      event.target && (event.target.style.backgroundColor = '#EEEEEE')
      if (this.graph.getCurrentMode() === 'multiSelect') {
        this.$message({
          showClose: true,
          message: '当前已是框选模式',
          type: 'warning',
        })
        return false
      }
      this.graph.setMode('multiSelect')
    },
    copyHandler() {
      // 获取被复制的算子和连线的原始数据
      this.nodesInClipboard = []
      this.edgesInClipboard = []
      for (let i = 0; i < this.selectedNodes.length; i++) {
        let model = this.selectedNodes[i].getModel()
        this.nodesInClipboard.push(model)
      }
      for (let i = 0; i < this.selectedEdges.length; i++) {
        let model = this.selectedEdges[i].getModel()
        this.edgesInClipboard.push(model)
      }
      this.jobGraphHistory[this.activeTab].pasteCount = 0
    },
    pasteHandler(type) {
      this.jobGraphHistory[this.activeTab].pasteCount += 1 // 连续paste次数统计
      let graph = this.graph
      let pastedata = utils.componetsPaste(
        this.nodesInClipboard,
        this.edgesInClipboard
      )
      let nodesInClipboard = pastedata.nodes
      let edgesInClipboard = pastedata.edges
      if (graph && !graph.destroyed && nodesInClipboard.length > 0) {
        // ************** 记录【粘贴】前的数据状态 start **************
        let historyData = JSON.stringify(graph.save())
        let key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex
        }`
        this.addHistoryData(key, historyData)
        // ************** 记录【粘贴】前的数据状态 end **************
        // 开始粘贴
        let newModel = null,
          modelItem = null,
          labelArr = [],
          label = ''
        this.jobinfoObj[this.activeTab].jobdata.graphInfoVO.vertexLst.forEach(
          (item) => {
            labelArr.push(item.label)
          }
        )
        for (let i = 0; i < nodesInClipboard.length; i++) {
          let node = nodesInClipboard[i]
          label = this.getCopyedName(node.label, labelArr)
          newModel = {
            ...node,
            label: label,
          }
          modelItem = graph.addItem('node', newModel)
          graph.refreshItem(modelItem)
        }
        for (let i = 0; i < edgesInClipboard.length; i++) {
          let edge = edgesInClipboard[i]
          newModel = {
            ...edge,
          }
          modelItem = graph.addItem('edge', newModel)
          graph.refreshItem(modelItem)
        }
        this.jobinfoObj[this.activeTab].editStatus = 1
        this.getCurNodeEdge()
        // ************** 记录【粘贴】后的数据状态 start **************
        // 如果当前点过【撤销】了，【粘贴】后将取消【重做】功能
        // 重置undoCount，【粘贴】后的数据状态给(当前所在historyIndex + 1)，且清空这个时间点之后的记录
        if (this.jobGraphHistory[this.activeTab].undoCount > 0) {
          this.jobGraphHistory[this.activeTab].historyIndex =
            this.jobGraphHistory[this.activeTab].historyIndex -
            this.jobGraphHistory[this.activeTab].undoCount // 此时的historyIndex应当更新为【撤销】后所在的索引位置
          for (let i = 1; i <= this.undoCount; i++) {
            let key = `graph_history_${this.activeTab}_${
              this.jobGraphHistory[this.activeTab].historyIndex + i
            }`
            this.removeHistoryData(key)
          }
          this.jobGraphHistory[this.activeTab].undoCount = 0
        }
        // 存储【粘贴】后的数据状态
        this.jobGraphHistory[this.activeTab].historyIndex += 1
        key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex
        }`
        let currentData = JSON.stringify(graph.save())
        this.addHistoryData(key, currentData)
        // ************** 记录【粘贴】后的数据状态 end **************
      }
    },
    deleteHandler() {
      let graph = this.graph
      let selectedNodes = graph.findAllByState('node', 'selected') || []
      let selectedEdges = graph.findAllByState('edge', 'selected') || []
      if (selectedNodes.length > 0 || selectedEdges.length > 0) {
        this.jobinfoObj[this.activeTab].editStatus = 1
        // ************** 记录【删除】前的数据状态 start **************
        let historyData = JSON.stringify(graph.save())
        let key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex
        }`
        this.addHistoryData(key, historyData)
        // ************** 记录【删除】前的数据状态 end **************

        // 开始删除
        for (let i = 0; i < selectedNodes.length; i++) {
          selectedNodes[i] && graph.removeItem(selectedNodes[i])
        }
        for (let i = 0; i < selectedEdges.length; i++) {
          selectedEdges[i] && graph.removeItem(selectedEdges[i])
        }
        this.getCurNodeEdge()

        // 模型设为编辑状态
        this.$nextTick(() => {
          this.jobinfoObj[this.activeTab].editStatus = 1
          this.$forceUpdate()
        })
        // ************** 记录【删除】后的数据状态 start **************
        // 如果当前点过【撤销】了，拖拽节点后将取消【重做】功能
        // 重置undoCount，【删除】后的数据状态给(当前所在historyIndex + 1)，且清空这个时间点之后的记录
        if (this.jobGraphHistory[this.activeTab].undoCount > 0) {
          this.jobGraphHistory[this.activeTab].historyIndex =
            this.jobGraphHistory[this.activeTab].historyIndex -
            this.jobGraphHistory[this.activeTab].undoCount // 此时的historyIndex应当更新为【撤销】后所在的索引位置
          for (
            let i = 1;
            i <= this.jobGraphHistory[this.activeTab].undoCount;
            i++
          ) {
            let key = `graph_history_${this.activeTab}_${
              this.jobGraphHistory[this.activeTab].historyIndex + i
            }`
            this.removeHistoryData(key)
          }
          this.jobGraphHistory[this.activeTab].undoCount = 0
        }
        // 记录【删除】后的数据状态
        this.jobGraphHistory[this.activeTab].historyIndex += 1
        key = `graph_history_${this.activeTab}_${
          this.jobGraphHistory[this.activeTab].historyIndex
        }`
        let currentData = JSON.stringify(graph.save())
        this.addHistoryData(key, currentData)
        // ************** 记录【删除】后的数据状态 end **************
      }
    },
    // 清空画布
    clearHandler() {
      let graph = this.graph
      // ************** 记录【清空】前的数据状态 start ************
      let historyData = JSON.stringify(graph.save())
      let key = `graph_history_${this.activeTab}_${
        this.jobGraphHistory[this.activeTab].historyIndex
      }`
      this.addHistoryData(key, historyData)
      // ************** 记录【清空】前的数据状态 end **************

      // 清空所有节点和连线
      if (graph && !graph.destroyed) {
        graph.clear()
      }
      // 模型设为编辑状态
      this.$nextTick(() => {
        this.jobinfoObj[this.activeTab].editStatus = 1
        this.$forceUpdate()
      })
      // ************** 记录【删除】后的数据状态 start **************
      // 如果当前点过【撤销】了，拖拽节点后将取消【重做】功能
      // 重置undoCount，【删除】后的数据状态给(当前所在historyIndex + 1)，且清空这个时间点之后的记录
      if (this.jobGraphHistory[this.activeTab].undoCount > 0) {
        this.jobGraphHistory[this.activeTab].historyIndex =
          this.jobGraphHistory[this.activeTab].historyIndex -
          this.jobGraphHistory[this.activeTab].undoCount // 此时的historyIndex应当更新为【撤销】后所在的索引位置
        for (
          let i = 1;
          i <= this.jobGraphHistory[this.activeTab].undoCount;
          i++
        ) {
          let key = `graph_history_${this.activeTab}_${
            this.jobGraphHistory[this.activeTab].historyIndex + i
          }`
          this.removeHistoryData(key)
        }
        this.undoCount = 0
      }
      // 记录【删除】后的数据状态
      this.jobGraphHistory[this.activeTab].historyIndex += 1
      key = `graph_history_${this.activeTab}_${
        this.jobGraphHistory[this.activeTab].historyIndex
      }`
      let currentData = ''
      this.addHistoryData(key, currentData)
      // ************** 记录【删除】后的数据状态 end **************
    },
    refreshHandler() {
      if (this.jobinfoObj[this.activeTab].editStatus == 1) {
        this.$confirm('当前作业处于编辑状态，是否刷新?', '提示', {
          type: 'warning',
        })
          .then(() => {
            this.getCurJob('refresh')
          })
          .catch(() => {})
      } else {
        this.getCurJob('refresh')
      }
    },
    zoominHandler() {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        this.jobinfoObj[this.activeTab].zoomRatio += 0.2
        graph.zoomTo(this.jobinfoObj[this.activeTab].zoomRatio)
      }
    },
    zoomoutHandler() {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        this.jobinfoObj[this.activeTab].zoomRatio -= 0.2
        graph.zoomTo(this.jobinfoObj[this.activeTab].zoomRatio)
      }
    },
    formatHandler(layoutType) {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        // random dagre grid concentric circular
        this.jobGraphLayout[this.activeTab] = layoutType
        let guid = layoutType.guid
        let obj = {
          type: guid,
        }
        switch (guid) {
          case 'dagre':
            Object.assign(obj, {
              rankdir: 'LR',
              // align: 'UL',
              nodesep: 20,
              ranksep: 20,
              controlPoints: true,
            })
            break
          case 'grid':
            Object.assign(obj, {
              preventOverlap: true,
              nodeSize: 30,
            })
            break
          case 'concentric':
            Object.assign(obj, {
              preventOverlap: true,
              nodeSize: 20,
              minNodeSpacing: 40,
            })
            break
          case 'circular':
            Object.assign(obj, {
              startRadius: 100,
              endRadius: 300,
            })
            break
          default:
            break
        }
        graph.updateLayout(obj)

        // 为了切换布局之后再拖动节点，初始化布局状态
        this.$nextTick(() => {
          if (this.jobGraphLayout[this.activeTab].guid !== '') {
            this.$set(this.jobGraphLayout, this.activeTab, {
              guid: '',
              label: '',
            })
            this.flowFunc()
          }
        })
      }
    },

    // 作业保存
    async saveHandler() {
      this.getCurNodeEdge()
      let curdata = cloneDeep(this.jobinfoObj[this.activeTab])
      let taskId = this.activeTab

      // 1、先检查算子流程是否符合要求
      if (!this.saveAndCheckBefore(curdata)) {
        return Promise.reject('算子流程不符合要求')
      }

      // 2、保存
      let saveRes = await this.saveFun(curdata)

      // 3、作业保存成功后，进行作业校验
      // if(saveRes.code == 200) {
      if (saveRes) {
        let checkRes = await this.jobCheckFun(taskId)
        return checkRes
      } else {
        return Promise.reject('保存失败')
      }
    },
    // 作业保存接口
    saveFun(curdata) {
      // 获取起始节点id（起始节点只能是输入算子）
      let sourceArr =
        curdata.jobdata.graphInfoVO.vertexLst.filter(
          (item) => item.opeType == '0'
        ) || []
      curdata.jobdata.graphInfoVO.source = sourceArr[0].id || ''
      // 保存参数
      let params = cloneDeep(curdata.jobdata)
      let vertexLst = (params.graphInfoVO && params.graphInfoVO.vertexLst) || []
      let changedOperIds = []
      vertexLst.forEach((item) => {
        if (item.isChange && item.isChange == 1) {
          changedOperIds.push(item.id)
        }
      })
      Object.assign(params, {
        userName: this.getUserName(),
        changedOperIds: changedOperIds,
      })
      let api = null
      if (curdata.taskType === 0) {
        api = savejobData(params)
      } else {
        api = templateSaveAsData(params)
      }
      return new Promise((resolve, reject) => {
        api
          .then((response) => {
            this.$nextTick(() => {
              let jobId = response.data.jobId
              this.jobinfoObj[jobId].jobdata.jobVersion =
                response.data.jobVersion
              // 保存成功去除编辑状态
              this.jobinfoObj[jobId].editStatus = 0
              this.jobinfoObj[jobId].jobdata &&
                this.jobinfoObj[jobId].jobdata.graphInfoVO.vertexLst &&
                this.jobinfoObj[jobId].jobdata.graphInfoVO.vertexLst.forEach(
                  (item) => {
                    this.$set(item, 'isChange', 0)
                    let nodeItem = this.graph.findById(item.id)
                    if (!!nodeItem) {
                      nodeItem.update(item)
                    }
                  }
                )
              this.$forceUpdate()
            })
            this.$message.success('作业保存成功')

            resolve(true)
          })
          .catch((error) => {
            reject('保存接口报错' + error)
          })
      })
    },

    // 设置为模板
    settotemplateHandler() {
      this.getCurNodeEdge()
      let curdata = cloneDeep(this.jobinfoObj[this.activeTab])

      // 先检查算子流程是否符合要求
      if (!this.saveAndCheckBefore(curdata)) return

      // 获取起始节点id（起始节点只能是输入算子）
      let sourceArr =
        curdata.jobdata.graphInfoVO.vertexLst.filter(
          (item) => item.opeType == '0'
        ) || []
      curdata.jobdata.graphInfoVO.source = sourceArr[0].id || ''

      this.templateDialogShow = true
      this.templateDetail = cloneDeep(
        Object.assign({}, curdata.jobdata, {
          jobId: '',
        })
      )
    },
    savetoimageHandler() {
      let graph = this.graph
      if (graph && !graph.destroyed) {
        let name = this.activeTab + '_' + now()
        graph.downloadFullImage(name, 'image/jpg', {
          backgroundColor: '#FFFFFF',
          padding: [20, 20, 20, 20],
        })
      }
    },
    editHandler() {
      if (this.jobinfoObj[this.activeTab].taskType === 0) {
        this.createDialogShow = true
        this.jobDetail = cloneDeep(this.jobinfoObj[this.activeTab].jobdata)
      } else {
        this.templateDialogShow = true
        this.templateDetail = cloneDeep(this.jobinfoObj[this.activeTab].jobdata)
      }
      this.rightTreeOpr = ''
    },

    /**
     *  算子流程设计要求：
     *   1. 必须有算子信息
     *   2. 只有一个输入算子
     *   3. 作业流程的起点必须是输入算子
     *   4. 输入算子之前不能有上游节点，之后必须有下游节点
     *   5. 输出算子之前必须有上游节点，之后不能有下游节点
     *   6. 比对算子之前必须有上游节点，之后不能有下游节点
     *   7. 提取、清洗、关联、标识算子，必须有上游算子和下游算子
     */
    saveAndCheckBefore(curdata) {
      let vertexLst = curdata.jobdata.graphInfoVO.vertexLst || []
      let edges = curdata.jobdata.graphInfoVO.edges || []

      // 1、必须有算子信息
      if (vertexLst.length == 0) {
        this.$message.error('作业流程要求：必须有算子信息')
        return false
      }
      // 2、只有一个输入算子
      let importOpeArr = vertexLst.filter((item) => item.opeType == '0') || []
      if (importOpeArr.length != 1) {
        this.$message.error('作业流程要求：有一个输入算子')
        return false
      }
      // 3、作业流程的起点必须是输入算子
      let targetIds = edges.map((edge) => edge.target) || []
      let sourceArr = vertexLst.filter((node) => !targetIds.includes(node.id))
      let flag3 = sourceArr.some((item) => item.opeType != '0')
      if (flag3) {
        this.$message.error('作业流程要求：流程起点必须是输入算子')
        return false
      }
      // 4、输入算子之后必须有下游节点
      let sourceIds = edges.map((edge) => edge.source) || []
      let importOpeId = importOpeArr[0].id || '' // 条件2限制了只会有一个输入算子
      let flag4 = sourceIds.some((item) => item == importOpeId)
      if (!flag4) {
        this.$message.error('作业流程要求：输入算子之后必须有下游节点')
        return false
      }
      // 5、输出算子之前必须有上游节点
      let outputOpeArr = vertexLst.filter((item) => item.opeType == '1') || []
      let flag5 = outputOpeArr.some((item) => !targetIds.includes(item.id))
      if (flag5) {
        this.$message.error('作业流程要求：输出算子之前必须有上游节点')
        return false
      }
      // 6、比对算子之前必须有上游节点
      let matchOpeArr = vertexLst.filter((item) => item.opeType == '5') || []
      let flag6 = matchOpeArr.some((item) => !targetIds.includes(item.id))
      if (flag6) {
        this.$message.error('作业流程要求：比对算子之前必须有上游节点')
        return false
      }
      // 7、 提取、清洗、关联、标识算子，必须有上游算子和下游算子
      let sourceAndTargetType = ['2', '3', '4', '6']
      let sourceAndTarget =
        vertexLst.filter((item) =>
          sourceAndTargetType.includes(item.opeType)
        ) || []
      let flag7 = sourceAndTarget.some((item) => {
        return !sourceIds.includes(item.id) || !targetIds.includes(item.id)
      })
      if (flag7) {
        this.$message.error(
          '作业流程要求：提取、清洗、关联、标识算子，必须有上游算子和下游算子'
        )
        return false
      }
      // 满足以上条件，可以保存
      return true
    },

    // 作业校验（编辑状态的作业先保存）
    jobCheckHandler() {
      if (
        this.jobinfoObj[this.activeTab] &&
        this.jobinfoObj[this.activeTab].editStatus &&
        this.jobinfoObj[this.activeTab].editStatus === 1
      ) {
        this.$confirm(
          '当前作业处于编辑状态，需要保存当前信息后才能发起校验，是否保存已编辑内容?',
          '提示',
          {
            confirmButtonText: '去保存',
            cancelButtonText: '不保存',
            type: 'warning',
          }
        )
          .then(() => {
            // 保存成功后校验
            this.saveHandler()
          })
          .catch(() => {
            // 不保存
          })
      } else {
        // 已保存的作业，直接校验
        this.jobCheckFun(this.activeTab)
      }
    },
    // 作业校验接口
    jobCheckFun(taskId) {
      this.loading = true
      let params = {
        taskId: taskId,
      }
      return new Promise((resolve, reject) => {
        jobCheck(params)
          .then((response) => {
            this.loading = false
            resolve(response)
            if (response.data) {
              // 全部校验成功
              if (response.data.suc) {
                this.$message.success('作业校验完成')
                this.jobinfoObj[taskId].jobdata &&
                  this.jobinfoObj[taskId].jobdata.graphInfoVO.vertexLst &&
                  this.jobinfoObj[taskId].jobdata.graphInfoVO.vertexLst.forEach(
                    (item) => {
                      this.$set(item, 'checkStatus', 1)
                      this.$set(item, 'checkMessage', '')
                      let nodeItem = this.graph.findById(item.id)
                      if (!!nodeItem) {
                        nodeItem.update(item)
                      }
                    }
                  )
              } else {
                this.$message.error('配置信息存在问题')
                let resList = response.data.resList || []
                this.jobinfoObj[taskId].jobdata &&
                  this.jobinfoObj[taskId].jobdata.graphInfoVO.vertexLst &&
                  this.jobinfoObj[taskId].jobdata.graphInfoVO.vertexLst.forEach(
                    (item) => {
                      let checkNode = resList.find(
                        (list) => list.operatorConfigId == item.id
                      )
                      if (!checkNode) return
                      this.$set(item, 'checkStatus', checkNode.suc ? 1 : 2)
                      this.$set(item, 'checkMessage', checkNode.message)
                      let nodeItem = this.graph.findById(item.id)
                      if (!!nodeItem) {
                        nodeItem.update(item)
                      }
                    }
                  )
              }
            }
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    // 算子校验
    operatorCheck(taskId, operatorConfigId) {
      let params = {
        taskId: taskId,
        operatorConfigId: operatorConfigId,
      }
      return new Promise((resolve, reject) => {
        operatorCheck(params)
          .then((response) => {
            resolve(response)
            // 1.校验完成之后需要有页面提示
            this.$message.success('算子校验成功')

            // 2.校验结果在算子上进行标识，异常信息支持鼠标移入浮窗提示
            this.jobinfoObj[taskId].jobdata &&
              this.jobinfoObj[taskId].jobdata.graphInfoVO.vertexLst &&
              this.jobinfoObj[taskId].jobdata.graphInfoVO.vertexLst.forEach(
                (item, index) => {
                  if (item.id == operatorConfigId) {
                    this.$set(item, 'checkStatus', response.data.suc ? 1 : 2)
                    this.$set(item, 'checkMessage', response.data.message)
                    let nodeItem = this.graph.findById(item.id)
                    if (!!nodeItem) {
                      nodeItem.update(item)
                    }
                  }
                }
              )
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 双击打开算子弹框
    nodeDbShow(node) {
      console.log('nodeDbShow', node)

      /********************  1.获取上游算子id、当前算子的信息 *****************/
      let node_edge = this.getGraphData()
      let sourceId = ''
      node_edge.edges.forEach((item) => {
        if (item.target === node.id) {
          sourceId = item.source
        }
      })
      let taskType =
        (this.jobinfoObj[this.activeTab] &&
          this.jobinfoObj[this.activeTab].taskType) ||
        0
      let taskId = this.activeTab
      let jobVersion =
        this.jobinfoObj[this.activeTab] &&
        this.jobinfoObj[this.activeTab].jobdata &&
        this.jobinfoObj[this.activeTab].jobdata.jobVersion
      this.operatorID = Object.assign(
        {},
        {
          sourceId: sourceId, // 上游算子id
          operatorConfigId: node.id, // 节点id
          operatorConfigName: node.label, // 节点label
          operatorType: node.opeType, // 算子大类type
          operatorsamllType: node.smallOpeType, // 算子小类type(清洗算子中区分不同种类的格转)
          operatorTemplateId: node.temId, // 算子id
          operatorTemplateName: node.temName, // 算子标识
          displayName: node.displayName, // 算子label
          taskId: taskId, // 任务id
          taskType: taskType, // 0任务 1模板
          isChange: node.isChange || 0,
          jobVersion: jobVersion,
        }
      )

      /********************  2.获取算子的表单配置规则 *****************/
      this.formRule = []
      let dynamicFields = []
      this.operatorList.forEach((item) => {
        if (item.opeType == node.opeType) {
          item.children.forEach((childrenItem) => {
            if (childrenItem.temId == node.temId) {
              dynamicFields = childrenItem.dynamicFields || []
            }
          })
        }
      })
      dynamicFields.length &&
        dynamicFields.forEach((item) => {
          this.formRule.push({
            id: item.id,
            label: item.label,
            type: item.type,
            rule: eval('(' + item.rule + ')') || [],
            // rule: this.evilFun(item.rule) || [],
            // rule: testRule,
            value: {},
            fApi: {},
          })
        })
      console.log('传给组件的formRule', this.formRule)

      /********************  3.关闭正在打开的弹框 *****************/
      this.closeCurrentDrawer()

      /********************  4.打开点击的算子 *****************/
      this.openDrawer(node.opeType, node.smallOpeType, node.temName)
    },
    // eval替代方法
    evilFun(fn) {
      var Fn = Function
      return new Fn('return' + fn)()
    },

    // 关闭当前打开的弹框
    closeCurrentDrawer() {
      for (var key in this.drawerMap) {
        if (this[key]) {
          this.$refs[this.drawerMap[key]] &&
            this.$refs[this.drawerMap[key]].$refs.drawer.closeDrawer()
        }
      }
    },
    // 打开双击的算子
    openDrawer(opeType, smallOpeType, temName) {
      // 数据提取栏下有 数据提取、字段合并、字段拆分、数据加密、解密、脱敏 6类算子
      let extractMap = {
        // temName : dialogVisible
        relationdistillProcessor: 'dataExtract',
        combineProcessor: 'fieldMerge',
        splitProcessor: 'fieldSplit',
        cryptographyProcessor: 'decryptAndEncryption',
        datamaskingProcessor: 'dataMasking',
      }

      let typeMap = {
        // opeType : dialogVisible
        0: 'importOperator', // 输入
        1: 'outputOperator', // 输出
        2: extractMap[temName], // 数据提取
        3: temName == 'transformProcessor' ? 'dataTransform' : 'dataCleaning', // 数据清洗
        4:
          smallOpeType == '22' || smallOpeType == '23'
            ? 'customAssociate'
            : 'associateOperator', // 关联算子
        5: 'dataComparison', // 数据比对
        6: 'dataIdentification', // 数据标识
      }
      let isOpen = typeMap[opeType]
      let drawerArr =
        Object.keys(typeMap).map((key) => this[typeMap[key]]) || []

      // 所有算子关闭后再进行打开
      if (drawerArr.indexOf(true) == -1) {
        setTimeout(() => {
          this[isOpen] = true
        }, 100)
      }
    },

    /**
     * 算子配置成功后
     *    1.根据配置弹框中的节点名称 修改画布中节点的label
     *    2.校验结果在算子上进行标识，异常信息支持鼠标移入浮窗提示
     */
    configOk(node) {
      console.log('node===', node)
      if (!node) return
      this.jobinfoObj[node.taskId].jobdata &&
        this.jobinfoObj[node.taskId].jobdata.graphInfoVO.vertexLst &&
        this.jobinfoObj[node.taskId].jobdata.graphInfoVO.vertexLst.forEach(
          (item) => {
            if (item.id == node.operatorConfigId) {
              this.$set(item, 'label', node.label)
              this.$set(item, 'isChange', 1) // 算子已修改，该算子设置为编辑状态
              this.$set(item, 'checkStatus', null) // 算子修改后，去除之前的校验状态
              let nodeItem = this.graph.findById(item.id)
              if (!!nodeItem) {
                nodeItem.update(item)
                // this.graph.updateItem(nodeItem, item)
                // this.getCurNodeEdge()
              }
            }
          }
        )
      // 设置作业为编辑状态
      this.$set(this.jobinfoObj[node.taskId], 'editStatus', 1)
    },

    // 拖拽时 选中作业信息选项
    moveStart() {
      this.$nextTick(() => {
        if (this.$refs.infoWrap.infoIndex == '') {
          this.$refs.infoWrap.infoIndex = 'baseInfo'
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
*[draggable='true'] {
  -khtml-user-drag: element;
}

.content-wrap {
  display: flex;
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
}
.leftCon {
  height: 100%;
  background-color: #f3f4fb;
  user-select: none;
  .topNav {
    display: flex;
    width: 100%;
    height: 50px;
    font-size: 12px;
    color: #333333;
    box-shadow: -2px -4px 15px 0px rgba(0, 0, 0, 0.1) inset;
    cursor: pointer;
    & > div {
      min-width: 50px;
      flex-grow: 1;
      text-align: center;
      padding: 8px 0;
    }
    img {
      margin-bottom: 3px;
    }
    .active-style {
      background-color: #00c2de;
      color: #ffffff;
      box-shadow: 0px -4px 15px 0px rgba(0, 0, 0, 0.1) inset;
    }
  }
  .libCon {
    width: 100%;
    height: calc(100% - 50px);
    background-color: #ffffff;
  }
}
.rightCon {
  height: 100%;
  box-sizing: border-box;
  background-color: #ffffff;
  .slot-label {
    user-select: none;
  }
  :deep(.headTab){
    position: relative;
    height: 100%;
    .el-tabs__header.is-top {
      border-left: none;
      padding-right: 100px;
      color: #c9c9b3;
      background-color: #f0f2f8;
      margin: 0;
      padding-left: 6px;
    }
    .el-tabs__header {
      border-bottom: 1px solid #c9c9c9;
      .el-tabs__nav {
        border: none;
      }
      .el-tabs__nav-wrap.is-scrollable.is-top {
        padding-left: 26px;
        margin-bottom: 0;
      }
      .el-tabs__item {
        line-height: 30px;
        color: #141736;
        padding: 0 10px;
        background-color: #f0f2f8;
        border: 1px solid #d8dce5;
        border-radius: 4px 4px 0 0;
        margin: 2px 3px 0 0;
      }
      .el-tabs__item:hover {
        color: #ffffff;
        background-color: #00c2de;
      }
      .el-tabs__item.is-active {
        color: #ffffff;
        background-color: #00c2de;
      }
      .el-tabs__nav-next,
      .el-tabs__nav-prev {
        line-height: 32px;
        border-radius: 4px 4px 0 0;
      }
      .el-tabs__nav-prev {
        padding-left: 6px;
      }
      .el-icon-close {
        width: 14px;
      }
    }
    .el-tabs__content {
      height: calc(100% - 34px);
      padding: 0;
      background-color: transparent !important;
    }
  }
  .version-tip {
    padding: 8px;
    font-size: 16px;
    border-radius: 4px;
    background-color: #fff;
    color: #838383;
    position: absolute;
    right: 10px;
    top: 45px;
    z-index: 8;
  }
  .graph-container {
    position: relative;
    width: 100%;
    height: 100%;
    margin-left: 6px;
    overflow: hidden;
    user-select: none;
    background: #ffffff url('~@/assets/image/jobCanvas/bg.png') no-repeat;
    background-size: cover;
  }
  .nodeMenu {
    width: 80px !important;
  }
  .edit-label {
    position: fixed;
    .el-input {
      width: 220px;
    }
    .el-input  {
      .el-input-group__append,
      .el-input-group__prepend {
        padding: 0 6px;
        color: #67c23a;
        cursor: pointer;
        i {
          display: block;
          font-weight: 600;
        }
      }
    }
  }
  :deep(.node-right-menu){
    border: 1px solid #e2e2e2;
    border-radius: 4px;
    color: #545454;
    font-size: 12px;
    background-color: rgba(255, 255, 255, 0.9);
    padding: 10px 8px;
    box-shadow: rgb(174, 174, 174) 0px 0px 10px;
    .one-node {
      width: 60px;
    }
    .more-nodes {
      width: 80px;
    }
    li {
      height: 30px;
      padding-left: 5px;
      line-height: 30px;
      list-style: none;
      user-select: none;
      cursor: pointer;
      &.line {
        height: 1px;
        margin: 5px 0;
        background-color: #ccc;
      }
      i {
        margin-right: 5px;
      }
    }
  }
  .model_right_menu {
    position: fixed;
    z-index: 11;
  }
  // split
  :deep(.bottom-pane.ivu-split-pane){
    margin-left: 6px;
    z-index: 9;
  }
  :deep(.ivu-split-trigger.ivu-split-trigger-horizontal){
    background-color: #f0f2f8;
    border: 1px solid #f0f2f8;
    margin-left: 6px;
  }
  :deep(.ivu-split-trigger-bar-con.horizontal){
    background-color: #f0f2f8;
    .ivu-split-trigger-bar {
      background-color: #f0f2f8;
    }
  }
  :deep(.top-pane.ivu-split-pane){
    background-color: #f0f2f8;
  }
}
.rightCon-nodata {
  display: flex;
  justify-content: center;
  align-items: center;
}
.editSign {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #fff;
  margin-right: 4px;
}
.addtabBtn {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  width: 90px;
  line-height: 32px;
  text-align: center;
  color: #ffffff;
  background: #00c2de;
  box-sizing: border-box;
  cursor: pointer;
  border-radius: 4px 4px 0 0;
}
.infoContent {
  height: 100%;
  background-color: #ffffff;
  user-select: none;
  box-shadow: 0px 0px 20px 0px rgba(0, 0, 0, 0.2),
    inset 0px -1px 0px 0px #b4b2c6;
}
</style>

<style lang="scss">
.graph-container {
  .mount-topology {
    height: 100%;
  }
  .mount-topology .g6-minimap {
    position: absolute;
    right: 10px;
    bottom: 10px;
    border: 1px solid #e2e2e2;
    user-select: none;
  }
}
.tooltip-box {
  padding: 4px;
  color: #444;
  background: #fff;
  border-radius: 4px;
  user-select: none;
}
.g6-tooltip {
  border: 1px solid #e2e2e2;
  border-radius: 4px;
  font-size: 12px;
  color: #545454;
  line-height: 20px;
  background-color: rgba(255, 255, 255, 0.9);
  padding: 10px 8px;
  -webkit-box-shadow: #aeaeae 0px 0px 10px;
  box-shadow: #aeaeae 0px 0px 10px;
}
</style>
