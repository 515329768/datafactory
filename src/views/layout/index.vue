<template>
  <div :class="classObj" class="app-wrapper">
    <topbar :class="{ hideTopBar: topBar }" />
    <div
      v-if="device === 'mobile' && sidebar.opened"
      class="drawer-bg"
      @click="handleClickOutside"
    />
    <sidebar v-if="!sidebar.hide" class="sidebar-container" />
    <div
      :class="{
        sidebarHide: sidebar.hide,
        hasTagsView: needTagsView,
        hideMainContainer: topBar,
      }"
      class="main-container"
    >
      <div :class="{ 'fixed-header': fixedHeader }">
        <!-- <navbar /> -->
        <tags-view ref="tagsView" v-if="needTagsView" />
      </div>
      <app-main ref="appMain" />
      <setDialog />
    </div>
  </div>
</template>

<script>
import {
  Navbar,
  Sidebar,
  AppMain,
  Topbar,
  TagsView,
  SetDialog,
} from './components'
import ResizeMixin from './mixin/ResizeHandler'
export default {
  name: 'Layout',
  components: {
    Navbar,
    Sidebar,
    TagsView,
    AppMain,
    Topbar,
    SetDialog,
  },
  mixins: [ResizeMixin],
  computed: {
    topBar() {
      // 为true时不显示导航栏
      return this.$store.state.settings.topBar
    },
    sidebar() {
      return this.$store.state.app.sidebar
    },
    device() {
      return this.$store.state.app.device
    },
    fixedHeader() {
      return this.$store.state.settings.fixedHeader
    },
    needTagsView() {
      return this.$store.state.settings.tagsView
    },
    classObj() {
      return {
        hideSidebar: !this.sidebar.opened,
        openSidebar: this.sidebar.opened,
        withoutAnimation: this.sidebar.withoutAnimation,
        mobile: this.device === 'mobile',
      }
    },
  },
  mounted() {
    for (let i = 0; i < localStorage.length; i++) {
      if (localStorage.key(i).indexOf('resourceRegister_') > -1) {
        const key = localStorage.key(i)
        const time = key.split('_')[1]
        const newTime = new Date().getTime()
        if (newTime - time > 24 * 60 * 60 * 1000) {
          localStorage.removeItem(key)
        }
      }
    }
  },
  methods: {
    handleClickOutside() {
      this.$store.dispatch('app/closeSideBar', { withoutAnimation: false })
    },
  },
}
</script>

<style lang="scss" scoped>
@import '~@/styles/mixin.scss';
@import '~@/styles/variables.scss';

.app-wrapper {
  @include clearfix;
  position: relative;
  height: $contentHeight;
  width: 100%;
  &.mobile.openSidebar {
    position: fixed;
    top: 0;
  }
}
.drawer-bg {
  background: #000;
  opacity: 0.3;
  width: 100%;
  top: 60px;
  height: 100%;
  position: absolute;
  z-index: 999;
}

.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  width: calc(100% - #{$sideBarWidth});
  transition: width 0.28s;
}

.hideSidebar .fixed-header {
  width: calc(100% - 54px);
}

.mobile .fixed-header {
  width: 100%;
}
.hideTopBar {
  display: none;
}
.hideMainContainer {
  margin-top: 10px !important;
  height: calc(100vh - 10px) !important;
}
</style>
