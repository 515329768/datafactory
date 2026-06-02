/*
 * @Author: your name
 * @Date: 2025-11-12 14:06:24
 * @LastEditTime: 2025-11-14 11:04:27
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\api\qualityHome\index.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*********************** 数据质量首页 *****************************/
// 首页的四张统计卡片
export function queryStaticsTotal(param) {
  return http.$http.get(BaseUrl.qualityHome.staticsTotal, param, 'json')
}
// 质量告警趋势
export function getAlarmTrend(param) {
  return http.$http.get(BaseUrl.qualityHome.getAlarmTrend, param, 'json')
}

// 质量告警Top10
export function getAlarmTop(param) {
  return http.$http.get(BaseUrl.qualityHome.getAlarmTop, param, 'json')
}
// 质量重点表格数据
export function getImportantDQCList(param) {
  return http.$http.get(BaseUrl.qualityHome.getImportantDQCList, param, 'json')
}

// 删除关注按钮
export function delImportantDQCResult(param) {
  return http.$http.post(
    BaseUrl.qualityHome.delImportantDQCResult,
    param,
    'json'
  )
}

// 过滤-治理过程
export function getGovernStatus(param) {
  return http.$http.get(BaseUrl.qualityHome.getGovernStatus, param, 'json')
}

// 过滤-质检类型
export function getResultSrcFilter(param) {
  return http.$http.get(BaseUrl.qualityHome.getResultSrcFilter, param, 'json')
}

// 添加关注按钮-弹出框中的列表
export function getDQCList(param) {
  return http.$http.get(BaseUrl.qualityHome.getDQCList, param, 'json')
}
// 添加关注-弹出框的关注按钮
export function addImportantDQCResult(param) {
  return http.$http.post(
    BaseUrl.qualityHome.addImportantDQCResult,
    param,
    'json'
  )
}

// 治理详情页
export function getGovernDetail(param) {
  return http.$http.get(BaseUrl.qualityHome.getGovernDetail, param, 'json')
}
