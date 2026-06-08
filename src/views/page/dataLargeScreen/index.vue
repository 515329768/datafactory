<template>
  <div class="home-index-container">
    <div class="wrap">
      <header>
        <div class="left title">DATA VISUAL SCREEN</div>
        <h2>
          <b>{{ largeSreenArea }}</b>
        </h2>
        <div class="right title">
          <span class="time">{{ nowTime }}</span>
          <span class="date">{{ nowDate }}</span>
        </div>
      </header>
      <section class="mainbox">
        <swiper style="width: 21.8rem; height: 13.5rem" :options="swiperOption">
          <SwiperSlide>
            <div class="slide-item" style="margin-top: 1.833333rem">
              <div class="item left">
                <DataAccess :intervalTime="intervalTime" />
              </div>
              <div class="item center">
                <DataCenter :intervalTime="intervalTime" />
              </div>
              <div class="item right">
                <DataProcessing :intervalTime="intervalTime" />
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div class="slide-item" style="margin-top: 1.53rem">
              <div class="list">
                <DataOrganization :intervalTime="intervalTime" />
              </div>
              <div class="list list2">
                <ResourceServices :intervalTime="intervalTimeMin" />
              </div>
              <div class="list list3">
                <DataServices :intervalTime="intervalTimeMin" />
              </div>
            </div>
          </SwiperSlide>
          <template #pagination><div class="swiper-pagination"></div></template>
        </swiper>
      </section>
    </div>
  </div>
</template>

<script>
import dashboardFlexible from "@/utils/myLibFlexible";
import { ElMessage as Message } from 'element-plus'
import { getRefreshInterval } from "@/api/dataBigscreen";
import DataAccess from "./DataAccess";
import DataProcessing from "./DataProcessing";
import DataCenter from "./DataCenter";
import DataOrganization from "./DataOrganization";
import ResourceServices from "./ResourceServices";
import DataServices from "./DataServices";
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'

export default {
  name: "dataBigScreen",
  components: {
    DataAccess,
    DataProcessing,
    DataCenter,
    DataOrganization,
    ResourceServices,
    DataServices,
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      nowTime: "",
      nowDate: "",
      intervalTime: "",
      intervalTimeMin: "",
      swiperOption: {
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        spaceBetween: 20,
        loop: false,
        freeMode: false,
      },
      largeSreenArea: window.largeSreenArea,
    };
  },
  mounted() {
    this.nowTimes();
    if (window.largeSreenSwitch) {
      this.getRefreshInterval();
    }
  },
  created() {
    dashboardFlexible.init(16 / 9);
  },
  methods: {
    //格式化当前时间
    timeFormate(timeStamp) {
      let newDate = new Date(timeStamp);
      let year = newDate.getFullYear();
      let month =
        newDate.getMonth() + 1 < 10
          ? "0" + (newDate.getMonth() + 1)
          : newDate.getMonth() + 1;
      let date =
        newDate.getDate() < 10 ? "0" + newDate.getDate() : newDate.getDate();
      let hh =
        newDate.getHours() < 10 ? "0" + newDate.getHours() : newDate.getHours();
      let mm =
        newDate.getMinutes() < 10
          ? "0" + newDate.getMinutes()
          : newDate.getMinutes();
      let ss =
        newDate.getSeconds() < 10
          ? "0" + newDate.getSeconds()
          : newDate.getSeconds();
      this.nowDate = year + "-" + month + "-" + date;
      this.nowTime = hh + ":" + mm + ":" + ss;
    },
    nowTimes() {
      this.timeFormate(new Date());
      setInterval(this.nowTimes, 1000);
      this.clear();
    },
    clear() {
      clearInterval(this.nowTimes);
      this.nowTimes = null;
    },
    getRefreshInterval() {
      getRefreshInterval()
        .then((response) => {
          this.intervalTime = response.data.sec;
          this.intervalTimeMin = response.data.min;
        })
        .catch((error) => {});
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
        customClass: "my-message-class",
      });
    },
  },
};
</script>
<style lang="scss" scoped>
.home-index-container {
  width: 100%;
  height: 100%;
  background: #020105;
  .wrap {
    position: absolute;
    margin: auto;
    top: 0;
    bottom: 0;
    left: 0;
    right: 0;
    width: 24rem;
    height: 13.5rem;
    overflow: hidden;
    background: url(../../../assets/bigscreen_images/bg.png) no-repeat;
    background-size: 100% 100%;
    header {
      position: fixed;
      width: 24rem;
      height: 1.485rem;
      h2 {
        font-family: "My-Font-FZZYJW";
        font-weight: normal;
        margin: 0;
        color: #e0e6fb;
        font-size: 0.456667rem;
        width: 100%;
        height: 3.9375rem;
        margin: 0 auto;
        display: block;
        background: url(@/assets/bigscreen_images/head-title-bg.png) no-repeat
          top center;
        background-size: 100% 100%;
        line-height: 1rem;
        text-align: center;
        b {
          width: 7.5rem;
          height: 2.5rem;
          display: inline-block;
          font-weight: normal;
          background-image: url(../../../assets/bigscreen_images/sd-bg.png);
          background-size: 100%;
          background-position: -0.05rem -0.416667rem;
        }
      }
      .title {
        width: 3.6125rem;
        height: 0.6125rem;
        background: url(../../../assets/bigscreen_images/time-bg.png) no-repeat;
        background-size: 100%;
        position: absolute;
        top: 0.12rem;
        &.left {
          line-height: 0.6125rem;
          font-size: 0.24rem;
          color: #3978b8;
          text-align: center;
          left: 0.75rem;
        }
        &.right {
          right: 0.75rem;
          text-align: center;
          line-height: 0.3125rem;
          .time {
            color: #1788f1;
            font-size: 0.4rem;
            font-family: "My-Font-DINPro";
            margin-right: 0.25rem;
          }
          .date {
            color: #3978b8;
            font-size: 0.22rem;
          }
        }
      }
    }
    .mainbox {
      width: 100%;
      overflow: hidden;
      z-index: 11;
      top: 0rem;
      position: relative;
      padding: 0 1.083333rem;
      .item {
        top: 0;
        position: relative;
        &.left {
          width: 5.166667rem;
          height: 10.25rem;
          left: 0rem;
          z-index: 2;
        }
        &.center {
          width: 22rem;
          left: 0rem;
          top: 1.833333rem;
          z-index: 1;
          position: absolute;
        }
        &.right {
          top: 1.833333rem;
          width: 5.166667rem;
          height: 10.25rem;
          right: 0;
          z-index: 2;
          position: absolute;
        }
      }
      .list {
        width: 100%;
        height: 3.7rem;
        margin: 0 auto;
        position: relative;
        z-index: 12;
        margin-bottom: 0.05rem;
        &.list2 {
          height: 3.916667rem;
        }
        &.list3 {
          height: 3.333333rem;
        }
      }
    }
  }
}
</style>
<style>
.main-container {
  height: 100% !important;
}
/* .app-main {
  overflow: hidden !important;
} */
.swiper-pagination {
  bottom: 0;
}
.swiper-pagination-bullet {
  width: 0.566667rem !important;
  height: 0.066667rem !important;
  background: #597999 !important;
  border-radius: 0.5rem;
  opacity: 1;
}
.swiper-pagination-bullet-active {
  width: 0.566667rem !important;
  height: 0.066667rem !important;
  background: #2e7ff4 !important;
  border-radius: 0.5rem;
}
</style>
