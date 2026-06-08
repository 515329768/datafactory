<template>
  <div class="resource-base">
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
                    style="width: 1.775rem; padding-left: 0.15rem"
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
                    style="width: 0.775rem; padding-left: 0.15rem"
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
    <div v-show="dialogVisible" class="dialog-div">
      <div class="dialog-title">资源库资产详情</div>
      <div class="dialog-table dialog-table-header">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr>
              <td>
                <span>要素内容</span>
              </td>
              <td>
                <span>数据量</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="dialog-table dialog-table-body">
        <table border="0" cellpadding="0" cellspacing="0">
          <tbody>
            <tr v-for="(item, index) in detailData" :key="index">
              <td>
                <span v-bind:title="item.c1">{{ item.c1 }}</span>
              </td>
              <td>
                <span v-bind:title="item.c2">{{ item.c2 }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
export default {
  name: 'ResourceBase',
  components: {
    Swiper,
    SwiperSlide,
  },
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      swiperOption: {
        autoplay: {
          stopOnLastSlide: false,
          disableOnInteraction: false,
        },
        speed: 400,
        spaceBetween: 0,
        loop: false,
        freeMode: true,
      },
      tabSize: 0,
      tabList: [],
      detailData: [],
      dialogVisible: false,
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        this.tabList = newVal.resourceLibraryList
        this.tabSize = Math.ceil(this.tabList.length / 6)
        if (this.tabSize == 1) {
          this.swiperOption.loop = false
        }
        this.tabList = this.arrTrans(6, this.tabList)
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
.resource-base {
  width: 100%;
  height: 100%;
  padding-left: 0.2rem;
  padding-bottom: 0.15rem;
  position: relative;
  font-size: 0.175rem;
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
      background: url(@/assets/assetsbigscreen_images/resource-base-bg.png)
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
  .dialog-div {
    width: 3.925rem;
    height: 6.275rem;
    position: absolute;
    top: 0;
    left: 4.35rem;
    padding: 0.125rem 0.263rem 0.25rem 0.263rem;
    z-index: 999;
    background: url(@/assets/assetsbigscreen_images/two-column.png) no-repeat
      center;
    background-size: 108% 104.5%;
    .dialog-title {
      height: 0.513rem;
      margin-bottom: 0.2rem;
      background: url(@/assets/assetsbigscreen_images/two-column-title.png)
        no-repeat center left;
      background-position-x: -0.1rem;
      padding-left: 0.338rem;
      font-family: MicrosoftYaHei;
      font-size: 0.225rem;
      font-weight: normal;
      font-stretch: normal;
      line-height: 0.513rem;
      letter-spacing: 0rem;
      color: #ffffff;
    }
    .dialog-table {
      table {
        width: 100%;
        td {
          width: 50%;
          padding-left: 0.133333rem;
          font-size: 0.175rem;
          line-height: 0.463rem;
          color: #ffffff;
          text-overflow: ellipsis;
          display: inline-block;
          white-space: nowrap;
        }
      }
    }
    .dialog-table-header {
      table {
        background-color: #145c98;
        tr {
          height: 0.5rem;
          line-height: 0.463rem;
          vertical-align: middle;
        }
        td {
          font-family: MicrosoftYaHei-Bold;
        }
      }
    }
    .dialog-table-body {
      height: 4.575rem;
      overflow-y: auto;
      table {
        td {
          font-family: MicrosoftYaHei;
        }
        tr:nth-child(odd) {
          background-color: rgba(35, 41, 203, 0.18);
        }
        tr:nth-child(even) {
          background-color: rgba(35, 126, 203, 0.2);
        }
      }
    }
  }
}
</style>
