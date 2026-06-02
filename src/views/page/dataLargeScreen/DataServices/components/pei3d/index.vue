<template>
  <div class="container">
    <div :id="id" :option="option"></div>
  </div>
</template>

<script>
import Highcharts from 'highcharts'
export default {
  props: {
    id: {
      type: String,
    },
    //option 是图表的配置数据
    option: {
      type: Object,
    },
  },
  mounted() {
    var each = Highcharts.each,
      round = Math.round,
      cos = Math.cos,
      sin = Math.sin,
      deg2rad = Math.deg2rad
    Highcharts.wrap(
      Highcharts.seriesTypes.pie.prototype,
      'translate',
      function (proceed) {
        proceed.apply(this, [].slice.call(arguments, 1))
        // Do not do this if the chart is not 3D
        if (!this.chart.is3d()) {
          return
        }
        var series = this,
          chart = series.chart,
          options = chart.options,
          seriesOptions = series.options,
          depth = seriesOptions.depth || 0,
          options3d = options.chart.options3d,
          alpha = options3d.alpha,
          beta = options3d.beta,
          z = seriesOptions.stacking
            ? (seriesOptions.stack || 0) * depth
            : series._i * depth
        z += depth / 2
        if (seriesOptions.grouping !== false) {
          z = 0
        }
        each(series.data, function (point) {
          var shapeArgs = point.shapeArgs,
            angle
          point.shapeType = 'arc3d'
          var ran = point.options.h
          shapeArgs.z = z
          shapeArgs.depth = depth * 0.75 + ran
          shapeArgs.alpha = alpha
          shapeArgs.beta = beta
          shapeArgs.center = series.center
          shapeArgs.ran = ran
          angle = (shapeArgs.end + shapeArgs.start) / 2
          point.slicedTranslation = {
            translateX: round(
              cos(angle) * seriesOptions.slicedOffset * cos(alpha * deg2rad)
            ),
            translateY: round(
              sin(angle) * seriesOptions.slicedOffset * cos(alpha * deg2rad)
            ),
          }
        })
      }
    )
    Highcharts.chart(this.id, this.option)
  },
}
</script>

<style scoped>
/* 容器 */
.container {
  width: 2.1rem;
  height: 1.7rem;
  margin: 0 auto;
  position: relative;
}
@media screen and (max-width: 1920px) and (min-width: 1601px) {
  .container {
    width: 1.75rem;
    height: 1.45rem;
    margin: 0 auto;
    position: relative;
  }
}
@media screen and (max-width: 3840px) and (min-width: 1921px) {
  .container {
    width: 1.5rem;
    height: 1.3rem;
    margin: 0 auto;
    position: relative;
  }
}
@media screen and (max-width: 7680px) and (min-width: 3841px) {
  .container {
    width: 1.5rem;
    height: 1.3rem;
    margin: 0 auto;
    position: relative;
  }
}
@media screen and (min-width: 7681px) {
  .container {
    width: 1.5rem;
    height: 1.3rem;
    margin: 0 auto;
    position: relative;
  }
}
</style>
