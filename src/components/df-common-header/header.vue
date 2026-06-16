<template>
  <div class="headerTool">
    <div class="headerColor"></div>
    <p
      :class="['headerFont', { noBorder: noBorder }]"
      style="line-height: initial"
    >
      {{ title }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'df-common-header',
  props: {
    title: {
      type: String,
      default: '标题',
      required: true,
    },
    noBorder: {
      type: Boolean,
      default: false,
    },
  },
}
</script>

<style scoped>
/* 头部的css样式 */
.headerTool {
  width: 100%;
  height: 30px;
  font-size: 16px;
  /*font-weight: bold*/
}

.headerColor {
  position: relative;
  width: 5px;
  height: 17px;
  background-color: #00c2de;
  top: 11px;
  margin-left: 15px;
}

.headerFont {
  margin-top: -9px;
  margin-left: 28px;
  color: #303133;
  border-bottom: 1px solid #eee;
  padding-bottom: 6px;
}
.noBorder {
  border-bottom: 0;
}
</style>
