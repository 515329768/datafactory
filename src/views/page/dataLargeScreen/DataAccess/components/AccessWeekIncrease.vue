<template>
  <div class="detail-box">
    <div class="line-chart" id="lineChart"></div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getDataAccessWeekIncrease } from "@/api/dataBigscreen";
export default {
  name: "AccessWeekIncrease",
  props: ["intervalTime"],
  data() {
    return {
      option: null,
      number: 0, // 播放所在下标
      timer: null,
      myInterval: null,
      myIntervalTime: null,
      xData: ["05/01", "05/02", "05/03", "05/04", "05/05", "05/06", "05/07"],
      accessData: [800, 102, 0, 655, 922, 234, 432],
      lssueData: [302, 32, 20, 0, 258, 12, 234],
    };
  },
  methods: {
    getDataAccessWeekIncrease() {
      getDataAccessWeekIncrease()
        .then((response) => {
          var result = response.data;
          let xDataArray = [];
          let xDataArrayResult = [];
          let accessDataArray = [];
          let lssueDataArray = [];
          result.forEach((element, index) => {
            if (index < 7) {
              xDataArray.push(element.dataTime);
              accessDataArray.push(element.dataCount);
            } else {
              lssueDataArray.push(element.dataCount);
            }
          });
          this.accessData = accessDataArray;
          this.lssueData = lssueDataArray;
          xDataArray.forEach((element) => {
            var xArray = element.split("-");
            var xString = xArray[1] + "/" + xArray[2];
            xDataArrayResult.push(xString);
            this.xData = xDataArrayResult;
          });
          this.$nextTick(() => {
            this.getEchart();
          });
        })
        .catch((error) => {});
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getDataAccessWeekIncrease();
        }, 1);
      }, this.myIntervalTime);
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: "my-message-class",
      });
    },
    getEchart() {
      let myChart = this.$echarts.init(document.getElementById("lineChart"));
      this.option = {
        tooltip: {
          trigger: "axis",
          showContent: true,
          axisPointer: {
            type: "line",
            lineStyle: {
              color: "#1fd0d7",
            },
          },
          backgroundColor: "#000000",
          borderColor: "#075a89",
          borderWidth: 1,
          borderRadius: 0,
          textStyle: {
            fontSize: this.fontSize(0.16),
            color: "#c7cedf",
          },
          formatter: function(params) {
            let html = "";
            params.forEach((item, index) => {
              html +=
                `<div>` +
                item.seriesName +
                "：" +
                `<span style=color:` +
                item.color +
                `>` +
                item.value +
                `亿` +
                `</span></div>`;
            });
            return html;
          },
        },
        grid: {
          top: "10%",
          left: 0,
          right: "6%",
          bottom: 0,
          containLabel: true, //轴上的数值
        },
        xAxis: {
          type: "category",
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
              color: "#c7cedf",
            },
          },
        },
        yAxis: {
          type: "value",
          axisLine: {
            show: false,
            lineStyle: {
              color: "#c7cedf",
            },
          },
          axisTick: {
            show: false,
          },
          axisLabel: {
            fontSize: this.fontSize(0.16),
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: "#075a89",
              opacity: 0.3,
              type: "dashed",
            },
          },
        },
        series: [
          {
            name: "本地接入",
            type: "line",
            data: this.accessData,
            symbol: "circle",
            symbolSize: 6,
            showAllSymbol: true,
            animation: false,
            itemStyle: {
              color: "#1fd0d7",
              borderColor: "rgba(31,208,215,0.3)",
              borderWidth: 4,
              opacity: 0,
            },
            emphasis: {
              itemStyle: {
                color: "#1fd0d7",
                borderColor: "rgba(31,208,215,0.3)",
                borderWidth: 4,
                opacity: 1,
              },
            },
            lineStyle: {
              color: "#1fd0d7",
              width: 1,
            },
          },
          {
            name: "总队下发",
            type: "line",
            data: this.lssueData,
            symbol: "circle",
            symbolSize: 6,
            showAllSymbol: true,
            animation: false,
            itemStyle: {
              color: "#f2b31c",
              borderColor: "rgba(242,179,28,0.3)",
              borderWidth: 4,
              opacity: 0,
            },
            lineStyle: {
              color: "#f2b31c",
              width: 1,
            },
            emphasis: {
              itemStyle: {
                color: "#f2b31c",
                borderColor: "rgba(242,179,28,0.3)",
                borderWidth: 4,
                opacity: 1,
              },
            },
          },
        ],
      };
      myChart.setOption(this.option, true);

      window.addEventListener("resize", () => {
        myChart.resize();
      });
      clearInterval(this.timer);
      this.timer = setInterval(() => {
        myChart.dispatchAction({
          type: "showTip",
          seriesIndex: 0,
          dataIndex: this.number,
        });
        this.number++;
        if (this.number > this.accessData.length) {
          this.number = 0;
        }
      }, 1000);
    },
    fontSize(res) {
      let docEl = document.documentElement,
        clientWidth =
          window.innerWidth ||
          document.documentElement.clientWidth ||
          document.body.clientWidth;
      if (!clientWidth) return;
      let fontSize = 100 * (clientWidth / 1920);
      return res * fontSize;
    },
  },
  created() {},
  mounted() {
    if (window.largeSreenSwitch) {
      this.getDataAccessWeekIncrease();
    } else {
      this.$nextTick(() => {
        this.getEchart();
      });
    }
  },
  beforeDestroy() {
    clearInterval(this.timer);
    clearInterval(this.myInterval);
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== "") {
        this.myIntervalTime = newVal * 1000;
        if (window.largeSreenSwitch) {
          this.myIntervalFun();
        }
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.detail-box {
  height: 3rem;
  .line-chart {
    width: 100%;
    height: 100%;
  }
}
</style>
