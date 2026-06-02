<template>
  <div class="field-blood" ref="field-blood">
    <div class="flex-div titleBar">
      <div class="header-title">字段血缘</div>
      <el-icon><el-icon-close /></el-icon>
    </div>
    <div class="flex-div topBar">
      <div>
        <span> {{ sourceObj.description }}({{ sourceObj.tableName }}) </span
        >&nbsp;&nbsp;到&nbsp;&nbsp;
        <span> {{ targetObj.description }}({{ targetObj.tableName }}) </span>
        &nbsp;&nbsp;的字段映射关系
      </div>
      <el-input
        placeholder="请输入字段名称"
        v-model="searchVal"
        @keyup.enter.native="searchHandle"
        clearable
        size="small"
        style="width: 200px"
      >
        <el-button
          slot="append"
          :icon="ElIconSearch"
          @click="searchHandle"
        ></el-button>
      </el-input>
    </div>
    <div class="container" id="container"></div>
  </div>
</template>

<script>
import {
  Close as ElIconClose,
  Search as ElIconSearch,
} from '@element-plus/icons'
import G6 from '@antv/g6'
import uuidv1 from 'uuid/v1'
/**
 * format the string
 * @param {string} str The origin string
 * @param {number} maxWidth max width
 * @param {number} fontSize font size
 * @return {string} the processed result
 */
const fittingString = (str, maxWidth, fontSize) => {
  const ellipsis = '...'
  const ellipsisLength = G6.Util.getTextSize(ellipsis, fontSize)[0]
  let currentWidth = 0
  let res = str
  const pattern = new RegExp('[\u4E00-\u9FA5]+') // distinguish the Chinese charactors and letters
  str.split('').forEach((letter, i) => {
    if (currentWidth > maxWidth - ellipsisLength) return
    if (pattern.test(letter)) {
      // Chinese charactors
      currentWidth += fontSize
    } else {
      // get the width of single letter according to the fontSize
      currentWidth += G6.Util.getLetterWidth(letter, fontSize)
    }
    if (currentWidth > maxWidth - ellipsisLength) {
      res = `${str.substr(0, i)}${ellipsis}`
    }
  })
  return res
}
const fittingString_N = (str, maxWidth, fontSize) => {
  let currentWidth = 0
  let res = str
  const pattern = new RegExp('[\u4E00-\u9FA5]+') // distinguish the Chinese charactors and letters
  str.split('').forEach((letter, i) => {
    if (currentWidth > maxWidth) return
    if (pattern.test(letter)) {
      // Chinese charactors
      currentWidth += fontSize
    } else {
      // get the width of single letter according to the fontSize
      currentWidth += G6.Util.getLetterWidth(letter, fontSize)
    }
    if (currentWidth > maxWidth) {
      res = `${str.substr(0, i)}\n${str.substr(i)}`
    }
  })
  return res
}

export default {
  data() {
    return {
      // sourceObj: {
      //   tableName: '卡口过车数据',
      //   description: 'UT_QKUIEHF'
      // },
      // targetObj: {
      //   tableName: '要素关系数据',
      //   description: 'EV_UIEUWIEK'
      // },
      // sourceData: [{
      //       id:'1-1',
      //       fieldName: '来源1'
      //   },{
      //       id:'1-2',
      //       fieldName: '1来源222222222222222222222222222222222222222222222222222222222222222222222223'
      //   },{
      //       id:'1-777',
      //       fieldName: '截获时间'
      //   },{
      //       id:'1-6',
      //       fieldName: '测试'
      //   },{
      //       id:'1-66',
      //       fieldName: '测试测试'
      //   },{
      //       id:'1-3',
      //       fieldName: '来源'
      //   },{
      //     id:'1-666',
      //     fieldName: '经过时间'
      // }],
      // targetData: [{
      //       id:'2-1',
      //       fieldName: '来源'
      //   },{
      //       id:'2-2',
      //       fieldName: '输出2'
      //   },{
      //       id:'2-3',
      //       fieldName: '输出3'
      //   },{
      //       id:'2-666',
      //       fieldName: '截获时间'
      //   },{
      //       id:'2-777',
      //       fieldName: '经过时间'
      // }],
      // connectMap: [{
      //       source: '1-1',
      //       target: '2-2',
      //       isDash: true
      //   },{
      //       source: '1-2',
      //       target: '2-1'
      //   },{
      //       source: '1-2',
      //       target: '2-3'
      //   },{
      //       source: '1-777',
      //       target: '2-666'
      //   },{
      //     source: '1-666',
      //     target: '2-777'
      //   },{
      //     source: '1-666',
      //     target: '2-666'
      // }],

      graph: null,
      defaultStyle: {
        // 默认颜色
        fill: '#7180ab',
      },
      activeStyle: {
        // hover、click颜色
        fill: '#00c2de',
      },
      selectedStyle: {
        // 搜索出的字段标注颜色
        fill: '#00de7d',
      },
      searchVal: '',
      ElIconSearch,
    }
  },
  components: {
    ElIconClose,
  },
  name: 'fieldBlood',
  props: ['fieldBloodData'],
  computed: {
    sourceObj() {
      let obj = {
        tableName: this.fieldBloodData.inputNode.tableName,
        project: this.fieldBloodData.inputNode.project,
        resourceId: this.fieldBloodData.inputNode.resourceId,
        description: this.fieldBloodData.inputNode.description,
      }
      return obj
    },
    targetObj() {
      let obj = {
        tableName: this.fieldBloodData.outputNode.tableName,
        project: this.fieldBloodData.outputNode.project,
        resourceId: this.fieldBloodData.outputNode.resourceId,
        description: this.fieldBloodData.outputNode.description,
      }
      return obj
    },
    sourceData() {
      let data =
        (this.fieldBloodData.inputNode &&
          this.fieldBloodData.inputNode.fieldList) ||
        []
      data.forEach((item) => {
        item.id = `input_${item.fieldName}`
      })
      return data
    },
    targetData() {
      let data =
        (this.fieldBloodData.outputNode &&
          this.fieldBloodData.outputNode.fieldList) ||
        []
      data.forEach((item) => {
        item.id = `ouput_${item.fieldName}`
      })
      return data
    },
    connectMap() {
      let data =
        (this.fieldBloodData.outputNode &&
          this.fieldBloodData.outputNode.fieldConnect) ||
        []
      let list = this.$deepcopy(data)
      list.forEach((item) => {
        item.source = `input_${item.source}`
        item.target = `ouput_${item.target}`
      })
      return list
    },
  },
  created() {
    this.$nextTick(() => {
      this.initCardNode()
      this.initListItemNode()
      this.initEdge()
      // this.initRunningEdge()
      this.initDataKinshipG6()
    })
  },
  methods: {
    initCardNode() {
      G6.registerNode(
        'card-node',
        {
          drawShape: function drawShape(cfg, group) {
            const bgcolor = 'l(90) 0:#e0e5f1 0.5:#cce2f2 1:#b3def5'
            const r = 4
            // card
            const shape = group.addShape('rect', {
              attrs: {
                x: 0,
                y: 0,
                width: 200,
                height: 80,
                radius: r,
                fill: bgcolor,
              },
              name: 'main-box',
              draggable: true,
            })
            // headerBar
            group.addShape('polygon', {
              attrs: {
                points: [
                  [15, 0],
                  [100, 0],
                  [85, 20],
                  [30, 20],
                ],
                fill: '#42cce4',
              },
              name: 'title-box',
            })
            // title text
            group.addShape('text', {
              attrs: {
                textBaseline: 'top',
                y: 5,
                x: 35,
                lineHeight: 20,
                text: cfg.title,
                fill: '#fff',
              },
              name: 'title',
            })
            // left img
            let img1 =
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAR5JREFUOE/Nk7FKA0EQhv/Z8wkUO0Fr8xBq4UULQU9SWtgYwUa9iJ0R7HTP2AgmlYVVwI2kindF4mNYCOl8AwvJ5Ze9EDnBhBMsstUOs3zzz+z8AgD5wtE0Y+cewIaNRx0KdqJH/ZDOiw1c76QKcI4it4z58RtAKSwDKAMshiaoDd8kgNWtUlsEL6HR56Oqu17J5spJnjwOG0HFXv8A8PcAqQ4LEDiLjL7IDEgrs2pILEUNvfL/gPWCvxjHqg4w93MeUgvNVXEw9IlXkN8+zZG9mcGPKXEcCj7Ve6t5+ZqpBdfz66TMpmeghN1nE+xmAoxb5wkFWDMJOC/93n7r6aY7roW1zcMFqqk7Am+h0QfJJma187cPiA6kX4nMdfMLRb/YESCD8NcAAAAASUVORK5CYII='
            let img2 =
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAiRJREFUOE+tk09IVFEUxn/nvhl0E0VQofuoNEIqDFoZ+AcLBh0ZNy1qF+gmmWdRm2pTlDPYRqFdLdo4+JSBEscgV0FSIZFT0V6pIIo2ysy7J+6bN6JhRNCB+y7nvvt993znjxBbZ+bqbgmrKUGOA+3AgXi5G5/jtaToG/USxWeFuz/cD3GfnrR/TpU8wiHnq7IIuoaY1YhfbTNIkwgdNZ+PImTng9yTiKC73/8Qg6+LFz6YL4x/q0e2de/JjOzV0LsE3HYkpZncYenNXNsXhpUvghQ3bOXC4uz97zuB62cdfZf3NJjkI0VTnpfcX4sgnR0CmUBYRikDn0BXMbEEG0loBg4itKC0gQ6XgvxkRNA14E+LkkZZRjgCNPwhig2U9whtKgQL07kB6ezzO4zhOXCrFORuOqCTValUWo3RFudbK+VkMrkyV7jztRax7+7dsJYzsQR/AhgCXiL6woZSVLGr62FizQEavWqTqGk2nqZQOQ2cAiZLQW54O8E/SNgk+C8S6kkU9KFV83RhZqywUxK7+kczRuxZRS5uJnFbGbejXBdGOQCaAFfGLRaXsd5IoIVSkB/szWRbqlXTKqKtUKsCSFlVVhIJuzJXyJe709kpkMyWRvJfAScERoyXfFwv1+8y3GM2rJxXGAdel4LcyVoj9Y12i9Ex4Fg0K38bJnirVkYXZsdKEYGzVOrKrvWEHQRpBz268zjLO9ClxqqZKhbv/XS4X3vWBQhJkRQ1AAAAAElFTkSuQmCC'
            group.addShape('image', {
              attrs: {
                x: 12,
                y: 30,
                height: 16,
                width: 16,
                img: cfg.title == '数据输入' ? img1 : img2,
              },
              name: 'node-icon',
            })
            // 右侧icon (数据信息)
            var iconBtn = group.addShape('image', {
              attrs: {
                x: 175,
                y: 30,
                height: 16,
                width: 16,
                cursor: 'pointer',
                img: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAARxJREFUOE+lk69OA0EQh79p63AEBQYPAdPkWsEjQFCkh2oNhK5D0GcoAlcIGFBcgyLwCIhyCQYCvgYUweHaDrm7HmmX49JkV86fb2fmNyM4PrHzz6+fFgYyaAFrCuuRX+AZeClpqb2/W/6czJkCnAbhxgi9FZjPKkzhq4BsN33vIfX/AjpBrw5yOVtH2jB+9WpcHZwFveUR8grMTQIULsZBexb4u4CuHvjVflxBpxu2UT2yfzd+JfEHj/qnMpFjU/NaKeAO1U07qFhkJbINh7xlAO5NzdtKf3gHFu0gEdmJbKp6kzGbD+NXlnIBIIdJop7kA7phZgsqxKqI0shvwXWI/8kIxFoD9VwZE6kcFimlO61yCnE6ptnuYDrqB/TZgRGLnOoRAAAAAElFTkSuQmCC',
              },
              name: 'msg-icon',
            })
            iconBtn.set('className', 'msg-icon')
            // description
            group.addShape('text', {
              attrs: {
                textBaseline: 'top',
                x: 40,
                y: 30,
                lineHeight: 20,
                text: cfg.description
                  ? fittingString(cfg.description, 130, 14)
                  : fittingString(cfg.tableName, 135, 14),
                fill: '#465274',
                fontSize: 14,
              },
              name: `index-title`,
            })
            // tableName
            group.addShape('text', {
              attrs: {
                textBaseline: 'top',
                x: 40,
                y: 52,
                lineHeight: 20,
                text: cfg.description
                  ? fittingString(cfg.tableName, 135, 14)
                  : '',
                fill: '#465274',
                fontSize: 14,
              },
              name: `index-title`,
            })
            return shape
          },
        },
        'rect'
      )
    },
    initListItemNode() {
      let self = this
      G6.registerNode('list-item', {
        drawShape: function drawShape(cfg, group) {
          const shape = group.addShape('rect', {
            attrs: {
              x: -100,
              y: -20,
              width: 200,
              height: 36,
              fill: '#ebeef7',
              cursor: 'pointer',
            },
            name: 'item-group',
          })
          // text
          group.addShape('text', {
            attrs: {
              x: 0,
              text: fittingString(cfg.fieldName, 200, 14),
              // fill: '#465274',
              fill: self.defaultStyle.fill,
              fontSize: 14,
              textAlign: 'center',
              textBaseline: 'middle',
              cursor: 'pointer',
            },
            name: 'text-group',
          })
          // border-bottom
          group.addShape('rect', {
            attrs: {
              x: -100,
              y: 15,
              width: 200,
              height: 1,
              fill: '#bdc6dd',
            },
          })
          return shape
        },

        // 响应状态变化
        setState(name, value, item) {
          const group = item.get('group')
          const model = item.get('model')
          const { fieldName } = model
          const nodeWidth = 200,
            fontSize = 14
          // hover时改变字体状态
          if (name === 'text-hover') {
            const text = group.find((e) => e.get('name') === 'text-group')
            const color = value
              ? self.activeStyle.fill
              : item.hasState('active')
              ? self.activeStyle.fill
              : item.hasState('selectd')
              ? self.selectedStyle.fill
              : self.defaultStyle.fill
            const fontWeight = value
              ? 800
              : item.hasState('active')
              ? 800
              : item.hasState('selectd')
              ? 800
              : 400
            // 字体蓝色加粗
            text.attr({
              fontWeight: fontWeight,
              fill: color,
            })
            // hover时显示文字隐藏部分
            // const cutStr = fittingString(label, nodeWidth, fontSize);
            // if (cutStr != label) {
            //   text.attr({
            //     textAlign: value ? "left" : "center",
            //     // x: value ? 0 : 100,
            //     text: value
            //       ? label
            //       : fittingString(label, nodeWidth, fontSize)
            //   });
            // }
          }

          // click时改变字体状态
          if (name === 'active') {
            const text = group.find((e) => e.get('name') === 'text-group')
            // 字体蓝色加粗
            text.attr({
              fontWeight: value ? 800 : 400,
              fill: value ? self.activeStyle.fill : self.defaultStyle.fill,
            })
          }

          // 检索到的字段标注显示
          if (name === 'selectd') {
            const text = group.find((e) => e.get('name') === 'text-group')
            // 字体蓝色加粗
            text.attr({
              fontWeight: value ? 800 : 400,
              fill: value ? self.selectedStyle.fill : self.defaultStyle.fill,
            })
          }
        },
      })
    },
    initEdge() {
      let self = this
      G6.registerEdge(
        'line',
        {
          setState(name, value, item) {
            const model = item.get('model')
            const group = item.getContainer()
            const shapes = group.get('children')
            const shape = group.get('children')[0]
            // 先清除之前增加的圆点
            shapes &&
              shapes.forEach((ele, index) => {
                if (ele.cfg.name && ele.cfg.name === 'circle-shape') {
                  ele.stopAnimate()
                  ele.remove()
                }
              })

            if (name === 'active') {
              const color = value
                ? self.activeStyle.fill
                : model.style.lineDash
                ? '#eac18a'
                : self.defaultStyle.fill
              shape.attr({
                stroke: color,
                endArrow: {
                  path: G6.Arrow.triangle(8, 5, 10),
                  d: 10,
                  fill: color,
                },
              })

              if (!value) return
              // 在当前连线添加圆点动效
              /*** 方式一 修改type类型 */
              // self.graph.updateItem(item, {
              //   type: value ? 'circle-running' : 'line'
              // })
              /*** 方式二 在shape上增加圆点 */
              const startPoint = shape.getPoint(0)
              const circle = group.addShape('circle', {
                attrs: {
                  x: startPoint.x,
                  y: startPoint.y,
                  fill: '#ffffff',
                  r: 3,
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
                  repeat: true, // Whether executes the animation repeatly
                  duration: 10000, // the duration for executing once
                }
              )
            }
            if (name === 'selectd') {
              const color = value
                ? self.selectedStyle.fill
                : model.style.lineDash
                ? '#eac18a'
                : self.defaultStyle.fill
              shape.attr({
                stroke: color,
                endArrow: {
                  path: G6.Arrow.triangle(8, 5, 10),
                  d: 10,
                  fill: color,
                },
              })
            }
          },
        },
        // 'cubic-horizontal'
        'line'
      )
    },
    initRunningEdge() {
      G6.registerEdge(
        'circle-running',
        {
          afterDraw(cfg, group) {
            // get the first shape in the group, it is the edge's path here=
            const shape = group.get('children')[0]
            // the start position of the edge's path
            const startPoint = shape.getPoint(0)
            // add red circle shape
            const circle = group.addShape('circle', {
              attrs: {
                x: startPoint.x,
                y: startPoint.y,
                fill: '#ffffff',
                r: 3,
              },
              name: 'circle-shape',
            })
            // animation for the red circle
            circle.animate(
              (ratio) => {
                // the operations in each frame. Ratio ranges from 0 to 1 indicating the prograss of the animation. Returns the modified configurations
                // get the position on the edge according to the ratio
                const tmpPoint = shape.getPoint(ratio)
                // returns the modified configurations here, x and y here
                return {
                  x: tmpPoint.x,
                  y: tmpPoint.y,
                }
              },
              {
                repeat: true, // Whether executes the animation repeatly
                duration: 10000, // the duration for executing once
              }
            )
          },
        },
        // 'cubic-horizontal'
        'line'
      )
    },
    initDataKinshipG6() {
      let self = this
      if (self.graph) {
        self.graph.destroy()
      }
      let graphWidth = document.getElementById('container').offsetWidth - 300
      let listHeight =
        this.sourceData.length > this.targetData.length
          ? this.sourceData.length * 36
          : this.targetData.length * 36
      let paddingHeight = 60
      let graphHeight = listHeight + 80 + paddingHeight
      self.graph = new G6.Graph({
        container: 'container',
        width: graphWidth,
        height: graphHeight,
        defaultNode: {
          // 全局配置node
          type: 'list-item',
          size: [200, 36],
          style: {
            fill: '#ebeef7',
            stroke: '#bdc6dd',
            cursor: 'pointer',
          },
        },
        defaultEdge: {
          // 全局配置edge
          type: 'line',
          style: {
            stroke: '#7180ab',
            endArrow: {
              path: G6.Arrow.triangle(8, 5, 10),
              d: 10,
              fill: '#7180ab',
            },
          },
        },
        modes: {
          default: [
            {
              type: 'tooltip',
              offset: -50,
              formatText(model) {
                if (model.type == 'card-node') return
                return fittingString_N(model.fieldName, 200, 14)
              },
              shouldBegin(e) {
                let model = e.item.getModel()
                if (model.type == 'card-node') return
                const cutStr = fittingString(model.fieldName, 200, 14)
                return cutStr != model.fieldName
              },
            },
          ],
        },
      })
      // 列表标题节点
      let layoutNode = {
        nodes: [
          {
            type: 'card-node',
            x: 0,
            y: 0,
            id: 'inputHeader',
            title: '数据输入',
            tableName: self.sourceObj.tableName,
            description: self.sourceObj.description,
            project: self.sourceObj.project,
            resourceId: self.sourceObj.resourceId,
          },
          {
            type: 'card-node',
            x: graphWidth - 200,
            y: 0,
            title: '数据输出',
            id: 'outputHeader',
            tableName: self.targetObj.tableName,
            description: self.targetObj.description,
            project: self.targetObj.project,
            resourceId: self.targetObj.resourceId,
          },
        ],
        edges: [],
      }
      // 动态设置节点位置
      this.sourceData.forEach((item, index) => {
        layoutNode.nodes.push(
          Object.assign({}, item, {
            x: 100,
            y: 98 + 36 * index,
            anchorPoints: [[1, 0.5]],
          })
        )
      })
      this.targetData.forEach((item, index) => {
        layoutNode.nodes.push(
          Object.assign({}, item, {
            x: graphWidth - 100,
            y: 98 + 36 * index,
            anchorPoints: [[0, 0.5]],
          })
        )
      })
      // 有处理操作为虚线
      this.connectMap.forEach((item) => {
        layoutNode.edges.push(
          Object.assign({}, item, {
            id: item.source + item.target,
            style: {
              lineDash: item.isDash ? [6, 6] : false,
              stroke: !item.isDash ? '#7180ab' : '#eac18a',
              endArrow: {
                path: G6.Arrow.triangle(8, 5, 10),
                d: 10,
                fill: !item.isDash ? '#7180ab' : '#eac18a',
              },
            },
          })
        )
      })
      console.log('connectMap', this.connectMap)
      self.graph.data(layoutNode)
      self.graph.render()

      // hover事件
      self.graph.on('item-group:mouseenter', (e) => {
        self.graph.setItemState(e.item, 'text-hover', true)
      })
      self.graph.on('item-group:mouseleave', (e) => {
        self.graph.setItemState(e.item, 'text-hover', false)
      })
      self.graph.on('text-group:mouseenter', (e) => {
        self.graph.setItemState(e.item, 'text-hover', true)
      })
      self.graph.on('text-group:mouseleave', (e) => {
        self.graph.setItemState(e.item, 'text-hover', false)
      })
      // self.graph.on("wheel", (e) => {
      //   console.log('wheel', e)
      // });

      // 节点点击事件
      self.graph.on('node:click', function (event) {
        const node = event.item.getModel()
        let { id, type } = node
        // 列表节点点击--修改状态
        if (type == 'list-item') {
          layoutNode.nodes.forEach((nodes) => {
            let itemNode = self.graph.findById(nodes.id)
            self.graph.setItemState(itemNode, 'active', false)
            if (nodes.id == id) {
              self.graph.setItemState(itemNode, 'active', true)
            }
          })
          layoutNode.edges.forEach((edgeItem) => {
            let edges = self.graph.findById(edgeItem.id)
            self.graph.setItemState(edges, 'active', false)
            if (edgeItem.source == id) {
              let targetNode = self.graph.findById(edgeItem.target)
              self.graph.setItemState(targetNode, 'active', true)
              self.graph.setItemState(edges, 'active', true)
            }
            if (edgeItem.target == id) {
              let sourceNode = self.graph.findById(edgeItem.source)
              self.graph.setItemState(sourceNode, 'active', true)
              self.graph.setItemState(edges, 'active', true)
            }
          })
        }

        // 列表表头点击--数据信息弹窗展示
        if (type == 'card-node') {
          if (event.target.get('name') === 'msg-icon') {
            self.$emit('nodeClick', 'tableInfoVisible', node)
          }
        }
      })
    },

    // 对检索到的字段标注显示
    searchHandle() {
      let nodeArr = this.sourceData.concat(this.targetData)
      let selectArr = []
      nodeArr.forEach((item) => {
        let itemNode = this.graph.findById(item.id)
        this.graph.setItemState(itemNode, 'selectd', false)
        // 模糊查询
        if (!this.searchVal) return true
        let flag =
          item.fieldName.indexOf(this.searchVal.toUpperCase()) !== -1 ||
          item.fieldName.indexOf(this.searchVal.toLowerCase()) !== -1
        if (flag) {
          // if(item.fieldName == this.searchVal ) {
          this.graph.setItemState(itemNode, 'selectd', true)
          selectArr.push(item.id)
        }
      })
      this.connectMap.forEach((item) => {
        let edges = this.graph.findById(item.source + item.target)
        this.graph.setItemState(edges, 'selectd', false)
        if (
          selectArr.includes(item.source) ||
          selectArr.includes(item.target)
        ) {
          this.graph.setItemState(edges, 'selectd', true)
        }
      })
    },

    closeBlood() {
      this.$emit('closeBlood')
    },
  },
}
</script>

<style lang="scss" scoped>
.field-blood {
  width: 100%;
  height: 100%;
}
.flex-div {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.titleBar {
  height: 40px;
  padding: 0 20px;
  background: #bbc2d5;
  i {
    font-size: 18px;
    font-weight: bold;
    color: #465274;
    cursor: pointer;
  }
}
.topBar {
  height: 40px;
  padding: 0 20px;
  background: #d9e0f0;
  border-bottom: 1px solid #cfd6e9;
  div:first-of-type {
    font-weight: 600;
    color: #000000;
    span {
      color: #00c2de;
    }
  }
}
.container {
  width: 100%;
  height: calc(100% - 80px);
  padding: 30px 150px;
  background-color: #dee3f0;
  overflow-x: hidden;
  overflow-y: scroll;
}
</style>

<style>
.field-blood .g6-tooltip {
  white-space: pre-line;
}
</style>
