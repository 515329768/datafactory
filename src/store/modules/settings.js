/*
 * @Author: chengqiaoli
 * @Date: 2024-07-05 17:31:11
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-07-15 13:54:01
 * @Description:
 * @FilePath: \governance\src\store\modules\settings.js
 */
import defaultSettings from '@/settings'

const { showSettings, fixedHeader, sidebarLogo, tagsView, topBar } =
  defaultSettings

const state = {
  showSettings: showSettings,
  fixedHeader: fixedHeader,
  sidebarLogo: sidebarLogo,
  tagsView: tagsView,
  topBar: topBar,
}

const mutations = {
  CHANGE_SETTING: (state, { key, value }) => {
    if (state.hasOwnProperty(key)) {
      state[key] = value
    }
  },
}

const actions = {
  changeSetting({ commit }, data) {
    commit('CHANGE_SETTING', data)
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
