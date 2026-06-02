<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>数据处理的其他配置项</div>
    </div>
    <div class="page-content">
      <div class="otherSetting-main">
        <first></first>
      </div>
    </div>
  </div>
</template>

<script>
import first from './othertableFirst.vue'
export default {
  name: 'otherSettingManage',
  components: { first },

  methods: {},
}
</script>

<style lang="scss" scoped>
.page-content {
  padding: 20px;
}
.otherSetting-main {
  width: 100%;
}
</style>
