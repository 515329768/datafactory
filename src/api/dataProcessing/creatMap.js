import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getCreatMapListApi(param) {
  return http.$http.get(BaseUrl.getCreatMapListUrl, param, 'json')
}
export function getGroupCommonFieldMapping(param) {
  return http.$http.get(BaseUrl.getGroupCommonFieldMapping, param, 'json')
}

export function createFieldsMappingApi(param) {
  return http.$http.get(BaseUrl.createFieldsMappingUrl, param, 'json')
}

export function autoMappingByFieldCodeApi(param) {
  return http.$http.get(BaseUrl.autoMappingByFieldCodeUrl, param, 'json')
}

export function saveOrUpdateFieldMappingApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateFieldMappingUrl, param, 'json')
}
export function importFieldsMappingApi(param, paramsUrl) {
  return http.$http.post(
    `${BaseUrl.importFieldsMappingUrl}?sheet=${paramsUrl.sheet}&objRelateGuid=${paramsUrl.objRelateGuid}&groupId=${paramsUrl.groupId}`,
    param,
    'json'
  )
}

export function adjustPriorityApi(param) {
  return http.$http.post(BaseUrl.adjustPriorityUrl, param, 'json')
}

export function saveFieldValApi(param) {
  return http.$http.post(BaseUrl.saveFieldValUrl, param, 'json')
}

export function deleteExtractFieldApi(param) {
  return http.$http.post(BaseUrl.deleteExtractFieldUrl, param, 'json')
}

export function saveFilterRuleApi(param) {
  return http.$http.post(BaseUrl.saveFilterRuleUrl, param, 'json')
}

export function getFilterByDataApi(param) {
  return http.$http.get(BaseUrl.getFilterByDataUrl, param, 'json')
}

export function getRegListApi(param) {
  return http.$http.get(BaseUrl.getRegListUrl, param, 'json')
}

export function getRegDataApi(param) {
  return http.$http.get(BaseUrl.getRegDataUrl, param, 'json')
}

export function saveRegApi(param) {
  return http.$http.post(BaseUrl.saveRegUrl, param, 'json')
}

export function getAdapRulesApi(param) {
  return http.$http.get(BaseUrl.getAdapRulesUrl, param, 'json')
}
export function queryAdapRules(param) {
  return http.$http.get(BaseUrl.queryAdapRules, param, 'json')
}

export function getManufactorListApi(param) {
  return http.$http.get(BaseUrl.getManufactorListUrl, param, 'json')
}

export function saveAdapRulesApi(param) {
  return http.$http.post(BaseUrl.saveAdapRulesUrl, param, 'json')
}

export function importAdapRuleApi(param) {
  return http.$http.post(BaseUrl.importAdapRuleUrl, param, 'json')
}
export function exportAdapRuleApi(param) {
  return http.$http.get(BaseUrl.exportAdapRuleUrl, param, 'json', 'arraybuffer')
}

export function getDictionaryList(param) {
  return http.$http.get(BaseUrl.getDictionaryListUrl, param, 'json')
}
export function getDictionaryColumns(param) {
  return http.$http.get(BaseUrl.getDictionaryColumnsUrl, param, 'json')
}
export function getPageDataByDictionaryCondition(param) {
  return http.$http.post(
    BaseUrl.getPageDataByDictionaryConditionUrl,
    param,
    'json'
  )
}
export function getAdapterFieldList(param) {
  return http.$http.post(BaseUrl.getAdapterFieldListUrl, param, 'json')
}
export function saveAdapterDictionaryRules(param) {
  return http.$http.post(BaseUrl.saveAdapterDictionaryRulesUrl, param, 'json')
}
export function deleteAdapterDictionaryRules(param) {
  return http.$http.post(BaseUrl.deleteAdapterDictionaryRules, param, 'json')
}

// 字段关系-缺省值或固定值下拉框列表枚举
export function getDefaultOrFixedValueEnum() {
  return http.$http.get(BaseUrl.getDefaultOrFixedValueEnum, {}, 'json')
}
