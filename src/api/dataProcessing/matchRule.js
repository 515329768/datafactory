import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getMatchRuleListApi(param) {
  return http.$http.get(BaseUrl.getMatchRuleListUrl, param, 'json')
}

export function saveOrUpdateMatchRuleApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateMatchRuleUrl, param, 'json')
}
