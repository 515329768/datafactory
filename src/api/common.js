import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'
/*左侧树*/
export function findAllDataResource(params) {
  return http.$http.post(BaseUrl.findAllDataResource, params, 'json')
}

/*左侧树*/
export function refreshAllDataResource(params) {
  return http.$http.post(BaseUrl.refreshAllDataResource, params, 'json')
}
