<template>
  <div class="original-chart-ofcom">
    <div
      style="width: 100%; height: 100%; position: relative"
      id="originalLineChart"
    ></div>
  </div>
</template>

<script>
export default {
  name: 'OriginalChart',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      color: [
        '#01c0ff',
        '#18ff00',
        '#edaa1d',
        '#dc3169',
        '#00ffa8',
        '#0149ff',
        '#e36423',
      ],
      borderColor: [
        'rgba(1,192,255,0.3)',
        'rgba(24,255,0,0.3)',
        'rgba(237,170,29,0.3)',
        'rgba(220,49,105,0.3)',
        'rgba(0,255,168,0.3)',
        'rgba(1,73,255,0.3)',
        'rgba(237,110,44,0.3)',
      ],
      originalDataMap: {},
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.originalDataMap) {
        this.originalDataMap = newVal.originalDataMap
        this.initChart()
      }
    },
  },
  mounted() {},
  methods: {
    // 字体大小
    fontSize(res) {
      let clientWidth =
        window.innerWidth ||
        document.documentElement.clientWidth ||
        document.body.clientWidth
      if (!clientWidth) return
      let fontSize = 100 * (clientWidth / 1920)
      return res * fontSize
    },
    // 折线图初始化
    initChart() {
      let myChart = this.$echarts.init(
        document.getElementById('originalLineChart')
      )
      let _this = this
      this.option = {
        tooltip: {
          confine: true,
          trigger: 'axis',
          showContent: true,
          axisPointer: {
            type: 'line',
            lineStyle: {
              color: '#1fd0d7',
            },
          },
          backgroundColor: 'rgba(0,0,0,0.8)',
          borderColor: '#075a89',
          borderWidth: 1,
          borderRadius: 0,
          textStyle: {
            fontSize: this.fontSize(0.16),
            color: '#c7cedf',
          },
          formatter: function (params) {
            let html = ''
            params.forEach((item, index) => {
              let unit = ''
              if (window.assetsLargeSreenMock) {
                let data = _this.originalDataMap[item.seriesName]
                let obj = data ? data[item.dataIndex] : null
                unit = obj ? obj.unit : ``
              }
              html +=
                `<div>` +
                item.seriesName +
                '：' +
                `<span style=color:` +
                item.color +
                `>` +
                (window.assetsLargeSreenMock ? unit : item.value + `亿`) +
                `</span></div>`
            })
            return html
          },
        },
        grid: {
          top: '35%',
          left: '8%',
          right: '8%',
          bottom: '4%',
          containLabel: true, //轴上的数值
        },
        legend: {
          show: true,
          icon: 'rect',
          itemWidth: 5,
          itemHeight: 5,
          top: 0,
          left: '6%',
          textStyle: {
            fontSize: this.fontSize(0.14),
            color: '#fbfbfc',
          },
        },
        xAxis: {
          type: 'category',
          data: this.originalDataMap.dateList,
          boundaryGap: false,
          axisTick: {
            show: false,
          },
          axisLabel: {
            interval: 0,
            fontSize: this.fontSize(0.14),
            textStyle: {
              color: '#6286a4',
            },
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: '#6286a4',
            },
          },
        },
        yAxis: {
          name: '(亿)',
          nameTextStyle: {
            padding: [0, 0, -6, -30],
            // padding: [2,0,-this.fontSize(0.12),-this.fontSize(0.32)]
          },
          type: 'value',
          axisLine: {
            show: true,
            lineStyle: {
              color: '#6286a4',
            },
          },
          axisLabel: {
            fontSize: this.fontSize(0.14),
            textStyle: {
              color: '#6286a4',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: '#075a89',
              opacity: 0.3,
              type: 'dashed',
            },
          },
        },
      }
      let seriesList = [],
        index = 0
      for (let i in this.originalDataMap) {
        if (i != 'dateList') {
          let val = []
          if (window.assetsLargeSreenMock) {
            let data = this.originalDataMap[i]
            data.forEach((item, index) => {
              val.push(item.value)
            })
          }
          let series = {
            name: i,
            type: 'line',
            data: window.assetsLargeSreenMock ? val : this.originalDataMap[i],
            symbol: 'circle',
            symbolSize: 3,
            showAllSymbol: true,
            animation: false,
            itemStyle: {
              color: this.color[index],
              borderColor: this.borderColor[index],
              borderWidth: 2,
              opacity: 1,
            },
            emphasis: {
              itemStyle: {
                color: this.color[index],
                borderColor: this.borderColor[index],
                borderWidth: 4,
                opacity: 1,
              },
            },
            lineStyle: {
              color: this.color[index],
              width: 1,
            },
          }
          seriesList.push(series)
          index++
        }
      }
      this.option.series = seriesList
      myChart.setOption(this.option, true)
    },
  },
}
</script>

<style lang="scss" scoped>
.original-chart-ofcom {
  font-size: 0.175rem;
  width: 100%;
  height: 3.275rem;
}
</style>
