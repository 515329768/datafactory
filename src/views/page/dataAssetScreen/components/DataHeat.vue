<template>
  <div class="data-heat">
    <SubTitle title="数据热度" pyTitle="SHUJUREDU" />
    <div class="heat-box">
      <div
        :class="['heat-item', 'heat-item-' + (index + 1), { hot: index < 3 }]"
        v-for="(item, index) in list"
        :key="index"
      >
        <span class="index">{{ index + 1 }}</span>
        <span class="lable">{{ item.showName }}</span>
        <span class="count">{{ item.useHeatCount }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import SubTitle from './SubTitle'
export default {
  name: 'DataHeat',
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
      if (list.length && list.length > 8) {
        return list.splice(0, 8)
      }
      return list
    },
  },
  watch: {},
  data() {
    return {
      listMock: [
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
        {
          showName: '数据F',
          useHeatCount: 12010,
        },
      ],
    }
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.data-heat {
  margin-top: 0.3125rem;
  .heat-box {
    width: 26rem;
    height: 15.8125rem;
    background: url('~@/assets/dataAssetScreen/images/heat.png') no-repeat;
    background-size: 100% 100%;
    position: relative;
    margin-top: -0.3125rem;
    .heat-item {
      position: absolute;
      width: 7rem;
      height: 1.625rem;
      line-height: 1.625rem;
      border-radius: 0.8125rem;
      font-family: 'MicrosoftYaHei';
      font-size: 0.75rem;
      font-weight: normal;
      font-stretch: normal;
      letter-spacing: 0;
      color: #ffffff;
      padding-left: 0.8125rem;
      box-sizing: border-box;
      text-align: center;
      background-image: linear-gradient(
        0deg,
        #067484 0%,
        rgba(6, 116, 132, 0.05) 100%
      );
      overflow: hidden;
      display: flex;
      .lable {
        display: inline-block;
        padding-left: 4px;
        max-width: 4rem;
      }
      .count {
        padding-left: 0.3125rem;
      }
      &.hot {
        background-image: linear-gradient(
          0deg,
          #8b3838 0%,
          rgba(139, 56, 56, 0.05) 100%
        );
        .index {
          color: #ff6161;
          font-family: 'MicrosoftYaHei-Bold';
        }
      }
    }
    .heat-item-1 {
      top: 7.8125rem;
      left: 13.125rem;
    }
    .heat-item-2 {
      top: 9.375rem;
      left: 3.125rem;
    }
    .heat-item-3 {
      top: 6.25rem;
      left: 6.5625rem;
    }
    .heat-item-4 {
      top: 4.5rem;
      left: 17rem;
    }
    .heat-item-5 {
      top: 10.625rem;
      left: 15.625rem;
    }
    .heat-item-6 {
      top: 2.0625rem;
      left: 10.375rem;
    }
    .heat-item-7 {
      top: 12.125rem;
      left: 7.8125rem;
    }
    .heat-item-8 {
      top: 3.75rem;
      left: 3.25rem;
    }
  }
}
@media screen and (min-width: 1900px) and (min-height: 981px) {
  .data-heat {
    .heat-box {
      margin-top: 0.3125rem;
    }
  }
}
</style>
