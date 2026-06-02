<template>
  <div class="data-center">
    <div class="data-center-inner data-center-top relative">
      <div class="online-library-storage">
        <div class="label">已用存储<span class="unit">(G)</span></div>
        <div class="count">{{ offlineLibrary.usedCapacity || 0 }}</div>
        <div class="online-blank"></div>
        <div class="label">总存储量<span class="unit">(G)</span></div>
        <div class="count white">{{ offlineLibrary.bareCapacity || 0 }}</div>
        <div class="name data-name absolute">离线库存储</div>
      </div>
      <div class="offline-library-storage">
        <div class="label">已用存储<span class="unit">(G)</span></div>
        <div class="count">{{ realTimeLibrary.usedCapacity || 0 }}</div>
        <div class="online-blank"></div>
        <div class="label">总存储量<span class="unit">(G)</span></div>
        <div class="count white">{{ realTimeLibrary.bareCapacity || 0 }}</div>
        <div class="name data-name absolute">在线库存储</div>
      </div>
    </div>
    <div class="data-center-inner data-center-bottom relative">
      <div class="online-library-table">
        <div class="label">表数量<span class="unit">(张)</span></div>
        <div class="count">{{ offlineLibrary.tableSum }}</div>
        <div class="online-blank"></div>
        <div class="label">数据量<span class="unit">(亿)</span></div>
        <div class="count white">{{ offlineLibrary.tableCount }}</div>
        <div class="name data-name absolute">离线库表</div>
      </div>
      <div class="offline-library-table">
        <div class="label">表数量<span class="unit">(张)</span></div>
        <div class="count">{{ realTimeLibrary.tableSum }}</div>
        <div class="online-blank"></div>
        <div class="label">数据量<span class="unit">(亿)</span></div>
        <div class="count white">{{ realTimeLibrary.tableCount }}</div>
        <div class="name data-name absolute">在线库表</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DataCenter',
  data() {
    return {}
  },
  props: {
    realTimeLibrary: {
      // 在线库
      type: Object,
      default: () => {
        return {}
      },
    },
    offlineLibrary: {
      // 离线库
      type: Object,
      default: () => {
        return {}
      },
    },
  },
  created() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.data-center {
  width: 50.375rem;
  height: 37.375rem;
  margin: 0 auto;
  background: url('~@/assets/dataAssetScreen/images/centerBg.webp') no-repeat
    center top; // 30
  background-size: contain;
  position: relative;
  .absolute {
    position: absolute;
  }
  .relative {
    position: relative;
  }
  .data-center-inner {
    margin-top: 0;
    display: flex;
    justify-content: space-between;
    .online-blank {
      height: 1.25rem;
    }
    &.data-center-bottom {
      margin-top: 17.75rem;
    }
    .label {
      font-family: 'MicrosoftYaHei';
      font-size: 0.875rem;
      line-height: 0.875rem;
      font-stretch: normal;
      letter-spacing: 0;
      color: #fff;
    }
    .count {
      font-family: 'PangMenZhengDao';
      font-size: 1.125rem;
      line-height: 1.125rem;
      letter-spacing: 0;
      color: #40d8ff;
      margin-top: 0.625rem;
      &.white {
        color: #fff;
      }
    }
    .unit {
      font-family: 'MicrosoftYaHei';
      font-size: 0.75rem;
      letter-spacing: 0;
      color: #bae8f5;
    }
    .online-library-storage {
      margin-left: -1.25rem;
      .name {
        top: 12.6875rem;
        left: 4.0625rem;
      }
    }
    .offline-library-storage {
      margin-right: -1.25rem;
      .name {
        top: 12.6875rem;
        right: 4.0625rem;
      }
    }

    .online-library-table {
      margin-left: -1.25rem;
      .name {
        top: 12.6875rem;
        left: 4.0625rem;
      }
    }
    .offline-library-table {
      margin-right: -1.25rem;
      .name {
        top: 12.6875rem;
        right: 4.0625rem;
      }
    }
    .data-name {
      font-family: 'PangMenZhengDao';
      font-size: 1.125rem;
      font-stretch: normal;
      line-height: 2.25rem;
      letter-spacing: 0.0625rem;
      color: #ffffff;
    }
  }
}
@media screen and (min-width: 1900px) and (min-height: 981px) {
  .data-center {
    .data-center-top {
      margin-top: 4.5rem;
    }
  }
}
</style>
