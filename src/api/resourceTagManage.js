import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/** 获取左侧树 */
export function getLabelTreeData(param) {
  return http.$http.get(BaseUrl.getLabelTreeDataUrl, param, 'json')
}

/** 获取列表 */
export function getLabelManageData(param) {
  return http.$http.post(BaseUrl.getLabelManageDataUrl, param, 'json')
}
/** 获取标签下拉菜单 */
export function getLabelTypeList(param) {
  return http.$http.get(BaseUrl.getLabelTypeListUrl, param, 'json')
}
/** 获取常用组织分类下拉菜单 */
export function getClassidTypeList(param) {
  return http.$http.get(BaseUrl.getClassidTypeListUrl, param, 'json')
}

/** 删除 */
export function delLabelById(param) {
  return http.$http.get(BaseUrl.delLabelByIdUrl, param, 'json')
}
/** 导出 */
export function downloadLabelsTableExcel(param) {
  return http.$http.post(
    BaseUrl.downloadLabelsTableExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}
export function exportLabelsErrorMessage(param) {
  return http.$http.post(
    BaseUrl.exportLabelsErrorMessageUrl,
    param,
    'json',
    'arraybuffer'
  )
}

/** 模板下载 */
export function downloadTemplateExcel(param) {
  return http.$http.post(
    BaseUrl.downloadTemplateTagExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}
/** 保存 */
export function addUpdateLabelManageData(param) {
  return http.$http.post(BaseUrl.addUpdateLabelManageDataUrl, param, 'json')
}

/** 获取标签代码值 */
export function getLabelCodeByLevel(param) {
  return http.$http.get(BaseUrl.getLabelCodeByLevelUrl, param, 'json')
}

export function getLabelSelectByClassId(param) {
  return http.$http.get(BaseUrl.getLabelSelectByClassIdUrl, param, 'json')
}

export function getLabelManageByLabelCode(param) {
  return http.$http.post(BaseUrl.getLabelManageByLabelCodeUrl, param, 'json')
}

/** 验证同一个分类下(LABELLEVEL)标签代码值是否重复 */
export function checkLabelCodeIsExist(param) {
  return http.$http.get(BaseUrl.checkLabelCodeIsExistUrl, param, 'json')
}
