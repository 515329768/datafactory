<template>
  <div class="org-box">
    <div class="org-legend">
      <div class="legend-item">
        <div class="legend-icon" :style="{ background: colors[0] }"></div>
        <span>{{ chartData.tablesName }}</span>
      </div>
      <div class="legend-item">
        <div class="legend-icon" :style="{ background: colors[1] }"></div>
        <span>{{ chartData.totalNumsName }}</span>
      </div>
    </div>
    <div class="org-chart">
      <div
        class="org-chart-item"
        v-for="item in chartData.data"
        :key="item.label"
      >
        <div class="org-item-name">{{ item.label }}</div>
        <div class="org-lines">
          <div class="org-line">
            <div class="bar">
              <div
                class="yellow"
                :style="{ width: (item.tables / maxTables) * 100 + '%' }"
              ></div>
            </div>
            <div class="text">{{ item.tables }}</div>
          </div>
          <div class="org-line">
            <div class="bar">
              <div
                class="blue"
                :style="{ width: (item.totalNums / maxTotalNums) * 100 + '%' }"
              ></div>
            </div>
            <div class="text">{{ item.totalNums }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    chartData: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      colors: ['#8e7c41', '#096cbb'],
    }
  },
  computed: {
    maxTables() {
      return Math.max(...this.chartData.data.map((item) => item.tables))
    },
    maxTotalNums() {
      return Math.max(...this.chartData.data.map((item) => item.totalNums))
    },
  },
}
</script>

<style lang="scss" scoped>
.org-box {
  position: relative;
  height: 100%;
  margin-top: -10px;
  .org-chart {
    height: calc(100% - 20px);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-top: 6px;
    .org-chart-item {
      display: flex;
      font-size: 14px;
      color: #fff;
      align-items: center;
      margin-top: 4px;
      .org-item-name {
        width: 18%;
        flex-shrink: 0;
        flex-grow: 0;
        margin-right: 4px;
      }
      .org-lines {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        flex-shrink: 1;
        flex-grow: 1;
        .org-line {
          display: flex;
          flex-wrap: nowrap;
          align-items: center;
          margin-top: -2px;
          .bar {
            width: calc(100% - 48px);
            background-color: #0b2642;
            .blue {
              height: 6px;
              background: url('~@/assets/xj_ga/blue_bar.png');
              background-size: 100% 100%;
              border: #0299a3 1px solid;
            }
            .yellow {
              height: 6px;
              background: url('~@/assets/xj_ga/yellow_bar.png');
              background-size: 100% 100%;
              border: #929e0a 1px solid;
            }
          }
          .text {
            color: #fff;
            width: 48px;
            margin-left: 8px;
          }
        }
      }
    }
  }
  .org-legend {
    height: 20px;
    display: flex;
    justify-content: flex-end;
    .legend-item {
      display: flex;
      margin-left: 10px;
      align-items: center;
      .legend-icon {
        width: 6px;
        height: 6px;
        margin-right: 8px;
      }
      span {
        color: #fff;
        font-size: 12px;
        line-height: 20px;
      }
    }
  }
}
</style>
