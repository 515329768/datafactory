<template>
  <div class="external-services">
    <SubTitle title="对外服务" pyTitle="DUIWAIFUWU" />
    <div class="services-box">
      <div class="services-box-item">
        <span class="kx"></span>
        <div class="item-right">
          <div class="services-title"><span class="text">科信</span></div>
          <div class="services-info">
            <div class="services-info-item">
              <span class="label">接收</span>
              <span class="count">{{ kexin.received }}</span>
            </div>
            <div class="services-info-item">
              <span class="label">提供</span>
              <span class="count">{{ kexin.provider }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="services-box-item">
        <span class="kx wan"></span>
        <div class="item-right">
          <div class="services-title"><span class="text">网安</span></div>
          <div class="services-info">
            <div class="services-info-item">
              <span class="label">接收</span>
              <span class="count">{{ wangan.received }}</span>
            </div>
            <div class="services-info-item">
              <span class="label">提供</span>
              <span class="count">{{ wangan.provider }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SubTitle from './SubTitle'
export default {
  name: 'ExternalServices',
  components: {
    SubTitle,
  },
  props: {
    wangan: {
      type: Object,
      default: () => {
        return {}
      },
    },
    kexin: {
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
.external-services {
  .services-box {
    display: flex;
    margin-top: 15px;
    color: #fff;
    .services-box-item {
      display: flex;
      padding-left: 10px;
      flex: 1;
      .kx {
        display: block;
        width: 72px;
        height: 63px;
        background: url('~@/assets/dataAssetScreen/images/kx.png') no-repeat;
        margin-right: 16px;
      }
      .wan {
        background: url('~@/assets/dataAssetScreen/images/wan.png') no-repeat;
      }
      .services-title {
        display: block;
        width: 99px;
        height: 17px;
        line-height: 17px;
        background: url('~@/assets/dataAssetScreen/images/servicesTitle.png')
          no-repeat;
        .text {
          font-family: MicrosoftYaHei-Bold;
          font-size: 12px;
          font-weight: Bold;
          font-style: italic;
          font-stretch: normal;
          letter-spacing: 0;
          padding-left: 20px;
        }
      }
      .services-info {
        margin-top: 8px;
        display: flex;
        justify-content: space-between;
        &-item {
          display: flex;
          flex-direction: column;
          .label {
            width: 24px;
            height: 33px;
            font-family: MicrosoftYaHei;
            font-size: 12px;
            font-weight: normal;
            font-stretch: normal;
            line-height: 20px;
            letter-spacing: 0px;
            color: #bae8f5;
          }
          .count {
            font-family: PangMenZhengDao;
            font-size: 14px;
            font-weight: normal;
            letter-spacing: 0px;
          }
        }
      }
    }
  }
}
@media screen and (min-width: 1900px) and (min-height: 981px) {
  .external-services {
    .services-box {
      display: flex;
      margin-top: 25px;
    }
  }
}
</style>
