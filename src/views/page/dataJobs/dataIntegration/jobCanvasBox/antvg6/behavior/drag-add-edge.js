/**
 * @author: winyuan
 * @data: 2019/07/16
 * @repository: https://github.com/winyuan
 * @description: edit mode: 通过拖拽节点上的锚点添加连线
 */
import utils from '../utils'

// 用来获取调用此js的vue组件实例（this）
let vm = null

const sendThis = (_this) => {
  vm = _this
}

import theme from '../theme'

export default {
  sendThis, // 暴露函数
  name: 'drag-add-edge',
  options: {
    getEvents() {
      return {
        'node:mousedown': 'onNodeMousedown',
        'node:mouseup': 'onNodeMouseup',
        'node:contextmenu': 'onNodeRightClick',
        'edge:mouseup': 'onEdgeMouseup',
        'edge:contextmenu': 'onEdgeRightClick',
        mousemove: 'onMousemove',
        dragend: 'onDragend',
      }
    },
    onNodeMousedown(event) {
      // console.log('onNodeMousedown', event)
      event.preventDefault()
      let self = this
      // 交互过程中的信息
      self.evtInfo = {
        action: null,
        node: event.item,
        target: event.target,
      }
      // console.log("self.evtInfo:", self.evtInfo)
      if (self.evtInfo.target && self.evtInfo.target.attrs.name) {
        // todo...未来可能针对锚点增加其它功能(例如拖拽调整大小)
        switch (self.evtInfo.target.attrs.name) {
          case 'anchor':
            self.evtInfo.action = 'drawEdge'
            break
          default:
            break
        }
      }
      if (self.evtInfo && self.evtInfo.action) {
        self[self.evtInfo.action].start.call(self, event)
      }
    },
    onNodeMouseup(event) {
      let self = this
      if (self.evtInfo && self.evtInfo.action) {
        self[self.evtInfo.action].stop.call(self, event)
      }
    },
    onEdgeMouseup(event) {
      let self = this
      if (self.evtInfo && self.evtInfo.action === 'drawEdge') {
        self[self.evtInfo.action].stop.call(self, event)
      }
    },

    /*** ---start---- 当鼠标右键拖拽连线时，由于监听不到鼠标右键事件，造成该连线数据有误，因此做清除处理  */
    onNodeRightClick(event) {
      // console.log('onNodeRightClick', event)
      event.preventDefault()
      let self = this
      if (self.drawEdge.currentLine) {
        let currentLineModel = self.drawEdge.currentLine.getModel()
        if (!currentLineModel.targetAnchor) {
          self.clearDraw()
          vm.nodeMenuShow = false
        }
      }
    },
    onEdgeRightClick(event) {
      event.preventDefault()
      let self = this
      if (self.drawEdge.currentLine) {
        let currentLineModel = self.drawEdge.currentLine.getModel()
        if (!currentLineModel.targetAnchor) {
          self.clearDraw()
        }
      }
    },
    /*** ---end----  */

    onMousemove(event) {
      let self = this
      if (self.evtInfo && self.evtInfo.action) {
        self[self.evtInfo.action].move.call(self, event)
      }
    },
    // 清除连线拖拽一半时产生的问题数据
    onDragend(event) {
      // console.log("onDragend--event:", event)
      let self = this
      let edges = vm.getGraphData().edges
      for (let i = 0; i < edges.length; i++) {
        if (
          typeof edges[i].target != 'string' ||
          edges[i].target == null ||
          edges[i].target == undefined
        ) {
          self.clearDraw()
          break
        }
      }
    },
    drawEdge: {
      isMoving: false,
      currentLine: null,
      dragSource: null,
      start(event) {
        // console.log('drawEdge--start', event)

        /** !!! 鼠标右键禁止拖拽连线 */
        if (window.event.button == 2) return

        let self = this
        let themeStyle = theme.defaultStyle // todo...先使用默认主题，后期可能增加其它风格的主体

        // ************** 暂存【连线】前的数据状态 start **************
        let graph = vm.graph
        self.historyData = JSON.stringify(graph.save())
        // ************** 暂存【连线】前的数据状态 end **************
        let sourceAnchor = null
        let sourceNode = self.evtInfo.node
        let sourceNodeModel = sourceNode.getModel()
        // console.log("sourceNodeModel:", sourceNodeModel)
        // 锚点数据
        let anchorPoints = sourceNode.getAnchorPoints()
        if (anchorPoints && anchorPoints.length) {
          sourceAnchor = sourceNode.getLinkPoint({
            x: event.x,
            y: event.y,
          })
        }
        // console.log("sourceAnchor:", sourceAnchor)
        self.drawEdge.dragSource = {
          source: sourceNodeModel.id,
          sourceAnchor: sourceAnchor.anchorIndex,
        }
        self.drawEdge.currentLine = self.graph.addItem('edge', {
          id: utils.generateUUID(),
          // 起始节点
          source: sourceNodeModel.id,
          sourceAnchor: sourceAnchor ? sourceAnchor.anchorIndex : '',
          // 终止节点/位置
          target: {
            x: event.x,
            y: event.y,
          },
        })
        self.drawEdge.isMoving = true
      },
      move(event) {
        let self = this
        if (self.drawEdge.isMoving && self.drawEdge.currentLine) {
          self.graph.updateItem(self.drawEdge.currentLine, {
            target: {
              x: event.x,
              y: event.y,
            },
          })
        }
      },
      stop(event) {
        let self = this
        let graph = vm.graph
        if (self.drawEdge.isMoving) {
          if (!self.drawEdge.currentLine._cfg || !event.item._cfg) {
            self.drawEdge.currentLine = null
            self.drawEdge.isMoving = false
            self.drawEdge.dragSource = null
            self.evtInfo = null
            return false
          }
          if (self.drawEdge.currentLine === event.item) {
            // 画线过程中点击则移除当前画线
            graph.removeItem(event.item)
          } else {
            let targetNode = event.item
            let targetNodeModel = targetNode.getModel()
            // console.log("targetNodeModel:", targetNodeModel)
            let targetAnchor = null
            // 锚点数据
            let anchorPoints = targetNode.getAnchorPoints()
            // 处理线条目标点
            if (anchorPoints && anchorPoints.length) {
              // 获取距离指定坐标最近的一个锚点
              targetAnchor = targetNode.getLinkPoint({ x: event.x, y: event.y })
            }

            // 点击锚点时/连线拖拽至一半松开鼠标时
            let sourceNodeModel = self.evtInfo.node.getModel()
            // console.log("前置节点sourceNodeModel信息：", sourceNodeModel)
            if (!targetNodeModel || sourceNodeModel.id === targetNodeModel.id) {
              self.clearDraw()
              return false
            }

            /************************ S 算子连线限制  *********************/
            let edgesAll = graph.getEdges() || []
            // 1.两个算子之间不能重复连线(只能有一条线)
            let sameLine = edgesAll.filter((edgeItem) => {
              let edgeModel = edgeItem.getModel()
              return (
                edgeModel.source === self.drawEdge.dragSource.source &&
                edgeModel.target === targetNodeModel.id
              )
            })
            if (sameLine && sameLine.length > 0) {
              self.clearDraw()
              return false
            }

            // 2.不能多对一
            let sameTarget = edgesAll.filter((edgeItem) => {
              let edgeModel = edgeItem.getModel()
              return edgeModel.target === targetNodeModel.id
            })
            if (sameTarget && sameTarget.length > 0) {
              self.clearDraw()
              return false
            }

            // 3.输入算子不能连接上游算子
            if (targetNodeModel.opeType == '0') {
              self.clearDraw()
              return false
            }

            // 4.输出算子不能连接下游算子，比对算子不能连接下游算子
            if (
              sourceNodeModel.opeType == '1' ||
              sourceNodeModel.opeType == '5'
            ) {
              self.clearDraw()
              return false
            }
            /************************ E 算子连线限制  *********************/

            // 连线
            graph.updateItem(self.drawEdge.currentLine, {
              target: targetNodeModel.id,
              targetAnchor: targetAnchor ? targetAnchor.anchorIndex : '',
            })
            vm.getCurNodeEdge()
            vm.jobinfoObj[vm.activeTab].editStatus = 1 // 模型为编辑状态

            // ************** 记录historyData的逻辑 start **************
            if (this.historyData) {
              // 如果当前点过【撤销】了，拖拽节点后没有【重做】功能
              // 重置undoCount，拖拽后的数据给(当前所在historyIndex + 1)，且清空这个时间点之后的记录
              if (vm.jobGraphHistory[vm.activeTab].undoCount > 0) {
                vm.jobGraphHistory[vm.activeTab].historyIndex =
                  vm.jobGraphHistory[vm.activeTab].historyIndex -
                  vm.jobGraphHistory[vm.activeTab].undoCount // 此时的historyIndex应当更新为【撤销】后所在的索引位置
                for (
                  let i = 1;
                  i <= vm.jobGraphHistory[vm.activeTab].undoCount;
                  i++
                ) {
                  let key = `graph_history_${vm.activeTab}_${
                    vm.jobGraphHistory[vm.activeTab].historyIndex + i
                  }`
                  vm.removeHistoryData(key)
                }
                vm.jobGraphHistory[vm.activeTab].undoCount = 0
              } else {
                // 正常顺序执行的情况，记录拖拽前的数据状态
                let key = `graph_history_${vm.activeTab}_${
                  vm.jobGraphHistory[vm.activeTab].historyIndex
                }`
                vm.addHistoryData(key, this.historyData)
              }
              // 记录拖拽后的数据状态
              vm.jobGraphHistory[vm.activeTab].historyIndex += 1
              let key = `graph_history_${vm.activeTab}_${
                vm.jobGraphHistory[vm.activeTab].historyIndex
              }`
              let currentData = JSON.stringify(graph.save())
              vm.addHistoryData(key, currentData)
            }
            // ************** 记录historyData的逻辑 end **************
          }
        }
        // self.clearDraw()
        self.drawEdge.currentLine = null
        self.drawEdge.isMoving = false
        self.drawEdge.dragSource = null
        self.evtInfo = null

        // 清除掉一半连线有问题的边
        let edges = vm.getGraphData().edges
        for (let i = 0; i < edges.length; i++) {
          if (
            typeof edges[i].target != 'string' ||
            edges[i].target == null ||
            edges[i].target == undefined
          ) {
            const cgf = vm.graph.findById(edges[i].id)
            vm.graph.removeItem(cgf)
            break
          }
        }
      },
    },
    // 初始化清空连线相关的操作数据
    clearDraw() {
      let self = this
      self.drawEdge.currentLine &&
        vm.graph.removeItem(self.drawEdge.currentLine)
      self.drawEdge.currentLine = null
      self.drawEdge.isMoving = false
      self.drawEdge.dragSource = null
      self.evtInfo = null
    },
  },
}
