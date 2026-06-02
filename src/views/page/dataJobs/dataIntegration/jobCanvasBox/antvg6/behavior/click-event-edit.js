/**
 * @author: winyuan
 * @data: 2019/07/16
 * @repository: https://github.com/winyuan
 * @description: edit mode: 鼠标点击交互
 */

// 用来获取调用此js的vue组件实例（this）
let vm = null
let menutype = null

const sendThis = (_this, type) => {
  vm = _this
  menutype = type
}

export default {
  sendThis, // 暴露函数
  name: 'click-event-edit',
  options: {
    getEvents() {
      return {
        'node:click': 'onNodeClick',
        'node:dblclick': 'onNodeDblClick',
        'edge:click': 'onEdgeClick',
        'canvas:click': 'onCanvasClick',
        'canvas:contextmenu': 'onCanvasRightClick',
      }
    },
    onNodeClick(event) {
      let graph = vm.graph
      // todo..."selected"是g6自带的状态，在"drag-add-edge"中的"node:mouseup"事件也会触发，故此处不需要设置"selected"状态
      // let clickNode = event.item;
      // clickNode.setState('selected', !clickNode.hasState('selected'));
      // vm.nodeMenuShow = false
      // vm.canvasMenuShow = false
      // vm.selectedNodeParams.labelEditShow = false
      // if (!vm.ctrlKey) {
      //   graph.findAllByState('edge', 'selected').forEach(edge => {
      //     edge.setState('selected', false)
      //   })
      // }
      // this.updateVmData(event)
      window.getSelection().removeAllRanges() // 清除选中文字
    },
    onNodeDblClick(event) {
      let graph = vm.graph
      // todo..."selected"是g6自带的状态，在"drag-add-edge"中的"node:mouseup"事件也会触发，故此处不需要设置"selected"状态
      // let clickNode = event.item;
      // clickNode.setState('selected', !clickNode.hasState('selected'));
      vm.nodeMenuShow = false
      this.updateVmData(event)
      let node = event.item.getModel()
      console.log('点击的节点node：', node)
      // 双击打开组件配置弹框
      vm.nodeDbShow(node)
    },
    onEdgeClick(event) {
      event.preventDefault()
      let clickEdge = event.item
      // if (vm.ctrlKey) { // 按ctrl键
      //   clickEdge.setState('selected', true)
      // } else {
      //   // 先取消所有节点和连线的选中状态
      //   vm.graph.findAllByState('node', 'selected').forEach(node => {
      //     node.setState('selected', false)
      //   })
      //   vm.graph.findAllByState('edge', 'selected').forEach(edge => {
      //     edge.setState('selected', false)
      //   })
      clickEdge.setState('selected', true)
      // }
      this.updateVmData(event)
    },
    onCanvasClick() {},
    onCanvasRightClick(event) {
      event.preventDefault()
      // 隐藏节点上的右键菜单
      if (
        document.getElementsByClassName('node-right-menu') &&
        document.getElementsByClassName('node-right-menu')[0]
      ) {
        document.getElementsByClassName('node-right-menu')[0].style.visibility =
          'hidden'
      }
      vm.canvasMenuShow = true
      let canvasMenu = vm.$refs.canvasMenu
      if (!canvasMenu) return
      // 计算菜单显示位置
      let clickPos = {
        x: event.clientX,
        y: event.clientY,
      }
      let menuInfo = {
        width: canvasMenu.offsetWidth,
        height: canvasMenu.offsetHeight,
      }
      let windowInfo = {
        width: window.innerWidth,
        height: window.innerHeight,
      }
      // console.log("画布--鼠标点击位置", clickPos)
      // console.log("画布--菜单宽高", menuInfo)
      // console.log("画布--浏览器宽高", windowInfo)
      if (clickPos.y + menuInfo.height > windowInfo.height) {
        canvasMenu.style.top = windowInfo.height - menuInfo.height + 'px'
      } else {
        canvasMenu.style.top = event.clientY + 'px'
      }
      if (clickPos.x + menuInfo.width > windowInfo.width) {
        canvasMenu.style.left = windowInfo.width - menuInfo.width + 'px'
      } else {
        canvasMenu.style.left = event.clientX + 'px'
      }
    },
    updateVmData(event) {
      if (event.item._cfg.type === 'node') {
        // 更新vm的data: selectedNode 和 selectedNodeParams
        let clickNode = event.item
        if (clickNode.hasState('selected')) {
          let clickNodeModel = clickNode.getModel()
          vm.selectedNode = clickNode
        }
      } else if (event.item._cfg.type === 'edge') {
        // 更新vm的data: selectedEdge 和 selectedEdgeParams
        let clickEdge = event.item
        if (clickEdge.hasState('selected')) {
          let clickEdgeModel = clickEdge.getModel()
          vm.selectedEdge = clickEdge
        }
      }
    },
  },
}
