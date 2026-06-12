<template>
  <div class="detail-box">
    <div class="third-title">{{ secondName }}</div>
    <swiper
      style="width: 6.6rem"
      v-if="carouselLenght > 0"
      :options="swiperOption"
      ref="carouselList"
    >
      <SwiperSlide v-for="(item, key) in carouselList" :key="key">
        <div class="content">
          <div class="list-item" v-for="(subitem, i) in item" :key="i">
            <h5>{{ subitem.dataName }}</h5>
            <h4>{{ subitem.typeCount }}</h4>
          </div>
        </div>
      </SwiperSlide>
    </swiper>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import { getThirdClassifyStatistics } from '@/api/dataBigscreen'
import vueSeamlessScroll from 'vue-seamless-scroll'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
export default {
  name: 'OrganizationThirdCategory',
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    intervalTime: {
      type: null
    }
  },
  data() {
    return {
      myInterval: null,
      myIntervalTime: null,
      secondDataId: null,
      secondName: '公安执法',
      carouselLenght: 0,
      carouselList: [],
      swiperOption: {
        autoplay: {
          stopOnLastSlide: false,
          disableOnInteraction: false,
        },
        speed: 400,
        spaceBetween: 0,
        loop: true,
        freeMode: true,
      },
    }
  },
  created() {
    if (window.largeSreenSwitch) {
      this.acceptFromsecond()
    }
  },
  mounted() {},
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  methods: {
    acceptFromsecond() {
      this.$bus.on('setThirdName', (dataName) => {
        this.secondName = dataName
      })
      this.$bus.on('setThird', (dataId) => {
        this.secondDataId = dataId
        this.carouselList = []
        this.carouselLenght = 0
        this.getThirdClassifyStatistics()
      })
    },
    getThirdClassifyStatistics() {
      let param = {
        dataId: this.secondDataId,
      }
      getThirdClassifyStatistics(param)
        .then((response) => {
          var arrayTemp = []
          arrayTemp = response.data
          this.carouselList = this.arrTrans(10, arrayTemp)
          this.carouselLenght = Math.ceil(arrayTemp.length / 10)
        })
        .catch((error) => {})
    },
    arrTrans(num, arr) {
      // 一维数组转换为二维数组
      const iconsArr = [] // 声明数组
      arr.forEach((item, index) => {
        const page = Math.floor(index / num) // 计算该元素为第几个素组内
        if (!iconsArr[page]) {
          // 判断是否存在
          iconsArr[page] = []
        }
        iconsArr[page].push(item)
      })
      return iconsArr
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getThirdClassifyStatistics()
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
  watch: {
    intervalTime(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000
        if (window.largeSreenSwitch) {
          this.myIntervalFun()
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  width: 100%;
  height: 2.5rem;
  padding: 0 0 0 0.2rem;
  .third-title {
    color: #1788f1;
    font-size: 0.22rem;
    text-align: center;
    margin: 0;
    padding: 0.133333rem 0 0.083333rem 0;
    background: url(@/assets/bigscreen_images/third-title.png) no-repeat center
      bottom;
  }
  .content {
    height: 100%;
    .list-item {
      width: 1rem;
      height: 0.916667rem;
      float: left;
      background: url(@/assets/bigscreen_images/third-bg.png) no-repeat center
        bottom;
      background-size: 100% 100%;
      padding: 0.1rem 0.083333rem;
      margin: 0.1rem 0.133333rem;
      position: relative;
      h5 {
        color: #1b8ef7;
        font-size: 0.2rem;
        margin: 0;
        font-weight: normal;
        line-height: 0.25rem;
      }
      h4 {
        color: #c7cedf;
        font-size: 0.25rem;
        font-family: 'My-Font-DINPro';
        margin: 0;
        position: absolute;
        bottom: 0.083333rem;
        font-weight: normal;
        -ms-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -moz-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -webkit-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -o-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -webkit-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        animation: myFontShank 5s 3s ease-in-out infinite alternate;
      }
    }
  }
}
.swiper-slide {
  width: 100% !important;
}
@-webkit-keyframes myFontShank {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(1.2);
  }
  50% {
    transform: scale(1);
  }
  75% {
    transform: scale(1.1);
  }
}
@keyframes myFontShank {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(1.2);
  }
  50% {
    transform: scale(1);
  }
  75% {
    transform: scale(1.1);
  }
}
</style>
