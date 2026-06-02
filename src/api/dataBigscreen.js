import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*
 *
 * @ 实时刷新时长
 */
export function getRefreshInterval(param) {
  return http.$http.get(BaseUrl.getRefreshIntervalUrl, param, 'json')
}

/*
 *
 * @ 数据接入
 */
/*数据接入概况*/
export function getDataAccessSurvey(param) {
  return http.$http.get(BaseUrl.getDataAccessSurveyUrl, param, 'json')
}
/*数据接入节点信息*/
export function getDataAccessNode(param) {
  return http.$http.get(BaseUrl.getDataAccessNodeUrl, param, 'json')
}
/*近7日下发数增量*/
export function getDataAccessWeekIncrease(param) {
  return http.$http.get(BaseUrl.getDataAccessWeekIncreaseUrl, param, 'json')
}

/*
 *
 * @ 数据处理
 */
/*数据处理配置信息*/
export function getConfigInfoStatistics(param) {
  return http.$http.get(BaseUrl.getConfigInfoStatisticsUrl, param, 'json')
}
/*数据处理节点信息*/
export function getHandleNodeStatistics(param) {
  return http.$http.get(BaseUrl.getHandleNodeStatisticsUrl, param, 'json')
}
/*数据处理总量变化趋势*/
export function getDataChangingTrend(param) {
  return http.$http.get(BaseUrl.getDataChangingTrendUrl, param, 'json')
}
/*
 *
 * @ 数据中心
 */
export function getDataCenterStatistics(param) {
  return http.$http.get(BaseUrl.getDataCenterStatisticsUrl, param, 'json')
}
/*
 *
 * @ 数据组织
 */
/*数据组织一级分类*/
export function getPrimaryClassifyStatistics(param) {
  return http.$http.get(BaseUrl.getPrimaryClassifyStatisticsUrl, param, 'json')
}
/*数据组织二级分类*/
export function getSecondClassifyStatistics(param) {
  return http.$http.post(BaseUrl.getSecondClassifyStatisticsUrl, param, 'json')
}
/*数据组织三级分类*/
export function getThirdClassifyStatistics(param) {
  return http.$http.post(BaseUrl.getThirdClassifyStatisticsUrl, param, 'json')
}

/*获取xj大屏数据*/
export function getPropertyLargeScreenDataForXJ(param) {
  return http.$http.post(BaseUrl.getPropertyLargeScreenDataForXJ, param, 'json')
}

/*
 *
 * @ 资源服务
 */
/*数据血缘关系*/
export function getAllBloodCount(param) {
  return http.$http.get(BaseUrl.getAllBloodCountUrl, param, 'json')
}
/*今日质检概况*/
export function getExceptionAlarm(param) {
  return http.$http.get(BaseUrl.getExceptionAlarmUrl, param, 'json')
}
/*今日质检评估报告*/
export function getReportScore(param) {
  return http.$http.get(BaseUrl.getReportScoreUrl, param, 'json')
}
/*标准定义*/
export function getStandardStatistics(param) {
  return http.$http.get(BaseUrl.getStandardStatisticsUrl, param, 'json')
}
/*数据治理效果*/
export function getQualityGovernStatistics(param) {
  return http.$http.get(BaseUrl.getQualityGovernStatisticsUrl, param, 'json')
}

/*资产总览*/
export function getAssetOverView(param) {
  return http.$http.get(BaseUrl.getAssetOverViewUrl, param, 'json')
}

/*资产共享*/
export function geDataSharing(param) {
  return http.$http.get(BaseUrl.geDataSharingUrl, param, 'json')
}

/*数据服务*/
export function getDataService(param) {
  return http.$http.get(BaseUrl.getDataServiceUrl, param, 'json')
}
