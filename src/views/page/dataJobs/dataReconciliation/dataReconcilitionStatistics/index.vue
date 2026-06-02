<template>
  <div class="data-statistics">
    <div class="data-statistics-inner">
      <el-tabs v-model="tabName">
        <el-tab-pane label="综合看板" name="integratedSignage">
          <integrated-signage :analysis-obj="analysisObj"></integrated-signage>
        </el-tab-pane>
        <el-tab-pane label="盘点分析" name="inventoryAnalysis">
          <inventory-analysis
            @jumpToSignage="jumpToSignageFn"
          ></inventory-analysis>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script>
import { InventoryAnalysis, IntegratedSignage } from './components'
export default {
  name: 'dataReconcilitionStatistics',
  components: {
    'inventory-analysis': InventoryAnalysis,
    'integrated-signage': IntegratedSignage,
  },
  data() {
    return {
      tabName: 'integratedSignage',
      analysisObj: {
        dataResourceId: '',
        dataOrg: '',
        timeStr: '',
      },
    }
  },
  methods: {
    jumpToSignageFn(row) {
      this.tabName = 'integratedSignage'
      this.analysisObj = row
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/main-content.scss';
.data-statistics {
  @include content;
  &-inner {
    @include contentInner;
    .mt-10 {
      margin-top: 10px;
    }
    /deep/ .el-tabs {
      height: calc(100% - 30px);
      .el-tabs__item:not(.is-active) {
        color: #818590;
      }
    }
    /deep/ .el-tabs__nav-wrap::after {
      background-color: #e0e0e9;
    }
    /deep/ .el-tabs__content {
      height: 100%;
      overflow-y: auto;
      padding: 20px 10px 0px;
      box-sizing: border-box;
      box-sizing: border-box;
      .el-tab-pane {
        height: 100%;
      }
    }
  }
}
</style>
