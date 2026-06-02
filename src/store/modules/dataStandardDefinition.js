const state = {
  dataLevel: '', // 数据分级
  storageTableStatus: '', // 使用状态
  isCreate: false,
  dataSourceName: '', // 数据集中文名
  tableId: '', // 数据集编码
  objectId: '',
  dataItemLoading: false,
  sourceTableData: [], // 数据项定义---原始数据来源信息
}

const mutations = {
  SET_DATA_LEVEL: (state, view) => {
    state.dataLevel = view
  },
  SET_STORAGE_STATUS: (state, view) => {
    state.storageTableStatus = view || ''
  },
  SET_DATASET_INFO: (state, view) => {
    state.dataSourceName = view.dataSourceName
    state.tableId = view.tableId
    state.objectId = view.objectId
    state.isCreate = !view.objectId
  },
  SET_SOURCE_DATA: (state, view) => {
    state.sourceTableData = view || []
  },
  SET_DATAITEM_LOADING: (state, view) => {
    state.dataItemLoading = view
  },
  // 清空存储值
  CLEAR_INIT_DATA: (state, view) => {
    state.dataLevel = ''
    state.storageTableStatus = ''
    state.dataSourceName = ''
    state.tableId = ''
    state.objectId = ''
    state.isCreate = false
    state.dataItemLoading = false
    state.sourceTableData = []
  },
}

const actions = {}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
}
