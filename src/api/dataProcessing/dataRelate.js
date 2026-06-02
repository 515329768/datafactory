/*
 * @Author: chengqiaoli
 * @Date: 2024-09-02 14:33:40
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-09-02 14:36:26
 * @Description:
 * @FilePath: \governance\src\api\dataProcessing\dataRelate.js
 */

import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'
// 数据处理功能迁移 S

export function getCarrierEnum(param) {
  return http.$http.get(BaseUrl.getCarrierEnum, param, 'json')
}

// 数据关联-保存或更新关联规则
export function saveOrUpdateAssociate(param) {
  return http.$http.post(BaseUrl.saveOrUpdateAssociate, param, 'json')
}

// 数据关联-获取已配置关联信息列表
export function getAssociateList(param) {
  return http.$http.post(BaseUrl.getAssociateList, param, 'json')
}

// 数据关联-获取关联类型信息
export function getAssociateType(param) {
  return http.$http.get(BaseUrl.getAssociateType, param, 'json')
}
// 数据关联-编辑查看某个具体的关联配置信息
export function getAssociateInfo(param) {
  return http.$http.get(BaseUrl.getAssociateInfo, param, 'json')
}

// 数据关联-删除关联信息
export function deleteAssociate(param) {
  return http.$http.get(BaseUrl.deleteAssociate, param, 'json')
}
// 数据处理功能迁移 E
