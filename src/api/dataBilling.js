import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getAccessSystemList(tache) {
  return http.$http.post(
    BaseUrl.getAccessSystemListHttp,
    {
      tache,
    },
    'json'
  )
}

export function getReconciliationList(params) {
  return http.$http.post(BaseUrl.getReconciliationListHttp, params, 'json')
}

export function getReconciliationDetail(params) {
  return http.$http.post(BaseUrl.getReconciliationDetailHttp, params, 'json')
}

export function getDataTimeList(params) {
  return http.$http.post(BaseUrl.getDataTimeListHttp, params, 'json')
}

export function getLinkAccountList(params) {
  return http.$http.post(BaseUrl.getLinkAccountListUrl, params, 'json')
}

export function getExistsLinkBillDates(params) {
  return http.$http.get(BaseUrl.getExistsLinkBillDates, params, 'json')
}

export function getRecentDailyStatisticsList(params) {
  return http.$http.post(
    BaseUrl.getRecentDailyStatisticsListUrl,
    params,
    'json'
  )
}

export function getRecentHourStatisticsList(params) {
  return http.$http.post(BaseUrl.getRecentHourStatisticsListUrl, params, 'json')
}

//获取分级分类的相关信息
export function getTableOrganizationTreeForBill(params) {
  return http.$http.post(
    BaseUrl.getTableOrganizationTreeForBill,
    params,
    'json'
  )
}

export function getById(params) {
  return http.$http.get(BaseUrl.getById, params, 'json')
}

// 获取规则列表
export function getReconTaskPage(params) {
  return http.$http.post(BaseUrl.getReconTaskPage, params, 'json')
}
// 删除规则
export function removeById(id) {
  return http.$http.delete(BaseUrl.removeById + '?id=' + id, {}, 'json')
}
// 批量删除规则
export function removeByIds(params) {
  return http.$http.post(BaseUrl.removeByIds, params, 'json')
}

// 保存规则
export function saveOrUpdateReconTask(params) {
  return http.$http.post(BaseUrl.saveOrUpdateReconTask, params, 'json')
}
// 停用启用
export function updateReconStatus(params) {
  return http.$http.post(BaseUrl.updateReconStatus, params, 'json')
}

//接入时对账
export function getInceptBillList(params) {
  return http.$http.post(BaseUrl.getInceptBillListUrl, params, 'json')
}

export function getInceptDetailBill(params) {
  return http.$http.post(BaseUrl.getInceptDetailBillUrl, params, 'json')
}

export function getInceptBillTime(params) {
  return http.$http.post(BaseUrl.getInceptBillTimeUrl, params, 'json')
}

//接入后盘点对账
export function getInventoryBillList(params) {
  return http.$http.post(BaseUrl.getInventoryBillListUrl, params, 'json')
}

export function getInventoryDetailBill(params) {
  return http.$http.post(BaseUrl.getInventoryDetailBillUrl, params, 'json')
}

export function getInventoryBillTime(params) {
  return http.$http.post(BaseUrl.getInventoryBillTimeUrl, params, 'json')
}

//分发对账
export function getDistributeBillList(params) {
  return http.$http.post(BaseUrl.getDistributeBillListUrl, params, 'json')
}

export function getDistributeDetailBill(params) {
  return http.$http.post(BaseUrl.getDistributeDetaillBilUrl, params, 'json')
}

export function getDistributeBillTime(params) {
  return http.$http.post(BaseUrl.getDistributeBillTimeUrl, params, 'json')
}
