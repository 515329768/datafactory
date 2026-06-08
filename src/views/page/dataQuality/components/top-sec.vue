<template>
  <div class="top-sec">
    <el-row :gutter="20">
      <el-col :span="6" v-for="item in topArr" :key="item.key">
        <div class="top-card">
          <div :class="['card-sec', item.key]">
            <div class="img-wrap">
              <img :src="getImageUrl('@/assets/quality-home/' + item.key + '.png')" />
            </div>

            <div class="right">
              <div class="title">{{ dataObj[item.key] }}</div>
              <div class="num">{{ item.value }}</div>
            </div>
          </div>
        </div></el-col
      >
    </el-row>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { queryStaticsTotal } from '@/api/qualityHome'

export default {
  props: {},
  data() {
    return {
      topArr: [],
      dataObj: {
        dqcNum: '质量核检种类',
        reportNum: '今日生成报告数',
        alarmNum: '今日报告告警数',
        importantAlarmNum: '重点数据报告告警数',
      },
    }
  },
  created() {
    this.queryStaticsTotalFn()
  },

  methods: {
    getImageUrl,
    queryStaticsTotalFn() {
      queryStaticsTotal().then((res) => {
        const topArr = res.data || []

        // dqcNum   reportNum  alarmNum  importantAlarmNum
        this.topArr = topArr
      })
    },
  },
  unmounted() {},
}
</script>

<style lang="scss" scoped>
.top-sec {
  .top-card {
    width: 100%;
    height: 120px;
    background-image: linear-gradient(0deg, #ffffff 0%, #e6efff 100%);
    box-shadow: 0px 2px 29px 6px #f5f6f9;
    border-radius: 4px;
    border: solid 1px #ffffff;
    height: 120px;
    padding: 0px 10px 10px 0px;
    box-sizing: border-box;
  }
  .card-sec {
    background-position: right bottom;
    background-repeat: no-repeat;
    height: inherit;
    display: flex;
    align-items: center;
    padding-left: 8%;
    box-sizing: border-box;
    .img-wrap {
      width: 60px;
      height: 60px;
      background-color: #fff;
      border-radius: 18px;
      border: solid 5px rgba(250, 251, 255, 0.45);
      margin-right: 18px;
    }
    .title {
      font-family: 'MicrosoftYaHei';
      font-size: 14px;
      line-height: 22px;
      color: #032755;
    }
    .num {
      font-family: 'MicrosoftYaHei';
      font-weight: bold;
      font-size: 28px;
      line-height: 36px;
      letter-spacing: -1px;
      color: #3e4251;
    }
  }
  .dqcNum {
    background-image: url(@/assets/quality-home/dqcNum.png);
  }
  .reportNum {
    background-image: url(@/assets/quality-home/reportNum.png);
  }
  .alarmNum {
    background-image: url(@/assets/quality-home/alarmNum.png);
  }
  .importantAlarmNum {
    background-image: url(@/assets/quality-home/importantAlarmNum.png);
  }
}
</style>
