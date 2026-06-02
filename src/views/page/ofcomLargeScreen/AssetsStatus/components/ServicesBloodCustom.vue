<template>
  <div class="detail-box">
    <div class="blood-box">
      <img src="~@/assets/assetsbigscreen_images/blood-new.png" alt />
      <div class="content">
        <div class="text2">{{ dataResult.accessCount }}</div>
        <div class="text3">{{ dataResult.standardCount }}</div>
        <div class="text4">{{ dataResult.dataProcessCount }}</div>
        <div class="text5">{{ dataResult.applicationCount }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { getAllBloodCount } from '@/api/dataBigscreen'
export default {
  name: 'ServicesBloodCustom',
  props: {
    intervalTimeMin: Number,
    bigScreenData: Object,
  },
  data() {
    return {
      dataResult: {
        accessCount: 281,
        standardCount: 22,
        dataProcessCount: 272,
        applicationCount: 82,
      },
      source: 3935,
      myInterval: null,
      myIntervalTime: null,
      mockFlag: window.assetsLargeSreenMock,
      version: window.assetsLargeSreenVersion,
    }
  },
  methods: {
    getAllBloodCount() {
      if (this.mockFlag || this.version == 'gxzd' || this.version == 'tgj') {
        return
      } else {
        return new Promise((resolve, reject) => {
          getAllBloodCount()
            .then((response) => {
              this.dataResult = response
              this.source =
                this.dataResult.accessCount +
                this.dataResult.standardCount +
                this.dataResult.dataProcessCount +
                this.dataResult.applicationCount
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    myIntervalFun() {
      if (this.mockFlag || this.version == 'gxzd' || this.version == 'tgj') {
        return
      }
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getAllBloodCount()
        }, 1)
      }, this.myIntervalTime)
    },
  },
  created() {
    if (window.largeSreenSwitch) {
      this.getAllBloodCount()
    }
  },
  mounted() {},
  beforeDestroy() {
    clearInterval(this.myInterval)
  },
  watch: {
    intervalTimeMin(newVal, oldVal) {
      if (newVal !== '') {
        this.myIntervalTime = newVal * 1000 * 60
        this.myIntervalFun()
      }
    },
    bigScreenData(newVal, oldVal) {
      if (newVal != null) {
        if (null != newVal.dataMapAssets) {
          this.dataResult = newVal.dataMapAssets
          this.source =
            this.dataResult.accessCount +
            this.dataResult.standardCount +
            this.dataResult.dataProcessCount +
            this.dataResult.applicationCount
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.detail-box {
  position: relative;
  width: 6rem;
  height: 3.35rem;
  .blood-box {
    background-size: 100% 100%;
    position: relative;
    width: 100%;
    height: 100%;
    img {
      width: 6rem;
      height: 3.35rem;
      margin-top: -0.2rem;
    }
    .content {
      width: 100%;
      height: 100%;
      position: absolute;
      z-index: 8;
      top: 0;
      div {
        font-size: 0.266667rem;
        font-family: 'My-Font-DINPro';
        color: #c7cedf;
        position: absolute;
        -ms-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -moz-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -webkit-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -o-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        -webkit-animation: myFontShank 5s 3s ease-in-out infinite alternate;
        animation: myFontShank 5s 3s ease-in-out infinite alternate;
        &.text2 {
          bottom: 0.3rem;
          left: 0.9rem;
        }
        &.text3 {
          bottom: 0.3rem;
          left: 2.4rem;
        }
        &.text4 {
          bottom: 0.3rem;
          left: 4rem;
        }
        &.text5 {
          bottom: 0.3rem;
          left: 5.5rem;
        }
      }
    }
  }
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
