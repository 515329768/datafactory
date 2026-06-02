/*
 * @Author: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @Date: 2024-07-16 09:42:53
 * @LastEditors: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
 * @LastEditTime: 2024-09-14 14:01:59
 * @FilePath: \governance231\src\api\applicationBloodManage.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取应用血缘个数
// export function searchSummaryData(param) {
//     return http.$http.get(BaseUrl.searchSummaryDataUrl, param, "json");
// }
// 获取应用血缘列表
// export function searchApplicationBloodTable(param) {
//     return http.$http.post(BaseUrl.searchApplicationBloodTableUrl, param, "json");
// }

// 搜索的模糊匹配
export function queryConditionSuggestionBlood(param) {
  return http.$http.get(BaseUrl.queryConditionSuggestionBloodUrl, param, 'json')
}

// 删除一条数据
// export function deleteApplicationBlood(param) {
//     return http.$http.post(BaseUrl.deleteApplicationBloodUrl, param, "json");
// }

// 删除多条数据
// export function deleteApplicationBloodList(param) {
//     return http.$http.post(BaseUrl.deleteApplicationBloodListUrl, param, "json");
// }

// 文件模板下载
// export function downloadTemplateExcel(param) {
//     return http.$http.post(BaseUrl.downloadTemplateExcelUrl, param, "json", "arraybuffer");
// }

// 导出
// export function exportTableExcel(param) {
//     return http.$http.post(BaseUrl.exportTableExcelUrl, param, "json", "arraybuffer");
// }

// 新增应用血缘
// export function addApplicationBlood(param) {
//     return http.$http.post(BaseUrl.addApplicationBloodUrl, param, "json");
// }

// 新增应用血缘管理中 系统名称 一级模块 二级模块点击后的筛选值
// export function queryApplicationFilterQuery(param) {
//     return http.$http.post(BaseUrl.queryApplicationFilterQueryUrl, param, "json");
// }

// 根据表英文名获取表中文名信息
// export function queryTableChByEn(param) {
//     return http.$http.get(BaseUrl.queryTableChByEnUrl, param, "json");
// }

export function getSummaryInfo(param) {
  return http.$http.get(BaseUrl.getSummaryInfoUrl, param, 'json')
}

export function reloadAppRelation() {
  return http.$http.get(BaseUrl.reloadAppRelationUrl, {}, 'json')
}

export function getAppSysInfo(param) {
  return http.$http.post(BaseUrl.getAppSysInfoUrl, param, 'json')
}

export function saveAppSysInfo(param) {
  return http.$http.post(BaseUrl.saveAppSysInfoUrl, param, 'json')
}

export function deleteAppSysInfo(param) {
  return http.$http.post(BaseUrl.deleteAppSysInfoUrl, param, 'json')
}

export function deleteAppSysList(param) {
  return http.$http.post(BaseUrl.deleteAppSysListUrl, param, 'json')
}

export function getAppColumnFilter(param) {
  return http.$http.post(BaseUrl.getAppColumnFilterUrl, param, 'json')
}

export function exportAppInfoExcel(param) {
  return http.$http.post(
    BaseUrl.exportAppInfoExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}

// 文件模板下载
export function exportAppTemplateExcel(param) {
  return http.$http.post(
    BaseUrl.exportAppTemplateExcelUrl,
    param,
    'json',
    'arraybuffer'
  )
}

export function getTableNameCn(param) {
  return http.$http.post(BaseUrl.getTableNameCnUrl, param, 'json')
}
