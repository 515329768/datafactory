import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getReconciliationAlarmList(
  pageNum,
  pageSize,
  tache,
  dataName,
  startTime,
  endTime
) {
  return http.$http.post(
    BaseUrl.getReconciliationAlarmListUrl,
    {
      pageNum,
      pageSize,
      tache,
      dataName,
      startTime,
      endTime,
    },
    'json'
  )
}

export function saveOrUpdateBillingAlarmSetting(settingJsonStr) {
  return http.$http.post(
    BaseUrl.saveOrUpdateBillingAlarmSettingUrl,
    {
      settingJsonStr,
    },
    'json'
  )
}

export function getReconciliationAlarmSetting(parentId) {
  return http.$http.post(
    BaseUrl.getReconciliationAlarmSettingUrl,
    {
      parentId,
    },
    'json'
  )
}

export function getAlarmPhoneNumberList(params) {
  return http.$http.post(BaseUrl.getAlarmPhoneNumberListUrl, params, 'json')
}

export function saveOrUpdateAlarmPhoneNumber(params) {
  return http.$http.post(
    BaseUrl.saveOrUpdateAlarmPhoneNumberUrl,
    params,
    'json'
  )
}

export function deleteAlarmPhoneNumber(ids) {
  return http.$http.post(BaseUrl.deleteAlarmPhoneNumberUrl, { ids }, 'json')
}

export function getReconciliationErrorData(params) {
  return http.$http.post(BaseUrl.getReconciliationErrorDataUrl, params, 'json')
}
