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
    height: 40px;
    width: 100%;
    background: url('~@/assets/xj_ga/title.png') no-repeat;
    background-size: 100% 100%;
    .text {
      height: 100%;
      width: 100%;
      background: linear-gradient(to bottom, #fff 30%, #5783b9 100%);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-size: 18px;
      font-weight: bold;
      line-height: 40px;
      text-shadow: 0 0 4px #1f83ea inset;
      padding-left: 10%;
    }
  }
  .card-content {
    height: calc(100% - 40px);
    min-height: 100px;
    padding: 10px 8px 8px 16px;
    position: relative;
    overflow-y: auto;
    .empty {
      position: absolute;
      width: 100%;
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
