/*
 * @Author: your name
 * @Date: 2024-06-21 09:24:30
 * @LastEditTime: 2024-09-18 15:12:50
 * @LastEditors: Do not edit
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\api\resourceManage\nodeManage.js
 */

import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 数据节点管理-模块类型枚举
export function getModuleTypeEnum(params) {
  return http.$http.get(BaseUrl.getModuleTypeEnum, params, 'json')
}
// 数据节点管理-删除数据节点
export function deleteNodeMgrInfo(params) {
  return http.$http.post(BaseUrl.deleteNodeMgrInfo, params, 'json')
}
// 数据节点管理-查询数据节点管理列表复制地址复制文档
export function queryNodeInfo(params) {
  return http.$http.post(BaseUrl.queryNodeInfo, params, 'json')
}
// 数据节点管理-运行状态枚举
export function serviceStatusEnum(params) {
  return http.$http.get(BaseUrl.serviceStatusEnum, params, 'json')
}
// 数据节点管理-保存或更新机构信息
export function updateOrganInfo(params) {
  return http.$http.post(BaseUrl.updateOrganInfo, params, 'json')
}

// 数据节点管理-获取机构树
export function getOrganTree(params) {
  return http.$http.get(BaseUrl.getOrganTree, params, 'json')
}
