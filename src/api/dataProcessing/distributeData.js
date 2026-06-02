import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getDistributeDataApi(param) {
  return http.$http.get(BaseUrl.getDistributeDataUrl, param, 'json')
}
