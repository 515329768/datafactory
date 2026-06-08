<template>
  <div class="subject-base">
    <swiper
      style="width: 6.6rem"
      v-if="tabSize > 0"
      :options="swiperOption"
      ref="mySwiper"
      @mouseenter.native="mouseEnter"
      @mouseleave.native="mouseLeave"
    >
      <SwiperSlide v-for="(item, key) in tabList" :key="key">
        <div v-if="version == 'dz'" class="content">
          <table
            border="0"
            cellpadding="0"
            cellspacing="0"
            style="text-align: left"
          >
            <tbody>
              <div v-for="(subitem, i) in item" :key="i" class="list-item-dz">
                <tr>
                  <td style="width: 1.463rem">
                    <span v-bind:title="subitem.name">{{ subitem.name }}</span>
                  </td>
                  <td
                    style="
                      width: 1.775rem;
                      padding-left: 0.15rem;
                      padding-right: 0.04rem;
                    "
                    class="count"
                  >
                    <span v-bind:title="subitem.tableCount + '种'"
                      >{{ subitem.tableCount }}种</span
                    >
                  </td>
                  <td style="width: 2.038rem; color: #ff9e01" class="volume">
                    <span v-bind:title="subitem.tableDataVolumeStr">{{
                      subitem.tableDataVolumeStr
                    }}</span>
                  </td>
                </tr>
              </div>
              <div class="clearfix"></div>
            </tbody>
          </table>
        </div>
        <div v-else class="content">
          <table
            border="0"
            cellpadding="0"
            cellspacing="0"
            style="text-align: center"
          >
            <tbody>
              <div v-for="(subitem, i) in item" :key="i" class="list-item">
                <tr>
                  <td style="width: 1.05rem">
                    <span v-bind:title="subitem.name">{{ subitem.name }}</span>
                  </td>
                  <td
                    style="
                      width: 0.775rem;
                      padding-left: 0.15rem;
                      padding-right: 0.04rem;
                    "
                    class="count"
                  >
                    <span v-bind:title="subitem.tableCount + '种'"
                      >{{ subitem.tableCount }}种</span
                    >
                  </td>
                  <td style="width: 0.825rem; color: #ff9e01" class="volume">
                    <span v-bind:title="subitem.tableDataVolumeStr">{{
                      subitem.tableDataVolumeStr
                    }}</span>
                  </td>
                </tr>
              </div>
              <div class="clearfix"></div>
            </tbody>
          </table>
        </div>
      </SwiperSlide>
    </swiper>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
export default {
  name: 'SubjectBase',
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
      tabList: [],
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        this.tabList = newVal.themeLibraryList
        let len = this.version == 'dz' ? 5 : 6
        this.tabSize = Math.ceil(this.tabList.length / len)
        if (this.tabSize == 1) {
          this.swiperOption.loop = false
        }
        this.tabList = this.arrTrans(len, this.tabList)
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
    arrTrans(pageNum, arr) {
      // 一维数组转换为二维数组
      const iconsArr = []
      arr.forEach((item, index) => {
        // 计算该元素展示在第几页
        const page = Math.floor(index / pageNum)
        if (!iconsArr[page]) {
          // 判断是否存在
          iconsArr[page] = []
        }
        iconsArr[page].push(item)
      })
      return iconsArr
    },
  },
}
</script>

<style lang="scss" scoped>
.subject-base {
  width: 100%;
  height: 100%;
  padding-left: 0.2rem;
  .content {
    height: 100%;
    .list-item {
      width: 2.663rem;
      height: 0.413rem;
      float: left;
      position: relative;
      margin-left: 0.15rem;
      margin-top: 0.125rem;
      font-family: MicrosoftYaHei;
      background: url(@/assets/assetsbigscreen_images/subject-base-bg.png)
        no-repeat bottom center;
      background-size: 100% 100%;
      tr {
        height: 100%;
        width: 100%;
        float: left;
      }
      td {
        height: 0.413rem;
        line-height: 0.413rem;
        float: left;
        padding: 0;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
        display: inline-block;
        font-size: 0.175rem;
        color: #ffffff;
        vertical-align: middle;
      }
    }
    .list-item-dz {
      width: 5.338rem;
      height: 0.388rem;
      float: left;
      position: relative;
      margin-left: 0.15rem;
      margin-top: 0.05rem;
      font-family: MicrosoftYaHei;
      background: url(@/assets/assetsbigscreen_images/resource-base-bg-dz.png)
        no-repeat bottom center;
      background-size: 100% 100%;
      tr {
        height: 100%;
        width: 100%;
        float: left;
      }
      td {
        height: 0.413rem;
        line-height: 0.413rem;
        float: left;
        padding-left: 0.15rem;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
        display: inline-block;
        font-size: 0.175rem;
        color: #ffffff;
        vertical-align: middle;
      }
    }
  }
}
</style>
