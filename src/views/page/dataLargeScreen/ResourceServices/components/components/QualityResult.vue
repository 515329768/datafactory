<template>
  <div class="item-box">
    <h3>数据治理效果</h3>
    <div class="line-chart" id="qualityLineChart"></div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getQualityGovernStatistics } from '@/api/dataBigscreen'
export default {
  name: 'QualityResult',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      option: null,
      number: 0, // 播放所在下标
      myInterval: null,
      myIntervalTime: null,
      xData: ['05/01', '05/02', '05/03', '05/04', '05/05', '05/06', '05/07'],
      accessData: [92, 182, 848, 384, 32, 103, 745],
      lssueData: [827, 772, 482, 73, 661, 38, 465],
    }
  },
  methods: {
    getQualityGovernStatistics() {
      getQualityGovernStatistics()
        .then((response) => {
          var result = response.data
          let xDataArray = []
          let xDataArrayResult = []
          let accessDataArray = []
          let lssueDataArray = []
          result.forEach((element, index) => {
            if (index < 5) {
              xDataArray.push(element.dataTime)
              accessDataArray.push(element.dataCount)
            } else {
              lssueDataArray.push(element.dataCount)
            }
          })
          this.accessData = accessDataArray
          this.lssueData = lssueDataArray
          xDataArray.forEach((element) => {
            var xArray = element.split('-')
            var xString = xArray[0] + '/' + xArray[1]
            xDataArrayResult.push(xString)
            this.xData = xDataArrayResult
          })
          this.$nextTick(() => {
            this.getEchart()
          })
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getQualityGovernStatistics()
        }, 1)
      }, this.myIntervalTime)
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: 'my-message-class',
      })
    },
    getEchart() {
      let myChart = this.$echarts.init(
        document.getElementById('qualityLineChart')
      )
      this.option = {
        tooltip: {
          trigger: 'axis',
          showContent: true,
          axisPointer: {
            type: 'line',
            lineStyle: {
              color: '#1fd0d7',
            },
          },
          backgroundColor: '#000000',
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
              html +=
                `<div>` +
                item.seriesName +
                '：' +
                `<span style=color:` +
                item.color +
                `>` +
                item.value +
                `</span></div>`
            })
            return html
          },
        },
        grid: {
          top: '20%',
          left: 0,
          right: '8%',
          bottom: 0,
          containLabel: true, //轴上的数值
        },
        legend: {
          show: true,
          icon: 'rect',
          itemWidth: 10,
          itemHeight: 3,
          top: '2%',
          right: '5%',
          textStyle: {
            fontSize: this.fontSize(0.14),
            color: '#1788f1',
            fontWeight: 700,
          },
        },
        xAxis: {
          type: 'category',
          data: this.xData,
          boundaryGap: false,
          axisTick: {
            show: false,
          },
          axisLabel: {
            interval: 0,
            fontSize: this.fontSize(0.16),
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#c7cedf',
            },
          },
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: false,
            lineStyle: {
              color: '#c7cedf',
            },
          },
          axisLabel: {
            fontSize: this.fontSize(0.14),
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
        series: [
          {
            name: '治理完成数据',
            type: 'line',
            data: this.accessData,
            symbol: 'circle',
            symbolSize: 3,
            showAllSymbol: true,
            animation: false,
            itemStyle: {
              color: '#1fd0d7',
              borderColor: 'rgba(31,208,215,0.3)',
              borderWidth: 2,
              opacity: 1,
            },
            emphasis: {
              itemStyle: {
                color: '#1fd0d7',
                borderColor: 'rgba(31,208,215,0.3)',
                borderWidth: 4,
                opacity: 1,
              },
            },
            lineStyle: {
              color: '#1fd0d7',
              width: 1,
            },
          },
          {
            name: '问题数据',
            type: 'line',
            data: this.lssueData,
            symbol: 'circle',
            symbolSize: 3,
            showAllSymbol: true,
            animation: false,
            itemStyle: {
              color: '#f2b31c',
              borderColor: 'rgba(242,179,28,0.3)',
              borderWidth: 2,
              opacity: 1,
            },
            lineStyle: {
              color: '#f2b31c',
              width: 1,
            },
            emphasis: {
              itemStyle: {
                color: '#f2b31c',
                borderColor: 'rgba(242,179,28,0.3)',
                borderWidth: 4,
                opacity: 1,
              },
            },
          },
        ],
      }
      myChart.setOption(this.option, true)

      window.addEventListener('resize', () => {
        myChart.resize()
      })
      clearInterval(this.timer)
      this.timer = setInterval(() => {
        myChart.dispatchAction({
          type: 'showTip',
          seriesIndex: 0,
          dataIndex: this.number,
        })
        this.number++
        if (this.number > this.accessData.length) {
          this.number = 0
        }
      }, 1000)
    },
    fontSize(res) {
      let clientWidth =
        window.innerWidth ||
        document.documentElement.clientWidth ||
        document.body.clientWidth
      if (!clientWidth) return
      let fontSize = 100 * (clientWidth / 1920)
      return res * fontSize
    },
  },
  created() {},
  mounted() {
    if (window.largeSreenSwitch) {
      this.getQualityGovernStatistics()
    } else {
      this.$nextTick(() => {
        this.getEchart()
      })
    }
  },
  beforeDestroy() {
    clearInterval(this.myInterval)
    clearInterval(this.timer)
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000 * 60
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.item-box {
  width: 100%;
  height: 100%;
  h3 {
    color: #1788f1;
    font-size: 0.21rem;
    text-align: center;
    margin: 0;
    padding: 0 0 0.083333rem 0;
    background: url(@/assets/bigscreen_images/third-title.png) no-repeat center
      bottom;
    font-weight: normal;
  }
  .line-chart {
    width: 96%;
    margin: 0 auto;
    height: 2.2rem;
  }
}
</style>
