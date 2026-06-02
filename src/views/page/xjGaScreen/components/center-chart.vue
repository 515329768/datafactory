<template>
  <div class="center-chart">
    <div
      v-if="showRing"
      class="ring-cont"
      :style="{
        background: `linear-gradient(to top, #3fddff 0%, transparent ${currentPercent}, transparent 100%)`,
      }"
    >
      <div class="ring-inset"></div>
    </div>
    <!-- <div class="cor"></div> -->
    <div
      id="centerBarChart"
      class="bar-chart-cont"
      @mouseenter="clearChartIntervel"
      @mouseout="setChartIntervel"
    ></div>
    <div class="legend" v-if="currentData && currentData.data">
      <div
        class="legend-item"
        v-for="(item, index) in currentData.data.slice(0, 8)"
        :key="item.label"
      >
        <div class="legend-icon" :style="{ background: colors[index] }"></div>
        <span>{{ item.label }}</span>
      </div>
    </div>
    <div
      class="serice-item"
      v-for="(item, index) in chartPercentData"
      :class="`bar${
        index - currentIndex < 0
          ? chartData.length + (index - currentIndex)
          : index - currentIndex
      }`"
      :key="item.name"
      @click="sericeClick(index)"
    >
      <div class="service-name">{{ item.name }}</div>
      <div class="service-num">{{ item.num }}</div>
    </div>
  </div>
</template>

<script>
import Highcharts from 'highcharts'
import Cylinder from 'highcharts/modules/cylinder'
import Highcharts3D from 'highcharts/highcharts-3d'
Highcharts3D(Highcharts)
Cylinder(Highcharts)

export default {
  props: {
    chartData: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    const linearGradient = { x1: 0, x2: 1, y1: 1, y2: 1 }
    const colors = [
      '#41008b',
      '#502fad',
      '#002b77',
      '#035da2',
      '#008eb2',
      '#004666',
      '#027c72',
      '#42670d',
    ]
    const linearColors = [
      {
        linearGradient,
        stops: [
          [0, '#41008b'],
          [1, '#8a49d4'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#502fad'],
          [1, '#7b4dfe'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#002b77'],
          [1, '#0040ff'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#035da2'],
          [1, '#2bbcff'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#008eb2'],
          [1, '#6bdffc'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#004666'],
          [1, '#03b3b1'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#027c72'],
          [1, '#4ffcee'],
        ],
      },
      {
        linearGradient,
        stops: [
          [0, '#42670d'],
          [1, '#95d934'],
        ],
      },
    ]
    return {
      colors,
      linearColors,
      currentIndex: 0, // 当前显示的数据顺序
      intervelSeconds: 30, // 自动循环间隔秒数
      chartInstance: null,
      chartIntervel: null,
      showRing: true,
    }
  },
  computed: {
    // 计算当前类目数量和占比
    chartPercentData() {
      if (!this.chartData.length) {
        return []
      }
      const numData = this.chartData.map((item) => ({
        ...item,
        num: item.data.reduce((stotal, sitem) => (stotal += sitem.value), 0),
      }))
      const totalNum = numData.reduce((total, item) => (total += item.num), 0)
      return numData.map((item) => ({
        ...item,
        percent: (item.num / totalNum) * 100 * 2 + '%',
      }))
    },
    currentData() {
      return this.chartData[this.currentIndex]
    },
    currentPercent() {
      if (!this.chartPercentData.length) {
        return 0
      }
      return this.chartPercentData[this.currentIndex].percent
    },
    chartOptions() {
      if (!this.currentData || !this.currentData.data) return null
      if (!this.chartData.length) return null
      return {
        tooltip: {
          enabled: false,
        },
        chart: {
          type: 'cylinder',
          backgroundColor: 'transparent',
          height: '60%',
          options3d: {
            enabled: true,
            alpha: 25,
            beta: 0,
            depth: 0,
            viewDistance: 100,
          },
        },
        legend: {
          enabled: false,
        },
        colors: this.linearColors,
        credits: {
          enabled: false,
        },
        plotOptions: {
          column: {
            pointPadding: 0,
            pointWidth: 60,
            groupPadding: 0,
          },
          series: {
            depth: 60,
            colorByPoint: true,
            pointPadding: 0,
            pointWidth: 60,
            dataLabels: {
              color: '#fff',
              enabled: true,
              defer: false,
              style: {
                fontSize: '14px',
                fontWeight: 'normal',
              },
              y: 15,
            },
          },
        },
        title: {
          text: null,
        },
        xAxis: {
          visible: false,
        },
        yAxis: {
          visible: false,
        },
        series: [
          {
            data: this.currentData.data.map((v) => v.value).slice(0, 8),
            pointPadding: 0,
            showInLegend: false,
          },
        ],
      }
    },
  },
  watch: {
    currentIndex() {
      this.showRing = false
      this.drawChart()
    },
    chartData() {
      this.drawChart()
    },
  },
  methods: {
    // 点击类别
    sericeClick(index) {
      this.currentIndex = index
    },
    drawChart() {
      if (this.chartInstance) {
        this.chartInstance.destroy()
      }
      if (this.chartOptions) {
        this.chartInstance = Highcharts.chart(
          'centerBarChart',
          this.chartOptions
        )
      }
      this.$nextTick(() => {
        this.showRing = true
      })
    },
    // 设置间隔自动旋转
    setChartIntervel() {
      this.clearChartIntervel()
      this.chartIntervel = setInterval(() => {
        this.currentIndex++
        if (this.currentIndex === this.chartData.length) {
          this.currentIndex = 0
        }
        this.drawChart()
      }, this.intervelSeconds * 1000)
    },
    clearChartIntervel() {
      if (!this.chartIntervel) return
      clearInterval(this.chartIntervel)
      this.chartIntervel = null
    },
  },
  mounted() {
    this.drawChart()
    this.setChartIntervel()
  },
  unmounted() {
    this.clearChartIntervel()
  },
}
</script>

<style lang="scss" scoped>
@keyframes cormovie {
  0% {
    bottom: 4%;
    transform: scale(100%) translateX(-50%);
  }
  50% {
    bottom: 5%;
    transform: scale(90%) translateX(-50%);
  }
  100% {
    bottom: 4%;
    transform: scale(100%) translateX(-50%);
  }
}
@keyframes ringmovie {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}
.center-chart {
  height: 100%;
  padding: 60px 16% 12% 16%;
  position: relative;
  display: flex;
  align-items: flex-end;
  overflow: visible;
  .ring-cont {
    z-index: 1;
    width: 34.7vw;
    height: 13.46vw;
    position: absolute;
    left: 50%;
    bottom: 11%;
    transform: translateX(-50.2%);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    animation: ringmovie 1s;
    .ring-inset {
      // width: 32.6vw;
      // height: 12.36vw;
      width: 30.6vw;
      height: 11vw;
      background: url('~@/assets/xj_ga/ring_bg.png') center no-repeat;
      background-size: 100% 100%;
      border-radius: 50%;
    }
  }
  .cor {
    position: absolute;
    width: 20px;
    height: 18px;
    background: url('~@/assets/xj_ga/cor.png') no-repeat;
    z-index: 3;
    left: 50%;
    bottom: 6%;
    animation: cormovie 2s infinite ease;
  }
  .bar-chart-cont {
    width: 100%;
    z-index: 2;
  }
  .legend {
    position: absolute;
    z-index: 3;
    top: 30px;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    .legend-item {
      display: flex;
      align-items: center;
      margin: 0 12px;
      font-size: 14px;
      color: #cacbcc;
      .legend-icon {
        width: 8px;
        height: 8px;
        margin-right: 8px;
        border-radius: 4px;
      }
    }
  }
  .serice-item {
    z-index: 3;
    font-size: 20px;
    position: absolute;
    cursor: pointer;
    transition: all 0.5s;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    .service-name {
      color: #fff;
      text-shadow: 0 0 6px #00e4ff;
      letter-spacing: 8px;
      font-weight: bold;
      padding-left: 8px;
    }
    .service-num {
      font-size: 18px;
      color: #fff;
      text-shadow: 0 0 1px #192425;
      padding-top: 6px;
    }
    &:hover {
      font-size: 22px;
    }
    &.bar0 {
      left: 50%;
      transform: translateX(-50%);
      bottom: 10%;
      font-size: 22px;
    }
    &.bar1 {
      right: 2%;
      bottom: 36%;
    }
    &.bar2 {
      left: 50%;
      transform: translateX(-50%);
      bottom: 16.33vw;
      z-index: 0;
      font-size: 18px;
      opacity: 0.45;
    }
    &.bar3 {
      left: 6%;
      transform: translateX(-50%);
      bottom: 36%;
    }
  }
}
</style>
