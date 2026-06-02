/*
 * @Author: chengqiaoli
 * @Date: 2024-08-15 15:47:43
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-09-18 15:10:54
 * @Description:
 * @FilePath: \governance\src\api\dataProblem.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/** -------------------问题库管理-------------------------- */

// 问题数据来源列表
export function getDataSourceList(param) {
  return http.$http.get(BaseUrl.problemDBCfg.getDataSourceList, param, 'json')
}
// 问题类型列表
export function getProblemTypeList(param) {
  return http.$http.get(BaseUrl.problemDBCfg.getProblemTypeList, param, 'json')
}

// 程序标识列表
export function getProgramTypeEnum(param) {
  return http.$http.get(BaseUrl.problemDBCfg.programTypeEnum, param, 'json')
}

// 问题数据检索字段名列表
export function searchTypeEnum(param) {
  return http.$http.get(BaseUrl.problemDBCfg.searchTypeEnum, param, 'json')
}

// 问题数据推送配置回显
export function backDataPushCfg(param) {
  return http.$http.get(BaseUrl.problemDBCfg.backDataPushCfg, param, 'json')
}

// 问题数据存储配置回显
export function backDataStoreCfg(param) {
  return http.$http.get(BaseUrl.problemDBCfg.backDataStoreCfg, param, 'json')
}
// 导出当前问题数据列表
export function exportDataList(param) {
  return http.$http.get(
    BaseUrl.problemDBCfg.exportDataList,
    param,
    'json',
    'arraybuffer'
  )
}

// 问题数据列表
export function getProblemManageList(param) {
  return http.$http.post(
    BaseUrl.problemDBCfg.getProblemManageList,
    param,
    'json'
  )
}

// 保存问题数据推送配置
export function saveDataPushCfg(param) {
  return http.$http.post(BaseUrl.problemDBCfg.saveDataPushCfg, param, 'json')
}

// 保存问题数据存储配置
export function saveDataStoreCfg(param) {
  return http.$http.get(BaseUrl.problemDBCfg.saveDataStoreCfg, param, 'json')
}
