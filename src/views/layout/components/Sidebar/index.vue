<template>
  <div :class="{ 'has-logo': showLogo }">
    <logo v-if="showLogo" :collapse="isCollapse" />
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="variables.leftmenuBg"
        :text-color="variables.menuText"
        :unique-opened="false"
        :active-text-color="variables.menuText"
        :collapse-transition="false"
        mode="vertical"
      >
        <sidebar-item
          v-for="route in routes"
          :key="route.path"
          :item="route"
          :base-path="route.path"
        />
      </el-menu>
      <div v-if="!sidebar.hide" class="fold-btn" @click="toggleSideBar">
        <el-icon><component :is="
            sidebar.opened ? 'el-icon-d-arrow-left' : 'el-icon-d-arrow-right'
          " /></el-icon>
      </div>
    </el-scrollbar>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Logo from './Logo'
import SidebarItem from './SidebarItem'
import variables from '@/styles/variables.js'

export default {
  components: { SidebarItem, Logo },
  computed: {
    ...mapGetters(['sidebar']),
    routes() {
      // return this.$router.options.routes
      return this.$store.state.permission.currentRoutes.children
    },
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      // if set path, the sidebar will highlight the path you set
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      let routeTitle = route.meta && route.meta.title
      console.log(routeTitle)
      this.$store.dispatch('setMainTitle', routeTitle)
      return path
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    variables() {
      return variables
    },
    isCollapse() {
      return !this.sidebar.opened
    },
  },
  methods: {
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
  },
}
</script>

<style lang="scss" scoped>
:deep(.scrollbar-wrapper.el-scrollbar__wrap){
  height: calc(100% - 30px) !important;
}
.fold-btn {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 30px;
  padding: 3px 10px;
  text-align: right;
  border-top: 1px solid #3f4658;
  background-color: #333743;
  cursor: pointer;
  i {
    font-size: 22px;
    color: #9a9ca2;
    transition: all 0.3s;
    &.el-icon-d-arrow-right {
      margin-right: 5px;
    }
  }
}
</style>
