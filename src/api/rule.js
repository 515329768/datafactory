import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*规则库 规则信息列表*/
export function regularInfoList(params) {
  return http.$http.get(BaseUrl.regularInfoList, params, 'json')
}
/*规则信息添加接口*/
export function addOrModifyRegular(params) {
  return http.$http.post(BaseUrl.addOrModifyRegular, params, 'json')
}
/*删除规则*/
export function deleteRegular(ids) {
  return http.$http.post(
    BaseUrl.deleteRegular,
    {
      ids,
    },
    'json'
  )
}
/*规则名列表接口*/
export function regularNameList(params) {
  return http.$http.post(BaseUrl.regularNameList, params, 'json')
}
/*通过输入的值获取语义名称下拉菜单*/
export function getSemantemeName(params) {
  return http.$http.get(BaseUrl.getSemantemeName, params, 'json')
}

export function regularExport(params) {
  return http.$http.post(BaseUrl.regularExportUrl, params, 'json')
}

export function regularImport(params) {
  return http.$http.post(BaseUrl.regularImportUrl, params, 'json')
}

export function getCodeValueList(params) {
  return http.$http.get(BaseUrl.getCodeValueList, params, 'json')
}

export function getFieldIDList(params) {
  return http.$http.post(BaseUrl.getFieldIDList, params, 'json')
}

export function regularNameByFieldInfo(params) {
  return http.$http.post(BaseUrl.regularNameByFieldInfo, params, 'json')
}

export function checkRegularName(params) {
  return http.$http.post(BaseUrl.checkRegularName, params, 'json')
}

export function getRegularInfoByName(params) {
  return http.$http.get(BaseUrl.getRegularInfoByName, params, 'json')
}

export function updateRelateTask(params) {
  return http.$http.post(BaseUrl.updateRelateTask, params, 'json')
}
