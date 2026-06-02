import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取列表
export function getCodeTable(param) {
  return http.$http.get(BaseUrl.getCodeTableUrl, param, 'json')
}

// 多选删除
export function delAllSelectCode(param) {
  return http.$http.post(BaseUrl.delAllSelectCodeUrl, param, 'json')
}

// 单独删除
export function delCodeTable(param) {
  return http.$http.post(BaseUrl.delCodeTableUrl, param, 'json')
}

/////////配置页面接口

// 获取列表
export function getCodeValTable(param) {
  return http.$http.get(BaseUrl.getCodeValTableUrl, param, 'json')
}
// 保存
export function addOneCodeValMessage(param) {
  return http.$http.post(BaseUrl.addOneCodeValMessageUrl, param, 'json')
}

// 输入建议 代码集父ID
export function getCodeValIdList(param) {
  return http.$http.get(BaseUrl.getCodeValIdListUrl, param, 'json')
}

//  导入
export function uploadCodeValXlsFile(param) {
  return http.$http.post(BaseUrl.uploadCodeValXlsFileUrl, param, 'json')
}
// 导出
export function downloadStandardDictionaryFieldExcel(param) {
  return http.$http.post(
    BaseUrl.downloadStandardDictionaryFieldExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}

/******************************* 单位机构管理 ***********************/
export function unitOrganizationTree(param) {
  return http.$http.post(BaseUrl.unitOrganizationTree, param, 'json')
}
export function searchUnitOrganizationTable(param) {
  return http.$http.post(BaseUrl.searchUnitOrganizationTable, param, 'json')
}
export function deleteOneUnitOrganization(param) {
  return http.$http.get(BaseUrl.deleteOneUnitOrganization, param, 'json')
}
export function downloadUnitOrganization(param) {
  return http.$http.post(
    BaseUrl.downloadUnitOrganization,
    param,
    'json',
    'arraybuffer'
  )
}
export function getAreaInfo(param) {
  return http.$http.get(BaseUrl.getAreaInfo, param, 'json')
}
export function addOneUnitOrganization(param) {
  return http.$http.post(BaseUrl.addOneUnitOrganization, param, 'json')
}
export function updateOneUnitOrganization(param) {
  return http.$http.post(BaseUrl.updateOneUnitOrganization, param, 'json')
}
export function getLevelFilterObject() {
  return http.$http.get(BaseUrl.getLevelFilterObjectUrl, 'json')
}

/******************************* 原始字典管理 ***********************/
export function originalDictionaryTree(param) {
  return http.$http.get(BaseUrl.originalDictionaryTree, param, 'json')
}
export function searchValtextInfo(param) {
  return http.$http.get(BaseUrl.searchValtextInfo, param, 'json')
}
export function searchDictionaryListInfo(param) {
  return http.$http.get(BaseUrl.searchDictionaryListInfo, param, 'json')
}
export function searchDictionaryByIdAndName(param) {
  return http.$http.get(BaseUrl.searchDictionaryByIdAndName, param, 'json')
}
export function addOrUpdateOneOriginalDictionary(param) {
  return http.$http.post(
    BaseUrl.addOrUpdateOneOriginalDictionary,
    param,
    'json'
  )
}
export function deleteOneOriginalDictionary(param) {
  return http.$http.get(BaseUrl.deleteOneOriginalDictionary, param, 'json')
}
export function searchDictionaryValueListByCodeId(param) {
  return http.$http.get(
    BaseUrl.searchDictionaryValueListByCodeId,
    param,
    'json'
  )
}
export function downloadDictionaryFieldExcel(param) {
  return http.$http.post(
    BaseUrl.downloadDictionaryFieldExcel,
    param,
    'json',
    'arraybuffer'
  )
}
export function importDictionaryFieldExcel(param) {
  return http.$http.post(BaseUrl.importDictionaryFieldExcel, param, 'json')
}
export function downloadDictionaryExcelTemplate(param) {
  return http.$http.post(
    BaseUrl.downloadDictionaryExcelTemplate,
    param,
    'json',
    'arraybuffer'
  )
}
export function getOriginalDictionaryNameList() {
  return http.$http.get(BaseUrl.getOriginalDictionaryNameListUrl, 'json')
}
