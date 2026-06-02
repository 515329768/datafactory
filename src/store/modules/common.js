/*
 * @Author: your name
 * @Date: 2024-04-25 13:14:58
 * @LastEditTime: 2024-04-30 11:12:14
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance-v2.3.0\src\store\modules\common.js
 */
const common = {
  state: {
    mainTitle: '',
    treeData: {},
    firstLevel: '',
    secondLevel: '',
    dataResourceName: '',
    tabType: 'organization',
    reportIDOff: '',
    reportIDIn: '',
    num: 0,
    ETLJobList: {
      ETLJobID: '',
      ETLJobName: '',
      data: [],
    },
    reportDate: false,
    dialogSetVisible: false,
  },
  mutations: {
    REPORT_ID_OFF: (state, reportIDOff) => {
      state.reportIDOff = reportIDOff
    },
    REPORT_ID_IN: (state, reportIDIn) => {
      state.reportIDIn = reportIDIn
    },
    GET_TREE_DATA: (state, param) => {
      state.num++
      sessionStorage.setItem('firstLevel', param.firstLevel)
      sessionStorage.setItem('secondLevel', param.secondLevel)
      sessionStorage.setItem('dataResourceName', param.dataResourceName)
      sessionStorage.setItem('sourceID', param.sourceID)
      sessionStorage.setItem('sourceIDkey', param.sourceIDkey)
      sessionStorage.setItem('tabType', param.tabType)
      sessionStorage.setItem('levelIDkey', param.levelIDkey)
    },
    GET_ETL_JOB_LIST: (state, param) => {
      state.ETLJobList.ETLJobID = param.ETLJobID
      state.ETLJobList.ETLJobName = param.ETLJobName
      state.ETLJobList.data = param.data
    },
    REPORT_DATE: (state, param) => {
      state.reportDate = param
    },
    SET_MAIN_TITLE: (state, param) => {
      state.mainTitle = param
    },
    GET_MAIN_TITLE: (state, mainTitle) => {
      state.mainTitle = mainTitle
    },
    SET_DIALOG_VISIBLE: (state, param) => {
      state.dialogSetVisible = param
    },
  },
  actions: {
    reportIDOff({ commit }, reportID) {
      commit('REPORT_ID_OFF', reportID)
    },
    reportIDIn({ commit }, reportID) {
      commit('REPORT_ID_IN', reportID)
    },
    getTreeData({ commit }, param) {
      commit('GET_TREE_DATA', param)
    },
    getETLJobList({ commit }, param) {
      commit('GET_ETL_JOB_LIST', param)
    },
    setReportDate({ commit }, param) {
      commit('REPORT_DATE', param)
    },
    setMainTitle({ commit }, param) {
      commit('SET_MAIN_TITLE', param)
    },
    getMainTitle({ commit }, mainTitle) {
      commit('GET_MAIN_TITLE', mainTitle)
    },
    setdialogSetVisible({ commit }, dialogSetVisible) {
      commit('SET_DIALOG_VISIBLE', dialogSetVisible)
    },
  },
}

export default common
