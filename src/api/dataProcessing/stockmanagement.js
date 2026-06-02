import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function platformListApi(param) {
  return http.$http.get(BaseUrl.platformListUrl, param, 'json')
}

export function platformObj2Api(param) {
  return http.$http.get(BaseUrl.platformObj2Url, param, 'json')
}

export function existsPlatformEnumApi(param) {
  return http.$http.get(BaseUrl.existsPlatformEnumUrl, param, 'json')
}

export function addPlatformApi(param) {
  return http.$http.post(BaseUrl.addPlatformUrl, param, 'json')
}
