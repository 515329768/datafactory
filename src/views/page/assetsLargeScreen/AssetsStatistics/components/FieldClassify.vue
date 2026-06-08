<template>
  <div
    class="field-classify"
    :class="version == 'dz' ? 'div-height-dz' : 'div-height'"
  >
    <swiper
      style="width: 6.6rem"
      v-if="tabSize > 0"
      :options="swiperOption"
      ref="mySwiper"
      @mouseenter.native="mouseEnter"
      @mouseleave.native="mouseLeave"
    >
      <SwiperSlide v-for="(item, key) in tabList" :key="key">
        <div class="content">
          <div class="list-row" v-for="(subitem, i) in item" :key="i">
            <div class="list-item" v-for="(minitem, i) in subitem" :key="i">
              <h4 v-bind:title="minitem.tableCount + '种'">
                {{ minitem.tableCount }}种
              </h4>
              <h5 v-bind:title="minitem.fieldClassCh">
                {{ minitem.fieldClassCh }}
              </h5>
            </div>
          </div>
        </div>
      </SwiperSlide>
    </swiper>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
export default {
  name: 'FieldClassify',
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      tabSize: 0,
      tabList: [],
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
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal) {
        this.tabList = newVal.filedClassDataList
        this.tabSize = Math.ceil(this.tabList.length / 16)
        if (this.tabSize == 1) {
          this.swiperOption.loop = false
        }
        this.tabList =
          this.version == 'dz'
            ? this.arrTrans(12, 4, this.tabList)
            : this.arrTrans(16, 4, this.tabList)
      }
    },
  },
  mounted() {},
  methods: {
    mouseEnter() {
      this.$refs.mySwiper.swiper.autoplay.stop()
    },
    mouseLeave() {
      this.$refs.mySwiper.swiper.autoplay.start()
    },
    arrTrans(pageNum, arrNum, arr) {
      // 一维数组转换为三维数组
      const iconsArr = [],
        result = []
      arr.forEach((item, index) => {
        // 计算该元素展示在第几页
        const page = Math.floor(index / pageNum)
        if (!iconsArr[page]) {
          // 判断是否存在
          iconsArr[page] = []
        }
        iconsArr[page].push(item)
      })
      iconsArr.forEach((item, index) => {
        result.push(this.groupArray(item, arrNum))
      })
      return result
    },
    groupArray(array, subGroupLength) {
      let index = 0
      let newArray = []
      while (index < array.length) {
        newArray.push(array.slice(index, (index += subGroupLength)))
      }
      return newArray
    },
  },
}
</script>

<style lang="scss" scoped>
.div-height {
  height: 2.88rem;
}
.div-height-dz {
  height: 2.075rem;
}
.field-classify {
  width: 100%;
  padding-left: 0.34rem;
  .content {
    height: 100%;
    .list-row {
      width: 5.4rem;
      height: 0.6rem;
      margin-bottom: 0.05rem;
      background: url(@/assets/assetsbigscreen_images/kuang-bg.png) no-repeat
        center bottom;
      background-size: 100% 100%;
    }
    .list-item {
      width: 1.338rem;
      height: 0.6rem;
      padding: 0.088rem 0rem;
      float: left;
      position: relative;
      text-align: center;
      font-family: MicrosoftYaHei;
      h5 {
        color: #ffffff;
        font-size: 0.15rem;
        margin: 0;
        font-weight: normal;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      h4 {
        font-family: MicrosoftYaHei;
        font-size: 0.175rem;
        font-weight: normal;
        color: #ff9e01;
        margin: 0;
        font-weight: normal;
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
