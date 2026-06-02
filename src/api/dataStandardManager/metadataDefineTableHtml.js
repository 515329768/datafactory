import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取列表
export function getMetadataDefineTable(param) {
  return http.$http.get(BaseUrl.getMetadataDefineTableUrl, param, 'json')
}

// 获取关联表
export function getAllTableName(param) {
  return http.$http.get(BaseUrl.getAllTableNameUrl, param, 'json')
}

// 获取代码表信息
export function getCodeValTableOld(param) {
  return http.$http.get(BaseUrl.getCodeValTableOldUrl, param, 'json')
}
