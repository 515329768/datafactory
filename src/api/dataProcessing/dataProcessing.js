import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getInputObjectList(param) {
  return http.$http.get(BaseUrl.getInputObjectListUrl, param, 'json')
}

export function getOutputObjectList(param) {
  return http.$http.get(BaseUrl.getOutputObjectListUrl, param, 'json')
}

export function getInputObjectRelateList(param) {
  return http.$http.get(BaseUrl.getInputObjectRelateListUrl, param, 'json')
}

export function getRulesInfoApi(param) {
  return http.$http.get(BaseUrl.getRulesInfoUrl, param, 'json')
}

// 删除单条映射接口操作
export function deleteInputObjectRelate(param) {
  return http.$http.get(BaseUrl.deleteInputObjectRelateUrl, param, 'json')
}

// 启用配置
export function restart(param) {
  return http.$http.get(BaseUrl.restartUrl, param, 'json')
}

// 获取源协议系统
export function getSysEnum(param) {
  return http.$http.get(BaseUrl.getSysEnumUrl, param, 'json')
}

// 获取源协议名称
export function getSource(param) {
  return http.$http.get(BaseUrl.getInputObjectListBySysUrl, param, 'json')
}

// 获取目标协议名称
export function getOutputObjectListBySysApi(param) {
  return http.$http.get(BaseUrl.getOutputObjectListBySysUrl, param, 'json')
}

// 获取源协议来源厂商
export function getsourceVendorListsApi(param) {
  return http.$http.get(BaseUrl.getInputObjectSourceUrl, param, 'json')
}

// 创建映射
export function createInputObjectRelate(param) {
  return http.$http.post(BaseUrl.createInputObjectRelateUrl, param, 'json')
}

export function getInputObjectRelateNodeListApi(param) {
  return http.$http.post(BaseUrl.getInputObjectRelateNodeListUrl, param, 'json')
}

export function restartApi(param) {
  return http.$http.get(BaseUrl.restartUrl, param, 'json')
}
export function refurbish(param) {
  return http.$http.get(BaseUrl.refurbishUrl, param, 'json')
}
// 公共字段
export function getCommonFieldList(param) {
  return http.$http.post(BaseUrl.getCommonFieldListUrl, param, 'json')
}
export function getCommonFieldsInfo(param) {
  return http.$http.get(BaseUrl.getCommonFieldsInfoUrl, param, 'json')
}
export function getDefaultFixValueEnum(param) {
  return http.$http.get(BaseUrl.getDefaultFixValueEnumUrl, param, 'json')
}
export function deleteFieldRule(param) {
  return http.$http.post(BaseUrl.deleteFieldRuleUrl, param, 'json')
}
export function saveFieldRule(param) {
  return http.$http.post(BaseUrl.saveFieldRuleUrl, param, 'json')
}
// 数据处理列表
export function queryObjectRelateList(param) {
  return http.$http.get(BaseUrl.queryObjectRelateList, param, 'json')
}

// 导入引入配置
export function exportDictionaryAdapter(param) {
  return http.$http.get(
    BaseUrl.exportDictionaryAdapterUrl,
    param,
    'json',
    'arraybuffer'
  )
}
export function importDictionaryAdapter(param) {
  return http.$http.post(
    BaseUrl.importDictionaryAdapterUrl,
    param,
    'json',
    'arraybuffer'
  )
}

// 启用配置管理-模块类型枚举
export function standardizeCfgModuleTypeEnum(param) {
  return http.$http.get(BaseUrl.standardizeCfgModuleTypeEnum, param, 'json')
}
// 启用配置管理-查询节点信息复制地址复制文档
export function standardizeCfgQueryNodeInfo(param) {
  return http.$http.post(BaseUrl.standardizeCfgQueryNodeInfo, param, 'json')
}
// 启用配置管理-启用配置
export function refreshConfig(param) {
  return http.$http.post(BaseUrl.refreshConfig, param, 'json')
}
// 启用配置管理-运行状态枚举
export function standardizeCfgServiceStatusEnum(param) {
  return http.$http.get(BaseUrl.standardizeCfgServiceStatusEnum, param, 'json')
}
