<template>
  <div style="position: relative">
    <div id="associa-echart"></div>
    <div class="nodata" v-if="errorMessage != ''">{{ errorMessage }}</div>
  </div>
</template>

<script>
import echarts from 'echarts'
import sourceimageUrl from '@/assets/image/dataProcessing/source.png'
import targetimageUrl from '@/assets/image/dataProcessing/target.png'
import { debounce } from '../common/debounce'
import { getInputObjectRelateNodeListApi } from '@/api/dataProcessing/dataProcessing'
export default {
  name: 'echartIndex',
  props: {
    tabWhich: {
      type: null
    },
    sourceId: {
      type: null
    },
    resourceId: {
      type: null
    }
  },
  data() {
    return {
      nodeList: [],
      mapList: [],
      categories: [
        {
          name: '点',
          keyword: {},
          base: 'HTMLElement',
        },
        {
          name: '边',
          keyword: {},
          base: 'WebGLRenderingContext',
        },
      ],
      legendData: [],
      errorMessage: '',
    }
  },
  watch: {
    // tabWhich  提取规则   数据映射关系
    tabWhich(val) {
      console.log(val)
      this.nodeList = []
      this.mapList = []
      if (val == '提取规则') {
        this.getInputObjectRelateNodeList()
      }
    },
  },
  created() {},
  mounted() {},
  methods: {
    // 获取图形展示数据接口
    getInputObjectRelateNodeList() {
      let params = {
        iObjGuid: this.sourceId,
        oObjGuid: this.resourceId,
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        getInputObjectRelateNodeListApi(params)
          .then((res) => {
            if (res.data.mapList.length > 0) {
              this.getEchartData(res.data)
              this.errorMessage = ''
            }
          })
          .catch((error) => {
            this.getEchartData({
              nodeList: [],
              mapList: [],
            })

            this.errorMessage = error.response.message || '暂无数据'
            reject(error)
          })
      })
      this.$api.post('/getInputObjectRelateNodeList', params).then((res) => {
        console.log(res)
      })
    },
    getEchartData(data) {
      let type
      if (this.sourceId && !this.resourceId) {
        // 只有源协议查询条件
        type = 0
      } else {
        type = 1
      }
      this.legendData = data.nodeList
      let midNum = Math.floor(data.nodeList.length / 2)
      if (data.nodeList.length > 0) {
        this.nodeList = data.nodeList.map((item, index) => {
          let category
          if (type == 0) {
            if (item.objGuid == this.sourceId) {
              category = 0
            } else {
              category = 1
            }
          } else {
            if (item.objGuid == this.resourceId) {
              category = 0
            } else {
              category = 1
            }
          }
          let urlImage = category == 0 ? sourceimageUrl : targetimageUrl
          let symbolSize = category == 0 ? [53, 47] : [59, 23]
          let justance = index < midNum ? -1 : 1
          let distance = 0
          if (justance == 1) {
            distance = (index - midNum) * 0.1 * 4
          } else {
            distance = 0.1 * index * 4 * justance
          }
          let obj = {
            id: item.objGuid,
            name: item.objName,
            category: category,
            // x: category == 0 ? -6 : -1,
            // y: category == 0 ? 0 : distance,
            // fixed: category == 0 ? true : false,
            symbol: 'image://' + urlImage,
            symbolSize: symbolSize,
          }
          return obj
        })
      }
      if (data.mapList.length > 0) {
        this.mapList = data.mapList.map((item) => {
          let obj = {
            source: item.sourceId,
            target: item.resourceId,
          }
          return obj
        })
      }
      //
      this.initEchart()
    },
    initEchart() {
      console.log(this.nodeList)
      console.log(this.mapList)
      const vm = this
      var mychart = echarts.init(document.getElementById('associa-echart'))
      var option = {
        // tooltip: {
        //   show: true
        // },
        series: [
          {
            type: 'graph', //
            layout: 'force',
            // layout: "none",
            animation: false,
            // layoutAnimation: false,
            // hoverAnimation:false,
            roam: true, //开启缩放和平移
            focusNodeAdjacency: true,
            // circular: {
            //   rotateLabel: true
            // },
            force: {
              initLayout: 'circular',
              repulsion: 20,
              edgeLength: 200,
              repulsion: 50,
              gravity: 0.01,
              layoutAnimation: false, // false布局过程会造成浏览器假死
            },
            label: {
              normal: {
                position: 'bottom',
                show: true,
                rich: {
                  bg: {
                    backgroundColor: '#f5f5f5',
                  },
                },
              },
            },
            // symbol: "image://" + imageUrl,
            // symbol: "circle",
            // edgeSymbol: ["circle", "arrow"],
            // symbolSize: (value, params) => {
            //   //设置图像的大小
            //   switch (params.data.category) {
            //     case 0:
            //       return 60;
            //       break;
            //     case 1:
            //       return 60;
            //       break;
            //     default:
            //       return 30;
            //   }
            // },
            draggable: false,
            data: vm.nodeList,
            // categories: webkitDep.categories,
            categories: vm.categories,
            // force: {
            //   // initLayout: 'circular'
            //   // repulsion: 20,
            //   edgeLength: 150,
            //   repulsion: 50,
            //   gravity: 0.01
            // },
            edges: vm.mapList,
          },
        ],
      }
      mychart.setOption(option)
      this.$nextTick(() => {
        window.addEventListener(
          'resize',
          debounce(() => {
            mychart.resize()
          })
        )
      })
    },
  },
  beforeDestroy() {
    // window.removeEventListener("resize");
  },
}
</script>

<style lang="scss" scoped>
#associa-echart {
  // border: 1px solid red;
  min-height: 600px;
  background-color: #fcfcfc;
}
.nodata {
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  text-align: center;
  line-height: 500px;
  color: #303133;
}
</style>
