<template>
  <div class="detail-box">
    <div class="detail-item one">
      <QualityToday v-bind="$attrs" />
    </div>
    <div class="detail-item two">
      <QualityReport v-bind="$attrs" />
    </div>
    <div class="detail-item three">
      <QualityResult v-bind="$attrs" />
    </div>
  </div>
</template>

<script>
import QualityToday from './components/QualityToday'
import QualityReport from './components/QualityReport'
import QualityResult from './components/QualityResult'
export default {
  name: 'ServicesQuality',
  components: {
    QualityToday,
    QualityReport,
    QualityResult,
  },
  data() {
    return {}
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  width: 100%;
  height: 2.8rem;
  display: flex;
  .detail-item {
    &.one {
      width: 20%;
    }
    &.two {
      width: 30%;
    }
    &.three {
      width: 50%;
    }
  }
}
</style>
