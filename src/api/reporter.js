import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*通过数据中文名列出历史报告时间*/
export function getReportTimeByTableName(params) {
  return http.$http.post(BaseUrl.getReportTimeByTableName, params, 'json')
}

/*通过数据中文名列出历史报告时间*/
export function getReportID(params) {
  return http.$http.post(BaseUrl.getReportID, params, 'json')
}

/*历史唯一性数据量 柱状图*/
export function historicalUniquenessCount(params) {
  return http.$http.post(BaseUrl.historicalUniquenessCount, params, 'json')
}

/*历史唯一性数据量 table*/
export function uniquenessCountOfLastDetection(params) {
  return http.$http.post(BaseUrl.uniquenessCountOfLastDetection, params, 'json')
}

/*历史合格率 zhexian图*/
export function historicalPassRatio(params) {
  return http.$http.post(BaseUrl.historicalPassRatio, params, 'json')
}

/*重检*/
export function reReport(params) {
  return http.$http.post(BaseUrl.reReport, params, 'json')
}

/*合格*/
export function reportPass(params) {
  return http.$http.post(BaseUrl.reportPass, params, 'json')
}

/*不合格*/
export function reportMiss(params) {
  return http.$http.post(BaseUrl.reportMiss, params, 'json')
}

/*不合格*/
export function reportStatus(params) {
  return http.$http.post(BaseUrl[`${params.type}`], params, 'json')
}

/*数据项检测*/
export function fieldDetection(params) {
  return http.$http.post(BaseUrl.fieldDetection, params, 'json')
}
/*数据项检测 详情*/
export function fieldDetectionDetail(params) {
  return http.$http.post(BaseUrl.fieldDetectionDetail, params, 'json')
}

/*接入及时性 记录完整性*/
export function inceptRealTimeAndRecordCompletion(params) {
  return http.$http.post(
    BaseUrl.inceptRealTimeAndRecordCompletion,
    params,
    'json'
  )
}

/*规则使用率*/
export function regularUseRatio(params) {
  return http.$http.post(BaseUrl.regularUseRatio, params, 'json')
}
/*待确认报告统计*/
export function unConfirmed(params) {
  return http.$http.post(BaseUrl.unConfirmed, params, 'json')
}
/*重检两次以上未合格数据数*/
export function reReportMiss(params) {
  return http.$http.post(BaseUrl.reReportMiss, params, 'json')
}
/*检测任务状态统计*/
export function detectionHot(params) {
  return http.$http.post(BaseUrl.detectionHot, params, 'json')
}
/*存储数据质量变化趋势*/
export function dateQualityTrend(params) {
  return http.$http.post(BaseUrl.dateQualityTrend, params, 'json')
}
/**/
export function initSearchTree(params) {
  return http.$http.post(BaseUrl.initSearchTree, params, 'json')
}

/**/
export function getReportTimeByTaskID(params) {
  return http.$http.post(BaseUrl.getReportTimeByTaskID, params, 'json')
}

/**/
export function getNumberOfFieldDetection(params) {
  return http.$http.post(BaseUrl.getNumberOfFieldDetection, params, 'json')
}

export function getBusinessDetectionResults(params) {
  return http.$http.post(BaseUrl.getBusinessDetectionResults, params, 'json')
}

export function getErrorData(params) {
  return http.$http.post(BaseUrl.getErrorData, params, 'json')
}

export function getNodeInfo(params) {
  return http.$http.post(BaseUrl.getNodeInfo, params, 'json')
}

//报告总结页面的左边展示树
export function getReportNodeTree(params) {
  return http.$http.post(BaseUrl.getReportNodeTree, params, 'json')
}

//报告总结
export function saveOrUpdateSummary(params) {
  return http.$http.post(BaseUrl.saveOrUpdateSummary, params, 'json')
}

//删除报告
export function deleteReportSummaryByID(params) {
  return http.$http.post(BaseUrl.deleteReportSummaryByID, params, 'json')
}

//获取汇总信息
export function getReportSummaryByID(params) {
  return http.$http.post(BaseUrl.getReportSummaryByID, params, 'json')
}

//导出报告内容
export function exportReportSummaryContent(params) {
  return http.$http.post(
    BaseUrl.exportReportSummaryContent,
    params,
    'json',
    'arraybuffer'
  )
}

//获取检测的错误数据
export function getDirtyData(param) {
  return http.$http.get(BaseUrl.getDirtyData, param, 'json')
}

//judgeExpire
export function judgeExpire(param) {
  return http.$http.get(BaseUrl.judgeExpireUrl, param, 'json')
}
