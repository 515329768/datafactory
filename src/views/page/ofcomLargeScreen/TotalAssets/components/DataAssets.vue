<template>
  <div class="data-assets">
    <div class="count-div">
      <div class="content">
        <div class="data-content">
          <div class="item left">
            <div class="statistics">
              <div class="left">
                <span v-bind:title="totalDataProperty.dailyIncrement + '亿条'"
                  >日增量：<span class="fc fsb">{{
                    totalDataProperty.dailyIncrement
                  }}</span
                  ><span class="fu">亿条</span></span
                >
              </div>
              <div class="right">
                <span v-bind:title="totalDataProperty.dataTotalVolume + '亿条'"
                  >总数据量：<span class="fc">{{
                    totalDataProperty.dataTotalVolume
                  }}</span
                  ><span class="fu">亿条</span></span
                >
              </div>
              <div class="clearfix"></div>
            </div>
            <div class="bar bar1">
              <span v-if="totalDataProperty.ratioOfData == '0.0%'">{{
                totalDataProperty.ratioOfData
              }}</span>
              <div
                v-else
                class="ratio ratio1"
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
                  >已用存储：<span class="fc fsy">{{
                    totalDataProperty.totalStorageUsed
                  }}</span
                  ><span class="fu">{{
                    totalDataProperty.totalStorageUsedUnit
                  }}</span></span
                >
              </div>
              <div class="right">
                <span
                  v-bind:title="
                    totalDataProperty.totalStorage +
                    totalDataProperty.totalStorageUnit
                  "
                  >总存储：<span class="fc">{{
                    totalDataProperty.totalStorage
                  }}</span
                  ><span class="fu">{{
                    totalDataProperty.totalStorageUnit
                  }}</span></span
                >
              </div>
              <div class="clearfix"></div>
            </div>
            <div class="bar bar2" style="float: right">
              <span v-if="totalDataProperty.ratioOfStorage == '0.0%'">{{
                totalDataProperty.ratioOfStorage
              }}</span>
              <div
                v-else
                class="ratio ratio2"
                :style="{ width: totalDataProperty.ratioOfStorage }"
              >
                <span>{{ totalDataProperty.ratioOfStorage }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { formatGB } from '@/utils/index'
export default {
  name: 'DataAssets',
  props: {
    bigScreenData: Object,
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
  // width: 10.988rem;
  height: 1.2rem;
  font-size: 0.175rem;
  position: relative;
  margin: 0 0.2rem;
  .count-div {
    .content {
      span {
        color: #ffffff;
        font-family: MicrosoftYaHei;
        font-size: 0.2rem;
        vertical-align: bottom;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        display: inline-block;
      }
      span.fc {
        font-size: 0.3rem;
        font-weight: normal;
      }
      span.fsb {
        font-family: MicrosoftYaHei-Bold;
        text-shadow: 0 0 0.15rem #00ffff;
      }
      span.fsy {
        font-family: MicrosoftYaHei-Bold;
        text-shadow: 0 0 0.15rem #ff9e01;
      }
      span.fu {
        font-size: 0.15rem;
        line-height: 0.3rem;
        font-weight: normal;
        color: #03a7ee;
      }
      .left {
        float: left;
        text-align: right;
      }
      .right {
        text-align: center;
        & > span {
          max-width: 50%;
        }
      }
      .item {
        width: 50%;
        height: 100%;
        .statistics {
          width: 6.2rem;
          padding: 0.125rem 0rem;
        }
        .left {
          width: 50%;
        }
        .bar {
          width: 5.8rem;
          margin: 0 auto;
          height: 0.375rem;
          position: relative;
          border-radius: 0.188rem;
          .ratio {
            width: 100%;
            height: 100%;
            left: 0rem;
            top: 0rem;
            text-align: center;
            border-radius: 0.188rem;
            min-width: 0.6rem;
          }
          span {
            line-height: 0.375rem;
            font-size: 0.25rem;
          }
        }
        .bar1 {
          box-shadow: 0 0 0.35rem #35aaf6 inset;
          -webkit-box-shadow: 0 0 0.35rem #35aaf6 inset;
          .ratio1 {
            box-shadow: 0 0 0.35rem #00ffff inset;
            -webkit-box-shadow: 0 0 0.35rem #00ffff inset;
          }
        }
        .bar2 {
          box-shadow: 0 0 0.35rem #3e5fb7 inset;
          -webkit-box-shadow: 0 0 0.35rem #3e5fb7 inset;
          .ratio2 {
            box-shadow: 0 0 0.35rem #f5b54b inset;
            -webkit-box-shadow: 0 0 0.35rem #f5b54b inset;
          }
        }
      }

      .data-content {
        height: 0.8rem;
        // padding: 0rem 0.625rem;
      }
      .storage-content {
        padding: 0 0.113rem;
      }
    }
  }
}
</style>
