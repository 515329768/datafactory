/*
 * @Author: dingguanfei dingguanfei@sanhui.cn
 * @Date: 2024-03-11 11:08:33
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-09-01 10:22:10
 * @FilePath: \governance\src\api\dataJob\dataReconciliation.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 账单总页面查询
export function getBillList(param) {
  return http.$http.get(BaseUrl.jzController.getBillList, param, 'json')
}

// 销账
export function cancelBill(param) {
  return http.$http.post(BaseUrl.jzController.cancelBill, param, 'json')
}

// 提供方账单查询
export function getProviderBillList(param) {
  return http.$http.get(BaseUrl.jzController.getProviderBillList, param, 'json')
}

// 接收方账单查询
export function getAcceptorBillList(param) {
  return http.$http.get(BaseUrl.jzController.getAcceptorBillList, param, 'json')
}

// 根据账单编号获取接收方账单详情
export function getAccessBillById(param) {
  return http.$http.get(BaseUrl.jzController.getAccessBillById, param, 'json')
}

// 根据账单编号获取提供方账单详情
export function getProviderBillById(param) {
  return http.$http.get(BaseUrl.jzController.getProviderBillById, param, 'json')
}

// 提供方账单/接收方账单查询
export function getSingleBillList(param) {
  return http.$http.get(BaseUrl.jzController.getSingleBillList, param, 'json')
}

// 对账配置删除
export function deleteFn(param) {
  return http.$http.delete(
    `${BaseUrl.jzController.delete}?policyIds=${param.policyIds}`,
    {},
    'json'
  )
}

// 对账配置是否启用
export function enablePolicy(param) {
  return http.$http.post(BaseUrl.jzController.enablePolicy, param, 'json')
}

// 对账配置列表查询
export function getConfigList(param) {
  return http.$http.get(BaseUrl.jzController.getConfigList, param, 'json')
}

// 根据配置Id查找对账配置
export function getPolicyById(param) {
  return http.$http.get(BaseUrl.jzController.getPolicyById, param, 'json')
}

// 获取数据仓库的数据源
export function getRes(param) {
  return http.$http.get(BaseUrl.jzController.getRes, param, 'json')
}

// 对账配置保存
export function saveOrUpdatePolicy(param) {
  return http.$http.post(BaseUrl.jzController.saveOrUpdatePolicy, param, 'json')
}

// 批量对账配置保存
export function saveOrUpdatePolicyList(param) {
  return http.$http.post(
    BaseUrl.jzController.saveOrUpdatePolicyList,
    param,
    'json'
  )
}

// 基础配置保存&更新
export function saveOrUpdateBaseConfig(param) {
  return http.$http.post(
    BaseUrl.jzController.saveOrUpdateBaseConfig,
    param,
    'json'
  )
}

// 根据数据源获取topic
export function getSchema(param) {
  return http.$http.get(BaseUrl.jzController.getSchema, param, 'json')
}

// 获取数据中心列表
export function getDataCenter(param) {
  return http.$http.get(BaseUrl.jzController.getDataCenter, param, 'json')
}

//  获取基础配置
export function getBaseConfigs(param) {
  return http.$http.get(BaseUrl.jzController.getBaseConfigs, param, 'json')
}

//  获取数据来源
export function getDataOrgFromBill(param) {
  return http.$http.get(BaseUrl.jzController.getDataOrgFromBill, param, 'json')
}

//  获取数据来源
export function getDataOrgFromConfig(param) {
  return http.$http.get(
    BaseUrl.jzController.getDataOrgFromConfig,
    param,
    'json'
  )
}

//  获取数据来源
export function getSenderTagArea(param) {
  return http.$http.get(BaseUrl.jzController.getSenderTagArea, param, 'json')
}

// 盘点分析 S
// 表格内容导出
export function exportAnalyseFile(param) {
  return http.$http.get(
    BaseUrl.jzController.exportAnalyseFile,
    param,
    'json',
    'arraybuffer'
  )
}
// 表格内容
export function getAnalyseProviderBillList(param) {
  return http.$http.get(BaseUrl.jzController.getAnalyseList, param, 'json')
}
// 手动更新盘点对账
export function reAnalyse(param) {
  return http.$http.post(BaseUrl.jzController.reAnalyse, param, 'json')
}
export function getDataOrgs(param) {
  return http.$http.get(BaseUrl.jzController.getDataOrgs, param, 'json')
}
export function getDataResources(param) {
  return http.$http.get(BaseUrl.jzController.getDataResources, param, 'json')
}

// 列筛选器 - 获取之前配置的列
export function getColsName(param) {
  return http.$http.get(BaseUrl.jzController.getColsName, param, 'json')
}
// 列筛选器 - 保存用户配置
export function saveColsName(param) {
  return http.$http.get(BaseUrl.jzController.saveColsName, param, 'json')
}

// 盘点分析 E

// 看板 S
// 数据对账趋势分析
export function getAccTrend(param) {
  return http.$http.get(BaseUrl.jzController.getAccTrend, param, 'json')
}
// 对账单状态分布
export function getBillStatusStatistics(param) {
  return http.$http.get(
    BaseUrl.jzController.getBillStatusStatistics,
    param,
    'json'
  )
}
// 关键指标值块
export function getTotalInfo(param) {
  return http.$http.get(BaseUrl.jzController.getTotalInfo, param, 'json')
}
// 近7日通知消息
export function getAnalyseMessage(param) {
  return http.$http.get(BaseUrl.jzController.getAnalyseMessage, param, 'json')
}

export function getAnalyseRank(param) {
  return http.$http.get(BaseUrl.jzController.getAnalyseRank, param, 'json')
}
// 看板 E
