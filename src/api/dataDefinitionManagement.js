import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'
// 获取一级分类信息
export function getStandardPrimaryClassifyData(mainClassify) {
  return http.$http.get(
    BaseUrl.getStandardPrimaryClassifyDataUrl,
    { mainClassify },
    'json'
  )
}
//新增的一级分类信息
export function getAnotherOrganizationClassifyData() {
  return http.$http.get(BaseUrl.getLabelTotalListUrl, 'json')
}
//数据要素筛选条件
export function getDataElementClassifyData() {
  return http.$http.get(BaseUrl.searchElementFilterUrl, 'json')
}
// 当一级目录改变时 获取二级目录的信息
export function getStandardSecondaryClassifyData(
  mainClassify,
  primaryClassifyCode
) {
  return http.$http.get(
    BaseUrl.getStandardSecondaryClassifyDataUrl,
    {
      mainClassify,
      primaryClassifyCode,
    },
    'json'
  )
}
//获取三级分类信息
export function getStandardThreeClassifyData(
  primaryClassifyCode,
  secondClassifyCode
) {
  return http.$http.get(
    BaseUrl.getStandardThreeClassifyDataUrl,
    {
      primaryClassifyCode,
      secondClassifyCode,
    },
    'json'
  )
}

//获取资源状态的数量
export function getResourceStatus() {
  return http.$http.get(BaseUrl.getResourceStatusUrl, {}, 'json')
}
// 获取汇总信息
export function getStandardPrimarySummaryTable(params) {
  return http.$http.post(
    BaseUrl.getStandardPrimarySummaryTableUrl,
    params,
    'json'
  )
}

// 导出列表
export function downloadSummaryTableExcel(param) {
  return http.$http.post(
    BaseUrl.downloadSummaryTableExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}

// 搜索的模糊匹配
export function queryConditionSuggestion(param) {
  return http.$http.get(BaseUrl.queryConditionSuggestionUrl, param, 'json')
}

// 根据tableId获取质量检测配置任务是否存在
export function checkDataCommonConfigByTableId(param) {
  return http.$http.get(
    BaseUrl.checkDataCommonConfigByTableIdUrl,
    param,
    'json'
  )
}

// 刷新已建表信息
export function refreshCreateTable(param) {
  return http.$http.post(BaseUrl.refreshCreateTableUrl, param, 'json')
}
// 获取数据处理相关信息
export function sourceRelationShipDataGet(param) {
  return http.$http.get(BaseUrl.sourceRelationShipDataGetUrl, param, 'json')
}
// 批量修改状态
export function objectStatusEdit(param) {
  return http.$http.post(BaseUrl.objectStatusEditUrl, param, 'json')
}
// 批量分类
export function objectClassifyEdit(param) {
  return http.$http.post(BaseUrl.objectClassifyEditUrl, param, 'json')
}
