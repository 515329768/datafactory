<template>
  <div class="service-chart-cont">
    <!-- <div class="service-chart-unit">单位：万次</div> -->
    <div class="service-chart-body">
      <div class="service-chart-content">
        <df-common-chart :option="option" height="100%" unit=""></df-common-chart>
      </div>

      <div class="service-chart-btm">
        <div class="label-box">
          <el-carousel
            height="40px"
            direction="vertical"
            :autoplay="true"
            class="label"
            v-for="(item, index) in labelArr"
            :key="index"
          >
            <el-carousel-item
              arrow="never"
              v-for="child in item.labelArr"
              :key="child"
              indicator-position="none"
              :loop="true"
            >
              {{ child }}
            </el-carousel-item>
          </el-carousel>
          <!-- 
            <div class="label" v-for="(item, index) in labelArr" :key="index">
              <span v-for="child in item.labelArr" :key="child">
                {{ child }}
              </span>
            </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import commonChart from '@/components/df-common-chart/index.vue'
import * as echarts from 'echarts'
import dotImg from '@/assets/xj/bar_dot.png'
export default {
  components: {
    commonChart,
  },
  props: {
    chartData: {
      type: Array,
      default: () => [],
    },
    linearColors: {
      type: Array,
      default: () => ['#01f7f2', '#021422'],
    },
  },
  computed: {
    labelArr() {
      let maxLen = 0

      this.chartData.forEach((element) => {
        maxLen = Math.max(maxLen, element.label.length)
      })

      const arr = this.chartData.map((item) => {
        const brr = item.label.split('')
        const labelArr = brr
          .map((child, index) => {
            return index % 6 === 0
              ? brr[index] +
                  (brr[index + 1] || '') +
                  (brr[index + 2] || '') +
                  (brr[index + 3] || '') +
                  (brr[index + 4] || '') +
                  (brr[index + 5] || '')
              : ''
          })
          .filter((n) => n)

        return {
          ...item,
          labelArr,
        }
      })

      return arr
    },
    option() {
      return {
        grid: {
          top: '20',
          right: '5%',
          left: '0%',
          bottom: '0%',
          containLabel: true,
        },
        legend: {
          show: false,
        },
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(7, 15, 54, 0.9)',
          borderColor: 'rgba(171, 185, 252, 0.43)',
          textStyle: {
            color: '#d8dbf0',
          },
        },
        yAxis: {
          type: 'value',
          axisLabel: {
            color: '#fbfbfb',
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#202f44',
            },
          },
          splitNumber: 3,
        },
        xAxis: [
          {
            type: 'category',
            data: this.chartData.map((item) => item.label),
            axisLine: {
              show: false,
            },
            axisTick: {
              show: false,
            },
            axisLabel: {
              show: false,
              color: '#fbfbfb',
            },
            splitLine: {
              show: false,
            },
            splitArea: {
              show: false,
            },
          },
        ],
        series: [
          {
            type: 'bar',
            barWidth: 12,
            z: 12,
            data: this.chartData.map((item) => item.value),
            itemStyle: {
              barBorderRadius: 6,
              color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                { offset: 0, color: this.linearColors[0] },
                { offset: 1, color: this.linearColors[1] },
              ]),
            },
            markPoint: {
              symbol: `image://` + dotImg,
              symbolSize: 11,
              symbolOffset: [0, -6],
              data: this.chartData
                .map((item) => item.value)
                .map((v, i) => ({ coord: [i, v] })),
              label: {
                show: false,
              },
              tooltip: {
                show: false,
              },
            },
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@keyframes marquee {
  0% {
    transform: translateY(0%);
  }
  100% {
    transform: translateY(-100%);
  }
}
.service-chart-cont {
  position: relative;
  height: 100%;
  .service-chart-unit {
    color: rgba(195, 212, 229, 0.5);
    position: absolute;
    top: 0;
    right: 10px;
    font-size: 12px;
  }
  .service-chart-body {
    height: 100%;
    display: flex;
    flex-direction: column;
  }
}
.service-chart-content {
  width: 100%;
  height: calc(100% - 40px);
  flex-shrink: 1;
  flex-grow: 1;
}

.service-chart-btm {
  width: 100%;
  height: 40px;
  flex-shrink: 0;
  flex-grow: 0;
  display: flex;
  margin-right: 2px;
  overflow: visible;
  .label-box {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    color: #fff;
    margin-left: 8%;
    padding-right: 5%;
    width: 100%;
    .label {
      font-size: 12px;
      color: #fbfbfb;
      width: 100%;
      position: relative;
      overflow: hidden;
      width: 42px;
      line-height: 20px;
      display: flex;
      flex-direction: column;
    }

    :deep(.el-carousel__indicators){
      display: none;
    }
  }
}
</style>
