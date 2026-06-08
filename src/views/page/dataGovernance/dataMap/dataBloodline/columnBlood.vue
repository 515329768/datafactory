<template>
  <div class="relationContainer">
    <div id="leftContainer">
      <div style="display: flex; flex-direction: row">
        <el-input
          size="small"
          placeholder="输入字段名查询"
          v-model="inputText"
          clearable
        ></el-input>
        <el-button
          :icon="ElIconSearch"
          @click="queryFieldList"
          style="
            height: 32px;
            width: 32px;
            display: flex;
            justify-content: center;
            align-items: center;
          "
        >
        </el-button>
      </div>
      <el-table
        id="columnTable"
        :show-header="false"
        :data="fieldList"
        @row-click="rowNodeClick"
        v-loading="fLoading"
        highlight-current-row
      >
        <el-table-column label="字段名称">
          <template #default="scope">
            <el-tooltip effect="light" trigger="hover" placement="right">
              <template #content><div>
                <P>{{ scope.row.fieldEn }}</P>
              </div></template>
              <div v-if="scope.row.fieldCn">
                {{ scope.row.fieldCn }} ({{ scope.row.fieldEn }})
              </div>
              <div v-else>{{ scope.row.fieldEn }}</div>
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="right-Container">
      <div class="tag-wrap">
        <div class="tag-list">
          <div style="width: 100px">生产阶段：</div>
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
        <div class="tag-list">
          <div style="width: 100px">组织分类：</div>
          <div v-for="(item, index) in orgTagList" :key="index">
            <div class="classify-item">
              <span :style="{ background: item.usecolor }"></span>
              <div>{{ item.title }}</div>
            </div>
          </div>
        </div>
      </div>

      <div id="g6containerScroll" v-loading="gridloading">
        <div id="g6container"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import G6 from '@antv/g6'
import { getFieldInfoList, getSectionFieldRelation } from '@/api/dataBloodline'
import { isNotBlank } from '@/utils/dqcUtil'
import { ElMessage as Message } from 'element-plus'
export default {
  data() {
    return {
      queryNodeId: '',
      fieldGraph: null,
      leftContainer: {
        width: 280,
      },
      relationOrgData: { nodes: [], edges: [], nodeNameList: [] },
      inputText: '',
      fLoading: false,
      fieldList: [],
      gridloading: false,
      // columnGraphData: {},
      windowWidth: window.innerWidth,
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
      ElIconSearch,
    }
  },
  name: 'columnBlood',
  mounted() {
    this.initColumnG6()
  },
  activated() {
    if (this.queryNodeId === '') {
      this.fieldGraph.clear()
      this.fieldGraph.changeData({})
      this.queryNodeId = this.$route.query.nodeId
      if (this.queryNodeId != undefined && this.queryNodeId != null) {
        this.queryFieldList()
      }
    }
  },
  computed: {
    gridWidth: function () {
      return window.innerWidth - 280
    },
    gridHeight: function () {
      return window.innerHeight - 175
    },
  },
  methods: {
    initData() {
      this.fieldGraph.clear()
      let data = this.$deepcopy(this.relationOrgData)
      this.fieldGraph.changeData(data, false)
      this.fieldGraph.render()
      // this.fieldGraph.fitView();
      this.fieldGraph.zoomTo(0.84)
    },
    async showSourceNodes(cfg, lvl) {
      if (cfg.hasSource) {
        let nodeId = cfg.id
        let params = {
          nodeId: nodeId,
          druction: 'source',
        }
        try {
          let data = await this._getSectionFieldRelation(params)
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
            this.fieldGraph.changeData(relationData, false)
            this.fieldGraph.focusItem(cfg.id, true, { duration: 500 })
          } else {
            this.sendMessage('未查到更多关系', 'info')
          }
        } catch (error) {
          console.error('showSourceNodes error:', error)
          this.sendMessage('查询更多血缘关系数据失败：', 'error')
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
        this.fieldGraph.changeData(relationData, false)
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
          let data = await this._getSectionFieldRelation(params)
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
            this.fieldGraph.changeData(relationData, false)
            this.fieldGraph.focusItem(cfg.id, true, { duration: 500 })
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
        this.fieldGraph.changeData(relationData, false)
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
    async _getSectionFieldRelation(params) {
      try {
        if (this.gridLoading === true) {
          return
        }
        this.gridLoading = true
        // 点击左侧列表中的一行数据 查询出具体的节点信息
        let response = await getSectionFieldRelation(params)
        return response.data
      } catch (error) {
        console.error('查血缘失败:', e)
      } finally {
        this.gridLoading = false
      }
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
    queryFieldList() {
      if (this.fLoading === true) {
        return
      }
      try {
        this.fLoading = true
        let params = {
          nodeId: this.queryNodeId,
          fieldEn: this.inputText,
        }
        this.fieldList = []
        return new Promise((resolve, reject) => {
          getFieldInfoList(params)
            .then((response) => {
              if (response.success) {
                this.fieldList = response.data
                if (this.fieldList.length === 0) {
                  this.sendMessage('未查到字段信息', 'info')
                }
              } else {
              }
            })
            .catch((error) => {
              reject(error)
            })
        })
      } catch (error) {
        console.error('查询字段血缘失败：', error)
      } finally {
        this.fLoading = false
      }
    },
    rowNodeClick(row, event, column) {
      let params = {
        nodeId: row.nodeId,
        fieldEn: row.fieldEn,
        druction: 'all',
      }
      this.gridloading = true
      return new Promise((resolve, reject) => {
        getSectionFieldRelation(params)
          .then((response) => {
            this.relationOrgData = response.data
            this.changeGraphData()
          })
          .catch((error) => {
            reject(error)
          })
          .finally(() => {
            this.gridloading = false
          })
      })
    },
    changeGraphData() {
      this.fieldGraph.clear()
      let data = this.$deepcopy(this.relationOrgData)
      this.fieldGraph.changeData(data)
      this.fieldGraph.fitView()
      this.fieldGraph.zoomTo(0.84)
    },
    fittingNewLine(str, maxWidth, fontSize) {
      var index = 0
      let byteCount = 0
      let lowStr = str.toLowerCase()
      for (let i = 0; i < lowStr.length; i++) {
        const code = lowStr.charCodeAt(i)
        if ((code >= 91 && code <= 96) || (code >= 0 && code <= 64)) {
          //特殊字符
          byteCount += 1
        } else if (code > 127) {
          //英文
          byteCount += 1
        } else {
          //中文
          if (this.isFullWidth(code)) {
            //全角
            byteCount += 1.5
          } else if (this.isHalfWidth(code)) {
            //半角
            byteCount += 1
          }
        }
        //近似算法：字符串长度*fontSize*0.6
        if ((byteCount * fontSize - 2) * 0.6 > maxWidth) {
          index = i
          break
        }
      }
      if (index > 0) {
        if (str.length > index) {
          return str.substring(0, index) + '..'
        }
      } else {
        return str
      }
    },
    isFullWidth(code) {
      return (code >= 0xff01 && code <= 0xff5e) || code === 0x3000
    },
    isHalfWidth(code) {
      return code >= 0x0020 && code <= 0x007e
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
        this.fieldGraph.find('node', (node) => {
          if (node.hasState('dark')) {
            return true
          }
        })
      } catch (e) {
        console.log(e)
      }
      return false
    },
    initColumnG6() {
      const fieldGrid = new G6.Grid()
      this.fieldGraph = new G6.Graph({
        container: 'g6container',
        width: this.gridWidth,
        height: this.gridHeight,
        modes: {
          default: ['drag-canvas', 'click-zoom-canvas'],
        },
        defaultNode: {
          type: 'field-node',
          anchorPoints: [
            [0, 0.5],
            [0.9, 0.5],
          ],
        },
        defaultEdge: {
          type: 'field-edge',
          targetAnchor: 2,
        },
        layout: {
          //树图布局相关
          type: 'dagre',
          rankdir: 'LR',
          align: 'DL',
          nodesepFunc: () => -10,
          ranksepFunc: () => 100,
        },
        plugins: [fieldGrid],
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
                  let sysId = nodeData.sysId == null ? '无' : nodeData.sysId
                  let sysName = nodeData.sysId == null ? '无' : nodeData.sysName
                  let resType =
                    nodeData.resType == null ? '未知' : nodeData.resType
                  let project =
                    nodeData.project == null ? '未知' : nodeData.project
                  let tableEn =
                    nodeData.tableEn == null ? '无' : nodeData.tableEn
                  let fieldEn =
                    nodeData.fieldEn == null ? '位置' : nodeData.fieldEn
                  return `协议编码：${protocalCode}<br/>
              协议中文名：${protocalName}<br/>
              数据库类型：${resType}<br/>
              项目空间：${project}<br/>
              表英文名：${tableEn}<br/>
              字段名称：${fieldEn}<br/>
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
                      let fieldEn =
                        nodeData.fieldEn == null ? '位置' : nodeData.fieldEn
                      return `协议编码：${protocalCode}<br/>
                  协议中文名：${protocalName}<br/>
                  系统代号：${sysId}<br/>
                  数据库类型：${resType}<br/>
                  项目空间：${project}<br/>
                  表英文名：${tableEn}<br/>
                  字段名称：${fieldEn}<br/>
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
                this.fieldGraph.setAutoPaint(false)
                this.fieldGraph.find('node', (node) => {
                  this.fieldGraph.setItemState(node, 'dark', true)
                })
                nodes.forEach((node) => {
                  this.fieldGraph.clearItemStates(node, 'dark')
                  this.fieldGraph.setItemState(node, 'highlight', true)
                })
                this.fieldGraph.paint()
                this.fieldGraph.setAutoPaint(true)
              },
            },
          ],
        },
      })
      const nodeBasicMethod = {
        createNodeBox: (group, config) => {
          let width = config.width
          let height = config.height
          /* 最外面的大矩形 */
          const container = group.addShape('rect', {
            attrs: {
              x: 0,
              y: 0,
              width,
              height,
            },
          })
          /* 左边的小圆点 */
          group.addShape('circle', {
            attrs: {
              x: 3,
              y: height / 2,
              r: 6,
              fill: config.basicColor,
            },
          })
          /* 矩形 */
          group.addShape('rect', {
            attrs: {
              x: 3,
              y: 0,
              width: width - 19,
              height,
              fill: config.bgColor,
              stroke: config.borderColor,
              radius: [7, 7, 7, 7],
              cursor: 'pointer',
            },
          })
          if (config.basicColor != '') {
            /* 左边的粗线 */
            group.addShape('rect', {
              attrs: {
                x: 3,
                y: 0,
                width: 5,
                height: height,
                fill: config.basicColor,
                radius: [7, 0, 0, 7],
              },
            })
          }
          return container
        },
        afterDraw: (cfg, group) => {},
      }
      /* 自定义节点的相关信息 */
      G6.registerNode('field-node', {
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
            width: 200,
            height: 45,
            lineWidth: 1,
            fontSize: 13,
            fill: '#fff',
            stroke: grey,
            opacity: 1,
            basicColor: '#409eff',
            fontColor: '#777',
            columnFontColor: '#5a5a5a',
            columnFontSize: 13,
            leftRectColor: leftRectColor,
            borderColor: nodeBorderColor,
            bgColor: nodeBgColor,
            borderRadius: 7,
          }

          const nodeOrigin = {
            x: 0,
            y: -20,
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
            if (nodeData.id === this.queryNodeId) {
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
            if (nodeData.id === this.queryNodeId) {
              group.addShape('rect', {
                attrs: {
                  x: 0,
                  y: 0,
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
            if (nodeData.id === this.queryNodeId) {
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
            //显示表名和字段
            if (
              nodeData.nodeName === undefined ||
              nodeData.nodeName === null ||
              nodeData.nodeName === ''
            ) {
              console.error('nodeName为空值的NodeId:' + nodeData.nodeId)
            }
            //判断name长度是否需要换行
            let nodeName = this.fittingNewLine(
              nodeData.nodeName,
              rectConfig.width,
              rectConfig.fontSize
            )
            console.info(
              '源nodeName: ' + nodeData.nodeName + ' ,新nodeName:' + nodeName
            )
            //表名
            group.addShape('text', {
              attrs: {
                x: 5,
                y: 0,
                height: 19,
                text: nodeName,
                fill: rectConfig.fontColor,
                fontSize: rectConfig.fontSize,
                opacity: 1.0,
                cursor: 'pointer',
                width: rectConfig.width,
              },
              name: 'node-name-text',
            })
            /* 字段 */
            let field = cfg.fieldEn
            if (field === null) {
              field = cfg.fieldCn
            }
            if (field === undefined || field === null) {
              field = ''
            }
            group.addShape('text', {
              attrs: {
                text: field,
                x: 5,
                y: 20,
                height: 20,
                width: rectConfig.width,
                textAlign: 'left',
                fontWeight: 'bold',
                fontSize: rectConfig.columnFontSize,
                fill: rectConfig.columnFontColor,
                cursor: 'pointer',
                lineHeight: 16,
              },
            })

            //左右加减号
            const collpaseConfig = {
              width: 16,
              height: 16,
              bgColor: '#ffffff',
              radius: 8,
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
                let darks = this.fieldGraph.findAllByState('edge', 'highlight')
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
                let darks = this.fieldGraph.findAllByState('node', 'dark')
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
        },
      })

      G6.registerEdge(
        'field-edge',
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
                  this.workFlowMenu.flowType =
                    cfg.targetNode._cfg.model.flowType
                  this.workFlowMenu.flowNodeId =
                    cfg.targetNode._cfg.model.flowNodeId
                  this.workFlowMenu.flowNodeName =
                    cfg.targetNode._cfg.model.flowNodeName
                  this.workFlowMenu.flowProject =
                    cfg.targetNode._cfg.model.flowProject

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

      this.fieldGraph.data(this.relationOrgData)
      this.fieldGraph.render()
    },
  },
  getPath(ponits) {
    const startPoint = ponits[0]
    const endPonit = ponits[1]
    return [
      ['M', startPoint.x, startPoint.y],
      ['L', endPonit.x, endPonit.y],
    ]
  },
}
</script>

<style lang="scss" scoped>
.relationContainer {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
}
#leftContainer {
  width: 280px;
  height: 100%;
  padding: 5px;
}
#columnTable {
  width: 100%;
  height: calc(100% - 32px);
  text-align: center;
  border: 1px solid #eee;
  overflow-y: auto;
  color: #666666;
}
.right-Container {
  justify-content: flex;
  flex-direction: row;
  width: calc(100% - 285px);
  position: relative;
}
.tag-wrap {
  height: 40px;
  width: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  border: 1px solid #dcdfe6;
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
#g6containerScroll {
  width: 100%;
  height: calc(100% - 45px);
  position: relative;
  overflow: auto;
  border: 1px solid #eee;
}
#g6Container {
  position: relative;
}
#g6Container > :first-child {
  overflow: visible !important;
}
.g6-grid {
  transform: none !important;
}
</style>
