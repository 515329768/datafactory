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

// Build a lookup map from config.js routeArr for component path fallback
function buildComponentMap(routes, map = {}) {
  routes.forEach((route) => {
    const key = route.path.startsWith('/') ? route.path.substring(1) : route.path
    if (route.component && route.component !== 'Layout') {
      map[key] = route.component
    }
    if (route.children && route.children.length) {
      buildComponentMap(route.children, map)
    }
  })
  return map
}
const configComponentMap = buildComponentMap(routeArr)

// Build a reverse lookup: leaf folder/file name -> full module path
// e.g. "reconciliationMonitoring/index" -> "/src/views/page/dataJobs/dataReconciliation/distribute/reconciliationMonitoring/index.vue"
const moduleLookup = {}
for (const [modulePath] of Object.entries(viewModules)) {
  // Extract the meaningful suffix (last 2-3 segments) for fuzzy matching
  const match = modulePath.match(/\/([^/]+\/[^/]+)\.vue$/)
  if (match) {
    const suffix = match[1]
    if (!moduleLookup[suffix]) {
      moduleLookup[suffix] = modulePath
    }
  }
  // Also index by single filename for deeper matches
  const singleMatch = modulePath.match(/\/([^/]+)\.vue$/)
  if (singleMatch) {
    const name = singleMatch[1]
    if (!moduleLookup[name]) {
      moduleLookup[name] = modulePath
    }
  }
}

// Enhanced _import with multiple fallback strategies
function resolveComponent(file) {
  const trimmed = file.trim()
  // 1. Direct match
  let component = _import(trimmed)
  if (component) return component

  // 2. Fallback: search config.js map for matching path
  for (const [key, value] of Object.entries(configComponentMap)) {
    if (trimmed.endsWith(key) || key.endsWith(trimmed)) {
      component = _import(value)
      if (component) {
        console.warn(`[Router] Component path fallback: "${trimmed}" -> "${value}"`)
        return component
      }
    }
  }

  // 3. Fuzzy match: extract the last 2 path segments and look up in moduleLookup
  const lastTwo = trimmed.split('/').slice(-2).join('/')
  if (moduleLookup[lastTwo]) {
    component = viewModules[moduleLookup[lastTwo]]
    if (component) {
      console.warn(`[Router] Component fuzzy match: "${trimmed}" -> "${moduleLookup[lastTwo]}"`)
      return component
    }
  }

  // 4. Try last segment only (e.g. "index" or "HistoricalComparisonAnalysis")
  const lastOne = trimmed.split('/').pop()
  if (moduleLookup[lastOne]) {
    component = viewModules[moduleLookup[lastOne]]
    if (component) {
      console.warn(`[Router] Component fuzzy match (name only): "${trimmed}" -> "${moduleLookup[lastOne]}"`)
      return component
    }
  }

  console.warn(`[Router] Component not found: "${trimmed}"`)
  return null
}

// Create router with empty routes initially
const router = createRouter({
  history: createWebHistory('/governance'),
  stringifyQuery: stringifyQuery,
  parseQuery: parseQuery,
  scrollBehavior: () => ({
    y: 0,
  }),
  routes: [],
})

function filterAsyncRouter(asyncRouterMap) {
  let accessedRouters = null
  try {
    accessedRouters = asyncRouterMap.filter((route) => {
      // Vue Router 4: replace wildcard '*' with '/:pathMatch(.*)*'
      if (route.path === '*') {
        route.path = '/:pathMatch(.*)*'
        route.name = route.name === '*' ? 'pathMatch' : route.name
      }
      if (route.component) {
        if (route.component === 'Layout') {
          route.component = Layout
        } else if (
          route.component.indexOf('http') !== -1 ||
          route.component.indexOf('https') !== -1
        ) {
          route.path = route.component
          route.component = Layout
        } else {
          const comp = resolveComponent(route.component.trim())
          if (comp) {
            route.component = comp
          } else {
            // Skip routes with unresolved components
            return false
          }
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

// Initialize router: fetch backend data, add routes, then return router
export async function initRouter() {
  try {
    // 1. Get login info
    const res = await getLoginInfo()
    const operateAuthStr = res.data ? res.data.operateAuth : ''
    const operateAuth = operateAuthStr ? JSON.parse(operateAuthStr) : []
    let operateObj = {}
    operateAuth.forEach((item) => {
      operateObj[item.module] = item.function
    })
    store.commit('permission/SET_OPERATE_AUTH', operateObj)

    const { userId, userName, isAdmin } = (res && res.data) || {
      userId: '',
      userName: '',
      isAdmin: '',
    }
    store.commit('user/SET_USERINFO', { userId, userName, isAdmin })
    sessionStorage.setItem('userName', userName)
    sessionStorage.setItem('userId', userId)
    sessionStorage.setItem('isAdmin', isAdmin)

    // 2. Get nav bar data and add routes
    const navRes = await getNewNavBarData({})
    const fakeRouter = navRes.data
    const constantRouterMap = filterAsyncRouter(fakeRouter)
    constantRouterMap.forEach((route) => router.addRoute(route))
    global.antRouter = constantRouterMap
    console.info("getNewNavBarData:", constantRouterMap)
  } catch (error) {
    console.log('initRouter error:', error)
  }

  return router
}

export function resetRouter() {
  const newRouter = createRouter({
    history: createWebHistory('/governance'),
    routes: [],
  })
  router.matcher = newRouter.matcher
}

export default router
