import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*数据质检问题追踪信息查询*/
export function exceptionTrackInfoList(param) {
  return http.$http.post(BaseUrl.getTableExceptionTrackListUrl, param, 'json')
}

/*数据质检问题追踪信息导出接口*/
export function exportTableTrackInfo(param) {
  return http.$http.post(
    BaseUrl.exportExceptionTrackInfoUrl,
    param,
    'json',
    'arraybuffer'
  )
}

/*数据质检问题追踪信息模糊查询接口*/
export function exceptionTrackDataNameSuggest(params) {
  return http.$http.post(BaseUrl.exceptionTrackDataNameSuggest, params, 'json')
}

/*数据质检问题追踪信息查看审批信息接口*/
export function getTrackInfo(params) {
  return http.$http.post(BaseUrl.getTrackInfoUrl, params, 'json')
}

/*数据质检治理流程模糊查询接口*/
export function exceptionTrackProcessDataNameSuggest(params) {
  return http.$http.post(
    BaseUrl.exceptionTrackProcessDataNameSuggest,
    params,
    'json'
  )
}

/*数据质检治理流程选择器改变保存接口*/
export function selectTriggerProcess(params) {
  return http.$http.post(BaseUrl.selectTriggerProcessDataName, params, 'json')
}

/*数据质检治理流程数据获取信息接口*/
export function exceptionTrackProcessInfoList(params) {
  return http.$http.post(
    BaseUrl.getTableExceptionTrackProcessListUrl,
    params,
    'json'
  )
}

/*数据质检治理流程导出接口*/
export function exportTableTrackProcessInfo(param) {
  return http.$http.post(
    BaseUrl.exportExceptionTrackProcessInfoUrl,
    param,
    'json',
    'arraybuffer'
  )
}
/*数据质检获取告警列表接口*/
export function getWaitList(params) {
  return http.$http.post(BaseUrl.getWaitListUrl, params, 'json')
}
/*数据质检获取处理建议接口*/
export function getprocessAdvice() {
  return http.$http.post(BaseUrl.getprocessAdviceUrl, 'json')
}
/*数据质检清除警告接口*/
export function clearSelected(params) {
  return http.$http.post(BaseUrl.clearSelectedUrl, params, 'json')
}

/*获取治理方式接口*/
export function getprocessMethods() {
  return http.$http.post(BaseUrl.getprocessMethodsUrl, 'json')
}

/*详细流程页保存治理流程接口*/
export function saveTrackFormData(params) {
  return http.$http.post(BaseUrl.saveTrackFormDataUrl, params, 'json')
}

/*详细流程获取历史历程接口*/
export function getHistoryProcessList(params) {
  return http.$http.post(BaseUrl.getHistoryProcessListUrl, params, 'json')
}
/*详细流程结束治理接口*/
export function overProcessHandler(params) {
  return http.$http.post(BaseUrl.overProcessHandlerUrl, params, 'json')
}

/*详细流程结束作业接口*/
export function overWorkHandler(params) {
  return http.$http.post(BaseUrl.overWorkHandlerUrl, params, 'json')
}

/*提交审批*/
export function saveOrUpdateAudit(params) {
  return http.$http.post(BaseUrl.saveOrUpdateAuditUrl, params, 'json')
}

//deleteBusinessQuestion
export function deleteBusinessQuestion(params) {
  return http.$http.post(BaseUrl.deleteBusinessQuestion, params, 'json')
}

//saveOrUpdateBusinessQuestion
export function saveOrUpdateBusinessQuestion(params) {
  return http.$http.post(BaseUrl.saveOrUpdateBusinessQuestion, params, 'json')
}

//findBusinessQuestionList
export function findBusinessQuestionList(params) {
  return http.$http.post(BaseUrl.findBusinessQuestionList, params, 'json')
}

export function suggestionBusinessQuestionName(params) {
  return http.$http.post(BaseUrl.suggestionBusinessQuestionName, params, 'json')
}

//clearAllAlarmException
export function clearAllAlarmException(params) {
  return http.$http.post(BaseUrl.clearAllAlarmException, params, 'json')
}
