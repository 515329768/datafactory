import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*模糊查询任务信息接口*/
export function detectionExceptionInfoList(params) {
  return http.$http.post(BaseUrl.detectionExceptionInfoList, params, 'json')
}

// 导出质量检测告警信息
export function exportDetectionAlarmContent(params) {
  return http.$http.post(
    BaseUrl.exportDetectionAlarmContentUrl,
    params,
    'json',
    'arraybuffer'
  )
}

export function getDataAlarmSetting(params) {
  return http.$http.post(BaseUrl.getDataAlarmSetting, params, 'json')
}
export function saveOrUpdateDataAlarmSetting(params) {
  return http.$http.post(BaseUrl.saveOrUpdateDataAlarmSetting, params, 'json')
}
//detectionExceptionDataNameSuggest
export function detectionExceptionDataNameSuggest(params) {
  return http.$http.post(
    BaseUrl.detectionExceptionDataNameSuggest,
    params,
    'json'
  )
}
