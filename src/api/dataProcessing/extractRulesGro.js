import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

//查询规则组
export function getExtractListApi(param) {
  return http.$http.get(BaseUrl.getExtractListUrl, param, 'json')
}

export function getExtractFieldListApi(param) {
  return http.$http.post(BaseUrl.getExtractFieldListUrl, param, 'json')
}
export function importExtractApi(param) {
  return http.$http.post(BaseUrl.importExtractUrl, param, 'json')
}
export function deleteExtractGroupApi(param) {
  return http.$http.get(BaseUrl.deleteExtractGroupUrl, param, 'json')
}
