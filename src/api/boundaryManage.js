import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 导出数据
export function exportBoundaryManage(param) {
  return http.$http.post(
    BaseUrl.exportBoundaryManageUrl,
    param,
    'json',
    'arraybuffer'
  )
}
// 边界名称的搜索提示框
export function getSearchNameSuggest(param) {
  return http.$http.get(BaseUrl.getBoundarySearchNameSuggestUrl, param, 'json')
}
// 新增和编辑数据
export function saveOrUpdateBoundaryData(param) {
  return http.$http.post(BaseUrl.saveOrUpdateBoundaryDataUrl, param, 'json')
}

// 查询数据
export function getBoundaryDataList(param) {
  return http.$http.get(BaseUrl.getBoundaryDataListUrl, param, 'json')
}

// 获取传输内容的相关信息
export function getChannelDataList(param) {
  return http.$http.get(BaseUrl.getChannelDataListUrl, param, 'json')
}
// 删除 通道数据  根据id值
export function deleteBoundaryById(param) {
  return http.$http.get(BaseUrl.deleteBoundaryByIdUrl, param, 'json')
}

export function exportTemplateFile(param) {
  return http.$http.post(
    BaseUrl.exportTemplateFileUrl,
    param,
    'json',
    'arraybuffer'
  )
}

//
export function exportBoundarySystemError(param) {
  return http.$http.post(
    BaseUrl.exportBoundarySystemErrorUrl,
    param,
    'json',
    'arraybuffer'
  )
}
