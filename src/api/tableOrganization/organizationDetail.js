/*
 * @Author: chengqiaoli
 * @Date: 2024-07-05 17:31:07
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-07-10 15:40:35
 * @Description:
 * @FilePath: \governance\src\api\tableOrganization\organizationDetail.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*字段信息获取接口*/
export function getTableStructure(param) {
  return http.$http.post(BaseUrl.getTableStructureUrl, param, 'json')
}

/*样例数据获取接口*/
export function getTableExampleData(param) {
  return http.$http.post(BaseUrl.getTableExampleDataUrl, param, 'json')
}

//获取仓库信息
export function getDataResource(
  tableNameEn,
  tableProject,
  tableType,
  resourceId
) {
  return http.$http.post(
    BaseUrl.getDataResourceUrl,
    { tableNameEn, tableProject, tableType, resourceId },
    'json'
  )
}

// //获取家产信息
// export function getRegisterInfo(tableNameEn,tableProject,tableType){
//     return http.$http.post(
//         BaseUrl.getRegisterInfoUrl,
//         {tableNameEn,tableProject,tableType},
//         "json"
//     );
// }

//获取数据统计
export function getDataNum(tableNameEn, tableProject, tableType) {
  return http.$http.post(
    BaseUrl.getDataNumUrl,
    { tableNameEn, tableProject, tableType },
    'json'
  )
}

//获取resourceId
export function getResourceId(tableNameEn, tableProject, tableType) {
  return http.$http.post(
    BaseUrl.getResourceIdUrl,
    { tableNameEn, tableProject, tableType },
    'json'
  )
}

//获取数据统计
export function getTableOrganizationInfo(tableNameEn, tableProject, tableType) {
  return http.$http.post(
    BaseUrl.getTableOrganizationInfoUrl,
    { tableNameEn, tableProject, tableType },
    'json'
  )
}

/*数据量统计接口*/
export function getDataCountStatistics(param) {
  return http.$http.post(BaseUrl.getDataCountStatisticsUrl, param, 'json')
}

/*数据历程搜索*/
export function dateProcessDataNameSuggest(params) {
  return http.$http.get(BaseUrl.dateProcessDataNameSuggestUrl, params, 'json')
}
/*数据历程下拉菜单获取*/
export function getProcessSelect(params) {
  return http.$http.get(BaseUrl.getProcessSelectUrl, params, 'json')
}
/*数据历程列表获取*/
export function getProcessList(params) {
  return http.$http.get(BaseUrl.getProcessListUrl, params, 'json')
}
