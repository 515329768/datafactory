import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/** -------------------数据质量知识库列表页-------------------------- */
/*
 *
 * @ 获取数据质量知识库列表
 */
export function getDataQualityKonwledgeList(param) {
  return http.$http.get(BaseUrl.getDataQualityKonwledgeListUrl, param, 'json')
}
/*
 *
 * @ 删除数据质量知识库数据
 */
export function deleteDataQualityKonwledge(param) {
  return http.$http.get(BaseUrl.deleteDataQualityKonwledgeUrl, param, 'json')
}
/*
 *
 * @ 数据质量知识库搜索联系
 */
export function dataNameQualitySuggestions(param) {
  return http.$http.get(BaseUrl.dataNameQualitySuggestionsUrl, param, 'json')
}

/*
 *
 * @ 获取组织分类
 */
export function getOrganizeFilters(param) {
  return http.$http.get(BaseUrl.getOrganizeFiltersUrl, param, 'json')
}

/*
 *
 * @ 获取来源分类
 */
export function getOriginFilters(param) {
  return http.$http.get(BaseUrl.getOriginFiltersUrl, param, 'json')
}
/*
 *
 * @ 获取配置人员
 */
export function getConfigUserFilters(param) {
  return http.$http.get(BaseUrl.getConfigUserFiltersUrl, param, 'json')
}

/** -------------------数据质量知识库配置页-------------------------- */
/*
 *
 * @ 获取数据名称下拉菜单
 */
export function getQualityTableInfo(param) {
  return http.$http.get(BaseUrl.getQualityTableInfoUrl, param, 'json')
}
/*
 *
 * @ 获取字段列表下拉
 */
export function getTableFields(param) {
  return http.$http.get(BaseUrl.getTableFieldsUrl, param, 'json')
}
/*
 *
 * @ 获取时间字段格式
 */
export function getDateFormat(param) {
  return http.$http.get(BaseUrl.getDateFormatUrl, param, 'json')
}

/*
 *
 * @ 配置保存
 */
export function saveOrUpdateConfig(param) {
  return http.$http.post(BaseUrl.saveOrUpdateConfigUrl, param, 'json')
}

/*
 *
 * @ 应用其他
 */
export function updateTask(param) {
  return http.$http.post(BaseUrl.updateTaskUrl, param, 'json')
}

/*
 *
 * @ 检测此数据可以创建哪些任务
 */
export function checkTableId(param) {
  return http.$http.get(BaseUrl.checkTableId, param, 'json')
}

/*
 * @ 创建任务
 */
export function createTask(param) {
  return http.$http.post(BaseUrl.createTask, param, 'json')
}
