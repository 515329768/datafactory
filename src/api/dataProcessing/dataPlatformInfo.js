import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function platformRelateListApi(param) {
  return http.$http.get(BaseUrl.platformRelateListUrl, param, 'json')
}

export function platformEnumApi(param) {
  return http.$http.get(BaseUrl.platformEnumUrl, param, 'json')
}

export function protocolInfoApi(param) {
  return http.$http.get(BaseUrl.protocolInfoUrl, param, 'json')
}

export function deletePlatformRelateApi(param) {
  return http.$http.post(BaseUrl.deletePlatformRelateUrl, param, 'json')
}

export function validPlatformEnumApi(param) {
  return http.$http.get(BaseUrl.validPlatformEnumUrl, param, 'json')
}

export function addPlatformRelateApi(param) {
  return http.$http.post(BaseUrl.addPlatformRelateUrl, param, 'json')
}

export function platformFieldAdapterListApi(param) {
  return http.$http.post(BaseUrl.platformFieldAdapterListUrl, param, 'json')
}

export function savePlatformFieldAdapterApi(param) {
  return http.$http.post(BaseUrl.savePlatformFieldAdapterUrl, param, 'json')
}

export function platformFieldListApi(param) {
  return http.$http.get(BaseUrl.platformFieldListUrl, param, 'json')
}

export function fieldControlApi(param) {
  return http.$http.post(BaseUrl.fieldControlUrl, param, 'json')
}

export function autoNameApi(param) {
  return http.$http.get(BaseUrl.autoNameUrl, param, 'json')
}

export function saveProtocolInfoApi(param) {
  return http.$http.post(BaseUrl.saveProtocolInfoUrl, param, 'json')
}

export function getEnumListApi(url, param) {
  let enumListUrl = BaseUrl.getEnumListUrl.slice(0, -1)
  let baseUrl = `${enumListUrl}${url}`
  return http.$http.get(baseUrl, param, 'json')
}
