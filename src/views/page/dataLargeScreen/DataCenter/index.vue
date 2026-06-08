<template>
  <div class="content-box">
    <div class="content">
      <div class="text1 one">Kafka</div>
      <div class="text2 one">FTP文件</div>
      <div class="text3 one">关系数据库</div>
      <div class="text4 one">分布式数据库</div>
      <div class="text5 two">数据处理系统</div>
      <div class="text6 two">数据接入系统</div>
      <div class="text7 two">分布式文件系统</div>
      <div class="text8 two">数据共享</div>
      <div class="text11 two" v-if="areaFormType == '地市'">省数据中心</div>
      <div class="text11 two" v-else-if="areaFormType == '省厅'">
        地市分中心
      </div>
      <div class="three-box">
        <div class="three">
          <div>
            接入种类:
            <b>
              <countTo
                :startVal="startVal"
                :endVal="inceptInfo.typeCount"
                :duration="5000"
                separator
              ></countTo>
            </b>
          </div>
          <div>
            日接入量:
            <b>
              <countTo
                :startVal="startVal"
                :endVal="inceptInfo.dataCount"
                :duration="5000"
                separator
                suffix="亿条"
              ></countTo>
            </b>
          </div>
        </div>
      </div>
      <div class="four-box">
        <div
          class="store-con"
          v-for="(item, i) in 3"
          :key="i"
          :class="'four' + i"
        >
          <div class="four" v-if="stangeDataList.length > 0">
            <span>
              总存储:
              <b v-if="stangeDataList[i]"
                >{{ stangeDataList[i].bareCapacity }}TB</b
              >
            </span>
            <span>
              已用存储:
              <b v-if="stangeDataList[i]"
                >{{ stangeDataList[i].usedCapacity }}TB</b
              >
            </span>
          </div>
          <div
            class="text-name"
            v-if="stangeDataList.length > 0 && stangeDataList[i]"
          >
            {{ stangeDataList[i].name }}
          </div>
        </div>
      </div>
      <!-- <div class="hw-four" v-else-if="platFormType == '华为'" >
          <div class="store-con" v-for="(item,i) in 2" :key="i" :class="'four' + i">
            <div class="four" v-if="stangeDataList.length > 0" >
              <span>
                总存储:
                <b>{{stangeDataList[i].bareCapacity }}TB</b>
              </span>
              <span>
                已用存储:
                <b>{{stangeDataList[i].usedCapacity }}TB</b>
              </span>
            </div>
          </div>
          <div
            class="text-name"
            v-for="(text,j) in 3"
            :key="'text'+j"
            :class="'text-name' + j"
          >{{stangeDataList[j].name}}</div>
        </div> -->
      <div class="five" v-if="areaFormType == '地市'">
        <div>
          总队下发接入种类:
          <b>
            <countTo
              :startVal="startVal"
              :endVal="distributeInfo.typeCount"
              :duration="5000"
              separator
            ></countTo>
          </b>
        </div>
        <div>
          总队下发数据量:
          <b>
            <countTo
              :startVal="startVal"
              :endVal="distributeInfo.dataCount"
              :duration="5000"
              separator
              suffix="亿条"
            ></countTo>
          </b>
        </div>
      </div>
      <div class="five" v-else-if="areaFormType == '省厅'">
        <div>
          下发接入种类:
          <b>
            <countTo
              :startVal="startVal"
              :endVal="distributeInfo.typeCount"
              :duration="5000"
              separator
            ></countTo>
          </b>
        </div>
        <div>
          下发数据量:
          <b>
            <countTo
              :startVal="startVal"
              :endVal="distributeInfo.dataCount"
              :duration="5000"
              separator
              suffix="亿条"
            ></countTo>
          </b>
        </div>
      </div>
    </div>

    <video
      class="center-pic"
      src="@/assets/bigscreen_images/shi-center.mp4"
      autoplay
      loop="loop"
      muted="muted"
      v-if="areaFormType == '地市'"
    ></video>
    <video
      class="center-pic"
      src="@/assets/bigscreen_images/sheng-center.mp4"
      autoplay
      loop="loop"
      muted="muted"
      v-else-if="areaFormType == '省厅'"
    ></video>
  </div>
</template>

<script>
import { ElMessage as Message } from 'element-plus'
import countTo from 'vue-count-to'
import { getDataCenterStatistics } from '@/api/dataBigscreen'
export default {
  name: 'DataCenter',
  props: {
    intervalTime: {
      type: [Number, String],
      default: '',
    },
  },
  components: {
    countTo,
  },
  data() {
    return {
      listData: {},
      distributeInfo: {
        typeCount: 2374,
        dataCount: 27274,
      },
      inceptInfo: {
        typeCount: 332,
        dataCount: 28835,
      },
      stangeDataList: [],
      hwStangeName: [
        {
          name: 'ES',
        },
        {
          name: 'hive',
        },
        {
          name: 'hbase',
        },
      ],
      platFormType: window.platFormType,
      areaFormType: window.areaFormType,
      startVal: 0,
      myInterval: null,
      myIntervalTime: null,
    }
  },
  methods: {
    getDataCenterStatistics() {
      let param = {
        platFormType: this.platFormType,
      }
      getDataCenterStatistics(param)
        .then((response) => {
          this.listData = response.data
          this.distributeInfo = this.listData.distributeInfo
          this.inceptInfo = this.listData.inceptInfo
          this.stangeDataList = this.listData.storeInfo
        })
        .catch(() => {})
    },
    myIntervalFun() {
      this.myInterval = window.setInterval(() => {
        setTimeout(() => {
          this.getDataCenterStatistics()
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
      this.getDataCenterStatistics()
    }
  },
  mounted() {},
  beforeUnmount() {
    clearInterval(this.myInterval)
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
.content-box {
  width: 100%;
  position: relative;
  height: 10.333333rem;
  overflow: hidden;
  .center-pic {
    width: 100%;
    height: auto;
    position: absolute;
    top: 0;
  }
  .content {
    width: 11.5rem;
    height: 9.666667rem;
    margin: 0 auto;
    position: absolute;
    z-index: 999;
    left: 0;
    right: 0;
    .one {
      color: #4874c7;
      position: absolute;
      font-size: 0.22rem;
      -webkit-transform: rotateZ(-36deg) rotateX(-54deg) rotateY(-6.5deg);
      transform: rotateZ(-36deg) rotateX(-54deg) rotateY(-6.5deg);
      &.text1 {
        left: 1.3333rem;
        top: 4.593333rem;
      }
      &.text2 {
        left: 2.333rem;
        top: 3.853333rem;
      }
      &.text3 {
        left: 3.533rem;
        top: 3.05rem;
      }
      &.text4 {
        left: 4.733rem;
        top: 2.25rem;
      }
    }
    .two {
      color: #1fd0d7;
      position: absolute;
      font-size: 0.2rem;
      -webkit-transform: rotateZ(-36deg) rotateX(-52deg) rotateY(-6.5deg);
      transform: rotateZ(-36deg) rotateX(-52deg) rotateY(-6.5deg);
      &.text5 {
        left: 3.53rem;
        top: 6rem;
      }
      &.text6 {
        color: #f2b31c;
        left: 5.9rem;
        top: 3.9rem;
      }
      &.text7 {
        left: 7.76rem;
        top: 3.6rem;
      }
      &.text8 {
        left: 4.76rem;
        top: 8.8rem;
      }
      &.text11 {
        color: #2a71d9;
        left: 9.4rem;
        top: 8.6rem;
        font-size: 0.233333rem;
      }
    }
    .three {
      width: 2.2625rem;
      height: 0.6625rem;
      padding: 0.05rem 0 0 0;
      color: #c7cedf;
      position: absolute;
      font-size: 0.2rem;
      background: url(@/assets/bigscreen_images/center-bg.png) no-repeat;
      background-size: 100%;
      left: 1.33rem;
      top: 5.65rem;
      div {
        display: block;
        transform: scale(0.88);
        text-overflow: ellipsis;
        white-space: nowrap;
        b {
          font-weight: normal;
          color: #1788f1;
          display: inline-block;
          font-size: 0.22rem;
        }
      }
    }
    .four-box {
      .store-con {
        position: absolute;
        &.four0 {
          left: 7.38rem;
          top: 4.15rem;
          .text-name {
            top: 0.5rem;
            left: 2.4rem;
          }
        }
        &.four1 {
          left: 5.4rem;
          top: 5.1rem;
          .text-name {
            top: 0.75rem;
            left: 2.6rem;
          }
        }
        &.four2 {
          left: 3.9rem;
          top: 6.4rem;
          .text-name {
            top: 0.42rem;
            left: 2rem;
          }
        }
        .four {
          width: 2.16rem;
          height: 0.6625rem;
          padding: 0.1rem 0rem;
          color: #c7cedf;
          font-size: 0.2rem;
          background: url(@/assets/bigscreen_images/center-bg2.png) no-repeat;
          background-size: 100%;
          span {
            display: block;
            text-overflow: ellipsis;
            white-space: nowrap;
            transform: scale(0.88);
            padding-bottom: 0.033333rem;
            b {
              color: #1fd0d7;
              font-weight: normal;
            }
          }
        }
        .text-name {
          color: #4874c7;
          position: absolute;
          font-size: 0.24rem;
          -webkit-transform: rotateZ(-35deg) rotateX(-48deg) rotateY(-5.5deg);
          transform: rotateZ(-35deg) rotateX(-48deg) rotateY(-5.5deg);
        }
      }
    }

    .hw-four {
      .store-con {
        position: absolute;
        &.four0 {
          left: 6rem;
          top: 3.9rem;
        }
        &.four1 {
          left: 3.9rem;
          top: 6.4rem;
        }
        .four {
          width: 1.8875rem;
          height: 0.6625rem;
          padding: 0.05rem 0.05rem;
          color: #c7cedf;
          font-size: 0.2rem;
          background: url(@/assets/bigscreen_images/center-bg2.png) no-repeat;
          background-size: 100%;
          span {
            display: block;
            text-overflow: ellipsis;
            white-space: nowrap;
            transform: scale(0.88);
            padding-bottom: 0.033333rem;
            b {
              color: #1fd0d7;
              font-weight: normal;
            }
          }
        }
      }
      .text-name {
        color: #4874c7;
        position: absolute;
        font-size: 0.24rem;
        -webkit-transform: rotateZ(-35deg) rotateX(-48deg) rotateY(-5.5deg);
        transform: rotateZ(-35deg) rotateX(-48deg) rotateY(-5.5deg);
        &.text-name0 {
          left: 6.4rem;
          top: 7rem;
        }
        &.text-name1 {
          left: 8rem;
          top: 5.9rem;
        }
        &.text-name2 {
          left: 9.7rem;
          top: 4.8rem;
        }
      }
    }

    .five {
      width: 2.705833rem;
      height: 0.750833rem;
      padding: 0.08rem 0 0 0;
      color: #c7cedf;
      position: absolute;
      font-size: 0.2rem;
      background: url(@/assets/bigscreen_images/center-bg1.png) no-repeat;
      background-size: 100%;
      top: 8.28rem;
      left: 6.78rem;
      div {
        padding-bottom: 0.05rem;
        display: block;
        transform: scale(0.89);
        text-overflow: ellipsis;
        white-space: nowrap;
        b {
          display: inline-block;
          font-weight: normal;
          color: #1788f1;
        }
      }
    }
  }
}
</style>
