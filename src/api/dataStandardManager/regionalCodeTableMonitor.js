import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 左侧树
export function getCreateDMZDZWMTree(param) {
  return http.$http.get(BaseUrl.getCreateDMZDZWMTreeUrl, param, 'json')
}

// 左侧树搜索建议
export function getDmzdzwmQuery(param) {
  return http.$http.get(BaseUrl.getDmzdzwmQueryUrl, param, 'json')
}

// 代码类型
export function getCodeTableQuery(param) {
  return http.$http.get(BaseUrl.getCodeTableQueryUrl, param, 'json')
}

// 代码集值
export function getCodeValTableList(param) {
  return http.$http.get(BaseUrl.getCodeValTableListUrl, param, 'json')
}

// 代码集值建议
export function getDmmcQuery(param) {
  return http.$http.get(BaseUrl.getDmmcQueryUrl, param, 'json')
}

// 删除
export function codeValTableDelete(param) {
  return http.$http.get(BaseUrl.codeValTableDeleteUrl, param, 'json')
}

// 修改表格中内容
export function updateDMAndDMMC(param) {
  return http.$http.get(BaseUrl.updateDMAndDMMCUrl, param, 'json')
}

// 导入
export function importRegionalCodeData(param) {
  return http.$http.post(BaseUrl.importRegionalCodeDataUrl, param, 'json')
}
