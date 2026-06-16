<template>
  <el-dialog
    title="数据治理进程"
    v-model="visible"
    width="60vw"
    @close="closeFn"
    :close-on-click-modal="false"
  >
    <div :style="{ height: '60vh', overflowY: 'auto' }">
      <div class="flex-end mb12px">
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

      <div class="chart-wrap">
        <df-common-chart
          :option="options"
          height="100%"
          id="detailChart"
          unit=""
          :loading="loading"
        ></df-common-chart>
      </div>

      <div class="table-list">
        <df-base-table
          ref="detailTable"
          :showSelection="false"
          :isIndex="false"
          :columns="columns"
          :data="tableData"
          :pager="pager"
          :loading="loading"
          :showPage="false"
        >
        </df-base-table>
      </div>
    </div>
  </el-dialog>
</template>

<script>
import { getGovernDetail } from '@/api/qualityHome'
import commonChart from '@/components/df-common-chart/index.vue'
import baseTable from '@/components/df-base-table/index'

// begin   end

export default {
  name: 'trackDialog',
  components: { commonChart, baseTable },
  data() {
    return {
      dayOptions: [
        {
          label: '15天',
          value: 15,
        },
        {
          label: '30天',
          value: 30,
        },
        {
          label: '60天',
          value: 60,
        },
      ],
      pager: {
        pageNo: 1,
        limit: 9999999999999,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dataArr: [],
      dateArr: [],
      dayNum: 15,
      visible: false,
      loading: false,
      tableData: [],
      markData: [],
      columns: [
        {
          show: true,
          prop: 'dateTime',
          label: '时间',
          width: '180',
          align: 'left',
        },
        {
          show: true,
          prop: 'detailMemo',
          label: '质量详情',
        },
        {
          show: true,
          prop: 'passRatio',
          label: '质量合格率',
          width: '120',
        },
      ],
    }
  },

  created() {},
  computed: {
    options() {
      return {
        color: ['#f08921', '#00c2de', '#3478fb'],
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
        yAxis: [
          {
            type: 'value',
            name: '',
            alignTicks: true, // 使两个 y 轴对齐
            axisLine: {
              lineStyle: {
                color: '#eeeff0',
              },
            },
            axisLabel: {
              color: '#666',
              formatter: '{value}',
            },
          },
        ],
        series: [
          {
            name: '质量核检数据',
            type: 'line',
            barGap: 0,
            emphasis: {
              focus: 'series',
            },
            data: this.dataArr,
            smooth: true,
            markPoint: {
              data: this.markData,
            },
          },
        ],
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: this.dateArr,
          axisLine: {
            lineStyle: {
              color: '#eeeff0',
            },
          },
          axisLabel: {
            color: '#666',
            formatter: '{value}',
          },
        },
        dataZoom: [{ type: 'inside' }],
      }
    },
  },
  methods: {
    openDialog(id) {
      this.visible = true
      this.id = id
      this.$nextTick(() => {
        this.getGovernDetailFn()
      })
    },
    closeFn() {
      this.visible = false
    },
    getGovernDetailFn() {
      this.loading = true

      getGovernDetail({ id: this.id, dayNum: this.dayNum })
        .then((res) => {
          const arr = res.data || []
          this.dateArr = arr.map((item) => item.dateTime)
          this.dataArr = arr.map((item) => item.passRatio)
          this.tableData = arr

          const beginIndex = arr.findIndex(
            (item) => item.governPoint === 'begin'
          )
          const endIndex = arr.findIndex((item) => item.governPoint === 'end')

          this.markData = []

          if (beginIndex !== -1) {
            const value = arr[beginIndex].passRatio
            const xValue = arr[beginIndex].dateTime

            this.markData.push({
              name: '治理开始',
              type: 'circle',
              coord: [xValue, value],
              value: '治理开始',
              SymbolSize: 60,
              itemStyle: { color: 'blue' },
            })
          }

          if (endIndex !== -1) {
            const value = arr[endIndex].passRatio
            const xValue = arr[endIndex].dateTime

            this.markData.push({
              name: '治理结束',
              type: 'circle',
              coord: [xValue, value],
              value: '治理结束',
              SymbolSize: 60,
              itemStyle: { color: 'red' },
            })
          }
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
    selectChange(value) {
      this.dayNum = value
      this.$nextTick(() => {
        this.getGovernDetailFn()
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.flex-end {
  display: flex;
  justify-content: flex-end;
}
.mb12px {
  margin-bottom: 12px;
}

.chart-wrap {
  width: 100%;
  height: 360px;
}
</style>
