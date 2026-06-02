import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/************************ 数据定义列表数据 **********************/
export function searchDataDefinitionTable(params) {
  return http.$http.post(BaseUrl.searchDataDefinitionTable, params, 'json')
}

/************************* 数据标准定义 ************************/
export function resourceManageObjectDetail(params) {
  return http.$http.get(BaseUrl.resourceManageObjectDetailUrl, params, 'json')
}
export function getDataResourceInformation(params) {
  return http.$http.get(BaseUrl.getDataResourceInformationUrl, params, 'json')
}
export function sourceRelationShipDataGet(params) {
  return http.$http.get(BaseUrl.sourceRelationShipDataGet, params, 'json')
}
export function resourceManageObjectField(params) {
  return http.$http.get(BaseUrl.resourceManageObjectFieldUrl, params, 'json')
}
export function getAllFieldClassList(params) {
  return http.$http.get(BaseUrl.getAllFieldClassListUrl, params, 'json')
}
export function searchFieldSecurityLevelList(params) {
  return http.$http.get(BaseUrl.searchFieldSecurityLevelUrl, params, 'json')
}
export function getGadsjFieldByText(params) {
  return http.$http.get(BaseUrl.getGadsjFieldByText, params, 'json')
}
export function searchSynlteFieldById(params) {
  return http.$http.get(BaseUrl.searchSynlteFieldById, params, 'json')
}
export function addTableColumnByEtl(params) {
  return http.$http.get(BaseUrl.addTableColumnByEtlUrl, params, 'json')
}
export function initSourceFieldTable(params) {
  return http.$http.get(BaseUrl.initSourceFieldTableUrl, params, 'json')
}
export function searchAllDataSetStandard(params) {
  return http.$http.get(BaseUrl.searchAllDataSetStandard, params, 'json')
}
export function getDataSetDetectSimilarResult(params) {
  return http.$http.post(
    BaseUrl.getDataSetDetectSimilarResultUrl,
    params,
    'json'
  )
}
export function searchDictionaryList(params) {
  return http.$http.get(BaseUrl.searchDictionaryList, params, 'json')
}
export function getDictionaryName(params) {
  return http.$http.get(BaseUrl.getDictionaryName, params, 'json')
}
export function getDataSetMapping(params) {
  return http.$http.get(BaseUrl.getDataSetMapping, params, 'json')
}
export function getObjectRelation(params) {
  return http.$http.post(BaseUrl.getObjectRelation, params, 'json')
}
export function dataFieldMapping(params) {
  return http.$http.post(BaseUrl.dataFieldMapping, params, 'json')
}
export function getColumnNameList(params) {
  return http.$http.get(BaseUrl.getColumnNameList, params, 'json')
}
export function saveResourceManageTable(params) {
  return http.$http.post(BaseUrl.saveResourceManageTableUrl, params, 'json')
}

/************************* 数据建表 ************************/
export function getDataCenter(params) {
  return http.$http.get(BaseUrl.getDataCenterUrl, params, 'json')
}
export function getDataPlatFormTypeVue(params) {
  return http.$http.get(BaseUrl.getDataPlatFormTypeVueUrl, params, 'json')
}
export function getDataResourceNameByCenterId(params) {
  return http.$http.get(BaseUrl.getDataResourceInfoUrl, params, 'json')
}
export function getSchemaApproved(params) {
  return http.$http.get(BaseUrl.getSchemaApprovedUrl, params, 'json')
}
export function getPartitionType(params) {
  return http.$http.get(BaseUrl.getPartitionType, params, 'json')
}
export function getColumnType(params) {
  return http.$http.get(BaseUrl.getColumnTypeUrl, params, 'json')
}
export function columnCorrespondClick(params) {
  return http.$http.post(BaseUrl.columnCorrespondClickUrl, params, 'json')
}
export function buildTable(params) {
  return http.$http.post(BaseUrl.buildTable, params, 'json')
}
export function createHuaWeiTable(params) {
  return http.$http.post(BaseUrl.createHuaWeiTable, params, 'json')
}
export function showCreateTableSql(params) {
  return http.$http.post(BaseUrl.showCreateTableSqlUrl, params, 'json')
}
