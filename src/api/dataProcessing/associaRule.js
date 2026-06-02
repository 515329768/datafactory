/*
 * @Author: chengqiaoli
 * @Date: 2024-08-28 14:36:10
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-05 11:03:24
 * @Description:
 * @FilePath: \governance\src\api\dataProcessing\associaRule.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getAssociateTypeApi(param) {
  return http.$http.get(BaseUrl.getAssociateTypeUrl, param, 'json')
}

export function getCapImageTypeEnum(param) {
  return http.$http.get(BaseUrl.getCapImageTypeEnum, param, 'json')
}

export function deleteAssociateApi(param) {
  return http.$http.get(BaseUrl.deleteAssociateUrl, param, 'json')
}

export function getAssociateListApi(param) {
  return http.$http.post(BaseUrl.getAssociateListUrl, param, 'json')
}

export function getObjectFieldListApi(param) {
  return http.$http.get(BaseUrl.getObjectFieldListUrl, param, 'json')
}

export function getAssociateInfoApi(param) {
  return http.$http.get(BaseUrl.getAssociateInfoUrl, param, 'json')
}

export function saveOrUpdateAssociateApi(param) {
  return http.$http.post(BaseUrl.saveOrUpdateAssociateUrl, param, 'json')
}

// 数据处理功能迁移 S

export function getCarrierEnum(param) {
  return http.$http.get(BaseUrl.getCarrierEnum, param, 'json')
}
