/*
 * @Author: your name
 * @Date: 2025-09-18 16:32:53
 * @LastEditTime: 2025-10-17 15:31:10
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\api\dataWarehouse\resourceRegister.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取注册基本信息（通用）
export function getRegisterBaseInfoCommon() {
  return http.$http.post(BaseUrl.getRegisterBaseInfoCommonUrl, {}, 'json')
}

//获取注册基本信息
export function getRegisterBaseInfo(params) {
  return http.$http.post(BaseUrl.getRegisterBaseInfoUrl, params, 'json')
}

// 资源注册
export function resourceRegister(params) {
  return http.$http.post(BaseUrl.resourceRegisterUrl, params, 'json')
}

// 获取tableInfoId
export function getTableInfoId(params) {
  return http.$http.post(BaseUrl.getTableInfoIdUrl, params, 'json')
}

// 获取tableInfoId
export function getDataItem(params) {
  return http.$http.post(BaseUrl.getDataItemUrl, params, 'json')
}

// 获取已注册信息
export function getRegisteredInfo(params) {
  return http.$http.post(BaseUrl.getRegisteredInfoUrl, params, 'json')
}

// 获取中文名称
export function getTableNameCh(param) {
  return http.$http.post(BaseUrl.getTableNameChUrl, param, 'json')
}

// 保存注册模板
export function saveOrUpdateTemplate(params) {
  return http.$http.post(BaseUrl.saveOrUpdateTemplateUrl, params, 'json')
}

// 获取模板数据
export function getTemplates() {
  return http.$http.post(BaseUrl.getTemplatesUrl, {}, 'json')
}

// 获取模板数据
export function getRegisteredList(params) {
  return http.$http.post(BaseUrl.getRegisteredList, params, 'json')
}
