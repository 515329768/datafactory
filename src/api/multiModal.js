/*
 * @Author: your name
 * @Date: 2025-08-07 13:48:30
 * @LastEditTime: 2025-08-20 13:28:05
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\api\multiModal.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 目标协议字段列表
export function getDstFieldList(param) {
  return http.$http.get(BaseUrl.multiModal.dstFieldList, param, 'json')
}
// 目标协议系统列表
export function getDstSysList(param) {
  return http.$http.get(BaseUrl.multiModal.dstSysList, param, 'json')
}
// 目标协议列表
export function getDstTableList(param) {
  return http.$http.get(BaseUrl.multiModal.dstTableList, param, 'json')
}

// 测试接口
export function textInterface(param) {
  return http.$http.get(BaseUrl.multiModal.ping, param, 'json')
}
// 平台类型列表
export function getPlatList(param) {
  return http.$http.get(BaseUrl.multiModal.platList, param, 'json')
}

// 数据处理类型列表
export function getProcessList(param) {
  return http.$http.get(BaseUrl.multiModal.processList, param, 'json')
}
// 源字段列表
export function getSrcFieldList(param) {
  return http.$http.get(BaseUrl.multiModal.srcFieldList, param, 'json')
}
// 源协议系统列表
export function getSrcSysList(param) {
  return http.$http.get(BaseUrl.multiModal.srcSysList, param, 'json')
}
// 源协议列表
export function getSrcTableList(param) {
  return http.$http.get(BaseUrl.multiModal.srcTableList, param, 'json')
}

// 删除入库规则
export function deleteExitRule(param) {
  return http.$http.post(BaseUrl.multiModal.deleteExitRule, param, 'json')
}

// 获取入库规则列表
export function getExitRuleList(param) {
  return http.$http.post(BaseUrl.multiModal.getExitRuleList, param, 'json')
}

// 保存入库规则
export function saveExitRule(param) {
  return http.$http.post(BaseUrl.multiModal.saveExitRule, param, 'json')
}

// 删除数据处理规则配置
export function delProcessRule(param) {
  return http.$http.post(BaseUrl.multiModal.delProcessRule, param, 'json')
}

// 获取数据处理规则配置列表
export function getProcessRuleList(param) {
  return http.$http.post(BaseUrl.multiModal.getProcessRuleList, param, 'json')
}

// 保存处理规则配置
export function saveProcessRule(param) {
  return http.$http.post(BaseUrl.multiModal.saveProcessRule, param, 'json')
}
// 删除数据映射配置
export function deleteRelateConfig(param) {
  return http.$http.post(BaseUrl.multiModal.deleteRelateConfig, param, 'json')
}
// 删除数据字段映射配置
export function deleteFieldRelate(param) {
  return http.$http.post(BaseUrl.multiModal.deleteFieldRelate, param, 'json')
}

// 数据映射配置列表
export function getRelateList(param) {
  return http.$http.post(BaseUrl.multiModal.getRelateList, param, 'json')
}

// 数据字段映射配置列表
export function getListFieldRelate(param) {
  return http.$http.post(BaseUrl.multiModal.getListFieldRelate, param, 'json')
}

// 保存数据映射配置
export function saveRelate(param) {
  return http.$http.post(BaseUrl.multiModal.saveRelate, param, 'json')
}

// 保存数据字段映射配置
export function saveFieldRelate(param) {
  return http.$http.post(BaseUrl.multiModal.saveFieldRelate, param, 'json')
}

// 删除筛选规则
export function deleteFilter(param) {
  return http.$http.post(BaseUrl.multiModal.deleteFilter, param, 'json')
}

// 导出筛选规则文件
export function exportFilter(param) {
  return http.$http.post(
    BaseUrl.multiModal.exportFilter,
    param,
    'json',
    'arraybuffer'
  )
}
// 导入筛选规则文件
export function importFilter(param) {
  return http.$http.post(BaseUrl.multiModal.importFilter, param, 'json')
}

// 数据筛选规则列表
export function getFilterList(param) {
  return http.$http.post(BaseUrl.multiModal.getFilterList, param, 'json')
}
// 保存筛选规则
export function saveFilter(param) {
  return http.$http.post(BaseUrl.multiModal.saveFilter, param, 'json')
}

// 导出筛选规则模板
export function downLoadFilterTemplate(param) {
  return http.$http.get(
    BaseUrl.multiModal.downLoadFilterTemplate,
    param,
    'json',
    'arraybuffer'
  )
}
// 固定值配置列表
export function getConstList(param) {
  return http.$http.get(BaseUrl.multiModal.getConstList, param, 'json')
}
