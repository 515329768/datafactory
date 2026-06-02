import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 标准信息
export function getNotifyStandInfo(params) {
  return http.$http.get(BaseUrl.getNotifyStandInfo, params, 'json')
}
export function deleteNotifyStandDataInfo(params) {
  return http.$http.post(BaseUrl.deleteNotifyStandDataInfo, params, 'json')
}
export function getNotifyStandFieldInfo(params) {
  return http.$http.get(BaseUrl.getNotifyStandFieldInfo, params, 'json')
}
export function saveNotifyStandFieldInfo(params) {
  return http.$http.post(BaseUrl.saveNotifyStandFieldInfo, params, 'json')
}
export function startAllNotifyStandDataInfo(params) {
  return http.$http.get(BaseUrl.startAllNotifyStandDataInfo, params, 'json')
}
export function startNotifyStandDataInfo(params) {
  return http.$http.get(BaseUrl.startNotifyStandDataInfo, params, 'json')
}
export function stopAllNotifyStandDataInfo(params) {
  return http.$http.get(BaseUrl.stopAllNotifyStandDataInfo, params, 'json')
}
export function stopNotifyStandDataInfo(params) {
  return http.$http.get(BaseUrl.stopNotifyStandDataInfo, params, 'json')
}
export function queryStandDataInfo(params) {
  return http.$http.get(BaseUrl.queryStandDataInfo, params, 'json')
}
export function addNotifyStandDataInfo(params) {
  return http.$http.post(BaseUrl.addNotifyStandDataInfo, params, 'json')
}
export function getNotifyStandOutTableName(params) {
  return http.$http.get(BaseUrl.getNotifyStandOutTableName, params, 'json')
}

// 平台信息
export function getNotifyPlatInfo(params) {
  return http.$http.get(BaseUrl.getNotifyPlatInfo, params, 'json')
}
export function saveNotifyPlatInfo(params) {
  return http.$http.post(BaseUrl.saveNotifyPlatInfo, params, 'json')
}
