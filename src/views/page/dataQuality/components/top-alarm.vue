<template>
  <el-card>
    <div class="title-wrap">
      <div class="title">质量告警TOP10</div>
      <div>
        <el-select
          size="mini"
          @change="selectChange"
          v-model="dayNum"
          placeholder="请选择"
          style="width: 80px"
        >
          <el-option
            v-for="subItem in dayOptions"
            :key="subItem.value"
            :label="subItem.label"
            :value="subItem.value"
          >
          </el-option>
        </el-select>
      </div>
    </div>
    <el-tabs v-model="curTab" @tab-click="handleClick">
      <el-tab-pane
        :label="item.label"
        :name="item.value"
        v-for="item in tabOptions"
        :key="item.value"
      ></el-tab-pane>
    </el-tabs>

    <div class="chart-wrap">
      <df-common-chart
        :option="options"
        height="100%"
        id="topAlarmChart"
        unit=""
        :loading="loading"
      ></df-common-chart>
    </div>
  </el-card>
</template>

<script>
import { getAlarmTop } from '@/api/qualityHome'
import commonChart from '@/components/df-common-chart/index.vue'
import echarts from 'echarts'

export default {
  props: {},
  components: {
    commonChart,
  },
  data() {
    return {
      loading: false,
      dayOptions: [
        {
          label: '7天',
          value: 7,
        },
        {
          label: '15天',
          value: 15,
        },
      ],
      arr: [],
      dateArr: [],
      dayNum: 7,
      curTab: 'SJZJ',
      tabOptions: [
        {
          label: '质量核检数据',
          value: 'SJZJ',
        },
        {
          label: '工作流核检数据',
          value: 'GZL',
        },
        {
          label: '上报核检数据',
          value: 'SBXT',
        },
      ],
    }
  },
  created() {
    this.getAlarmTopFn()
  },
  computed: {
    options() {
      return {
        tooltip: {
          trigger: 'axis',
        },
        grid: {
          left: '3%',
          right: '3%',
          bottom: '3%',
          containLabel: true,
        },
        calculable: true,
        xAxis: {
          type: 'value',
          splitLine: {
            lineStyle: {
              type: 'dashes',
            },
          },
          axisLine: {
            lineStyle: {
              color: '#eeeff0',
            },
          },
          axisLabel: {
            color: '#666',
          },
        },
        series: [
          {
            name: '告警数',
            type: 'bar',
            barGap: 0,
            emphasis: {
              focus: 'series',
            },
            data: this.arr,
            smooth: true,
            showSymbol: false,
            barWidth: '8px',
            itemStyle: {
              color: function (params) {
                let colors = ['#aeebf5', '#07c3de']

                if (params.dataIndex === 0) {
                  colors = ['#ffdada', '#eb5958']
                } else if (params.dataIndex === 1) {
                  colors = ['#fff3e6', '#f08922']
                } else if (params.dataIndex === 2) {
                  colors = ['#cbdcff', '#3e7efb']
                } else {
                  colors = ['#aeebf5', '#07c3de']
                }
                return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                  {
                    offset: 0,
                    color: colors[0],
                  },
                  {
                    offset: 1,
                    color: colors[1],
                  },
                ])
              },
            },
          },
        ],
        yAxis: {
          type: 'category',
          boundaryGap: true,
          data: this.dateArr,
          axisLine: {
            lineStyle: {
              color: '#eeeff0',
            },
          },
          axisLabel: {
            color: '#666',
          },
        },
        dataZoom: [{ type: 'inside' }],
      }
    },
  },

  methods: {
    getAlarmTopFn() {
      this.loading = true
      getAlarmTop({ type: this.curTab, dayNum: this.dayNum })
        .then((res) => {
          const crr = res.data || []

          this.dateArr = crr.map((item) => item.key)
          this.arr = crr.map((item) => parseInt(item.value) || 0)
        })
        .catch()
        .finally(() => {
          this.loading = false
        })
    },
    handleClick(tab) {
      this.curTab = tab.name
      this.$nextTick(() => {
        this.getAlarmTopFn()
      })
    },
    selectChange(value) {
      this.dayNum = value
      this.$nextTick(() => {
        this.getAlarmTopFn()
      })
    },
  },
  unmounted() {},
}
</script>

<style lang="scss" scoped>
.title-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  .title {
    font-family: 'MicrosoftYaHei';
    font-size: 16px;
    line-height: 22px;
    color: #141736;
    font-weight: bold;

    &::before {
      content: '';
      display: inline-block;
      width: 4px;
      height: 16px;
      background-color: #00c2de;
      margin-right: 12px;
    }
  }
}

.chart-wrap {
  height: 323px;
  flex-shrink: 1;
  flex-grow: 1;
}
</style>
