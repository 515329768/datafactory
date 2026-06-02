<template>
  <el-card>
    <sub-title class="sub-title mb-14" title="数据对账趋势分析"></sub-title>
    <commonChart
      id="line-stack"
      :show-selected="true"
      @legendselectchanged="legendselectchanged"
      ref="chartsRef"
      height="350"
      :option="option"
    ></commonChart>
  </el-card>
</template>

<script>
import { SubTitle } from '@/components/SubTitle'
import { getAccTrend } from '@/api/dataJob/dataReconciliation'
import commonChart from '@/components/commonChart/index.vue'
import echarts from 'echarts'
const titleArr = ['数据接入', '补报成功', '数据提供-all']

const colorObj = {
  数据接入: '#4382fc',
  补报成功: '#fabe86',
  数据提供: '#c5c2bf',
}
export default {
  name: 'ConfimSetting',
  props: {
    dataProps: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    SubTitle,
    commonChart,
  },
  computed: {
    prdArr() {
      let jrBoolean = this.legendSelect['数据接入']
      let bbBoolean = this.legendSelect['补报成功']

      if (jrBoolean && bbBoolean) {
        return this.prdNumArr
      }

      if (!jrBoolean && bbBoolean) {
        return this.prdNumArrTwo
      }
      if (jrBoolean && !bbBoolean) {
        return this.prdNumArrTree
      }
      if (!jrBoolean && !bbBoolean) {
        return this.prdTop
      }
      return []
    },
    prdTops() {
      let jrBoolean = this.legendSelect['数据接入']
      let bbBoolean = this.legendSelect['补报成功']

      if (jrBoolean && bbBoolean) {
        return this.prdTopOne
      }

      if (!jrBoolean && bbBoolean) {
        return this.prdTopTwo
      }
      if (jrBoolean && !bbBoolean) {
        return this.prdTopTree
      }
      if (!jrBoolean && !bbBoolean) {
        return this.prdTop
      }
      return []
    },
    option() {
      return {
        legend: {
          top: 'top-right',
          icon: 'circle',
          data: this.legend,
          selected: this.legendSelect,
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '12%',
          containLabel: true,
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
          },
          formatter: function (params) {
            let relVal = params[0].name

            for (let i = 0; i < params.length; i++) {
              if (titleArr.includes(params[i].seriesName)) {
                let seriesName =
                  params[i].seriesName === '数据提供-all'
                    ? '数据提供'
                    : params[i].seriesName
                relVal +=
                  '<br />' +
                  `<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${colorObj[seriesName]};"></span>` +
                  seriesName +
                  ':' +
                  params[i].value
              }
            }
            return relVal
          },
        },
        xAxis: {
          type: 'category', // category(坐标轴类型)
          data: this.dateArr,
          axisTick: {
            // 坐标轴刻度相关配置
            show: true, // 是否显示坐标轴刻度
          },

          axisLine: {
            show: false, // 是否显示坐标轴轴线
            // 坐标轴轴线相关配置
            lineStyle: {
              // 坐标轴轴线样式
              color: 'rgba(255,255,255,0.15)', // 坐标轴轴线颜色
            },
          },
          axisLabel: {
            show: true, // 坐标轴刻度标签相关配置
            // 坐标轴刻度标签相关配置
            color: '#666',
            fontSize: 14,
            margin: 20,
          },
        },
        yAxis: {
          type: 'value', // value(数值轴,适用于连续数据)
        },
        series: [
          //  数据接入 S
          // 底部的椭圆形(象形柱图):pictorialBar
          {
            stack: 'Ad',
            name: '数据接入-btm',
            type: 'pictorialBar', // pictorialBar(象形柱图)
            label: {
              // 图形上的文本标签,可用于说明图像的一些数据信息,比如值,名称等
              show: false, //是否显示标签
              position: ['17', '-30'], // 标签的位置(可以是绝对的像素值或者百分比['50%','50%',也可以是top,left等])
              color: '#91b7ff',
              fontSize: 14,
            },
            symbolSize: [40, 20], // 图形的大小用数组分别比表示宽和高,也乐意设置成10相当于[10,10]
            symbolOffset: [0, 10], // 图形相对于原本位置的偏移
            z: 12, // 象形柱状图组件的所有图形的 z 值.控制图形的前后顺序.z 值小的图形会被 z 值大的图形覆盖.
            itemStyle: {
              // 图形样式
              // echarts.graphic.LinearGradient(echarts内置的渐变色生成器)
              // 4个参数用于配置渐变色的起止位置,这4个参数依次对应右 下 左 上
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                // 这里 offset: 0 1 ,表示从下往上的渐变色
                {
                  offset: 0, // 0%处的颜色
                  color: '#377afb',
                },
                {
                  offset: 1, // 100%处的颜色
                  color: '#a6c5ff',
                },
              ]),
            },
            data: this.acpNumArr,
            large: true,
          },
          // 中间的长方形柱状图(柱状图):bar
          {
            name: '数据接入',
            stack: 'Ad',
            type: 'bar', // 柱状图
            barWidth: 40, // 柱条的宽度,不设时自适应
            barGap: '0%', // 柱子与柱子之间的距离
            itemStyle: {
              // 图形样式
              // color支持(rgb(255,255,255)、rgba(255,255,255,1)、#fff,也支持渐变色和纹理填充)
              // 下面就是使用线性渐变
              color: {
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                type: 'linear',
                global: false,
                colorStops: [
                  {
                    offset: 0, // 0%处的颜色
                    color: '#a6c5ff',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: '#377afb',
                  },
                ],
              },
            },
            data: this.acpNumArr,
            large: true,
          },
          // 顶部的椭圆形(象形柱图):pictorialBar
          {
            stack: 'Ad',
            name: '数据接入-top',
            type: 'pictorialBar',
            symbolSize: [40, 20],
            symbolOffset: [0, -10],
            z: 12,
            symbolPosition: 'end',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0, // 0%处的颜色
                    color: '#91b7ff',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: '#91b7ff',
                  },
                ],
                false
              ),
            },
            data: this.acpNumArr,
            large: true,
          },
          //  数据接入 E

          //  补报成功 S
          {
            stack: 'Ad',
            name: '补报成功-btm',
            type: 'pictorialBar', // pictorialBar(象形柱图)
            label: {
              // 图形上的文本标签,可用于说明图像的一些数据信息,比如值,名称等
              show: false, //是否显示标签
              position: ['17', '-30'], // 标签的位置(可以是绝对的像素值或者百分比['50%','50%',也可以是top,left等])
              color: '#91b7ff',
              fontSize: 14,
            },
            symbolSize: [40, 20], // 图形的大小用数组分别比表示宽和高,也乐意设置成10相当于[10,10]
            symbolOffset: [0, 10], // 图形相对于原本位置的偏移
            z: 20, // 象形柱状图组件的所有图形的 z 值.控制图形的前后顺序.z 值小的图形会被 z 值大的图形覆盖.
            itemStyle: {
              // 图形样式
              // echarts.graphic.LinearGradient(echarts内置的渐变色生成器)
              // 4个参数用于配置渐变色的起止位置,这4个参数依次对应右 下 左 上
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                // 这里 offset: 0 1 ,表示从下往上的渐变色
                {
                  offset: 0, // 100%处的颜色
                  color: '#fec960',
                },
                {
                  offset: 1, // 0%处的颜色
                  color: '#fbe6d1',
                },
              ]),
            },
            data: this.rereportNumArr,
            large: true,
          },
          // 中间的长方形柱状图(柱状图):bar
          {
            name: '补报成功',
            stack: 'Ad',
            type: 'bar', // 柱状图
            barWidth: 40, // 柱条的宽度,不设时自适应
            barGap: '0%', // 柱子与柱子之间的距离
            itemStyle: {
              // 图形样式
              // color支持(rgb(255,255,255)、rgba(255,255,255,1)、#fff,也支持渐变色和纹理填充)
              // 下面就是使用线性渐变
              color: {
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                type: 'linear',
                global: false,
                colorStops: [
                  {
                    offset: 0, // 0%处的颜色
                    color: '#fbe6d1',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: '#e4c8ad',
                  },
                ],
              },
            },
            data: this.rereportNumArr,
            large: true,
          },
          // 顶部的椭圆形(象形柱图):pictorialBar
          {
            name: '补报成功-top',
            stack: 'Ad',
            type: 'pictorialBar',
            symbolSize: [40, 20],
            symbolOffset: [0, -10],
            z: 20,
            symbolPosition: 'end',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0, // 0%处的颜色
                    color: '#fec960',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: '#fec960',
                  },
                ],
                false
              ),
            },

            data: this.legendSelect['数据接入']
              ? this.rereportNumArrTop
              : this.rereportNumArr,
            large: true,
          },
          //  补报成功 E

          //  数据提供 S
          {
            stack: 'Ad',
            name: '数据提供-btm',
            type: 'pictorialBar', // pictorialBar(象形柱图)
            label: {
              // 图形上的文本标签,可用于说明图像的一些数据信息,比如值,名称等
              show: false, //是否显示标签
              position: ['17', '-30'], // 标签的位置(可以是绝对的像素值或者百分比['50%','50%',也可以是top,left等])
              color: '#91b7ff',
              fontSize: 14,
            },
            symbolSize: [40, 20], // 图形的大小用数组分别比表示宽和高,也乐意设置成10相当于[10,10]
            symbolOffset: [0, 10], // 图形相对于原本位置的偏移
            z: 30, // 象形柱状图组件的所有图形的 z 值.控制图形的前后顺序.z 值小的图形会被 z 值大的图形覆盖.
            itemStyle: {
              // 图形样式
              // echarts.graphic.LinearGradient(echarts内置的渐变色生成器)
              // 4个参数用于配置渐变色的起止位置,这4个参数依次对应右 下 左 上
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                // 这里 offset: 0 1 ,表示从下往上的渐变色
                {
                  offset: 0, // 100%处的颜色
                  color: '#a9a6a4',
                },
                {
                  offset: 1, // 0%处的颜色
                  color: '#dececc',
                },
              ]),
            },
            data: this.prdTop,
            large: true,
          },

          // 中间的长方形柱状图(柱状图):bar
          {
            name: '数据提供',
            stack: 'Ad',
            type: 'bar', // 柱状图
            barWidth: 40, // 柱条的宽度,不设时自适应
            barGap: '0%', // 柱子与柱子之间的距离
            itemStyle: {
              // 图形样式
              // color支持(rgb(255,255,255)、rgba(255,255,255,1)、#fff,也支持渐变色和纹理填充)
              // 下面就是使用线性渐变
              color: {
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                type: 'linear',
                global: false,
                colorStops: [
                  {
                    offset: 0, // 0%处的颜色
                    color: '#dececc',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: '#dececc',
                  },
                ],
              },
            },
            data:
              !this.legendSelect['数据接入'] && !this.legendSelect['补报成功']
                ? this.prdTop
                : this.prdArr,
            large: true,
          },

          // 顶部的椭圆形(象形柱图):pictorialBar
          {
            name: '数据提供-top',
            stack: 'Ad',
            type: 'pictorialBar',
            symbolSize: [40, 20],
            symbolOffset: [0, -10],
            z: 30,
            symbolPosition: 'end',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0, // 0%处的颜色
                    color: '#8c857f',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: '#8c857f',
                  },
                ],
                false
              ),
            },
            data: this.prdTops,
            large: true,
          },
          // 顶部的椭圆形(象形柱图):pictorialBar
          {
            name: '数据提供-all',
            stack: 'Ad',
            type: 'pictorialBar',
            symbolSize: [40, 20],
            symbolOffset: [0, -10],
            z: 2,
            symbolPosition: 'end',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0,
                0,
                0,
                1,
                [
                  {
                    offset: 0, // 0%处的颜色
                    color: 'rgba(0, 0, 0, 0)',
                  },
                  {
                    offset: 1, // 100%处的颜色
                    color: 'rgba(0, 0, 0, 0)',
                  },
                ],
                false
              ),
            },
            data: this.prdTop,
            large: true,
          },
          //  数据提供 E
        ],
        dataZoom: [{ type: 'inside' }, { type: 'slider' }],
      }
    },
  },
  watch: {
    dataProps: {
      handler() {
        this.getAccTrendFn()
      },
      deep: true,
      immediate: true,
    },
  },
  data() {
    return {
      dateArr: [],
      acpNumArr: [],
      rereportNumArr: [],
      rereportNumArrTop: [],
      prdNumArr: [],
      prdNumArrTwo: [], // 只有补报成功 + 数据提供
      prdNumArrTree: [], // 只有数据接入 + 数据提供
      prdTop: [], // "数据接入", "数据提供", "补报成功"三个都显示
      prdTopOne: [],
      prdTopTwo: [], // "数据提供", "补报成功"俩显示
      prdTopTree: [], // "数据接入", "补报成功"俩显示
      legend: ['数据接入', '补报成功', '数据提供'],
      legendSelect: {
        '补报成功-btm': false, // false
        补报成功: true,
        '补报成功-top': true,
        '数据接入-btm': true,
        数据接入: true,
        '数据接入-top': true,
        '数据提供-btm': false, // false,
        数据提供: true,
        '数据提供-top': true,
        '数据提供-all': true,
      },
    }
  },
  methods: {
    getAccTrendFn() {
      getAccTrend({ ...this.dataProps }).then((res) => {
        let dateArr = []
        let obj = (res && res.data) || {}

        let acpNumArr = []
        let rereportNumArr = []
        let prdTopArr = []
        let prdNumArr = []
        let prdNumArrTwo = []
        let prdNumArrTree = []
        let rereportNumArrTop = []
        let prdTopArrOne = [] // 三者都有的时候的 柱子顶部

        // 只有补报成功  没有 柱子高度
        let prdTopArrTwo = [] // 三者都有的时候的 柱子顶部
        // 只有数据接入  柱子高度
        let prdTopArrTree = []

        Object.keys(obj).forEach((key) => {
          dateArr.push(key)

          const { acpNum, rereportNum, prdNum } = obj[key]

          const acpNumNoNull = acpNum || 0
          const rereportNumNoNull = rereportNum || 0
          const prdNumNoNull = prdNum || 0

          // 数据接入
          acpNumArr.push(acpNumNoNull)

          // 补报
          rereportNumArr.push(rereportNumNoNull)
          rereportNumArrTop.push(acpNumNoNull + rereportNumNoNull)

          //数据提供柱子顶部高度----固定的 all的地方用
          prdTopArr.push(prdNumNoNull)

          // 三者都有的
          prdTopArrOne.push(
            prdNumNoNull > acpNumNoNull + rereportNumNoNull ? prdNumNoNull : 0
          )

          // 三种都有的时候 柱子高度
          prdNumArr.push(
            prdNumNoNull > acpNumNoNull + rereportNumNoNull
              ? prdNumNoNull - acpNumNoNull - rereportNumNoNull
              : 0
          )

          // 只有补报成功  没有 柱子高度
          prdNumArrTwo.push(
            prdNumNoNull > rereportNumNoNull
              ? prdNumNoNull - rereportNumNoNull
              : 0
          )
          // 只有补报成功  没有 柱子顶部
          prdTopArrTwo.push(prdNumNoNull > rereportNumNoNull ? prdNumNoNull : 0)

          // 只有数据接入  柱子高度
          prdNumArrTree.push(
            prdNumNoNull > acpNumNoNull ? prdNumNoNull - acpNumNoNull : 0
          )
          // 只有数据接入  柱子顶部
          prdTopArrTree.push(prdNumNoNull > acpNumNoNull ? prdNumNoNull : 0)
        })

        this.dateArr = dateArr

        this.rereportNumArr = rereportNumArr
        this.acpNumArr = acpNumArr
        this.rereportNumArrTop = rereportNumArrTop

        this.prdNumArr = prdNumArr
        this.prdNumArrTwo = prdNumArrTwo // 只有补报成功 + 数据提供
        this.prdNumArrTree = prdNumArrTree // 只有数据接入 + 数据提供

        this.prdTop = prdTopArr // 柱子顶部固定高度

        this.prdTopOne = prdTopArrOne // 三者都有的时候的 柱子顶部

        this.prdTopTwo = prdTopArrTwo // 只有补报成功  没有 柱子高度
        // 只有数据接入  柱子高度
        this.prdTopTree = prdTopArrTree // 只有补报成功  没有 柱子高度
      })
    },

    legendselectchanged(e) {
      const rereportBoolean = e.selected['补报成功']
      const accBoolean = e.selected['数据接入']
      const prdBoolean = e.selected['数据提供']

      this.$set(this.legendSelect, '数据接入-top', accBoolean)
      this.$set(this.legendSelect, '数据接入', accBoolean)
      this.$set(this.legendSelect, '数据接入-btm', accBoolean)

      this.$set(this.legendSelect, '补报成功', rereportBoolean)
      this.$set(this.legendSelect, '补报成功-top', rereportBoolean)
      this.$set(
        this.legendSelect,
        '补报成功-btm',
        !accBoolean && rereportBoolean
      )

      this.$set(this.legendSelect, '数据提供', prdBoolean)
      this.$set(this.legendSelect, '数据提供-top', prdBoolean)
      this.$set(this.legendSelect, '数据提供-all', prdBoolean)

      this.$set(
        this.legendSelect,
        '数据提供-btm',
        !accBoolean && !rereportBoolean && prdBoolean
      )
    },
  },
}
</script>

<style lang="scss" scoped></style>
