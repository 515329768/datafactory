<template>
  <div class="detail-box">
    <div class="blood-box">
      <img src="@/assets/bigscreen_images/blood1.png" alt />
      <div class="content">
        <div class="text1">{{ source }}</div>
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
  name: 'ServicesBlood',
  props: {
    intervalTime: {
      type: null
    }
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
    }
  },
  methods: {
    getAllBloodCount() {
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
    },
    myIntervalFun() {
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
.detail-box {
  width: 6.886667rem;
  height: 2.8rem;
  position: relative;
  .blood-box {
    background-image: url(@/assets/bigscreen_images/blood2.gif);
    width: 6.428333rem;
    background-size: 100% 100%;
    height: 2.893333rem;
    position: relative;
    img {
      width: 100%;
      height: 100%;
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
        &.text1 {
          top: 0.3425rem;
          left: 0.4rem;
          color: #7fbfff;
        }
        &.text2 {
          bottom: 0.1rem;
          left: 1rem;
        }
        &.text3 {
          bottom: 0.1rem;
          left: 2.8rem;
        }
        &.text4 {
          bottom: 0.1rem;
          left: 4.5rem;
        }
        &.text5 {
          bottom: 0.1rem;
          left: 5.95rem;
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
