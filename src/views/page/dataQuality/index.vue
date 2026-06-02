<template>
  <div class="quality-wrap">
    <top-sec class="mb-20px"></top-sec>
    <div class="mb-20px">
      <el-row :gutter="20">
        <el-col :span="12">
          <alarm-trend></alarm-trend>
        </el-col>
        <el-col :span="12">
          <top-alarm></top-alarm>
        </el-col>
      </el-row>
    </div>

    <div class="mb-20px">
      <key-quality></key-quality>
    </div>
  </div>
</template>

<script>
import topSec from './components/top-sec.vue'
import alarmTrend from './components/alarm-trend.vue'
import topAlarm from './components/top-alarm.vue'
import keyQuality from './components/key-quality/index.vue'
export default {
  components: {
    topSec,
    alarmTrend,
    topAlarm,
    keyQuality,
  },
  data() {
    return {}
  },
  created() {},

  methods: {},
  unmounted() {},
}
</script>

<style lang="scss" scoped>
.quality-wrap {
  padding: 20px 20px 0;
  background: url('~@/assets/quality-home/top-bg.png') no-repeat top center;
  background-size: contain;
}
.mb-20px {
  margin-bottom: 20px;
}
</style>
