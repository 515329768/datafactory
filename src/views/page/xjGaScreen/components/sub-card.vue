<template>
  <div class="card-box" :style="{ height: height }">
    <div class="header">
      <div class="text">{{ title }}</div>
    </div>
    <div class="card-content">
      <slot>
        <div class="empty">暂无数据</div>
      </slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: '',
    },
    height: {
      type: String,
      default: '100%',
    },
  },
}
</script>

<style lang="scss" scoped>
.card-box {
  width: 100%;
  overflow: hidden;
  .header {
    height: 30px;
    width: 100%;
    background: url('~@/assets/xj_ga/sub_title.png') left center no-repeat;
    .text {
      height: 100%;
      width: 100%;
      font-size: 16px;
      line-height: 30px;
      padding-left: 10%;
      color: #fff;
    }
  }
  .card-content {
    height: calc(100% - 30px);
    min-height: 80px;
    padding: 10px;
    position: relative;
    overflow-y: auto;
    .empty {
      position: absolute;
      left: 0;
      right: 0;
      text-align: center;
      height: 40px;
      top: 50%;
      margin-top: -20px;
      color: rgba($color: #fff, $alpha: 0.5);
      font-size: 12px;
    }
  }
}
</style>
