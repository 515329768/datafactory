<template>
  <div class="data-alarm">
    <SubTitle title="数据告警" pyTitle="SHUJUGAOJING" />
    <div class="alarm-box">
      <div class="alarm-item" v-for="(item, index) in list" :key="index">
        <span class="name">{{ item.dataName }}</span>
        <div class="count">{{ item.dataCount }}</div>
      </div>
      <!-- <div class="alarm-item">
          <span class="name">数据质量</span>
          <div class="count">52</div>
        </div>
        <div class="alarm-item">
          <span class="name">数据下发</span>
          <div class="count">52</div>
        </div> -->
    </div>
  </div>
</template>

<script>
import SubTitle from './SubTitle'
export default {
  name: 'DataAlarm',
  components: {
    SubTitle,
  },
  props: {
    data: {
      type: Array,
      default: () => {
        return []
      },
    },
  },
  computed: {
    list() {
      const list = this.data || []
      if (list.length && list.length > 3) {
        return list.splice(0, 3)
      }
      return list
    },
  },
  data() {
    return {}
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.data-alarm {
  .alarm-box {
    display: flex;
    justify-content: space-between;
    margin-top: 1.25rem;
    .alarm-item {
      width: 7.4375rem;
      height: 5.6875rem;
      background: url('~@/assets/dataAssetScreen/images/alramItemBg.png')
        no-repeat;
      background-size: 100% 100%;
      text-align: center;
      font-weight: normal;
      font-stretch: normal;
      .name {
        font-family: 'MicrosoftYaHei';
        font-size: 0.875rem;
        line-height: 0.875rem;
        letter-spacing: 0;
        color: #c7e7fc;
      }
      .count {
        background-size: 100% 100%;
        font-family: 'PangMenZhengDao';
        font-size: 1.25rem;
        line-height: 2.1875rem;
        letter-spacing: 0.125rem;
        color: #ffffff;
      }
    }
  }
}
@media screen and (min-width: 1900px) and (min-height: 981px) {
  .data-alarm {
    margin-top: 1.875rem;
  }
}
</style>
