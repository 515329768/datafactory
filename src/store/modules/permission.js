/*
 * @Author: your name
 * @Date: 2024-04-25 13:14:58
 * @LastEditTime: 2024-05-24 16:35:05
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance-v2.3.0\src\store\modules\permission.js
 */
// import { constantRouterMap } from '@/router'

const state = {
  routes: [],
  addRoutes: [],
  currentRoutes: {},
  operateAuth: {},
}

const mutations = {
  SET_ROUTES: (state, routes) => {
    state.addRoutes = routes
    state.routes = global.antRouter.concat(routes)
  },
  SET_CURRENT_ROUTES: (state, routes) => {
    state.currentRoutes = routes
  },
  SET_OPERATE_AUTH: (state, operateAuth) => {
    state.operateAuth = operateAuth
  },
}

export default {
  namespaced: true,
  state,
  mutations,
}
