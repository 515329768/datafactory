import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function ftpTypeEnumApi(param) {
  return http.$http.get(BaseUrl.ftpTypeEnumUrl, param, 'json')
}

export function memoryConfigListApi(param) {
  return http.$http.get(BaseUrl.memoryConfigListUrl, param, 'json')
}

export function storeTypeEnumApi(param) {
  return http.$http.get(BaseUrl.storeTypeEnumUrl, param, 'json')
}

export function storeGroupsApi(param) {
  return http.$http.get(BaseUrl.storeGroupsUrl, param, 'json')
}

export function saveMemoryConfigApi(param) {
  return http.$http.post(BaseUrl.saveMemoryConfigUrl, param, 'json')
}

export function deleteMemoryConfigApi(param) {
  return http.$http.get(BaseUrl.deleteMemoryConfigUrl, param, 'json')
}

export function fileTypeEnumApi(param) {
  return http.$http.get(BaseUrl.fileTypeEnumUrl, param, 'json')
}

export function importMemConfigApi(param) {
  return http.$http.post(BaseUrl.importMemConfigUrl, param, 'json')
}

export function fieldSplitEnumApi(param) {
  return http.$http.get(BaseUrl.fieldSplitEnumUrl, param, 'json')
}

export function textFlagEnumApi(param) {
  return http.$http.get(BaseUrl.textFlagEnumUrl, param, 'json')
}
