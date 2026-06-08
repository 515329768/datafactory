<template>
  <div class="map-div">
    <div style="height: 100%; width: 100%" id="map" ref="myEchart"></div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getProvinceName } from '@/api/assetsBigscreen'
import echarts from 'echarts'

var convertData = function (data, geoCoordMap, center, dataShareMaps) {
  var res = []
  for (var i = 0; i < data.length; i++) {
    var dataItem = data[i]
    if (
      dataShareMaps.map((item) => item.cityCode).indexOf(dataItem[0].code) == -1
    ) {
      continue
    }
    //中心点地理坐标
    var fromCoord = center
    var toCoord = geoCoordMap[dataItem[0].name]
    for (let i = 0; i < dataShareMaps.length; i++) {
      if (dataShareMaps[i].cityCode == dataItem[0].code) {
        // 上报，地市->中心
        if (dataShareMaps[i].reportNumbers != 0) {
          if (fromCoord && toCoord) {
            res.push([
              {
                name: dataItem[0].name,
                coord: geoCoordMap[dataItem[0].name],
                value: dataItem[0].value,
              },
              {
                name: dataItem[0].name,
                coord: center,
              },
            ])
          }
        }
        // 下发，中心->地市
        if (dataShareMaps[i].sendNumbers != 0) {
          if (fromCoord && toCoord) {
            res.push([
              {
                name: dataItem[0].name,
                coord: center,
                value: dataItem[0].value,
              },
              {
                name: dataItem[0].name,
                coord: geoCoordMap[dataItem[0].name],
              },
            ])
          }
        }
        break
      }
    }
  }
  return res
}

// 字体大小
var fontSize = function (res) {
  let clientWidth =
    window.innerWidth ||
    document.documentElement.clientWidth ||
    document.body.clientWidth
  if (!clientWidth) return
  let fontSize = 100 * (clientWidth / 1920)
  return res * fontSize
}

export default {
  name: 'AssetsMap',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      provinceName: '',
      provinceNamePy: '',
      capitalCity: '',
      capitalCityName: '',
      capitalCityPosition: [],
      dataShareMaps: [],
      options: [],
      myChart: null,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      // 接口数据
      if (null != newVal && null != newVal.dataShareMaps) {
        this.dataShareMaps = newVal.dataShareMaps
      }
    },
  },
  created() {},
  mounted() {
    this.getProvinceName()
  },
  methods: {
    // 获取配置省市
    getProvinceName() {
      getProvinceName()
        .then((response) => {
          this.provinceName = response.data.provinceName
          this.provinceNamePy = response.data.provinceNamePy
          this.capitalCity = response.data.capitalCity
          this.initMap()
        })
        .catch((error) => {})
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
    // 地图初始化
    async initMap() {
      await import('echarts/map/js/province/' + this.provinceNamePy + '.js')
      this.$axios.get('static/' + this.provinceNamePy + '.json').then((res) => {
        let features = res.features,
          geoCoordMap = {},
          provinceDatas = []
        for (let i = 0; i < features.length; i++) {
          let areaCode = features[i].properties.adcode + ''
          if (this.capitalCity == areaCode) {
            this.capitalCityName = features[i].properties.name
            this.capitalCityPosition = features[i].properties.centroid
          }
          if (null != features[i].properties.centroid) {
            geoCoordMap[features[i].properties.name] =
              features[i].properties.centroid
            let item = []
            item.push({
              name: features[i].properties.name,
              value: 0,
              code: areaCode,
            })
            provinceDatas.push(item)
          }
        }
        this.renderMap(
          geoCoordMap,
          provinceDatas,
          this.capitalCityPosition,
          this.dataShareMaps
        )
      })
    },
    // 地图渲染
    renderMap(geoCoordMap, provinceDatas, capitalCityPosition, dataShareMaps) {
      let series = []
      ;[[this.capitalCityName, provinceDatas]].forEach(function (item, i) {
        series.push(
          // 中心点
          {
            type: 'scatter',
            coordinateSystem: 'geo',
            zlevel: 2,
            rippleEffect: {
              period: 4,
              brushType: 'stroke',
              scale: 4,
            },
            label: {
              normal: {
                show: false,
              },
              emphasis: {
                show: false,
              },
            },
            data: [
              {
                name: item[0],
                value: geoCoordMap[item[0]].concat([10]),
              },
            ],
          },
          // 飞线
          {
            type: 'lines',
            zlevel: 2,
            effect: {
              show: true,
              period: 4, //箭头指向速度，值越小速度越快
              trailLength: 0.02, //特效尾迹长度[0,1]值越大，尾迹越长重
              symbol: 'arrow', //箭头图标
              symbolSize: 5, //图标大小
            },
            lineStyle: {
              normal: {
                width: 1, //尾迹线条宽度
                opacity: 1, //尾迹线条透明度
                curveness: 0.3, //尾迹线条曲直度
              },
            },
            data: convertData(
              item[1],
              geoCoordMap,
              capitalCityPosition,
              dataShareMaps
            ),
          },
          // 区域
          {
            type: 'effectScatter',
            coordinateSystem: 'geo',
            zlevel: 2,
            rippleEffect: {
              //涟漪特效
              period: 4, //动画时间，值越小速度越快
              brushType: 'stroke', //波纹绘制方式 stroke, fill
              scale: 4, //波纹圆环最大限制，值越大波纹越大
            },
            label: {
              normal: {
                show: true,
                formatter: function (params) {
                  //圆环显示文字
                  return params.data.name
                },
                color: '#dcdfe5', //地图初始化区域字体颜色
                fontSize: fontSize(0.12),
                fontWeight: 300,
                backgroundColor: 'rgba(0, 0, 0, 0.1)',
                position: 'top',
                padding: [6, 6],
              },
            },
            symbol: 'circle',
            symbolSize: function (val) {
              return '0.01' //5+ val[2] * 5; //圆环大小
            },
            itemStyle: {
              normal: {
                show: true,
              },
              emphasis: {
                show: true,
                borderColor: 'rgba(255,166,91,1)', //省市边界线
                color: 'rgba(255,166,91,.4)', //悬浮背景
                areaColor: 'rgba(255,166,91,.4)', //悬浮背景
              },
            },
            data: item[1].map(function (dataItem) {
              return {
                // 展示的数据
                name: dataItem[0].name,
                value: geoCoordMap[dataItem[0].name].concat([
                  dataItem[0].value,
                ]),
              }
            }),
          }
        )
      })
      this.options = {
        tooltip: {
          trigger: 'item',
          backgroundColor: 'transparent',
          confine: true,
          showDelay: 0,
          hideDelay: 1,
          enterable: true,
          extraCssText: 'z-index:100',
          transitionDuration: 0,
          formatter: function (o) {
            let code = '',
              reportNumbers = 0,
              reportTypes = 0,
              sendNumbers = 0,
              sendTypes = 0
            provinceDatas.forEach((item) => {
              if (item[0].name == o.name) {
                code = item[0].code
              }
            })
            dataShareMaps.forEach((data) => {
              if (data.cityCode == code) {
                reportNumbers = data.reportNumbersStr
                reportTypes = data.reportTypes
                sendNumbers = data.sendNumbersStr
                sendTypes = data.sendTypes
              }
            })
            return (
              "<div class='map-hover-box'>" +
              "<div class='map-hover-mov'>" +
              "<span style='color:#19a2fa;'>上报量：</span>" +
              "<span style='color:#fff;max-width:1.2rem;'title='" +
              reportNumbers +
              "'>" +
              reportNumbers +
              '</span>' +
              '<br>' +
              "<span style='color:#19a2fa;'>上报种类：</span>" +
              "<span style='color:#fff;max-width:1rem;' title='" +
              reportTypes +
              "种'>" +
              reportTypes +
              '种</span>' +
              '<br>' +
              "<span style='color:#14fdfa;'>下发量：</span>" +
              "<span style='color:#fff;max-width:1.2rem;'title='" +
              sendNumbers +
              "'>" +
              sendNumbers +
              '</span>' +
              '<br>' +
              "<span style='color:#14fdfa;'>下发种类：</span>" +
              "<span style='color:#fff;max-width:1rem;'title='" +
              sendTypes +
              "种'>" +
              sendTypes +
              '种</span>' +
              '</div>' +
              '<i></i>' +
              '</div>'
            )
          },
        },
        backgroundColor: 'transparent',
        visualMap: {
          //图例值控制
          show: false,
        },
        geo: {
          map: this.provinceName,
          zoom: 1.2,
          label: {
            emphasis: {
              show: false,
            },
          },
          roam: true, //是否允许缩放
          itemStyle: {
            normal: {
              color: 'rgba(255, 255, 255, 0.1)', //地图背景色
              borderColor: '#66c4ff', //省市边界线
              borderWidth: 1,
              shadowColor: 'rgba(73,194,255,0.7)',
              shadowBlur: 4,
              shadowOffsetX: 0,
              shadowOffsetY: 8,
            },
            emphasis: {
              borderColor: 'rgba(255,166,91,1)', //省市边界线
              color: 'rgba(255,166,91,.4)', //悬浮背景
            },
          },
        },
        series: series,
      }
      this.myChart = echarts.init(this.$refs.myEchart)
      this.myChart.setOption(this.options)
    },
  },
  beforeDestroy() {
    if (!this.myChart) {
      return
    }
    this.myChart.dispose()
    this.myChart = null
  },
}
</script>

<style lang="scss" scoped>
.map-div {
  height: 7.6rem;
}
</style>
