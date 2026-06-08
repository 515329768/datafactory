<template>
  <div
    class="dataSetG6"
    v-loading="loading"
    ref="dataSetG6Div"
    :style="{
      height: scrollerHeight + 'px',
      width: 'calc(100% - 20px)',
      background: '#042640',
    }"
  >
    <div class="topHeadBorder">
      <div class="topHeadContainer">
        <div class="topBox" v-for="(item, index) in headData" :key="index">
          <div class="title">{{ item.title || '' }}</div>
          <div class="numRank">
            <span class="count">{{ item.count || 0 }}</span
            >{{ item.unit || '' }}
          </div>
        </div>
      </div>
    </div>
    <div id="mountNode"></div>
    <div class="bottomContainer">
      <div
        class="bottomItem"
        v-for="(item, index) in bottomLabelData"
        :key="index"
      >
        <div class="itemBox">{{ item }}</div>
      </div>
    </div>
  </div>
</template>

<script>
// http://localhost:8080/governance/dataGovernance/dataUpdate/dataSetG6
import G6 from '@antv/g6'
import { getImageUrl } from '@/utils/images'
//import {mockData, headData}  from "./g6Mock/g6Mock.js";
import { getG6MockData } from '@/api/assetsBigscreen'
export default {
  name: 'dataSetG6',
  data() {
    return {
      loading: false,
      colorMap: {
        col1: getImageUrl('@/assets/g6Mock/col1.png'),
        col2: getImageUrl('@/assets/g6Mock/col2.png'),
        col3: getImageUrl('@/assets/g6Mock/col3.png'),
        col4: getImageUrl('@/assets/g6Mock/col4.png'),
        col5: getImageUrl('@/assets/g6Mock/col5.png'),
        col6: getImageUrl('@/assets/g6Mock/col6.png'),
        col7: getImageUrl('@/assets/g6Mock/col7.png'),
      },
      bottomLabelData: window.dataSetG6BottomLabelData || [
        '数据源',
        '数据种类',
        '数据接入',
        '数据入库',
        '大数据集群',
        '应用服务',
      ],
      graph: null,
      nodeData: null,
      headData: [],
      canvasWidth: 0, //画布宽度
      canvasHeight: 0,
      fitViewPadding: [20, 40, 60, 20],
      loading: false,
    }
  },
  mounted() {
    // if(mockData) this.nodeData = mockData;
    // if(headData) this.headData = headData;
    // this.initG6();
    // this.initSize();
    this.getData()
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 100
    },
    pageWidth: function () {
      return this.$refs.dataSetG6Div.clientWidth
    },
  },
  methods: {
    async getData() {
      this.loading = true
      try {
        const res = await getG6MockData()
        const { mockData, headData } = res.result || {}
        if (mockData) this.nodeData = mockData
        if (headData) this.headData = headData
        this.initG6()
        this.initSize()
      } catch (error) {}
      this.loading = false
    },
    initG6() {
      this.canvasWidth = this.$refs.dataSetG6Div.clientWidth
      this.canvasHeight = this.$refs.dataSetG6Div.clientHeight
      this.graph = new G6.Graph({
        container: 'mountNode',
        width: this.canvasWidth,
        height: this.canvasHeight,
        fitView: true,
        fitViewPadding: this.fitViewPadding,
        minZoom: true,
        layout: {
          type: 'dagre',
          rankdir: 'LR',
          nodesep: 20,
          ranksep: 70,
        },
        modes: {
          default: [],
        },
        defaultNode: {
          type: 'inner-image',
          size: 24,
          labelCfg: {
            position: 'bottom',
            style: {
              fill: '#fff',
              fontSize: 12,
            },
          },
          style: {
            fill: '#00b7ee',
          },
        },
        defaultEdge: {
          type: 'can-running',
          labelCfg: {
            style: {
              fill: '#ccc',
              fontSize: 10,
            },
          },
          style: {
            stroke: '#0099cc',
            lineWidth: 1.2,
            endArrow: {
              path: G6.Arrow.vee(3, 3, 6),
              d: 6,
            },
          },
        },
      })
      G6.registerNode(
        'inner-image',
        {
          draw: (cfg, group) => {
            let r = cfg.size / 2 + 3
            let width = cfg.size - 2
            let height = cfg.size - 2
            let fill = cfg.style.fill
            let image = group.addShape('image', {
              zIndex: 0,
              attrs: {
                x: -width / 2,
                y: -height / 2,
                width: width,
                height: height,
                img: cfg.iconImg || this.curClassIcon(cfg.class),
              },
            })
            let back1 = group.addShape('circle', {
              zIndex: -3,
              attrs: {
                x: 0,
                y: 0,
                r: r,
                fill: fill,
                opacity: 0.6,
              },
            })
            let back2 = group.addShape('circle', {
              zIndex: -2,
              attrs: {
                x: 0,
                y: 0,
                r: r,
                fill: fill,
                opacity: 0.6,
              },
            })
            let back3 = group.addShape('circle', {
              zIndex: -1,
              attrs: {
                x: 0,
                y: 0,
                r: r,
                fill: fill,
                opacity: 0.6,
              },
            })
            group.sort()
            back1.animate(
              {
                r: r + 5,
                opacity: 0.2,
              },
              {
                repeat: true, // 循环
                duration: 3000,
                easing: 'easeCubic',
                delay: 0,
              }
            )
            back2.animate(
              {
                r: r + 5,
                opacity: 0.2,
              },
              {
                repeat: true, // 循环
                duration: 3000,
                easing: 'easeCubic',
                delay: 1000,
              }
            )
            back3.animate(
              {
                r: r + 5,
                opacity: 0.2,
              },
              {
                repeat: true, // 循环
                duration: 3000,
                easing: 'easeCubic',
                delay: 2000,
              }
            )
            group.addShape('text', {
              attrs: {
                text: cfg.label,
                x: 0,
                y: cfg.size + 10,
                fontSize: 12,
                textAlign: 'center',
                fill: '#b6b6b6',
              },
              name: 'bottom-text-shape',
            })
            if (cfg.class === 'col6' || cfg.class === 'col7') {
              group.addShape('text', {
                position: 'top',
                attrs: {
                  text: `正常：${cfg.data.normal || 0}\n异常：${
                    cfg.data.abnormal || 0
                  }`,
                  x: -cfg.size / 2 - 10,
                  y: -cfg.size - 20,
                  fontSize: 12,
                  textAlign: 'left',
                  textBaseline: 'top',
                  fill: '#fff',
                },
              })
            }
            return image, back1, back2, back3
          },
          getAnchorPoints: function getAnchorPoints() {
            return [
              [0, 0.5],
              [1, 0.5],
            ]
          },
        },
        'single-shape'
      )
      G6.registerEdge(
        'can-running',
        {
          setState: (name, value, item) => {
            let shape = item.get('keyShape')
            // 圆点动画
            if (value) {
              const group = item.getContainer()
              const startPoint = shape.getPoint(0)
              const circle = group.addShape('circle', {
                attrs: {
                  x: startPoint.x,
                  y: startPoint.y,
                  fill: '#0099cc',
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
                  repeat: true, // Whether executes the animation repeatly
                  duration: 3000, // the duration for executing once
                }
              )
            }
          },
        },
        'cubic-horizontal'
      )
      this.initData()
    },
    curClassIcon(typeClass) {
      if (this.colorMap[typeClass]) return this.colorMap[typeClass]
      return ''
    },
    initData() {
      console.log('this.nodeData: ', this.nodeData)
      if (this.nodeData !== null) {
        this.graph.data(this.nodeData)
        this.graph.render()
        let edges = this.graph.getEdges()
        edges.forEach((edge) => {
          this.graph.setItemState(edge, 'running', true)
        })
        this.graph.paint()
      }
    },
    initSize() {
      setTimeout(() => {
        window.onresize = () => {
          this.canvasWidth = this.$refs.dataSetG6Div.clientWidth
          this.canvasHeight = this.$refs.dataSetG6Div.clientHeight
          this.graph.changeSize(this.canvasWidth, this.canvasHeight)
          this.graph.fitView()
          this.graph.fitViewPadding = this.fitViewPadding
          this.graph.maxZoom = true
        }
      }, 20)
    },
  },
}
</script>

<style lang="scss" scoped>
.dataSetG6 {
  position: relative;
}
.topHeadBorder {
  position: absolute;
  left: calc(50% - 420px);
  top: 10px;
  width: 840px;
  height: 65px;
  padding: 2px;
  border-top: 2px solid #294355;
  &::after,
  &::before {
    position: absolute;
    top: -3px;
    content: '';
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: #ecf1fe;
    box-shadow: 0 0 3px 4px #203b4f;
  }
  &::after {
    right: -3px;
  }
  &::before {
    left: -3px;
  }
  // box-sizing: border-box;
}
.topHeadContainer {
  width: 100%;
  height: 100%;
  padding: 8px;
  display: flex;
  background: #0b324e;
  box-sizing: border-box;
  .topBox {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex: 1;
    border-right: 1px solid #516c7e;
    text-align: center;
    width: 100%;
    height: 100%;
    .title,
    .numRank {
      font-size: 14px;
      color: #acb8c1;
    }
    .count {
      font-weight: bold;
      font-size: 18px;
      color: #e7903c;
      margin-right: 4px;
    }
    &:last-child {
      border-right: 1px solid #0000;
    }
  }
}
.bottomContainer {
  position: absolute;
  bottom: 30px;
  left: 10px;
  width: 93%;
  height: 35px;
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  .bottomItem {
    flex: 1;
    text-align: left;
    .itemBox {
      width: 116px;
      text-align: center;
      height: 100%;
      line-height: 33px;
      font-size: 22px;
      color: #acb8c1;
      border-top: 1px solid #4b6170;
      border-bottom: 1px solid #83919b;
    }
  }
}
</style>
