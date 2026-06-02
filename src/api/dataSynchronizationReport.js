import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取数据同步报表的信息
export function queryDataSynchronizationTable(params) {
  return http.$http.post(
    BaseUrl.queryDataSynchronizationTableUrl,
    params,
    'json'
  )
}
//获取指定任务的同步日志信息
export function queryDataSynchronizationLog(params) {
  return http.$http.get(BaseUrl.queryDataSynchronizationLogUrl, params, 'json')
}

// 在历史日志查询结果展示过程中
export function queryHistoryTaskLog(params) {
  return http.$http.post(BaseUrl.queryHistoryTaskLogUrl, params, 'json')
}

// 数据同步报表导出
export function exportDataTable(params) {
  return http.$http.post(
    BaseUrl.exportDataTableUrl,
    params,
    'json',
    'arraybuffer'
  )
}

// 历史日志查询结果导出
export function exportHistoryTaskTable(params) {
  return http.$http.post(
    BaseUrl.exportHistoryTaskTableUrl,
    params,
    'json',
    'arraybuffer'
  )
}
