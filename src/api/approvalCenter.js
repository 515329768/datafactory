import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*操作类型获取接口*/
export function getOperationTypeData() {
  return http.$http.get(BaseUrl.getOperationTypeDataUrl, {}, 'json')
}

/*在办事务列表获取接口*/
export function getDoingAffairList(param) {
  return http.$http.post(BaseUrl.getDoingAffairListUrl, param, 'json')
}

/*召回事务接口*/
export function callbackAffair(param) {
  return http.$http.post(BaseUrl.callbackAffairUrl, param, 'json')
}

/*终止事务接口*/
export function endAffair(param) {
  return http.$http.post(BaseUrl.endAffairUrl, param, 'json')
}

//已办事务列表获取接口
export function getDoneAffairList(param) {
  return http.$http.post(BaseUrl.getDoneAffairListUrl, param, 'json')
}

//已办事务列表获取接口
export function getToDoAffairList(param) {
  return http.$http.post(BaseUrl.getToDoAffairListUrl, param, 'json')
}
