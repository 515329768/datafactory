<template>
  <div class="detail-box">
    <div class="list-item" v-for="(item, index) in listData" :key="index">
      <div class="chart-box" :class="index % 2 == 0 ? 'left' : 'right'">
        <pie :id="'assetChart' + index" :option="item.option"></pie>
      </div>
      <div class="content-box">
        <div class="title">{{ item.CLASSNAME }}</div>
        <div class="con-detail">
          <div class="detail-item">
            <span class="rect"></span>
            <span class="text">
              已发布:
              <b>{{ item.STATUS1COUNT }}</b>
            </span>
          </div>
          <div class="detail-item">
            <span class="rect" style="background: #1473cd"></span>
            <span class="text">
              未发布:
              <b>{{ item.STATUS0COUNT }}</b>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getDataService } from '@/api/dataBigscreen'
import Highcharts from 'highcharts'
import pie from './pei3d/index'
export default {
  name: 'AssetServices',
  props: {
    intervalTime: {
      type: null
    }
  },
  components: {
    pie,
  },
  data() {
    return {
      myInterval: null,
      myIntervalTime: null,
      listData: [],
    }
  },
  methods: {
    getDataService() {
      getDataService()
        .then((response) => {
          var resultData = response.data
          resultData.forEach((element) => {
            element.option = {
              chart: {
                type: 'pie', //饼图
                animation: false,
                events: {
                  load: function () {
                    var each = Highcharts.each,
                      points = this.series[0].points
                    each(points, function (p, i) {
                      p.graphic.attr({
                        translateY: -p.shapeArgs.ran,
                      })
                      p.graphic.side1.attr({
                        translateY: -p.shapeArgs.ran,
                      })
                      p.graphic.side2.attr({
                        translateY: -p.shapeArgs.ran,
                      })
                    })
                  },
                },
                options3d: {
                  enabled: true, //使用3d功能
                  alpha: 55, //延y轴向内的倾斜角度
                  beta: 0,
                },

                backgroundColor: 'rgba(1,1,1,0)',
              },
              title: {
                text: '', //图表的标题文字
                floating: true,
              },
              subtitle: {
                text: '', //副标题文字
              },
              credits: {
                enabled: false,
              },
              plotOptions: {
                pie: {
                  allowPointSelect: false, //每个扇块能否选中
                  depth: 15, //饼图的厚度
                  dataLabels: {
                    enabled: false, //是否显示饼图的线形tip
                  },
                  size: '100%',
                  innerSize: '65%',
                },
              },
              tooltip: {
                enabled: false,
              },
              series: [
                {
                  type: 'pie',
                  data: [
                    {
                      name: '已发布',
                      y: element.STATUS1COUNT / element.COUNT,
                      color: 'rgba(229,161,26,1)',
                      h: 8,
                    },
                    {
                      name: '未发布',
                      y: element.STATUS0COUNT / element.COUNT,
                      color: 'rgba(15,100,181,1)',
                      h: 4,
                    },
                  ],
                },
              ],
            }
          })
          this.listData = resultData
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getDataService()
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
  },
  created() {
    if (window.largeSreenSwitch) {
      this.getDataService()
    }
  },
  mounted() {},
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
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  width: 96%;
  height: 2.25rem;
  margin: 0 auto;
  overflow: hidden;
  .list-item {
    width: 50%;
    height: 1.125rem;
    float: left;
    position: relative;
    .chart-box {
      width: 1.4125rem;
      height: 0.9rem;
      position: absolute;
      bottom: 0;
      &.left {
        background-image: url(@/assets/bigscreen_images/pie-bg.gif);
        background-size: 100% 100%;
        float: left;
      }
      &.right {
        background-image: url(@/assets/bigscreen_images/pie-bg1.gif);
        background-size: 100% 100%;
        float: left;
      }
    }
    .content-box {
      width: 1.333333rem;
      position: absolute;
      right: 0.333333rem;
      .title {
        font-size: 0.21rem;
        color: #1788f1;
        margin-bottom: 0.083333rem;
      }
      .con-detail {
        width: 100%;
        height: 0.666667rem;
        background: #031536;
        padding: 0.083333rem 0;
        .detail-item {
          width: 100%;
          padding: 0.033333rem 0.05rem;
          overflow: hidden;
          .rect {
            width: 0.1rem;
            height: 0.1rem;
            background: #e5a21e;
            float: left;
            margin-top: 0.05rem;
            margin-left: 0.05rem;
          }
          .text {
            color: #1788f1;
            font-size: 0.18rem;
            float: left;
            margin-left: 0.1rem;
            b {
              font-weight: normal;
              color: #c7cedf;
            }
          }
        }
      }
    }
  }
}
</style>

<style lang="scss">
#assetChart0,
#assetChart1,
#assetChart2,
#assetChart3 {
  width: 100%;
  height: 100%;
  position: absolute;
  top: -0.59rem;
  left: -0.35rem;
}
@media screen and (max-width: 1920px) and (min-width: 1601px) {
  #assetChart0,
  #assetChart1,
  #assetChart2,
  #assetChart3 {
    width: 100%;
    height: 100%;
    position: absolute;
    top: -0.44rem;
    left: -0.18rem;
  }
}
@media screen and (max-width: 3840px) and (min-width: 1921px) {
  #assetChart0,
  #assetChart1,
  #assetChart2,
  #assetChart3 {
    width: 100%;
    height: 100%;
    position: absolute;
    top: -0.35rem;
    left: -0.05rem;
  }
}
@media screen and (max-width: 7680px) and (min-width: 3841px) {
  #assetChart0,
  #assetChart1,
  #assetChart2,
  #assetChart3 {
    width: 100%;
    height: 100%;
    position: absolute;
    top: -0.35rem;
    left: -0.05rem;
  }
}
@media screen and (min-width: 7681px) {
  #assetChart0,
  #assetChart1,
  #assetChart2,
  #assetChart3 {
    width: 100%;
    height: 100%;
    position: absolute;
    top: -0.36rem;
    left: -0.05rem;
  }
}
</style>
