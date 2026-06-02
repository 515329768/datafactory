import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function platformRelateList(param) {
  return http.$http.post(BaseUrl.platformRelateList, param, 'json')
}
export function platformFieldList(param) {
  return http.$http.post(BaseUrl.platformFieldList, param, 'json')
}
export function platformImportStrategyList(param) {
  return http.$http.post(BaseUrl.platformImportStrategyList, param, 'json')
}
export function platformFieldAdapterList(param) {
  return http.$http.post(BaseUrl.platformFieldAdapterList, param, 'json')
}
export function savePlatformFieldAdapter(param) {
  return http.$http.post(BaseUrl.savePlatformFieldAdapter, param, 'json')
}
export function savePlatformImportStrategy(param) {
  return http.$http.post(BaseUrl.savePlatformImportStrategy, param, 'json')
}
export function savePlatformRelate(param) {
  return http.$http.post(BaseUrl.savePlatformRelate, param, 'json')
}
