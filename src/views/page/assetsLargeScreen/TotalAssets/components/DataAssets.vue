<template>
  <div class="data-assets">
    <div class="count-div">
      <div class="title">
        <h5>数据总资产</h5>
      </div>
      <div class="content-bg"></div>
      <div class="content">
        <div class="data-content">
          <div class="item left">
            <div class="statistics">
              <div class="left">
                <span v-bind:title="totalDataProperty.dailyIncrement + '亿条'"
                  >日增量：{{ totalDataProperty.dailyIncrement }}亿条</span
                >
              </div>
              <div class="right">
                <span v-bind:title="totalDataProperty.dataTotalVolume + '亿条'"
                  >数据总量：{{ totalDataProperty.dataTotalVolume }}亿条</span
                >
              </div>
              <div class="clearfix"></div>
            </div>
            <div class="bar">
              <span v-if="totalDataProperty.ratioOfData == '0.0%'">{{
                totalDataProperty.ratioOfData
              }}</span>
              <div
                v-else
                class="ratio"
                :style="{ width: totalDataProperty.ratioOfData }"
              >
                <span>{{ totalDataProperty.ratioOfData }}</span>
              </div>
            </div>
          </div>
          <div class="item left">
            <div class="statistics" style="float: right">
              <div class="left">
                <span
                  v-bind:title="
                    totalDataProperty.totalStorageUsed +
                    totalDataProperty.totalStorageUsedUnit
                  "
                  >已用存储：{{ totalDataProperty.totalStorageUsed
                  }}{{ totalDataProperty.totalStorageUsedUnit }}</span
                >
              </div>
              <div class="right">
                <span
                  v-bind:title="
                    totalDataProperty.totalStorage +
                    totalDataProperty.totalStorageUnit
                  "
                  >总存储：{{ totalDataProperty.totalStorage
                  }}{{ totalDataProperty.totalStorageUnit }}</span
                >
              </div>
              <div class="clearfix"></div>
            </div>
            <div class="bar" style="float: right">
              <span v-if="totalDataProperty.ratioOfStorage == '0.0%'">{{
                totalDataProperty.ratioOfStorage
              }}</span>
              <div
                v-else
                class="ratio"
                :style="{ width: totalDataProperty.ratioOfStorage }"
              >
                <span>{{ totalDataProperty.ratioOfStorage }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="storage-content">
          <StorageStatus :bigScreenData="bigScreenData" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatGB } from '@/utils/index'
import StorageStatus from './StorageStatus'
export default {
  name: 'DataAssets',
  props: {
    bigScreenData: Object,
  },
  components: {
    StorageStatus,
  },
  data() {
    return {
      totalDataProperty: {
        dailyIncrement: 0,
        totalStorageUsed: 0,
        totalStorageUsedUnit: 'GB',
        dataTotalVolume: 0,
        totalStorage: 0,
        totalStorageUnit: 'GB',
        ratioOfData: '',
        ratioOfStorage: '',
      },
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.totalDataProperty) {
        this.totalDataProperty = newVal.totalDataProperty
        let res1 = formatGB(this.totalDataProperty.totalStorageUsed)
        this.totalDataProperty.totalStorageUsed = res1.number
        this.totalDataProperty.totalStorageUsedUnit = res1.unit
        this.totalDataProperty = newVal.totalDataProperty
        let res2 = formatGB(this.totalDataProperty.totalStorage)
        this.totalDataProperty.totalStorage = res2.number
        this.totalDataProperty.totalStorageUnit = res2.unit
      }
    },
  },
  mounted() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.data-assets {
  width: 10.988rem;
  height: 3.625rem;
  font-size: 0.175rem;
  position: relative;
  margin: 0 auto;
  .count-div {
    height: 3.625rem;
    background: url(~@/assets/assetsbigscreen_images/kuang-dz.png) no-repeat top
      center;
    background-size: 100% 100%;
    .title {
      height: 0.775rem;
      text-align: center;
      h5 {
        line-height: 0.563rem;
        font-family: MicrosoftYaHei;
        font-size: 0.225rem;
        font-weight: normal;
        font-stretch: normal;
        letter-spacing: 0rem;
        color: #ffffff;
        background: url(~@/assets/assetsbigscreen_images/data-assets.png)
          no-repeat center;
      }
    }
    .content-bg {
      width: 100%;
      height: 2.85rem;
      background: url(~@/assets/assetsbigscreen_images/juxing-dz.png) no-repeat
        bottom;
      background-size: 100% 100%;
      position: absolute;
      z-index: -1;
    }
    .content {
      height: 2.85rem;
      span {
        color: #ffffff;
        font-family: MicrosoftYaHei;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        display: block;
      }
      .left {
        float: left;
        text-align: left;
      }
      .right {
        text-align: right;
      }
      .item {
        width: 50%;
        height: 100%;
        .statistics {
          width: 4.5rem;
          padding: 0.125rem 0rem;
        }
        .left {
          width: 50%;
        }
        .bar {
          width: 4.5rem;
          height: 0.375rem;
          position: relative;
          border-radius: 0.188rem;
          background-image: linear-gradient(-60deg, #1686cf 0%, #35aaf6 100%),
            linear-gradient(#ec342f, #ec342f);
          .ratio {
            width: 100%;
            height: 100%;
            left: 0rem;
            top: 0rem;
            text-align: center;
            background-image: linear-gradient(-60deg, #06978f 0%, #00aea5 100%),
              linear-gradient(#ec342f, #ec342f);
            border-radius: 0.188rem;
            min-width: 0.6rem;
          }
          span {
            line-height: 0.375rem;
          }
        }
      }

      .data-content {
        height: 0.8rem;
        padding: 0rem 0.625rem;
      }
      .storage-content {
        padding: 0 0.113rem;
      }
    }
  }
}
</style>
