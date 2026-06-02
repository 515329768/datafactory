import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/******************************** 数据集管理 ********************************/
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
// 数据标准导出
export function downloadObjectInfo(param) {
  return http.$http.post(
    BaseUrl.downloadObjectInfo,
    param,
    'json',
    'arraybuffer'
  )
}
export function downloadObjectInfoSql(param) {
  return http.$http.post(
    BaseUrl.downloadObjectInfoSql,
    param,
    'json',
    'arraybuffer'
  )
}
export function importStandardExcel(param) {
  return http.$http.post(BaseUrl.importStandardExcel, param, 'json')
}

/******************************** 公共数据项管理 ********************************/
// 获取分组列表
export function searchGroupName(param) {
  return http.$http.get(BaseUrl.searchGroupName, param, 'json')
}
// 删除数据项分组
export function deleteOnePublicDataGroup(param) {
  return http.$http.get(BaseUrl.deleteOnePublicDataGroup, param, 'json')
}
// 查询数据项信息
export function searchPublicDataByGroupName(param) {
  return http.$http.get(BaseUrl.searchPublicDataByGroupName, param, 'json')
}
// 查询限定词下拉框信息
export function searchDeterminerNameList(param) {
  return http.$http.get(BaseUrl.searchDeterminerNameList, param, 'json')
}
// 查询数据项中文名下拉框信息
export function searchFieldChineseList(param) {
  return http.$http.get(BaseUrl.searchFieldChineseList, param, 'json')
}
// 保存
export function addOrUpdateOnePublicData(param) {
  return http.$http.post(BaseUrl.addOrUpdateOnePublicData, param, 'json')
}
// 导入
export function importPublicDataFieldExcel(param) {
  return http.$http.post(BaseUrl.importPublicDataFieldExcel, param, 'json')
}
// 导出
export function downloadPublicDataExcel(param) {
  return http.$http.post(
    BaseUrl.downloadPublicDataExcel,
    param,
    'json',
    'arraybuffer'
  )
}

/******************************** 建表信息管理 ********************************/
export function searchTableInfo(param) {
  return http.$http.post(BaseUrl.searchTableInfo, param, 'json')
}
export function getTableBuldingManageFilterInfo(param) {
  return http.$http.get(BaseUrl.getTableBuldingManageFilterInfo, param, 'json')
}
export function updateImportFlag(param) {
  return http.$http.post(BaseUrl.updateImportFlag, param, 'json')
}
export function getRefreshCreateTableStatus(param) {
  return http.$http.get(BaseUrl.getRefreshCreateTableStatus, param, 'json')
}
export function getStandardDataSet(param) {
  return http.$http.get(BaseUrl.getStandardDataSet, param, 'json')
}
export function getStandardDataItem(param) {
  return http.$http.get(BaseUrl.getStandardDataItem, param, 'json')
}
export function getTableBuldingManageDataResource(param) {
  return http.$http.get(
    BaseUrl.getTableBuldingManageDataResource,
    param,
    'json'
  )
}
export function getStoreTypeList(param) {
  return http.$http.get(BaseUrl.getStoreTypeList, param, 'json')
}
export function getProjectNameList(param) {
  return http.$http.get(BaseUrl.getProjectNameList, param, 'json')
}
export function getDetectedTableList(param) {
  return http.$http.get(BaseUrl.getDetectedTableList, param, 'json')
}
export function getDetectedFieldInfo(param) {
  return http.$http.post(BaseUrl.getDetectedFieldInfo, param, 'json')
}
export function getPartitionType(param) {
  return http.$http.get(BaseUrl.getPartitionType, param, 'json')
}
export function saveCreateTableInfo(param) {
  return http.$http.post(BaseUrl.saveCreateTableInfo, param, 'json')
}
export function getCreateTableInfo(param) {
  return http.$http.post(BaseUrl.getCreateTableInfo, param, 'json')
}
export function deleteObjectStore(param) {
  return http.$http.post(BaseUrl.deleteObjectStoreUrl, param, 'json')
}

export function downloadObjectStoreInfoExcel(param) {
  return http.$http.post(
    BaseUrl.downloadObjectStoreInfoUrl,
    param,
    'json',
    'arraybuffer'
  )
}
