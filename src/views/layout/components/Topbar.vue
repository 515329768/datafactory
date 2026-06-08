<template>
  <div class="top-nav">
    <div class="logo" @click="goHome">
      <img
        src="@/assets/image/nav/logo.png"
        :alt="systemName"
        :title="systemName"
      />
      <span>{{ systemName }}</span>
    </div>

    <div class="right-menu">
      <el-dropdown @command="handleCommand">
        <div class="set-avator">
          <div class="avator"></div>
          <div class="username" :title="userInfo.userName">
            {{ userInfo.userName }}
          </div>
          <el-icon><el-icon-caret-bottom /></el-icon>
        </div>
        <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item :icon="ElIconDownload" command="download"
            >用户手册</el-dropdown-item
          >
          <el-dropdown-item :icon="ElIconWarningOutline" command="version"
            >系统版本</el-dropdown-item
          >
          <el-dropdown-item :icon="ElIconSwitchButton" command="logout"
            >退出登录</el-dropdown-item
          >
        </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <div id="topWrap">
      <scrollView>
        <el-menu
          :default-active="activeMenu"
          mode="horizontal"
          :text-color="'#fff'"
          :active-text-color="'#fff'"
          background-color="transparent"
          @select="handleSelect"
        >
          <div
            v-for="item in routes.filter((item) => !item.hidden)"
            :key="item.path"
            class="nav-item"
            :class="activeNav == item.path ? 'active-nav-item' : ''"
          >
            <app-link :to="resolvePath(item)" menuLevel="top">
              <el-menu-item v-if="!item.hidden" :index="item.path">
                <span
                  class="icon"
                  :class="
                    item.meta ? item.meta.icon : item.children[0].meta.icon
                  "
                ></span>
                <span style="padding: 0 8px">{{
                  item.meta ? item.meta.title : item.children[0].meta.title
                }}</span>
              </el-menu-item>
            </app-link>
          </div>
        </el-menu>
      </scrollView>
    </div>

    <!-- 系统版本 -->
    <el-dialog
      :title="systemName"
      v-model="versionVisible"
      width="300px"
      append-to-body
      class="version-dialog"
    >
      <div class="version-msg">
        <span>版本信息：</span>
        <span>{{ systemVersion }}</span>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { markRaw } from 'vue'
import {
  CaretBottom as ElIconCaretBottom,
  Download as ElIconDownload,
  WarningFilled as ElIconWarningOutline,
  SwitchButton as ElIconSwitchButton,
} from '@element-plus/icons'
import AppLink from './Sidebar/Link'
import variables from '@/styles/variables.js'
import { isExternal } from '@/utils/validate'
import scrollView from './ScrollView'
import { downloadPDF } from '@/api/navAllData'
import { logout } from '@/api/login.js'

export default {
  data() {
    return {
      popverVisible: false,
      routes: global.antRouter,
      versionVisible: false,
      systemVersion: window.systemVersion,
      activeMenu: '',
      activeNav: '',
      ElIconDownload: markRaw(ElIconDownload),
      ElIconWarningOutline: markRaw(ElIconWarningOutline),
      ElIconSwitchButton: markRaw(ElIconSwitchButton),
    }
  },
  components: {
    AppLink,
    scrollView,
    ElIconCaretBottom,
  },
  name: 'Topbar',
  computed: {
    userInfo: function () {
      return this.$store.state.user.userInfo
    },
    variables() {
      return variables
    },
    sidebar() {
      return this.$store.state.app.sidebar
    },
    currentRoutes() {
      return this.$store.state.permission.currentRoutes
    },
    systemName() {
      return window.systemName
    },
  },
  mounted() {
    this.initactiveMenu() // 获取默认一级高亮菜单
    this.initCurrentRoutes() // 获取默认二级菜单
    this.activeNav = this.activeMenu
  },
  methods: {
    handleCommand(command) {
      switch (command) {
        case 'download':
          this.downloadPDF()
          break
        case 'version':
          this.versionVisible = true
          break
        case 'logout':
          this.$confirm('确定登出吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(() => {
              this.doLogout()
            })
            .catch(() => {})
          break
        default:
          break
      }
    },

    //导航栏右上角下载用户手册
    downloadPDF() {
      return new Promise((resolve, reject) => {
        downloadPDF()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8;',
            })
            const url = URL.createObjectURL(blob)
            const fileName = this.systemName + '-用户手册.pdf'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = url
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    initactiveMenu() {
      const route = this.$route
      const { meta, path } = route
      // if set path, the sidebar will highlight the path you set
      if (meta.activeMenu) {
        this.activeMenu = meta.activeMenu
        return
      }
      // 如果是首页，首页高亮
      if (path === '/dataStorageMonitoring') {
        this.activeMenu = '/'
        return
      }
      // 如果不是首页，高亮一级菜单
      this.activeMenu = '/' + path.split('/')[1]
    },
    // 通过当前路径找到二级菜单对应项，存到store，用来渲染左侧菜单
    initCurrentRoutes() {
      const { path } = this.$route
      let route = this.routes.find(
        (item) => item.path === '/' + path.split('/')[1]
      )
      // 如果找不到这个路由，说明是首页
      if (!route) {
        route = this.routes.find((item) => item.path === '/')
      }
      this.$store.commit('permission/SET_CURRENT_ROUTES', route)
      this.setSidebarHide(route)
    },

    resolvePath(item) {
      // 如果是个完成的url直接返回
      if (isExternal(item.path)) {
        return item.path
      }
      // 如果是首页，就返回重定向路由
      if (item.path === '/') {
        const path = item.redirect
        // let routeTitle = item.children[0] && item.children[0].meta &&  item.children[0].meta.title
        // this.$store.dispatch('setMainTitle',routeTitle)
        return path
      }

      /**
       *  2023.04.18
       *  取消一级菜单与tab页的联动，只有一个子项时直接跳转路由
       */
      if (!this.isOnlyOneChild(item)) {
        return ''
      }

      let path = ''
      let obj = {}
      /**
       * item 路由子项
       * parent 路由父项
       * 如果有子项，默认跳转第一个子项路由
       */
      const getDefaultPath = (item, parent) => {
        // 如果path是个外部链接（不建议），直接返回链接，存在个问题：如果是外部链接点击跳转后当前页内容还是上一个路由内容
        if (isExternal(item.path)) {
          path = item.path
          return
        }
        // 第一次需要父项路由拼接，所以只是第一个传parent
        if (parent) {
          path += parent.path + '/' + item.path
        } else {
          path += '/' + item.path
        }
        if (item.query) {
          obj = {
            path: path,
            query: item.query,
          }
        }
        // 如果还有子项，继续递归
        if (item.children && item.children.length > 0) {
          getDefaultPath(item.children[0])
        }
      }

      if (item.children && item.children.length > 0) {
        getDefaultPath(item.children[0], item)
        if (Object.keys(obj).length == 0) {
          return path
        } else {
          return obj
        }
      }
      if (Object.keys(obj).length == 0) {
        return path
      } else {
        return obj
      }
    },
    handleSelect(key, keyPath) {
      this.activeNav = key
      // 获取点击的一级目录下的二级菜单
      const route = this.routes.find((item) => item.path === key)

      const pathStr = route.path

      if (pathStr.includes('http') || pathStr.includes('https')) {
        window.open(pathStr)
      }

      if (!isExternal(pathStr)) {
        if (key == '/') {
          this.$store.dispatch('setMainTitle', '首页')
        }
        // 把选中路由的子路由保存store
        this.$store.commit('permission/SET_CURRENT_ROUTES', route)
        this.setSidebarHide(route)
      }
    },
    // 设置侧边栏的显示和隐藏
    setSidebarHide(route) {
      // if (!route.children || route.children.length === 1) {
      let flag = this.isOnlyOneChild(route)
      if (flag) {
        this.$store.dispatch('app/toggleSideBarHide', true)
      } else {
        this.$store.dispatch('app/toggleSideBarHide', false)
      }
    },
    // 判断该路由是否只有一个子项或者没有子项，如果是，则在一级菜单添加跳转路由
    isOnlyOneChild(item) {
      // if (item.children && item.children.length === 1) {
      if (
        (item.children && item.children.length > 1) ||
        (item.children &&
          item.children.length === 1 &&
          item.children[0].children &&
          item.children[0].children.length > 1)
      ) {
        return false
      }
      return true
    },
    goToSetting() {
      this.$router.push({
        name: 'setting',
      })
      this.$store.dispatch('app/toggleSideBarHide', true)
    },
    goHome() {
      this.$router.push({
        name: 'dataStorageMonitoring',
      })
      this.$store.dispatch('app/toggleSideBarHide', true)
    },
    doLogout() {
      return new Promise((resolve, reject) => {
        logout()
          .then((res) => {
            const data = res && res.data

            let systemHost = window.location.href.substring(
              0,
              window.location.href.indexOf('/governance')
            )
            let logoutUrl = data + '?service=' + systemHost + '/governance'
            window.location.href = `${logoutUrl}`

            resolve(res)
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    openDialog() {
      this.$store.dispatch('setdialogSetVisible', true)
    },
  },
}
</script>

<style lang="scss" scoped>
.set-avator .downloadBtn {
  background: url(@/assets/image/nav/download.png) no-repeat;
  width: 23px;
  height: 18px;
}
.set-avator .downloadBtn:hover {
  cursor: pointer;
  border: none;
}
.version-msg {
  height: 120px;
  padding: 30px 0;
  text-align: center;
  font-size: 18px;
}
:deep(.el-dropdown-menu__item){
  border: 1px solid transparent;
}
:deep(.el-dropdown-menu__item:not(.is-disabled):hover){
  border: 1px solid #00c2de;
}
:deep(.el-dialog){
  min-width: 400px !important;
}
</style>
