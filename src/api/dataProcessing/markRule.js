import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getLanguageMarkListApi(param) {
  return http.$http.get(BaseUrl.getLanguageMarkListUrl, param, 'json')
}

export function saveOrUpdateLanguageMarkRuleApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateLanguageMarkRuleUrl, param, 'json')
}
