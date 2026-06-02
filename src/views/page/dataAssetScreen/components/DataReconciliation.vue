<template>
  <div class="data-reconciliation">
    <SubTitle title="数据对账" pyTitle="SHUJUDUIZHANG" :link="link" />
    <!--/governance/dataJobs/dataReconciliation/reconciliationMonitoring-->
    <div class="data-reconciliation-content">
      <div class="reconciliation-box">
        <div class="reconciliation-box-item item-left">
          <div class="name">数据种类</div>
          <div class="count">{{ data.dataTypeCount }}</div>
        </div>
        <div class="reconciliation-box-item item-right">
          <div class="name">今日对账成功</div>
          <div class="count">{{ data.successCount }}</div>
        </div>
      </div>
      <div class="reconciliation-box">
        <div class="reconciliation-box-item item-left">
          <div class="name">今日未对账</div>
          <div class="count">{{ data.unReconCount }}</div>
        </div>
        <div class="reconciliation-box-item item-right">
          <div class="name">今日对账失败</div>
          <div class="count">{{ data.failedCount }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SubTitle from './SubTitle'
export default {
  name: 'DataReconciliation',
  components: {
    SubTitle,
  },
  props: {
    data: {
      type: Object,
      default: () => {
        return {}
      },
    },
  },
  watch: {},
  data() {
    return {
      link: window.largeSreenDataReconciliationUrl,
    }
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.data-reconciliation {
  &-content {
    margin-top: 1.875rem;
    width: 26rem;
    height: 11rem;
    background: url('~@/assets/dataAssetScreen/images/dataReconciliationBg.png')
      no-repeat;
    background-size: contain;
    .reconciliation-box {
      display: flex;
      font-family: MicrosoftYaHei;
      font-size: 0.8125rem;
      font-weight: normal;
      font-stretch: normal;
      line-height: 1.5rem;
      letter-spacing: 0;
      color: #bae8f5;
      justify-content: space-between;
      align-items: center;
      height: 50%;
      &-item {
        width: 45%;
        text-align: center;
        &.item-left {
          width: 35%;
        }
        .count {
          font-family: PangMenZhengDao;
          font-size: 0.875rem;
          font-weight: normal;
          letter-spacing: 0;
          color: #fff;
        }
      }
    }
  }
}
// @media screen and (min-width: 1900px) and (min-height: 981px) {
//   .data-reconciliation {
//     &-content {
//       margin-top: 1.875rem;
//     }
//   }
// }
</style>
