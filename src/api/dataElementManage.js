import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取数据元列表
export function searchAllTable(param) {
  return http.$http.post(BaseUrl.searchAllTableUrl, param, 'json')
}
// 获取页面中筛选条件
export function getFilterFieldObject(param) {
  return http.$http.get(BaseUrl.getFilterFieldObjectUrl, param, 'json')
}

// 搜索建议
export function getSearchNameSuggest(param) {
  return http.$http.get(BaseUrl.getSearchNameSuggestUrl, param, 'json')
}
export function delObjectByFieldId(param) {
  return http.$http.get(BaseUrl.delObjectByFieldIdUrl, param, 'json')
}
export function addObject(param) {
  return http.$http.post(BaseUrl.addObjectUrl, param, 'json')
}
export function updateObject(param) {
  return http.$http.post(BaseUrl.updateObjectUrl, param, 'json')
}
export function publishObjectByFieldId(param) {
  return http.$http.post(BaseUrl.publishObjectByFieldIdUrl, param, 'json')
}
//获取语义类型下拉列表信息
export function getSameWordList(param) {
  return http.$http.get(BaseUrl.getSameWordListUrl, param, 'json')
}
export function getSimChinese(param) {
  return http.$http.get(BaseUrl.getSimChineseUrl, param, 'json')
}
// 获取新增弹窗里的一些下拉菜单
export function getSelectObjectByName(param) {
  return http.$http.get(BaseUrl.getSelectObjectByNameUrl, param, 'json')
}

// 获取中文全拼
export function getFullChineseByName(param) {
  return http.$http.get(BaseUrl.getFullChineseByNameUrl, param, 'json')
}

//厂商信息
export function searchValtextInfo(param) {
  return http.$http.get(BaseUrl.searchValtextInfoUrl, param, 'json')
}

//获取数据安全分级
export function getSecurityLevelList() {
  return http.$http.get(BaseUrl.searchSecurityListUrl)
}

// 获取代码表信息
export function getCodeValTableOld(param) {
  return http.$http.get(BaseUrl.getCodeValTableOldUrl, param, 'json')
}
// 发布、停用
export function updateSynlteFieldStatus(param) {
  return http.$http.post(BaseUrl.updateSynlteFieldStatus, param, 'json')
}
// 数据元导出sql
export function downloadSynlteFieldSql(param) {
  return http.$http.post(
    BaseUrl.downloadSynlteFieldSql,
    param,
    'json',
    'arraybuffer'
  )
}
// 数据元导出excel
export function downloadSynlteFieldExcel(param) {
  return http.$http.post(
    BaseUrl.downloadSynlteFieldExcel,
    param,
    'json',
    'arraybuffer'
  )
}
// 导入
export function importSynlteFieldExcel(param) {
  return http.$http.post(BaseUrl.importSynlteFieldExcel, param, 'json')
}
// 导入
export function clearImportSynlteFieldExcel(param) {
  return http.$http.post(BaseUrl.clearImportSynlteFieldExcel, param, 'json')
}
