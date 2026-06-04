import { createRouter, createWebHistory } from 'vue-router'
import { stringifyQuery, parseQuery } from './utils/query'
/* Layout */
// Vite: dynamic route loading via import.meta.glob
const viewModules = import.meta.glob('@/views/**/*.vue')
const _import = (file) => viewModules["/src/views/" + file + ".vue"] //获取组件的方法
import Layout from '@/views/layout'
import { getNewNavBarData } from '@/api/navAllData'

import { getLoginInfo } from '@/api/login.js'
import store from '@/store/index'
import { routeArr } from './config'

// Router 4 uses createRouter(), no Vue.use() needed
let fakeRouter = []
var constantRouterMap = []

getNavAllData()

function _getLoginInfo() {
  return new Promise((resolve, reject) => {
    getLoginInfo()
      .then((res) => {
        const operateAuthStr = res.data ? res.data.operateAuth : ''
        const operateAuth = operateAuthStr ? JSON.parse(operateAuthStr) : []
        let operateObj = {}
        operateAuth.forEach((item) => {
          operateObj[item.module] = item.function
        })
        store.commit('permission/SET_OPERATE_AUTH', operateObj)
        resolve(res)
      })
      .catch((err) => {
        reject(err)
      })
  })
}

const createNewRouter = () =>
  createRouter({
    history: createWebHistory('/governance/'),
    stringifyQuery: stringifyQuery, // 序列化query参数
    parseQuery: parseQuery, // 反序列化query参数
    scrollBehavior: () => ({
      y: 0,
    }),
    routes: constantRouterMap,
  })

const router = createNewRouter()

function _getNewNavBarData() {
  return new Promise((resolve, reject) => {
    // fakeRouter = routeArr;

    // constantRouterMap = filterAsyncRouter(routeArr);
    // router.options.routes = constantRouterMap;
    // constantRouterMap.forEach((route) => router.addRoute(route));
    // global.antRouter = constantRouterMap;
    // resolve(routeArr);

    getNewNavBarData({})
      .then((res) => {
        fakeRouter = res.data
        constantRouterMap = filterAsyncRouter(fakeRouter)
        router.options.routes = constantRouterMap
        router.addRoutes(constantRouterMap)
        global.antRouter = constantRouterMap
        console.info("getNewNavBarData:" + global.antRouter);
        resolve(res)
      })
      .catch((err) => {
        reject(err)
      })
  })
}

async function getNavAllData() {
  try {
    
    const res = await _getLoginInfo()
    const { userId, userName, isAdmin } = (res && res.data) || {
      userId: '',
      userName: '',
      isAdmin: '',
    }
    store.commit('user/SET_USERINFO', { userId, userName, isAdmin })
    sessionStorage.setItem('userName', userName)
    sessionStorage.setItem('userId', userId)
    sessionStorage.setItem('isAdmin', isAdmin)
    console.info("await getNavAllData:" + global.antRouter);
    await _getNewNavBarData()
  } catch (error) {
    console.log(error)
  }
}

function filterAsyncRouter(asyncRouterMap) {
  //遍历后台传来的路由字符串，转换为组件对象
  let accessedRouters = null
  try {
    accessedRouters = asyncRouterMap.filter((route) => {
      if (route.component) {
        if (route.component === 'Layout') {
          //Layout组件特殊处理
          route.component = Layout
        } else if (
          route.component.indexOf('http') !== -1 ||
          route.component.indexOf('https') !== -1
        ) {
          route.path = route.component
          route.component = Layout
        } else {
          route.component = _import(route.component.trim())
        }
      }

      if (route.children && route.children.length) {
        route.children = filterAsyncRouter(route.children)
      }
      return true
    })
  } catch (e) {
    console.log('filterAsyncRouter:' + e)
  }
  return accessedRouters
}

export function resetRouter() {
  const newRouter = createNewRouter()
  router.matcher = newRouter.matcher // reset router
}
export default router
