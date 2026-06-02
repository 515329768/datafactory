import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取限定词列表
export function getfieldDeterminer(param) {
  return http.$http.post(BaseUrl.getfieldDeterminerUrl, param, 'json')
}
export function getFilterObject(param) {
  return http.$http.get(BaseUrl.getFilterObjectUrl, param, 'json')
}
export function addOneData(param) {
  return http.$http.post(BaseUrl.addOneDataUrl, param, 'json')
}
export function upOneData(param) {
  return http.$http.post(BaseUrl.upOneDataUrl, param, 'json')
}
export function updateDeterminerState(param) {
  return http.$http.get(BaseUrl.updateDeterminerStateUrl, param, 'json')
}
export function getDNameByChinese(param) {
  return http.$http.get(BaseUrl.getDNameByChineseUrl, param, 'json')
}
export function getDeterminerId(param) {
  return http.$http.get(BaseUrl.getDeterminerIdUrl, param, 'json')
}
export function checkIsDeactivate(param) {
  return http.$http.get(BaseUrl.checkIsDeactivateUrl, param, 'json')
}
