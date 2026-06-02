import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

//查询提取规则列表
export function getRuleListApi(param) {
  return http.$http.get(BaseUrl.getRuleListUrl, param, 'json')
}
