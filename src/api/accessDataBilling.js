import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getDataReconciliationList(params) {
  return http.$http.post(BaseUrl.getDataReconciliationListUrl, params, 'json')
}

export function exportDataReconciliationList(param) {
  return http.$http.post(
    BaseUrl.exportDataReconciliationListUrl,
    param,
    'json',
    'arraybuffer'
  )
}

export function getCurrentBillStatistics() {
  return http.$http.post(BaseUrl.getCurrentBillStatisticsUrl, {}, 'json')
}

export function getHistoryBillStatistics(prams) {
  return http.$http.post(BaseUrl.getHistoryBillStatisticsUrl, prams, 'json')
}

export function getAccessDataCount(params) {
  return http.$http.post(BaseUrl.getAccessDataCountUrl, params, 'json')
}
export function getDataReconciliationDetailList(params) {
  return http.$http.post(
    BaseUrl.getDataReconciliationDetailListUrl,
    params,
    'json'
  )
}

export function exportDataReconciliationDetailList(param) {
  return http.$http.post(
    BaseUrl.exportDataReconciliationDetailListUrl,
    param,
    'json',
    'arraybuffer'
  )
}
