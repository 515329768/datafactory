import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取限定词信息
export function getDeterminerTableData(param) {
  return http.$http.post(BaseUrl.getDeterminerTableDataUrl, param, 'json')
}

// 获取数据元信息
export function getDataElementTableData(param) {
  return http.$http.post(BaseUrl.getDataElementTableDataUrl, param, 'json')
}

// 获取数据集信息
export function getDataSetTableData(param) {
  return http.$http.post(BaseUrl.getDataSetTableDataUrl, param, 'json')
}

// 获取过滤项
export function getHistoryVersionFilterObject(param) {
  return http.$http.get(BaseUrl.getHistoryVersionFilterObjectUrl, param, 'json')
}

//获取限定词历史信息
export function getOldDeterminer(param) {
  return http.$http.post(BaseUrl.getOldFiledDeterminerUrl, param, 'json')
}

//获取数据元历史信息
export function getOldSynlteField(param) {
  return http.$http.post(BaseUrl.getOldSynlteFieldUrl, param, 'json')
}

//获取数据集历史信息
export function getOldObject(param) {
  return http.$http.post(BaseUrl.getOldObjectUrl, param, 'json')
}
