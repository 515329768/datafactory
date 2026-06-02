/*
 * @Author: chengqiaoli
 * @Date: 2024-07-05 17:31:11
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-07-12 14:10:39
 * @Description:
 * @FilePath: \governance\src\store\index.js
 */
import Vue from 'vue'
import Vuex from 'vuex'
import user from './modules/user'
import common from './modules/common'
import getters from './getters'
import permission from './modules/permission'
import app from './modules/app'
import settings from './modules/settings'
import tagsView from './modules/tagsView'
import dataAccess from './modules/dataAccess'
import dataStandardDefinition from './modules/dataStandardDefinition'

Vue.use(Vuex)
const store = new Vuex.Store({
  modules: {
    app,
    settings,
    permission,
    user,
    common,
    tagsView,
    dataAccess,
    dataStandardDefinition,
  },
  getters,
})

export default store
