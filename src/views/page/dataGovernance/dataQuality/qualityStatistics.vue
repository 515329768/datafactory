<template>
  <div class="quality-statistics">
    <div class="quality-statistics-top quality-statistics-flex">
      <div class="box box-shadow">
        <CommonHeader title="指标使用率" noBorder />
        <QuotaUseRatio class="chart" />
      </div>
      <div class="box box-shadow mlr15">
        <CommonHeader title="关注任务统计" noBorder />
        <FocusOnNum class="chart" />
      </div>
      <div class="box box-shadow">
        <CommonHeader title="检测任务执行情况" noBorder />
        <ReReportMiss class="chart" />
      </div>
    </div>
    <div class="quality-statistics-bottom quality-statistics-flex">
      <div class="box box-shadow">
        <CommonHeader title="检测指标使用热度" noBorder />
        <QuotaHot class="chart" />
      </div>
      <div class="box-blank"></div>
      <div class="box box-shadow">
        <CommonHeader title="数据质量状况" noBorder />
        <DateQualityTrend class="chart" />
      </div>
    </div>
  </div>
</template>

<script>
import CommonHeader from '@/components/df-common-header/header.vue'
import {
  QuotaUseRatio,
  FocusOnNum,
  ReReportMiss,
  QuotaHot,
  DateQualityTrend,
} from './components/qualityStatistics/index'
export default {
  name: 'dataQuality',
  components: {
    CommonHeader,
    QuotaUseRatio,
    FocusOnNum,
    ReReportMiss,
    QuotaHot,
    DateQualityTrend,
  },
  data() {
    return {}
  },
}
</script>

<style lang="scss" scoped>
.quality-statistics {
  padding: 15px;
  &-flex {
    display: flex;
    .box-shadow {
      box-shadow: 0 1px 5px #cbcccd;
    }
    .box {
      flex: 1;
      height: 330px;
    }
    .chart {
      padding: 0 10px;
    }
    .mlr15 {
      margin: 0 15px;
    }
  }
  &-bottom {
    margin-top: 15px;
    .box-blank {
      width: 15px;
    }
    .box {
      height: 460px;
      .chart {
        margin-top: 10px;
      }
    }
  }
}
</style>
