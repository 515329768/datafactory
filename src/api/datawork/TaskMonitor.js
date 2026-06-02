import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getTaskInfo(params) {
  return http.$http.post(BaseUrl.getTaskInfoUrl, params, 'json')
}

export function getTaskInOutRecord(taskId) {
  return http.$http.get(
    BaseUrl.getTaskInOutRecordUrl,
    {
      taskId,
    },
    'json'
  )
}

export function getTaskLog(taskId) {
  return http.$http.get(
    BaseUrl.getTaskLogUrl,
    {
      taskId,
    },
    'json'
  )
}
