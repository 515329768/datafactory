import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 左侧树
export function createNationalCodeTableTree(param) {
  return http.$http.get(BaseUrl.createNationalCodeTableTreeUrl, param, 'json')
}

// 左侧树搜索建议
export function getCodeTextsQuery(param) {
  return http.$http.get(BaseUrl.getCodeTextsQueryUrl, param, 'json')
}

// 元素代码集
export function getFieldCodeTableQuery(param) {
  return http.$http.get(BaseUrl.getFieldCodeTableQueryUrl, param, 'json')
}

// 元素代码集值
export function getFieldCodeValTable(param) {
  return http.$http.get(BaseUrl.getFieldCodeValTableUrl, param, 'json')
}

// 元素代码集值建议
export function getValTextQuery(param) {
  return http.$http.get(BaseUrl.getValTextQueryUrl, param, 'json')
}
