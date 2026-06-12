<template>
  <div class="item-box">
    <h3>今日质检概况</h3>
    <div class="item-con">
      <div class="item-detail">
        <img src="@/assets/bigscreen_images/t1.png" />
        <div class="right">
          <h5>检测任务</h5>
          <h6 v-if="listData.Task">{{ TaskCount }}</h6>
        </div>
      </div>
      <div class="item-detail">
        <img src="@/assets/bigscreen_images/t2.png" />
        <div class="right">
          <h5>执行成功</h5>
          <h6 style="color: rgb(35, 180, 93)" v-if="listData.Task">
            {{ listData.Task.success }}
          </h6>
        </div>
      </div>
      <div class="item-detail">
        <img src="@/assets/bigscreen_images/t3.png" />
        <div class="right">
          <h5>异常告警</h5>
          <h6 style="color: #f2b31c">{{ listData.ExceptionAlarm }}</h6>
        </div>
      </div>
      <div class="item-detail">
        <img
          src="@/assets/bigscreen_images/t4.png"
          style="width: 0.325rem; margin: 0.083333rem 0.120833rem"
        />
        <div class="right">
          <h5>完成治理数据</h5>
          <h6 style="color: #1fd0d7">{{ listData.FinishGovernance }}</h6>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getExceptionAlarm } from '@/api/dataBigscreen'
export default {
  name: 'QualityToday',
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      listData: {
        Task: {
          success: 23,
        },
        ExceptionAlarm: 282,
        FinishGovernance: 2811,
      },
      TaskCount: 0,
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getExceptionAlarm() {
      getExceptionAlarm()
        .then((response) => {
          this.listData = response.data
          this.TaskCount =
            this.listData.ExceptionAlarm +
            this.listData.Task.success +
            this.listData.FinishGovernance
        })
        .catch((error) => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getExceptionAlarm()
        }, 1)
      }, this.myIntervalTime)
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: 'my-message-class',
      })
    },
  },
  created() {
    if (window.largeSreenSwitch) {
      this.getExceptionAlarm()
    }
  },
  mounted() {},
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000 * 60
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.item-box {
  width: 100%;
  height: 100%;
  h3 {
    color: #1788f1;
    font-size: 0.21rem;
    text-align: center;
    margin: 0;
    padding: 0 0 0.083333rem 0;
    background: url(@/assets/bigscreen_images/third-title.png) no-repeat center
      bottom;
    font-weight: normal;
  }
  .item-con {
    width: 100%;
    padding-top: 0.1rem;
    .item-detail {
      position: relative;
      padding: 0 0 0.1rem 0.066667rem;
      width: 100%;
      overflow: hidden;
      img {
        width: 0.4rem;
        float: left;
        margin: 0.083333rem 0.083333rem;
      }
      .right {
        h5 {
          color: #c7cedf;
          font-weight: normal;
          margin: 0;
          padding-bottom: 0.033333rem;
          font-size: 0.2rem;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        h6 {
          font-family: 'My-Font-DINPro';
          color: #1788f1;
          font-weight: normal;
          margin: 0;
          font-size: 0.233333rem;
        }
      }
    }
  }
}
</style>
