<template>
  <div class="sub-title">{{ title }}</div>
</template>

<script>
export default {
  name: 'df-sub-title',
  props: {
    title: {
      type: String,
      default: '',
    },
  },
  data() {
    return {}
  },
}
</script>

<style lang="scss" scoped>
.sub-title {
  font-size: 16px;
  font-weight: bold;
  color: #141736;
  border-left: 3px solid #00c2de;
  padding-left: 10px;
}
</style>
