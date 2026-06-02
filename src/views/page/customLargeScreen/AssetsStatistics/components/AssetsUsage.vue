<template>
  <div class="assets-usage">
    <div class="content table-usage">
      <div class="title-row">
        <h6 class="title">数据使用热度top5</h6>
      </div>
      <div class="hot-table">
        <table border="0" cellpadding="0" cellspacing="0" class="table-body">
          <tbody>
            <tr v-for="(item, index) in tableUseHeatData" :key="index">
              <td style="width: 1.1rem">
                <span v-bind:title="item.showName">{{ item.showName }}</span>
              </td>
              <td :class="barClass(index)">
                <div class="bar"></div>
              </td>
              <td :class="numClass(index)">
                <span v-bind:title="item.useHeatCount">{{
                  item.useHeatCount
                }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="content application-usage">
      <div class="title-row">
        <h6 class="title">应用使用热度top5</h6>
      </div>
      <div class="hot-table">
        <table border="0" cellpadding="0" cellspacing="0" class="table-body">
          <tbody>
            <tr v-for="(item, index) in applicationUseHeatData" :key="index">
              <td style="width: 35%">
                <span v-bind:title="item.showName">{{ item.showName }}</span>
              </td>
              <td style="width: 65%">
                <img
                  v-for="i of 5"
                  v-if="i <= 5 - index"
                  :class="
                    index == 0 ? 'hotOne' : index == 1 ? 'hotTwo' : 'hotThree'
                  "
                  class="hotPic"
                  src=""
                  alt=""
                />
                <span v-bind:title="item.useHeatCount">{{
                  item.useHeatCount
                }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="clearfix"></div>
  </div>
</template>

<script>
export default {
  name: 'AssetsUsage',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      width: '',
      tableUseHeatData: [],
      applicationUseHeatData: [],
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.propertyUsage) {
        this.tableUseHeatData = newVal.propertyUsage.tableUseHeatList
        this.applicationUseHeatData =
          newVal.propertyUsage.applicationUseHeatList
      }
    },
  },
  mounted() {},
  methods: {
    barClass(index) {
      index = index % 5
      return 'bar' + index
    },
    numClass(index) {
      index = index % 5
      return 'num' + index
    },
  },
}
</script>

<style lang="scss" scoped>
.assets-usage {
  width: 100%;
  height: 2.5rem;
  padding-left: 0.34rem;
  padding-bottom: 0.113rem;
  font-size: 0.175rem;
  .content {
    width: 50%;
    height: 100%;
    float: left;
    &.table-usage {
    }
    &.application-usage {
      padding-left: 0.163rem;
      border-left: 0.013rem solid #023064;
    }
    .title-row {
      padding-left: 0.125rem;
      background: url(~@/assets/assetsbigscreen_images/split.png) no-repeat
        center left;
      .title {
        font-family: MicrosoftYaHei;
        line-height: 0.4rem;
        color: #ffffff;
        margin: 0;
      }
    }
    table {
      width: 100%;
      font-size: 0.15rem;
      tr {
        height: 0.4rem;
        line-height: 0.4rem;
        vertical-align: middle;
      }
      td {
        padding: 0 0.05rem;
        text-overflow: ellipsis;
        display: inline-block;
        vertical-align: middle;
        font-family: MicrosoftYaHei;
        color: #ffffff;
        overflow: hidden;
        white-space: nowrap;
      }
      .bar {
        width: 100%;
        height: 0.15rem;
        background-image: linear-gradient(-60deg, #46e9f7 0%, #011753 100%);
        background-blend-mode: normal, normal;
      }
      .bar0 {
        width: 1.175rem;
      }
      .bar1 {
        width: 0.94rem;
      }
      .bar2 {
        width: 0.705rem;
      }
      .bar3 {
        width: 0.47rem;
      }
      .bar4 {
        width: 0.235rem;
      }
      .num0 {
        width: 0.452rem;
      }
      .num1 {
        width: 0.687rem;
      }
      .num2 {
        width: 0.922rem;
      }
      .num3 {
        width: 1.157rem;
      }
      .num4 {
        width: 1.392rem;
      }
    }
    .hotPic {
      margin-right: 0.04rem;
      display: inline-block;
      width: 0.155rem;
    }
    .hotOne {
      content: url('~@/assets/assetsbigscreen_images/fire1.png');
    }
    .hotTwo {
      content: url('~@/assets/assetsbigscreen_images/fire2.png');
    }
    .hotThree {
      content: url('~@/assets/assetsbigscreen_images/fire3.png');
    }
  }
}
</style>
