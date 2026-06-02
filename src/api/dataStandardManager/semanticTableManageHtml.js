import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/**
 * 数据语义管理的接口
 */
// 获取列表
export function getSemanticTableManage(param) {
  return http.$http.get(BaseUrl.getSemanticTableManageUrl, param, 'json')
}

// 保存
export function addOneSemanticManage(param) {
  return http.$http.post(BaseUrl.addOneSemanticManageUrl, param, 'json')
}

// 删除多条
export function delAllSemanticManage(param) {
  return http.$http.post(BaseUrl.delAllSemanticManageUrl, param, 'json')
}
// 删除一条
export function delOneSemanticManage(param) {
  return http.$http.post(BaseUrl.delOneSemanticManageUrl, param, 'json')
}
// 查看元素编码
export function getMetadataDefineTableBySameid(param) {
  return http.$http.get(
    BaseUrl.getMetadataDefineTableBySameidUrl,
    param,
    'json'
  )
}

// 导入
export function uploadSemanticFile(param) {
  return http.$http.post(BaseUrl.uploadSemanticFileUrl, param, 'json')
}

//主体类型列表
export function getElementObjectList() {
  return http.$http.get(BaseUrl.searchAllElementObjectInfoUrl, 'json')
}

export function semanticTableExport(param) {
  return http.$http.post(BaseUrl.semanticTableExportUrl, param, 'json')
}
