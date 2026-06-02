<template>
  <div class="data-bloodline">
    <SubTitle
      title="数据血缘"
      pyTitle="SHUJUXUEYUAN"
      link="/governance/dataGovernance/dataMap/dataBloodline"
    />
    <div class="bloodline-content">
      <div class="bloodline-list">
        <div class="bloodline-item item-1">
          <span class="label">数据接入</span>
          <span class="count">{{ data.accessCount }}</span>
        </div>
        <div class="bloodline-item item-2">
          <span class="label">数据处理</span>
          <span class="count">{{ data.standardCount }}</span>
        </div>
        <div class="bloodline-item item-3">
          <span class="label">数据加工</span>
          <span class="count">{{ data.dataProcessCount }}</span>
        </div>
        <div class="bloodline-item item-4">
          <span class="label">数据应用</span>
          <span class="count">{{ data.applicationCount }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SubTitle from './SubTitle'
export default {
  name: 'DataBloodline',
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
    return {}
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.data-bloodline {
  width: 100%;
  .bloodline-content {
    //margin-top: 1rem;
    background: url('~@/assets/dataAssetScreen/images/bloodline.webp') no-repeat;
    background-size: 100% 100%;
    width: 27rem;
    height: 12.5rem;
    position: relative;
    .bloodline-list {
      width: 100%;
      position: absolute;
      bottom: 15px;
      left: 10px;
      .bloodline-item {
        letter-spacing: 0;
        font-weight: normal;
        position: absolute;
        top: 6px;
        .label {
          font-family: MicrosoftYaHei;
          font-size: 0.6875rem;
          font-stretch: normal;
          line-height: 0;
          color: #fefeff;
        }
        .count {
          font-family: PangMenZhengDao;
          font-size: 0.875rem;
          font-weight: normal;
          letter-spacing: 0px;
          color: #1bdcff;
          margin-left: 0.25rem;
        }
        &.item-2 {
          left: 7.1875rem;
        }
        &.item-3 {
          left: 13.875rem;
        }
        &.item-4 {
          left: 21.375rem;
        }
      }
    }
  }
}
</style>
