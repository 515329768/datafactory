import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// export function getBusinessNormalReport(params) {
//     return http.$http.post(BaseUrl.getBusinessNormalReportUrl, params, "json");
// }

export function getWorkflowInstanceTable(params) {
  return http.$http.post(BaseUrl.getWorkflowInstanceTableUrl, params, 'json')
}
