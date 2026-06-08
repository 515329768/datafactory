<template>
  <div class="warn-casder">
    <div class="warn-header">
      <div class="warn-header-item warn-name">告警名称</div>
      <div class="warn-header-item warn-content">告警内容</div>
      <div class="warn-header-item warn-time">时间</div>
    </div>
    <div class="warn-body" ref="warnBody">
      <swiper
        v-if="warnData.length > 0 && isSetPerview"
        :options="swiperOption"
        style="height: 100%"
        ref="warnSwiper"
        @mouseenter.native="mouseEnter"
        @mouseleave.native="mouseLeave"
      >
        <SwiperSlide v-for="(warn, key) in warnData" :key="key">
          <div class="warn-line">
            <div class="warn-item text-blue warn-name">{{ warn.warnName }}</div>
            <div class="warn-item text-content warn-content">
              {{ warn.warnContent }}
            </div>
            <div class="warn-item text-content warn-time">
              {{ warn.warnTime }}
            </div>
          </div>
        </SwiperSlide>
      </swiper>
    </div>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    warnData: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      isSetPerview: false,
      swiperOption: {
        autoplay: {
          stopOnLastSlide: false,
          disableOnInteraction: false,
        },
        speed: 400,
        observer: true,
        observeParents: true,
        slidesPerView: 3,
        spaceBetween: 0,
        loop: true,
        direction: 'vertical',
        freeMode: true,
      },
    }
  },
  watch: {
    warnData() {
      this.setSlides()
    },
  },
  mounted() {
    this.setSlides()
  },
  methods: {
    setSlides() {
      if (this.isSetPerview) return
      if (!this.$refs.warnBody) return
      const el = this.$refs.warnBody
      if (!el) return
      this.swiperOption.slidesPerView = Math.ceil(el.clientHeight / 30)
      this.isSetPerview = true
    },
    mouseEnter() {
      this.$refs.warnSwiper.swiper.autoplay.stop()
    },
    mouseLeave() {
      this.$refs.warnSwiper.swiper.autoplay.start()
    },
  },
}
</script>

<style lang="scss" scoped>
.text-blue {
  color: #009cff;
}
.text-content {
  color: #a1b8cd;
}
.warn-casder {
  background: #020c18;
  color: #fff;
  font-size: 14px;
  height: 100%;
  overflow: hidden;
  .warn-header {
    display: flex;
    .warn-header-item {
      //width: 33.3%;
      background: url('@/assets/xj_ga/th_bg.png') right bottom no-repeat;
      background-size: 100% 100%;
      border-top: #1a4262 1px solid;
      height: 34px;
      line-height: 34px;
      border-right: #040e1a 2px solid;
      text-align: center;
      font-size: 12px;
      align-items: center;
      justify-content: center;
    }
  }
  .warn-body {
    height: calc(100% - 35px);
    overflow: hidden;
    .warn-line {
      width: 100%;
      display: flex;
      .warn-item {
        text-align: center;
        background: #041322;
        //width: 33.3%;
        height: 30px;
        border: #040e1a 2px solid;
        justify-content: center;
        align-items: center;
        word-wrap: break-word;
        font-size: 12px;
        overflow: hidden;
        &:nth-child(1) {
          border-left: #173b58 1px solid;
        }
      }
      .warn-name {
        white-space: nowrap;
        text-overflow: ellipsis;
        letter-spacing: 1px;
      }
    }
  }
  .warn-name {
    width: 45%;
    line-height: 30px;
  }
  .warn-content {
    display: flex;
    width: 20%;
  }
  .warn-time {
    display: flex;
    width: 35%;
  }
}
</style>
