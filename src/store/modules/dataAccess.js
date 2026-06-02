/*
 * @Author: your name
 * @Date: 2024-04-25 13:14:58
 * @LastEditTime: 2025-12-24 14:01:05
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance-v2.3.0\src\store\modules\dataAccess.js
 */

const state = {
  defaultSourceSysNo: '',
  defaultSourceCode: '',
  defaultSourceProtocol: '',
  dataSourceName: '',
  goProcessBtnDisabled: false,
  goProcessFn: false,
}

const mutations = {
  SET_FILENAME_CONSISTENT: (state, view) => {
    state.defaultSourceSysNo = view.sourceSysNo || ''
    state.defaultSourceCode = view.sourceCode || ''
    state.defaultSourceProtocol = view.sourceProtocol || ''
  },
  SET_DATA_SOURCE_NAME: (state, val) => {
    state.dataSourceName = val
  },
  SET_DATA: (state, obj) => {
    if (obj && obj.key) {
      state[obj.key] = obj.val
    }
  },
}

const actions = {
  async defaultFileNameConsistent({ commit }, params) {
    commit('SET_FILENAME_CONSISTENT', params || {})
  },
  setDataSourceName({ commit }, val) {
    commit('SET_DATA_SOURCE_NAME', val)
  },
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
