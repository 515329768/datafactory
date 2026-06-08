<template>
  <div id="tags-view-container" class="tags-view-container">
    <el-tabs v-model="activeView" class="tags-view-wrapper">
      <el-tab-pane :name="tag.path" v-for="tag in visitedViews" :key="tag.path">
        <template #label>
          <router-link
            ref="tag"
            class="tags-view-item"
            :class="isActive(tag) ? 'active' : ''"
            :to="{ path: tag.path, query: tag.query, fullPath: tag.fullPath }"
            @click="setSidebarHide(tag)"
            @click.middle="!isAffix(tag) ? closeSelectedTag(tag) : ''"
            @contextmenu.prevent="openMenu(tag, $event)"
          >
            {{ tag.title }}
            <el-icon v-if="!isAffix(tag)"
              @click.prevent.stop="closeSelectedTag(tag)"><Close /></el-icon>
          </router-link>
        </template>
      </el-tab-pane>
    </el-tabs>

    <ul
      v-show="visible"
      :style="{ left: left + 'px', top: top + 'px' }"
      class="contextmenu"
    >
      <!-- <li @click="refreshSelectedTag(selectedTag)">Refresh</li> -->
      <li v-if="!isAffix(selectedTag)" @click="closeSelectedTag(selectedTag)">
        关闭
      </li>
      <li @click="closeOthersTags">关闭其他</li>
      <li @click="closeAllTags(selectedTag)">关闭所有</li>
    </ul>
  </div>
</template>

<script>
import ScrollPane from './ScrollPane'
import path from 'path'

export default {
  components: { ScrollPane },
  data() {
    return {
      visible: false,
      top: 0,
      left: 0,
      selectedTag: {},
      affixTags: [],
      activeView: '',
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    // 只展示当前一级菜单下的页面
    currentVisitedViews() {
      if (this.currentRoutes.path == '/') {
        // 首页
        return this.visitedViews.filter((item) => {
          return item.matched[0].path == ''
        })
      }
      return this.visitedViews.filter((item) => {
        return item.matched[0].path == this.currentRoutes.path
      })
    },
    routes() {
      return this.$store.state.permission.routes
    },
    currentRoutes() {
      return this.$store.state.permission.currentRoutes
    },
  },
  watch: {
    $route() {
      this.addTags()
      this.moveToCurrentTag()
    },
    visible(value) {
      if (value) {
        document.body.addEventListener('click', this.closeMenu)
      } else {
        document.body.removeEventListener('click', this.closeMenu)
      }
    },
  },
  mounted() {
    this.initTags()
    this.addTags()

    // 关闭当前tab页
    this.$bus.on('closeSelectedTag', (val) => {
      this.closeSelectedTag(val)
    })
  },
  methods: {
    setSidebarHide(tag) {
      this.$store.dispatch('setMainTitle', tag.title)
      if (tag.path.indexOf('dataStorageMonitoring') > -1) {
        this.$store.dispatch('app/toggleSideBarHide', true)
      }
    },
    isActive(route) {
      return route.path === this.$route.path
    },
    isAffix(tag) {
      return tag.meta && tag.meta.affix
    },
    filterAffixTags(routes, basePath = '/') {
      let tags = []
      routes.forEach((route) => {
        if (route.meta && route.meta.affix) {
          const tagPath = path.resolve(basePath, route.path)
          tags.push({
            fullPath: tagPath,
            path: tagPath,
            name: route.name,
            meta: { ...route.meta },
          })
        }
        if (route.children) {
          const tempTags = this.filterAffixTags(route.children, route.path)
          if (tempTags.length >= 1) {
            tags = [...tags, ...tempTags]
          }
        }
      })
      return tags
    },
    initTags() {
      const affixTags = (this.affixTags = this.filterAffixTags(this.routes))
      for (const tag of affixTags) {
        // Must have tag name
        if (tag.name) {
          this.$store.dispatch('tagsView/addVisitedView', tag)
        }
      }
    },
    addTags() {
      const { name, path } = this.$route
      if (name) {
        this.activeView = path
        this.$store.dispatch('tagsView/addView', this.$route)
      }
      return false
    },
    moveToCurrentTag() {
      const tags = this.$refs.tag
      this.$nextTick(() => {
        for (const tag of tags) {
          if (tag.to.path === this.$route.path) {
            // this.$refs.scrollPane.moveToTarget(tag)
            // when query is different then update
            if (tag.to.fullPath !== this.$route.fullPath) {
              this.$store.dispatch('tagsView/updateVisitedView', this.$route)
            }
            break
          }
        }
      })
    },
    refreshSelectedTag(view) {
      this.$store.dispatch('tagsView/delCachedView', view).then(() => {
        const { fullPath } = view
        this.$nextTick(() => {
          this.$router.replace({
            path: '/redirect' + fullPath,
          })
        })
      })
    },
    closeSelectedTag(view) {
      this.$store
        .dispatch('tagsView/delView', view)
        .then(({ visitedViews }) => {
          if (this.isActive(view)) {
            this.toLastView(visitedViews, view)
          }
        })

      // 清除关闭的页的keep-alive缓存 (@date 2022/8/11 将利用 触发beforeRouteLeave 清除 改为 clearSelectedTag方法清除)
      this.clearSelectedTag(view)
    },
    closeOthersTags() {
      this.$router.push(this.selectedTag)
      this.$store
        .dispatch('tagsView/delOthersViews', this.selectedTag)
        .then(() => {
          this.moveToCurrentTag()

          // 清除其他页面keep-alive缓存
          this.clearOthersKeepAliveCache()
        })
    },
    closeAllTags(view) {
      this.$store.dispatch('tagsView/delAllViews').then(({ visitedViews }) => {
        if (this.affixTags.some((tag) => tag.path === view.path)) {
          return
        }
        this.toLastView(visitedViews, view)

        // 关闭所有标签时 清空缓存
        this.clearKeepAliveCache()
      })
    },

    // 清除当前页的keep-alive缓存
    clearSelectedTag(view) {
      try {
        const appMain = this.$parent.$refs['appMain']
        if (appMain && appMain.$refs['router_view']) {
          const instance = appMain.$refs['router_view']
          // Vue 3: access keep-alive cache via internal __v_cache
          const keepAliveInstance = instance && instance.$ && instance.$.parent
          if (keepAliveInstance && keepAliveInstance.ctx && keepAliveInstance.ctx._) {
            const cache = keepAliveInstance.ctx._.cache
            const keys = keepAliveInstance.ctx._.keys
            if (cache && keys) {
              const key = view.path
              for (let i = keys.length - 1; i >= 0; i--) {
                if (keys[i] && keys[i].includes(key)) {
                  cache.delete(keys[i])
                  keys.splice(i, 1)
                }
              }
            }
          }
        }
      } catch (error) {
        // Vue 3 keep-alive internal structure may differ, silently ignore
      }
    },
    // 清空除当前页外的其他keep-alive缓存
    clearOthersKeepAliveCache() {
      try {
        const appMain = this.$parent.$refs['appMain']
        if (appMain && appMain.$refs['router_view']) {
          const instance = appMain.$refs['router_view']
          const keepAliveInstance = instance && instance.$ && instance.$.parent
          if (keepAliveInstance && keepAliveInstance.ctx && keepAliveInstance.ctx._) {
            const cache = keepAliveInstance.ctx._.cache
            const keys = keepAliveInstance.ctx._.keys
            const key = this.selectedTag.path
            if (cache && keys) {
              for (let i = keys.length - 1; i >= 0; i--) {
                if (keys[i] && !keys[i].includes(key)) {
                  cache.delete(keys[i])
                  keys.splice(i, 1)
                }
              }
            }
          }
        }
      } catch (error) {
        // silently ignore
      }
    },
    // 清空所有的keep-alive缓存
    clearKeepAliveCache() {
      try {
        const appMain = this.$parent.$refs['appMain']
        if (appMain && appMain.$refs['router_view']) {
          const instance = appMain.$refs['router_view']
          const keepAliveInstance = instance && instance.$ && instance.$.parent
          if (keepAliveInstance && keepAliveInstance.ctx && keepAliveInstance.ctx._) {
            const cache = keepAliveInstance.ctx._.cache
            const keys = keepAliveInstance.ctx._.keys
            if (cache) cache.clear()
            if (keys) keys.length = 0
          }
        }
      } catch (error) {
        // silently ignore
      }
    },
    toLastView(visitedViews, view) {
      const latestView = visitedViews.slice(-1)[0]
      // const currentViews = visitedViews.filter(item => {return item.matched[0].path == this.currentRoutes.path})
      // const latestView = currentViews.slice(-1)[0]
      if (latestView) {
        this.$router.push(latestView.fullPath)
        this.setSidebarHide({
          title: latestView.name,
          path: latestView.fullPath,
        })
      } else {
        // now the default is to redirect to the home page if there is no tags-view,
        // you can adjust it according to your needs.
        if (view.name === 'dataStorageMonitoring') {
          // to reload home page
          this.$router.replace({ path: view.fullPath })
        } else {
          this.$router.push('/')
          this.$store.dispatch('setMainTitle', '首页')
          this.$store.dispatch('app/toggleSideBarHide', true)
        }

        /** ！若在首页中进行关闭首页 后又进入首页路由不会变化 需手动把首页再添加至tab列表 */
        if (this.$route.name == 'dataStorageMonitoring') {
          this.addTags()
        }
      }
    },
    openMenu(tag, e) {
      const menuMinWidth = 105
      const offsetLeft = this.$el.getBoundingClientRect().left // container margin left
      const offsetWidth = this.$el.offsetWidth // container width
      const maxLeft = offsetWidth - menuMinWidth // left boundary
      const left = e.clientX - offsetLeft + 15 // 15: margin right

      if (left > maxLeft) {
        this.left = maxLeft
      } else {
        this.left = left
      }

      this.top = e.clientY - 30
      this.visible = true
      this.selectedTag = tag
    },
    closeMenu() {
      this.visible = false
    },
    handleScroll() {
      this.closeMenu()
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.tags-view-container {
  height: 30px;
  width: 100%;
  background: #fff;
  border-bottom: 1px solid #d8dce5;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
  .tags-view-wrapper {
    .tags-view-item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 30px;
      min-width: 120px;
      text-align: center;
      line-height: 30px;
      border: 1px solid #ccc;
      border-left: none;
      color: #495060;
      background: #fff;
      padding: 0 8px;
      font-size: 14px;
      text-decoration: none;
      &.active {
        background-color: $mainColor;
        color: #fff;
        border-color: $mainColor;
        .el-icon-close:hover {
          background: none;
          border-radius: 0;
          font-size: 16px;
          color: #fff;
        }
      }
      //reset element css of el-icon-close
      .el-icon-close {
        width: 16px;
        height: 16px;
        border-radius: 50%;
        text-align: center;
        transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
        transform-origin: 100% 50%;
        vertical-align: middle;
        margin-top: -3px;
        font-size: 16px;
        line-height: 16px;

        &:hover {
          background-color: #ccc;
          border-radius: 50%;
          font-size: 14px;
          color: #495060;
        }
      }
    }
  }
  .contextmenu {
    margin: 0;
    background: #fff;
    z-index: 3000;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;
      &:hover {
        background: #eee;
      }
    }
  }
}
// el-tab样式修改
:deep(.el-tabs.el-tabs--top){
  .el-tabs__nav-scroll {
    height: 30px;
  }
  .el-tabs__nav-wrap::after {
    background: transparent;
  }
  .el-tabs__nav-wrap.is-scrollable {
    // padding: 0 25px;
    padding: 0 50px 0 0;
  }
  .el-tabs__active-bar.is-top {
    color: #06c3df;
    background: transparent;
  }
  .el-tabs__header.is-top {
    // padding: 0;
    padding: 0 2px 0 0;
  }
  .el-tabs__item {
    padding: 0 !important;
    height: 30px;
    line-height: 30px;
  }
  .el-tabs__nav-prev,
  .el-tabs__nav-next {
    line-height: 30px;
    width: 25px;
    display: inline-block;
    border-top: 1px solid #cccccc;
    font-size: 16px;
    color: #cccccc;
    &:hover {
      color: #00c2de;
    }
  }
  .el-tabs__nav-prev {
    position: absolute;
    right: 30px !important;
    left: calc(100% - 45px);
    padding-left: 10px;
  }
  .el-tabs__nav-next {
    padding-right: 10px;
  }
}
</style>
