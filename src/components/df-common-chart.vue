<template>
  <div>
    <div :id="id" class="charts"></div>
  </div>
</template>

<script>
import echarts from '@/plugins/echarts'
import isEqual from 'lodash/isEqual'
import uuidv1 from 'uuid/v1'
export default {
  name: 'df-common-chart',
  props: {
    id: {
      type: String,
      default: () => uuidv1(),
    },
    option: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      chart: null,
    }
  },
  //深度监听 父组件刚开始传过来的值没有数据，只是图标的配置项，监听父组件请求到数据后改变的数据值
  watch: {
    option: function (newOption, oldOption) {
      if (!isEqual(newOption, oldOption)) {
        this.chart.setOption(newOption)
      }
    },
  },
  mounted: function () {
    this.chart = echarts.init(document.getElementById(this.id))
    this.chart.setOption(this.option)
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
.charts {
  width: 100%;
  height: 300px;
}
</style>
