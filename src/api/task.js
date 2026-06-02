import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*任务管理主页面 根据数据名模糊匹配*/
export function dataResourceList(params) {
  return http.$http.post(BaseUrl.dataResourceList, params, 'json')
}

/*模糊查询任务信息接口*/
export function taskInfoList(params) {
  return http.$http.get(BaseUrl.taskInfoList, params, 'json')
}

/*启动 停止任务*/
export function startOrStopTask(params) {
  return http.$http.post(BaseUrl[`${params.type}`], params, 'json')
}

/*删除任务*/
export function deleteTask(params) {
  return http.$http.post(BaseUrl.deleteTask, params, 'json')
}

/* 根据规则ID进行任务的筛选 */
export function taskInfoListByReularID(params) {
  return http.$http.post(BaseUrl.taskInfoListByReularID, params, 'json')
}

export function getTaskStatus(params) {
  return http.$http.post(BaseUrl.getTaskStatus, params, 'json')
}
