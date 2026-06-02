/*
 * @Author: chengqiaoli
 * @Date: 2024-09-14 09:07:42
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-06-24 16:12:51
 * @Description:
 * @FilePath: \governance\src\api\deliveryMonitoring.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 保存或更新差异率设置
export function saveOrUpdateDifferenceRate(params) {
  return http.$http.post(BaseUrl.saveOrUpdateDifferenceRate, params, 'json')
}
// 根据条件查询数据
export function queryStatInfoMonitor(params) {
  return http.$http.post(BaseUrl.queryStatInfoMonitor, params, 'json')
}

// 查询历史统计记录
export function queryHistoryStatInfo(params) {
  return http.$http.post(BaseUrl.queryHistoryStatInfo, params, 'json')
}

// 导出目前查询条件的所有记录
export function exportCurrentPage(params) {
  return http.$http.post(
    BaseUrl.exportCurrentPage,
    params,
    'json',
    'arraybuffer'
  )
}

// 获取当前地市枚举
export function getZJCityInfo(params) {
  return http.$http.get(BaseUrl.getZJCityInfo, params, 'json')
}

// 获取查询类型枚举
export function getQueryTypeEnum(params) {
  return http.$http.get(BaseUrl.getQueryTypeEnum, params, 'json')
}

// 获取差异率设置
export function getDifferenceRate(params) {
  return http.$http.get(BaseUrl.getDifferenceRate, params, 'json')
}

// 获取更新结果枚举
export function getUpdateResultEnum(params) {
  return http.$http.get(BaseUrl.getUpdateResultEnum, params, 'json')
}
