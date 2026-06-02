<template>
  <section class="app-main">
    <transition name="fade-transform" mode="out-in">
      <keep-alive>
        <router-view ref="router_view" :key="key"></router-view>
      </keep-alive>
    </transition>
  </section>
</template>

<script>
export default {
  name: 'AppMain',
  computed: {
    key() {
      return this.$route.path
    },
    cachedViews() {
      return this.$store.state.tagsView.cachedViews
    },
  },
  mounted() {
    document.title = window.systemName
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/variables.scss';
.app-main {
  /*107 = navbar 50 + topbar 57  */
  height: calc(100% - 90px);
  width: 100%;
  position: relative;
  overflow: auto;
  & > div {
    height: 100%;
  }
}
.fixed-header + .app-main {
  padding-top: 0;
}
.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view = 50 + 34 */
    min-height: calc(100vh - 90px);
  }

  .fixed-header + .app-main {
    padding-top: 90px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 15px;
  }
}
</style>
