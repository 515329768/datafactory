<template>
  <el-card
    class="cardClass mb-m"
    shadow="never"
    :style="{ minHeight: scrollerHeight }"
  >
    <div class="content">
      <div class="cont-cont">
        <div class="cont-echart">
          <!-- 规则使用率 -->
          <div class="grid-content w3">
            <rulerUtilization></rulerUtilization>
          </div>
          <!-- 待确认报告统计 -->
          <div class="grid-content w3">
            <presentation></presentation>
          </div>
          <!-- 重检两次以上未合格数据数 -->
          <div class="grid-content w3">
            <unqualified></unqualified>
          </div>
        </div>
        <div class="cont-echart">
          <!-- 检测任务状态统计 -->
          <div class="grid-content w2" :style="{ minHeight: lowHeight }">
            <detectionTask></detectionTask>
          </div>
          <!-- 存储数据质量变化趋势 -->
          <div class="grid-content w2" :style="{ minHeight: lowHeight }">
            <qualityTrend></qualityTrend>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
import rulerUtilization from './items/rulerUtilization'
import presentation from './items/presentation'
import unqualified from './items/unqualified'
import detectionTask from './items/detectionTask'
import qualityTrend from './items/qualityTrend'
import SimpleButton from '@/components/df-commons/df-button'

export default {
  name: 'generalReport',
  components: {
    //规则使用率
    rulerUtilization,
    //待确认报告统计
    presentation,
    //重检两次以上未合格数据数
    unqualified,
    //检测任务状态统计
    detectionTask,
    //存储数据质量变化趋势
    qualityTrend,
    'simple-button': SimpleButton,
  },
  data() {
    return {
      collapseTransition: false,
      datesList: '',
      isCollapse: true,
    }
  },
  computed: {
    upHeight: function () {
      return window.innerHeight - 600 + 'px'
    },
    lowHeight: function () {
      return window.innerHeight - 510 + 'px'
    },
    scrollerHeight: function () {
      return window.innerHeight - 50 + 'px'
    },
  },
  mounted() {},
  methods: {
    closeLocalNavigation() {
      this.isCollapse = true
    },
    openLocalNavigation() {
      this.isCollapse = false
    },
    goJump(type) {
      let userID2 = this.$route.params.userId
      this.$message.success('userID2:' + userID2)
      this.$router.push({ path: `/${type}` })
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';

.content {
  height: 100%;
  .btn-groups {
    margin: 5px auto;
    text-align: center;
    border: 1px solid $mainColor;
    border-radius: 2px;
    height: 30px;
    width: 660px;
    .handle-btn {
      width: 94px;
      border-radius: 2px;
      &:hover {
        @include transitionBg;
      }
    }
  }
  .navigation {
    float: left;
    background-color: #f47171;
    height: -webkit-fill-available;
  }
  .btn-group {
    border-radius: 2px;
    border: 1px solid $mainColor;
    height: 30px;
  }
  .cont-cont {
    height: calc(100% - 60px);
    .cont-echart {
      display: flex;
      justify-content: space-between;
      margin-top: 14px;
      .grid-content {
        padding: 13px 19px;
        background-color: #ffffff;
        box-shadow: 0px 0px 3px 0px rgba(0, 0, 0, 0.2);
        &:not(:nth-child(1)) {
          margin-left: 24px;
        }
        &.w3 {
          width: 33%;
        }
        &.w2 {
          width: 50%;
        }
      }
    }
  }
}
.cardClass {
  margin: 0;
  border: 0;
}
</style>

<style>
.cardClass .el-card__body {
  padding: 15px;
  padding-top: 0;
}
</style>
