import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取数据中心列表
export function getDataCenterList(param) {
  return http.$http.post(BaseUrl.getDataCentersUrl, param, 'form')
}

// 保存数据中心
export function saveOrUpdateDataCenter(param) {
  return http.$http.post(BaseUrl.saveOrUpdateDataCenterUrl, param, 'json')
}

// 删除数据中心
export function deleteDataCenter(param) {
  return http.$http.delete(BaseUrl.deleteDataCenterUrl, param, 'form')
}

// 查看数据中心
export function getDataCenterById(param) {
  return http.$http.get(BaseUrl.getDataCenterByIdUrl, param, 'json')
}
