<template>
  <div class="data-lineage" v-loading="loading">
    <div class="box" id="dataLineageGraph">
      <el-empty
        v-if="graphData.nodes.length == 0"
        :image-size="200"
        :image="getImageUrl('@/assets/image/nodata.png')"
      ></el-empty>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import G6 from '@antv/g6'
import { dataBloodRelation } from '@/api/dataIntegration/jobCanvas'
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
export default {
  name: 'dataLineage',
  props: {
    jobId: {
      type: null
    },
    splitHeight: {
      type: null
    }
  },
  data() {
    return {
      loading: false,
      graph: null,
      graphData: {
        nodes: [],
        edges: [],
      },
      // graphData: {
      //     nodes: [{
      //         id: 'node-1',
      //         title: '数据输入',
      //         tableName: 'UT_QKUIEHF',
      //         description: '卡口过车数据',
      //     },
      //     {
      //         title: '数据输出',
      //         id: 'node-2',
      //         tableName: 'EV_UIEUWIEK',
      //         description: '要素关系数据',

      //     },
      //     {
      //         title: '数据输出',
      //         id: 'node-3',
      //         tableName: 'EV_UIEUWIEK2',
      //         description: '要素关系数据2',
      //     }],
      //     edges: [{
      //         id: 'edges-1',
      //         source: 'node-1',
      //         target: 'node-2'

      //     },{
      //         id: 'edges-2',
      //         source: 'node-1',
      //         target: 'node-3'
      //     }]
      // },
      onresizeTimeout: null,
    }
  },
  watch: {
    splitHeight(val) {
      // console.log('val---', val)
      this.onresizeTimeout && clearTimeout(this.onresizeTimeout)
      this.onresizeTimeout = setTimeout(() => {
        let graph = this.graph
        if (graph && !graph.destroyed) {
          let graphWidth =
            document.getElementById('dataLineageGraph') &&
            document.getElementById('dataLineageGraph').offsetWidth
          let graphHeight =
            document.getElementById('dataLineageGraph') &&
            document.getElementById('dataLineageGraph').offsetHeight
          if (!graphWidth || !graphHeight) return
          graph.changeSize(graphWidth, graphHeight)
        }
      })
    },
  },
  created() {
    this.getDataBloodRelation()
    this.$nextTick(() => {
      this.initNode()
      this.initEdge()
    })
  },
  methods: {
    getImageUrl,
    getDataBloodRelation() {
      this.loading = true
      return new Promise((resolve, reject) => {
        dataBloodRelation({ jobId: this.jobId })
          .then((response) => {
            let data = response.data
            let input = response.data.input
            let output = response.data.output || []
            let nodes = [],
              edges = []
            nodes.push({
              title: '数据输入',
              id: 'inputNode',
              pluginName: input.pluginName,
              tableName: input.tableName,
              project: input.project,
              resourceId: input.resourceId,
              detectId: input.detectId,
              description: input.tableDescribe,
              fieldList: input.inputFields,
            })
            output.forEach((outputItem, outputIndex) => {
              nodes.push({
                title: '数据输出',
                id: outputItem.guid,
                pluginName: outputItem.pluginName,
                tableName: outputItem.tableName,
                project: outputItem.project,
                resourceId: outputItem.resourceId,
                detectId: outputItem.detectId,
                description: outputItem.tableDescribe,
                fieldList: outputItem.outputFields,
                fieldConnect: outputItem.fieldConnect,
              })
              edges.push({
                id: `${outputIndex}`,
                source: 'inputNode',
                target: outputItem.guid,
              })
            })
            this.graphData = {
              nodes: nodes,
              edges: edges,
            }
            this.$nextTick(() => {
              this.initDataKinshipG6()
            })

            resolve(response)
            this.loading = false
          })
          .catch((error) => {
            reject(error)
            this.loading = false
          })
      })
    },
    initNode() {
      G6.registerNode(
        'card-node',
        {
          drawShape: function drawShape(cfg, group) {
            const bgcolor = 'l(90) 0:#f7f9fb 0.5:#e3f6fd 1:#ccf2ff'
            const r = 4
            // card
            const shape = group.addShape('rect', {
              attrs: {
                x: 0,
                y: 0,
                width: 180,
                height: 70,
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
                y: 28,
                height: 16,
                width: 16,
                img: cfg.title == '数据输入' ? img1 : img2,
                title: '数据信息',
              },
              name: 'node-icon',
            })

            // 右侧icon (数据信息)
            var iconBtn = group.addShape('image', {
              attrs: {
                x: 155,
                y: 25,
                height: 16,
                width: 16,
                cursor: 'pointer',
                img: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAARxJREFUOE+lk69OA0EQh79p63AEBQYPAdPkWsEjQFCkh2oNhK5D0GcoAlcIGFBcgyLwCIhyCQYCvgYUweHaDrm7HmmX49JkV86fb2fmNyM4PrHzz6+fFgYyaAFrCuuRX+AZeClpqb2/W/6czJkCnAbhxgi9FZjPKkzhq4BsN33vIfX/AjpBrw5yOVtH2jB+9WpcHZwFveUR8grMTQIULsZBexb4u4CuHvjVflxBpxu2UT2yfzd+JfEHj/qnMpFjU/NaKeAO1U07qFhkJbINh7xlAO5NzdtKf3gHFu0gEdmJbKp6kzGbD+NXlnIBIIdJop7kA7phZgsqxKqI0shvwXWI/8kIxFoD9VwZE6kcFimlO61yCnE6ptnuYDrqB/TZgRGLnOoRAAAAAElFTkSuQmCC',
              },
              name: 'table-info',
            })
            // iconBtn.set('className', 'table-info')

            // 右侧icon (字段血缘)
            if (cfg.title == '数据输出') {
              group.addShape('image', {
                attrs: {
                  x: 155,
                  y: 50,
                  height: 16,
                  width: 16,
                  cursor: 'pointer',
                  img: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAUJJREFUOE+lU7FKw1AUPfcFAu5SHRw6OKmTin3Z2snFOZgUHBRBmmTTvT/QxVYRRBykDRR3wUW3ZHAQwa1QcVLEH1DyrrwWoYqpxtzpcjnvnPPueY+QsyjneWQmaLajelC16p/CmQkOwpjB2PVc2dAkdNSN55KEugDPD1gJt2COFcRJ4JRu9GiIwR6ANQCTeqbAlcCxrgcONOA94YLuBVBUCkUhaIdAW8LgvhZQSp0LgQeATkFY9dbl5VAvpVph1CbQMjNeQdz3Hauqoc0wKmvlX3dw3Imn3ghPGmgyprdd+fyTVqqD3AStTtQlwqxWZUbPdy1b94dhfFVzZOXLFUaXCIWyYZBkphnPKS2MpPRIRBfMvE/AWc2RG2NjhGE2PHuplxLjHbNwfXfl/l8PacIwC5v24svYGP/6RzI7+E6cm+ADlRiMEZ1tt9cAAAAASUVORK5CYII=',
                },
                name: 'field-blood',
              })
            }
            // description
            group.addShape('text', {
              attrs: {
                textBaseline: 'top',
                x: 38,
                y: 30,
                lineHeight: 20,
                text: cfg.description
                  ? fittingString(cfg.description, 130, 14)
                  : fittingString(cfg.tableName, 135, 14),
                fill: '#465274',
              },
              name: `index-title`,
            })
            // tableName
            group.addShape('text', {
              attrs: {
                textBaseline: 'top',
                x: 38,
                y: 52,
                // lineHeight: 20,
                text: cfg.description
                  ? fittingString(cfg.tableName, 135, 14)
                  : '',
                fill: '#465274',
              },
              name: `index-title`,
            })
            return shape
          },
        },
        'rect'
      )
    },
    initEdge() {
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
                duration: 6000, // the duration for executing once
              }
            )
          },
        },
        'cubic-horizontal'
      )
    },
    initDataKinshipG6() {
      let self = this
      if (self.graph) {
        self.graph.destroy()
      }
      let graphWidth = document.getElementById('dataLineageGraph').offsetWidth
      let graphHeight = document.getElementById('dataLineageGraph').offsetHeight
      self.graph = new G6.Graph({
        container: 'dataLineageGraph',
        width: graphWidth,
        height: graphHeight,
        defaultNode: {
          type: 'card-node',
        },
        defaultEdge: {
          type: 'circle-running',
          style: {
            stroke: '#00c2de',
            endArrow: {
              path: G6.Arrow.triangle(10, 10, 10),
              d: 10,
              fill: '#00c2de',
            },
          },
        },
        layout: {
          type: 'dagre',
          rankdir: 'LR',
          ranksep: 100,
          nodesep: 15,
        },
        modes: {
          default: ['drag-canvas', 'drag-node', 'zoom-canvas'],
        },
        // fitView: true
      })
      self.graph.data(self.graphData)
      self.graph.render()

      self.graph.on('node:click', function (event) {
        let node = event.item.getModel()
        if (event.target.get('name') === 'table-info') {
          // 数据仓库表信息
          self.$emit('nodeClick', 'tableInfoVisible', node)
        }
        if (event.target.get('name') === 'field-blood') {
          // 字段血缘
          let inputNode = self.graphData.nodes.filter(
            (item) => item.id == 'inputNode'
          )[0]
          let obj = {
            inputNode: inputNode,
            outputNode: node,
          }
          self.$emit('nodeClick', 'fieldBloodVisible', obj)
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.data-lineage {
  width: 100%;
  height: 100%;
}
.box {
  width: 100%;
  height: 100%;
}
</style>
