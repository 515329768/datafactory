<template>
  <div class="storage-div">
    <div class="bg-div"></div>

    <div class="circle first-circle"></div>
    <div class="cylinder first-cylinder">
      <div class="cylinder-bg" :storage-type="realTimeLibrary.name">
        <div
          class="cylinder-inner"
          :style="{ height: realTimeLibrary.usageRateStr }"
        >
          <p
            :class="pClass(realTimeLibrary.usageRate)"
            :style="{
              height: pHeight(realTimeLibrary.usageRate) + 'rem',
              lineHeight: pHeight(realTimeLibrary.usageRate) + 'rem',
            }"
          >
            {{ realTimeLibrary.usageRateStr }}
          </p>
        </div>
      </div>
    </div>
    <div class="content first-content">
      <p>
        <b class="fl ff">表数量：</b
        ><span class="fc" v-bind:title="realTimeLibrary.tableSum + '个'"
          >{{ realTimeLibrary.tableSum }}<span class="ff"> 个</span></span
        >
      </p>
      <p>
        <b class="fl ff">数据量：</b
        ><span class="fc" v-bind:title="realTimeLibrary.tableCount + '亿条'"
          >{{ realTimeLibrary.tableCount }}<span class="ff"> 亿条</span></span
        >
      </p>
      <p>
        <b class="fl ff">已用存储：</b
        ><span
          class="fc"
          v-bind:title="
            realTimeLibrary.usedCapacity + realTimeLibrary.usedCapacityUnit
          "
          >{{ realTimeLibrary.usedCapacity
          }}<span class="ff">
            {{ realTimeLibrary.usedCapacityUnit }}</span
          ></span
        >
      </p>
      <p>
        <b class="fl ff">总存储量：</b
        ><span
          class="fc"
          v-bind:title="
            realTimeLibrary.bareCapacity + realTimeLibrary.bareCapacityUnit
          "
          >{{ realTimeLibrary.bareCapacity
          }}<span class="ff">
            {{ realTimeLibrary.bareCapacityUnit }}</span
          ></span
        >
      </p>
    </div>
    <div class="circle third-circle"></div>
    <div class="cylinder third-cylinder">
      <div class="cylinder-bg" :storage-type="offlineLibrary.name">
        <div
          class="cylinder-inner"
          :style="{ height: offlineLibrary.usageRateStr }"
        >
          <p
            :class="pClass(offlineLibrary.usageRate)"
            :style="{
              height: pHeight(offlineLibrary.usageRate) + 'rem',
              lineHeight: pHeight(offlineLibrary.usageRate) + 'rem',
            }"
          >
            {{ offlineLibrary.usageRateStr }}
          </p>
        </div>
      </div>
    </div>
    <div class="content third-content">
      <p>
        <b class="fl ff">表数量：</b
        ><span class="fc" v-bind:title="offlineLibrary.tableSum + '个'"
          >{{ offlineLibrary.tableSum }}<span class="ff"> 个</span></span
        >
      </p>
      <p>
        <b class="fl ff">数据量：</b
        ><span class="fc" v-bind:title="offlineLibrary.tableCount + '亿条'"
          >{{ offlineLibrary.tableCount }}<span class="ff"> 亿条</span></span
        >
      </p>
      <p>
        <b class="fl ff">已用存储：</b
        ><span
          class="fc"
          v-bind:title="
            offlineLibrary.usedCapacity + offlineLibrary.usedCapacityUnit
          "
          >{{ offlineLibrary.usedCapacity
          }}<span class="ff"> {{ offlineLibrary.usedCapacityUnit }}</span></span
        >
      </p>
      <p>
        <b class="fl ff">总存储量：</b
        ><span
          class="fc"
          v-bind:title="
            offlineLibrary.bareCapacity + offlineLibrary.bareCapacityUnit
          "
          >{{ offlineLibrary.bareCapacity
          }}<span class="ff"> {{ offlineLibrary.bareCapacityUnit }}</span></span
        >
      </p>
    </div>

    <!--        <div class="circle first-circle"></div>-->
    <!--        <div class="cylinder first-cylinder">-->
    <!--            <div class="cylinder-bg" :storage-type="realTimeLibrary.name">-->
    <!--                <div class="cylinder-inner" :style="{'height': realTimeLibrary.usageRateStr}">-->
    <!--                    <p :class="pClass(realTimeLibrary.usageRate)" :style="{height: pHeight(realTimeLibrary.usageRate) + 'rem',lineHeight: pHeight(realTimeLibrary.usageRate) + 'rem'}">{{realTimeLibrary.usageRateStr}}</p>-->
    <!--                </div>-->
    <!--            </div>-->
    <!--        </div>-->
    <!--        <div class="content first-content">-->
    <!--            <p><b class="fl ff">表数量：</b><span class="fc" v-bind:title="realTimeLibrary.tableSum + '个'">{{ realTimeLibrary.tableSum }}<span class="ff"> 个</span></span></p>-->
    <!--            <p><b class="fl ff">数据量：</b><span class="fc" v-bind:title="realTimeLibrary.tableCount + '亿条'">{{ realTimeLibrary.tableCount }}<span class="ff"> 亿条</span></span></p>-->
    <!--            <p><b class="fl ff">已用存储：</b><span class="fc" v-bind:title="realTimeLibrary.usedCapacity + realTimeLibrary.usedCapacityUnit">{{ realTimeLibrary.usedCapacity }}<span class="ff"> {{realTimeLibrary.usedCapacityUnit}}</span></span></p>-->
    <!--            <p><b class="fl ff">总存储量：</b><span class="fc" v-bind:title="realTimeLibrary.bareCapacity + realTimeLibrary.bareCapacityUnit">{{ realTimeLibrary.bareCapacity }}<span class="ff"> {{realTimeLibrary.bareCapacityUnit}}</span></span></p>-->
    <!--        </div>-->

    <!--        <div class="circle second-circle"></div>-->
    <!--        <div class="cylinder second-cylinder">-->
    <!--            <div class="cylinder-bg" :storage-type="offlineLibrary.name">-->
    <!--                <div class="cylinder-inner" :style="{'height': offlineLibrary.usageRateStr}">-->
    <!--                    <p :class="pClass(offlineLibrary.usageRate)" :style="{height: pHeight(offlineLibrary.usageRate) + 'rem',lineHeight: pHeight(offlineLibrary.usageRate) + 'rem'}">{{offlineLibrary.usageRateStr}}</p>-->
    <!--                </div>-->
    <!--            </div>-->
    <!--        </div>-->
    <!--        <div class="content second-content">-->
    <!--            <p><b class="fl ff">表数量：</b><span class="fc" v-bind:title="offlineLibrary.tableSum + '个'">{{ offlineLibrary.tableSum }}<span class="ff"> 个</span></span></p>-->
    <!--            <p><b class="fl ff">数据量：</b><span class="fc" v-bind:title="offlineLibrary.tableCount + '亿条'">{{ offlineLibrary.tableCount }}<span class="ff"> 亿条</span></span></p>-->
    <!--            <p><b class="fl ff">已用存储：</b><span class="fc" v-bind:title="offlineLibrary.usedCapacity + offlineLibrary.usedCapacityUnit">{{ offlineLibrary.usedCapacity }}<span class="ff"> {{offlineLibrary.usedCapacityUnit}}</span></span></p>-->
    <!--            <p><b class="fl ff">总存储量：</b><span class="fc" v-bind:title="offlineLibrary.bareCapacity + offlineLibrary.bareCapacityUnit">{{ offlineLibrary.bareCapacity }}<span class="ff"> {{offlineLibrary.bareCapacityUnit}}</span></span></p>-->
    <!--        </div>-->

    <!--        <div v-if="unstructuredShow">-->
    <!--            <div class="circle third-circle"></div>-->
    <!--            <div class="cylinder third-cylinder">-->
    <!--                <div class="cylinder-bg" :storage-type="unstructuredLibrary.name">-->
    <!--                    <div class="cylinder-inner" :style="{'height': unstructuredLibrary.usageRateStr}">-->
    <!--                        <p :class="pClass(unstructuredLibrary.usageRate)" :style="{height: pHeight(unstructuredLibrary.usageRate) + 'rem',lineHeight: pHeight(unstructuredLibrary.usageRate) + 'rem'}">{{unstructuredLibrary.usageRateStr}}</p>-->
    <!--                    </div>-->
    <!--                </div>-->
    <!--            </div>-->
    <!--            <div class="content third-content" v-if="version == 'tgj'">-->
    <!--                <p><b class="fl ff">表数量：</b><span class="fc" v-bind:title="unstructuredLibrary.tableSum + '个'">{{ unstructuredLibrary.tableSum }}<span class="ff"> 个</span></span></p>-->
    <!--                <p><b class="fl ff">数据量：</b><span class="fc" v-bind:title="unstructuredLibrary.tableCount + '亿条'">{{ unstructuredLibrary.tableCount }}<span class="ff"> 亿条</span></span></p>-->
    <!--                <p><b class="fl ff">总存储量：</b><span class="fc" v-bind:title="unstructuredLibrary.bareCapacity + unstructuredLibrary.bareCapacityUnit">{{ unstructuredLibrary.bareCapacity }}<span class="ff"> {{unstructuredLibrary.bareCapacityUnit}}</span></span></p>-->
    <!--            </div>-->
    <!--            <div class="content third-content" v-else>-->
    <!--                <p><b class="fl ff">文件数：</b><span class="fc" v-bind:title="unstructuredLibrary.tableCount + '亿个'">{{ unstructuredLibrary.tableCount }}<span class="ff"> 亿个</span></span></p>-->
    <!--                <p><b class="fl ff">已用存储：</b><span class="fc" v-bind:title="unstructuredLibrary.usedCapacity + unstructuredLibrary.usedCapacityUnit">{{ unstructuredLibrary.usedCapacity }}<span class="ff"> {{unstructuredLibrary.usedCapacityUnit}}</span></span></p>-->
    <!--                <p><b class="fl ff">总存储量：</b><span class="fc" v-bind:title="unstructuredLibrary.bareCapacity + unstructuredLibrary.bareCapacityUnit">{{ unstructuredLibrary.bareCapacity }}<span class="ff"> {{unstructuredLibrary.bareCapacityUnit}}</span></span></p>-->
    <!--            </div>-->
    <!--        </div>-->
  </div>
</template>

<script>
import { NumberAdd, NumberMul, formatGB } from '@/utils/index'
export default {
  name: 'StorageStatus',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      unstructuredShow: false,
      realTimeLibrary: {
        name: '',
        bareCapacity: '0',
        bareCapacityUnit: 'GB',
        tableCount: '0',
        usageRate: 0,
        usageRateStr: '0%',
        usedCapacity: '0',
        usedCapacityUnit: 'GB',
        tableSum: '0',
      },
      offlineLibrary: {
        name: '',
        bareCapacity: '0',
        bareCapacityUnit: 'GB',
        tableCount: '0',
        usageRate: 0,
        usageRateStr: '0%',
        usedCapacity: '0',
        usedCapacityUnit: 'GB',
        tableSum: '0',
      },
      unstructuredLibrary: {
        name: '',
        bareCapacity: '0',
        bareCapacityUnit: 'GB',
        tableCount: '0',
        usageRate: 0,
        usageRateStr: '0%',
        usedCapacity: '0',
        usedCapacityUnit: 'GB',
        tableSum: '0',
      },
      version: window.assetsLargeSreenVersion,
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      // 接口数据
      if (null != newVal && null != newVal.totalDataProperty) {
        this.unstructuredShow = newVal.totalDataProperty.unstructuredShow
        if (newVal.totalDataProperty.realTimeLibrary) {
          this.realTimeLibrary = newVal.totalDataProperty.realTimeLibrary
          this.realTimeLibrary.usageRateStr =
            NumberMul(this.realTimeLibrary.usageRate, 100) + '%'
          let res1 = formatGB(this.realTimeLibrary.bareCapacity)
          this.realTimeLibrary.bareCapacity = res1.number
          this.realTimeLibrary.bareCapacityUnit = res1.unit
          let res2 = formatGB(this.realTimeLibrary.usedCapacity)
          this.realTimeLibrary.usedCapacity = res2.number
          this.realTimeLibrary.usedCapacityUnit = res2.unit
        }
        if (newVal.totalDataProperty.offlineLibrary) {
          this.offlineLibrary = newVal.totalDataProperty.offlineLibrary
          this.offlineLibrary.usageRateStr =
            NumberMul(this.offlineLibrary.usageRate, 100) + '%'
          let res1 = formatGB(this.offlineLibrary.bareCapacity)
          this.offlineLibrary.bareCapacity = res1.number
          this.offlineLibrary.bareCapacityUnit = res1.unit
          let res2 = formatGB(this.offlineLibrary.usedCapacity)
          this.offlineLibrary.usedCapacity = res2.number
          this.offlineLibrary.usedCapacityUnit = res2.unit
        }
        if (newVal.totalDataProperty.unstructuredLibrary) {
          this.unstructuredLibrary =
            newVal.totalDataProperty.unstructuredLibrary
          this.unstructuredLibrary.usageRateStr =
            NumberMul(this.unstructuredLibrary.usageRate, 100) + '%'
          let res1 = formatGB(this.unstructuredLibrary.bareCapacity)
          this.unstructuredLibrary.bareCapacity = res1.number
          this.unstructuredLibrary.bareCapacityUnit = res1.unit
          let res2 = formatGB(this.unstructuredLibrary.usedCapacity)
          this.unstructuredLibrary.usedCapacity = res2.number
          this.unstructuredLibrary.usedCapacityUnit = res2.unit
        }
      }
    },
  },
  created() {},
  computed: {
    pHeight() {
      return function (percent) {
        let pHeight = NumberAdd(NumberMul(2.125, percent), 0.275)
        return pHeight < 0.6 ? 0.6 : pHeight
      }
    },
  },
  methods: {
    pClass(percent) {
      let pHeight = NumberAdd(NumberMul(2.125, percent), 0.275)
      return pHeight < 0.6 ? 'pClass' : ''
    },
  },
}
</script>

<style lang="scss" scoped>
.storage-div {
  height: 6.3rem;
  position: relative;
  .bg-div {
    width: 95%;
    height: 100%;
    background: url(~@/assets/assetsbigscreen_images/storage-bg.png) no-repeat
      bottom;
    background-size: 100% 160%;
    opacity: 0.5;
    position: absolute;
    bottom: -0.88rem;
    left: 0.38rem;
  }
  .circle {
    width: 2.85rem;
    height: 1.175rem;
    background: url(~@/assets/assetsbigscreen_images/storage-bottom.png)
      no-repeat center;
    background-size: 100% 100%;
    position: absolute;
  }
  .first-circle {
    left: 1.925rem;
    bottom: 0.725rem;
  }
  .second-circle {
    left: 4.25rem;
    bottom: 3rem;
  }
  .third-circle {
    left: 6.6rem;
    bottom: 1.25rem;
  }

  .cylinder {
    position: absolute;
    z-index: 1;
  }
  .first-cylinder {
    bottom: 1.5rem;
    left: 2.738rem;
  }
  .second-cylinder {
    bottom: 3.75rem;
    left: 5.1rem;
  }
  .third-cylinder {
    bottom: 2rem;
    left: 7.45rem;
  }
  .cylinder-bg {
    position: relative;
    width: 1.213rem;
    height: 2.025rem;
    background-color: rgba(2, 120, 254, 0.4);
    font-size: 0.3rem;
    color: #fff;
  }
  .cylinder-bg:before {
    position: absolute;
    content: attr(storage-type);
    display: block;
    height: 0.55rem;
    width: 100%;
    border-radius: 50%;
    top: -0.3rem;
    z-index: 1;
    line-height: 0.55rem;
    text-align: center;
    background-image: linear-gradient(180deg, #0060ff 0%, #0486ff 150%);
  }
  .cylinder-inner {
    position: absolute;
    bottom: 0;
    width: 100%;
    height: 50%;
    font-family: LetsgoDigitalRegular;
    font-size: 0.45rem;
    color: rgba(255, 255, 255, 0.9);
    text-shadow: 0 0 0.225rem #00ffff;
    background-image: linear-gradient(180deg, #125ffd 0%, #0291ff 150%);
    text-align: center;
    p {
      margin: 0;
    }
  }
  .cylinder-inner::before {
    position: absolute;
    content: '';
    display: block;
    height: 0.288rem;
    width: 100%;
    background-color: #0291ff;
    border-radius: 50%;
    top: -0.15rem;
  }
  .cylinder-inner:after {
    position: absolute;
    content: '';
    display: block;
    height: 0.55rem;
    width: 100%;
    border-radius: 50%;
    background-image: linear-gradient(180deg, #077df8 0%, #0291ff 150%);
    bottom: -0.3rem;
    transform: rotateX(30deg);
    z-index: -1;
  }

  .pClass {
    position: relative;
    bottom: 0.3rem;
  }

  .content {
    width: 2.52rem;
    height: 1.25rem;
    padding: 0.105rem 0rem;
    background: url(~@/assets/assetsbigscreen_images/storage-content.png)
      no-repeat center center;
    background-size: 100% 100%;
    position: absolute;
    text-align: center;
    p {
      width: 90%;
      font-size: 0.175rem;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      margin: 0 auto;
      color: #fff;
    }
    .fl {
      width: 47%;
      text-align: right;
      display: inline-block;
      font-size: 0.175rem;
      font-weight: normal;
    }
    .ff {
      color: #03a7ee;
      font-size: 0.2rem;
      line-height: 0.25rem;
    }
    .fc {
      font-size: 0.2rem;
      color: #fff;
      width: 53%;
      text-align: left;
      display: inline-block;
    }
  }
  .first-content {
    bottom: 2.3rem;
    left: 0.08rem;
  }
  .second-content {
    bottom: 4.67rem;
    left: 2.48rem;
  }
  .third-content {
    padding: 0.225rem 0rem;
    bottom: 2.9rem;
    left: 8.8rem;
  }
}
</style>
