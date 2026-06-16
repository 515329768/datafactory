<template>
  <div
    :id="id"
    class="charts"
    :loading="loading"
    :style="{ height: `${height}${unit}` }"
  ></div>
</template>

<script>
import echarts from '@/plugins/echarts'
import isEqual from 'lodash/isEqual'
import uuidv1 from 'uuid/v1'
export default {
  name: 'df-common-chart',
  props: {
    loading: {
      type: Boolean,
      default: () => false,
    },
    id: {
      type: String,
      default: () => uuidv1(),
    },
    option: {
      type: Object,
      default: () => {},
    },
    height: {
      type: String,
      default: '',
    },
    unit: {
      type: String,
      default: 'px',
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
    window.addEventListener('resize', () => {
      this.chart.resize()
    })
    let _this = this
    this.chart.on('click', function (params) {
      _this.$emit('handleClick', params)
    })
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
.charts {
  width: 100%;
  // height:300px;
}
</style>
