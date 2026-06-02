/*
 * @Author: chengqiaoli
 * @Date: 2024-09-20 10:22:32
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-10-20 16:37:26
 * @Description:
 * @FilePath: \governance\src\api\distributeAccount\index.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/************************** 数据下发对账监控 ******************************/

// 获取下发对账统计分页列表
export function getPageIssueBill(params) {
  return http.$http.post(BaseUrl.getPageIssueBill, params, 'json')
}

// 历史对账列表
export function getIssueHistoryBill(params) {
  return http.$http.post(BaseUrl.getIssueHistoryBill, params, 'json')
}

// 基线时间列表
export function getPageBaseTime(params) {
  return http.$http.post(BaseUrl.getPageBaseTime, params, 'json')
}

// 保存或修改基线时间
export function saveOrUpdateBaseTime(params) {
  return http.$http.post(BaseUrl.saveOrUpdateBaseTime, params, 'json')
}

// 删除一条基线时间
export function deleteOneBaseTime(params) {
  return http.$http.post(BaseUrl.deleteOneBaseTime, params, 'json')
}

// 快速操作基线时间
export function quickMultiBaseTime(params) {
  return http.$http.post(BaseUrl.quickMultiBaseTime, params, 'json')
}

// 获取数据接收方过滤项
export function getAcceptCity(params) {
  return http.$http.get(BaseUrl.getAcceptCity, params, 'json')
}

export function exportIssueStatistics(params) {
  return http.$http.post(BaseUrl.exportIssueStatistics, params, 'json', 'blob')
}
// 删除下发对账数据
export function deleteTaskInfo(params) {
  return http.$http.get(BaseUrl.deleteTaskInfo, params, 'json')
}
