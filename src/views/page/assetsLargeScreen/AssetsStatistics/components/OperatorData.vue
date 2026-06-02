<template>
  <div :class="version == 'gxzd' ? 'operator-data-dz' : 'operator-data'">
    <table border="0" cellpadding="0" cellspacing="0" class="table-body">
      <tbody>
        <tr v-for="(item, index) in tabData" :key="index">
          <td
            :class="
              item.name == '电信'
                ? 'dianxin'
                : item.name == '移动'
                ? 'yidong'
                : 'liantong'
            "
          >
            <div class="title">{{ item.name }}</div>
          </td>
          <td>
            <h5>电围数据</h5>
            <h6 v-bind:title="item.memNumbers + '条'">
              {{ item.memNumbers | NumberFormat }}条
            </h6>
          </td>
          <td>
            <h5>电查数据</h5>
            <h6 v-bind:title="item.medNumbers + '条'">
              {{ item.medNumbers | NumberFormat }}条
            </h6>
          </td>
          <td>
            <h5>4G分光</h5>
            <h6 v-bind:title="item.smsNumbers + '条'">
              {{ item.smsNumbers | NumberFormat }}条
            </h6>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'OperatorData',
  props: {
    bigScreenData: Object,
  },
  data() {
    return {
      version: window.assetsLargeSreenVersion,
      tabData: [
        { name: '电信', memNumbers: 0, medNumbers: 0, smsNumbers: 0 },
        { name: '移动', memNumbers: 0, medNumbers: 0, smsNumbers: 0 },
        { name: '联通', memNumbers: 0, medNumbers: 0, smsNumbers: 0 },
      ],
    }
  },
  watch: {
    bigScreenData(newVal, oldVal) {
      if (null != newVal && null != newVal.operatorDataList) {
        this.tabData = newVal.operatorDataList
      }
    },
  },
  mounted() {},
  methods: {},
  filters: {
    NumberFormat: function (value) {
      if (!value) return '0'
      let intFormat = value.toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,')
      return intFormat
    },
  },
}
</script>

<style lang="scss" scoped>
.operator-data,
.operator-data-dz {
  font-size: 0.175rem;
  /*padding-left: 0.3rem;*/
  width: 100%;
  height: 2.7rem;
  table {
    width: 100%;
    tr {
      background: url(~@/assets/assetsbigscreen_images/bottom-bg.png) no-repeat
        bottom center;
    }
    td {
      /*height: 0.663rem;*/
      width: 25%;
      /*line-height: 0.3rem;*/
      text-align: center;
      text-overflow: ellipsis;
      display: inline-block;
      font-family: MicrosoftYaHei;
      color: #ffffff;
      margin-top: 0.162rem;
      &.dianxin {
        background: url(~@/assets/assetsbigscreen_images/dianxin.png) no-repeat
          center;
        background-position-x: 0.588rem;
        background-size: 0.5rem 0.5rem;
      }
      &.yidong {
        background: url(~@/assets/assetsbigscreen_images/yidong.png) no-repeat
          center;
        background-position-x: 0.588rem;
        background-size: 0.5rem 0.5rem;
      }
      &.liantong {
        background: url(~@/assets/assetsbigscreen_images/liantong.png) no-repeat
          center;
        background-position-x: 0.588rem;
        background-size: 0.5rem 0.5rem;
      }
      h5 {
        margin: 0;
        font-weight: normal;
      }
      .title {
        width: 0.175rem;
        padding: 0 0.25rem;
      }
      h6 {
        margin: 0;
        font-weight: normal;
        font-family: AdobeHeitiStd-Regular;
        color: #edaa1d;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
    }
  }
}
.operator-data {
  padding-left: 0.3rem;
  table {
    td {
      height: 0.663rem;
      line-height: 0.3rem;
    }
  }
}
.operator-data-dz {
  padding-right: 0.3rem;
  table {
    td {
      height: 0.763rem;
      line-height: 0.35rem;
    }
  }
}
</style>
