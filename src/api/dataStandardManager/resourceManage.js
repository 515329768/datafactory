import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*数据格式定义*/
export function getDataPlatFormTypeVue(param) {
  return http.$http.get(BaseUrl.getDataPlatFormTypeVueUrl, param, 'json')
}

export function getPageUrl(param) {
  return http.$http.get(BaseUrl.getPageUrlUrl, param, 'json')
}

export function getJumpOrthePage(param) {
  return http.$http.get(BaseUrl.getJumpOrthePageUrl, param, 'json')
}

export function getAllStandardFieldJson(param) {
  return http.$http.get(BaseUrl.getAllStandardFieldJsonUrl, param, 'json')
}

export function checTableNamekIsExit(param) {
  return http.$http.get(BaseUrl.checTableNamekIsExitUrl, param, 'json')
}
export function saveResourceManageTable(param) {
  return http.$http.post(BaseUrl.saveResourceManageTableUrl, param, 'json')
}
export function getNewSourceIdById(param) {
  return http.$http.get(BaseUrl.getNewSourceIdByIdUrl, param, 'json')
}
export function getOrganizationTableId(param) {
  return http.$http.get(BaseUrl.getOrganizationTableIdUrl, param, 'json')
}

export function getEnFlagByChnType(param) {
  return http.$http.get(BaseUrl.getEnFlagByChnTypeUrl, param, 'json')
}
export function objectFieldEdit(param) {
  return http.$http.post(BaseUrl.objectFieldEditUrl, param, 'json')
}

/** 字段定义 */
export function getCommonColumn(param) {
  return http.$http.post(BaseUrl.getCommonColumnUrl, param, 'json')
}

/** 主页表单 */
export function resourceManageObjectDetail(param) {
  return http.$http.get(BaseUrl.resourceManageObjectDetailUrl, param, 'json')
}

/** 主页来源信息 */
export function getSourceRelationData(param) {
  return http.$http.get(BaseUrl.getSourceRelationDataUrl, param, 'json')
}

/** 级联下拉菜单 */
export function getAllClassifyLayui(param) {
  return http.$http.get(BaseUrl.getAllClassifyLayuiUrl, param, 'json')
}

export function buildTable(param) {
  return http.$http.post(BaseUrl.buildTableUrl, param, 'json')
}

/** 字段定义新增弹窗 */

// 获取对应大数据类型

export function getDataBaseType(param) {
  return http.$http.get(BaseUrl.getDataBaseTypeUrl, param, 'json')
}
// 字段定义
export function resourceManageObjectField(param) {
  return http.$http.get(BaseUrl.resourceManageObjectFieldUrl, param, 'json')
}
export function getTableInfo(param) {
  return http.$http.get(BaseUrl.getCreateTableInfoUrl, param, 'json')
}
//建表 获取数据中心
export function getDataCenter() {
  return http.$http.get(BaseUrl.getDataCenterUrl, 'json')
}

//获取数据源信息
export function getDataResourceInfo(param) {
  return http.$http.get(BaseUrl.getDataResourceInfoUrl, param, 'json')
}

export function getSchemaApproved(param) {
  return http.$http.get(BaseUrl.getSchemaApprovedUrl, param, 'json')
}

/** 字段分类 */
export function getAllFieldClassList(param) {
  return http.$http.get(BaseUrl.getAllFieldClassListUrl, param, 'json')
}

/** 关系数据元和融合单位数据元下拉框 */
export function getGadsjFieldByText(param) {
  return http.$http.get(BaseUrl.getGadsjFieldByTextUrl, param, 'json')
}
// 输入建议 元素编码
export function getCreateAddColumnModel(param) {
  return http.$http.get(BaseUrl.getCreateAddColumnModelUrl, param, 'json')
}

// 获取敏感分类下拉菜单
export function getSensitivityLevelSelect(param) {
  return http.$http.get(BaseUrl.getSensitivityLevelSelectUrl, param)
}

export function getAddColumnByInput(param) {
  return http.$http.get(BaseUrl.getAddColumnByInputUrl, param, 'json')
}

//获取安全分级码值
export function getSecurityLevel() {
  return http.$http.get(BaseUrl.searchSecurityLevelUrl)
}

// 获取默认行政区划代码
export function getDefaultXZQH() {
  return http.$http.get(BaseUrl.getDefaultXZQHUrl)
}

//获取字段定义的数据安全级别码值
export function getFieldSecurityLevel(param) {
  return http.$http.get(BaseUrl.searchFieldSecurityLevelUrl, param, 'json')
}

export function getDataResourceInformation(param) {
  return http.$http.get(BaseUrl.getDataResourceInformationUrl, param, 'json')
}
export function queryTableIsExist(param) {
  return http.$http.get(BaseUrl.queryTableIsExistUrl, param, 'json')
}
export function getResourceTableDataUrl(param) {
  return http.$http.get(BaseUrl.getResourceTableDataUrlUrl, param, 'json')
}
export function getResourceManageByApprovalId(param) {
  return http.$http.get(BaseUrl.getResourceManageByApprovalIdUrl, param, 'json')
}

export function getTableRegisterUrl(param) {
  return http.$http.get(BaseUrl.getTableRegisterUrlUrl, param, 'json')
}

/** 根据是否有sourceId判断字段定义的限定词是否可以编辑 */
export function searchObjectBySourceId(param) {
  return http.$http.get(BaseUrl.searchObjectBySourceIdUrl, param, 'json')
}

/** 字段类型匹配 */

export function columnCorrespondClick(param) {
  return http.$http.post(BaseUrl.columnCorrespondClickUrl, param, 'json')
}
/** 生成SQL */
export function showCreateTableSql(param) {
  return http.$http.post(BaseUrl.showCreateTableSqlUrl, param, 'json')
}

export function createHuaWeiTable(param) {
  return http.$http.post(BaseUrl.createHuaWeiTableUrl, param, 'json')
}
export function getIsExitsFiledMessage(param) {
  return http.$http.get(BaseUrl.getIsExitsFiledMessageUrl, param, 'json')
}

/** 获取状态为05的限定词的中文名称列表 */
export function getDeterminerNameList(param) {
  return http.$http.get(BaseUrl.getDeterminerNameListUrl, param, 'json')
}

/** 来源关系 */

// 来源关系列表

export function sourceRelationShipDataGet(param) {
  return http.$http.get(BaseUrl.sourceRelationShipDataGetUrl, param, 'json')
}

// 新增来源关系弹窗
export function getFirstClassModeByMain(param) {
  return http.$http.get(BaseUrl.getFirstClassModeByMainUrl, param, 'json')
}
export function getSecondaryClassLayui(param) {
  return http.$http.get(BaseUrl.getSecondaryClassLayuiUrl, param, 'json')
}
export function createObjectTableSuggest(param) {
  return http.$http.get(BaseUrl.createObjectTableSuggestUrl, param, 'json')
}
export function getSysToSelect(param) {
  return http.$http.get(BaseUrl.getSysToSelectUrl, param, 'json')
}
export function getAllDataBaseByUrl(param) {
  return http.$http.get(BaseUrl.getAllDataBaseByUrlUrl, param, 'json')
}
export function getTableInfoForStandard(param) {
  return http.$http.get(BaseUrl.getTableInfoForStandardUrl, param, 'json')
}
export function initSourceFieldTable(param) {
  return http.$http.get(BaseUrl.initSourceFieldTableUrl, param, 'json')
}
export function getOrganizationRelationByTableName(param) {
  return http.$http.get(
    BaseUrl.getOrganizationRelationByTableNameUrl,
    param,
    'json'
  )
}
export function addTableColumnByEtl(param) {
  return http.$http.get(BaseUrl.addTableColumnByEtlUrl, param, 'json')
}
export function getSourceFieldColumnList(param) {
  return http.$http.post(BaseUrl.getSourceFieldColumnListUrl, param, 'json')
}
//新增来源关系，获取表英文名
export function getDetectedTablesName(param) {
  return http.$http.get(BaseUrl.getDetectedTablesNameInfoUrl, param, 'json')
}

/** 已建表信息  */
//已建表信息列表
export function getAllStandardTableCreatedList(param) {
  return http.$http.get(
    BaseUrl.getAllStandardTableCreatedListUrl,
    param,
    'json'
  )
}
/** 获取资产url */
export function getOrganizationDetailUrl(param) {
  return http.$http.get(BaseUrl.getOrganizationDetailUrlUrl, param, 'json')
}

/**对比 */
export function getColumnType(param) {
  return http.$http.get(BaseUrl.getColumnTypeUrl, param, 'json')
}

/** 对比列表 */
export function getCreatedFieldComparision(param) {
  return http.$http.post(BaseUrl.getCreatedFieldComparisionUrl, param, 'json')
}

/** 下拉菜单 */
export function editImportFlagSave(param) {
  return http.$http.post(BaseUrl.editImportFlagSaveUrl, param, 'json')
}

/** 刷新已建表 */
export function refreshCreateTable(param) {
  return http.$http.post(BaseUrl.refreshCreateTableUrl, param, 'json')
}

/** 刷新已建表(单表) */
export function refreshCreateTableOneTable(param) {
  return http.$http.post(BaseUrl.refreshCreateTableOneTableUrl, param, 'json')
}

export function saveFieldComparison(param) {
  return http.$http.post(BaseUrl.saveFieldComparisonUrl, param, 'json')
}

/** 跳转 */
export function getOrtherPageUrl(param) {
  return http.$http.get(BaseUrl.getOrtherPageUrlUrl, param, 'json')
}
export function requestDataHandle(param) {
  return http.$http.get(BaseUrl.requestDataHandleUrl, param, 'json')
}

export function getTableNameApprovedSearch(param) {
  return http.$http.get(BaseUrl.getTableNameApprovedSearchUrl, param, 'json')
}

/** 跳转elt */
export function checkTaskInfoBySourceId(param) {
  return http.$http.get(BaseUrl.checkTaskInfoBySourceIdUrl, param, 'json')
}
export function skipNewTask(param) {
  return http.$http.post(BaseUrl.skipNewTaskUrl, param, 'json')
}

/** 导入相关 **/
//导出模板
export function downloadTemplate() {
  return http.$http.post(BaseUrl.downloadTemplateUrl, {}, 'json', 'arraybuffer')
}
// 导入
export function uploadFile(param) {
  return http.$http.post(BaseUrl.uploadFileObjectFieldUrl, param, 'json')
}
