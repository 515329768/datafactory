// import { visitFunctionBody } from "typescript";

/**
 * @author: winyuan
 * @data: 2019/07/16
 * @repository: https://github.com/winyuan
 * @description: edit mode: 鼠标拖动节点的交互(记录拖拽前后的数据，用于【撤销】和【重做】)
 */

// 用来获取调用此js的vue组件实例（this）
let vm = null

const sendThis = (_this) => {
  vm = _this
}

export default {
  sendThis, // 暴露函数
  name: 'drag-event-edit',
  dragcanvasStartRange: {
    x: 0,
    y: 0,
  },
  options: {
    getEvents() {
      return {
        'node:dragstart': 'onNodeDragstart',
        'node:drag': 'onNodeDrag',
        'node:dragend': 'onNodeDragend',
      }
    },
    onNodeDragstart(event) {
      event.preventDefault()
      vm.nodeMenuShow = false
      vm.edgeMenuShow = false
      vm.jobGraphHistory[vm.activeTab].historyData = JSON.stringify(
        vm.graph.save()
      )
    },
    onNodeDrag(event) {
      event.preventDefault()
    },
    onNodeDragend() {
      vm.jobinfoObj[vm.activeTab].editStatus &&
        (vm.jobinfoObj[vm.activeTab].editStatus = 1) // 模型为编辑状态
      if (vm.jobGraphHistory[vm.activeTab].historyData) {
        let graph = vm.graph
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
          vm.addHistoryData(key, vm.jobGraphHistory[vm.activeTab].historyData)
        }
        // 记录拖拽后的数据状态
        vm.jobGraphHistory[vm.activeTab].historyIndex += 1
        let key = `graph_history_${vm.activeTab}_${
          vm.jobGraphHistory[vm.activeTab].historyIndex
        }`
        let currentData = JSON.stringify(graph.save())
        vm.addHistoryData(key, currentData)
      }
    },
  },
}
