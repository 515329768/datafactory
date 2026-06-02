/*
 * @Author: chengqiaoli
 * @Date: 2024-08-05 15:25:19
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-08-21 11:15:11
 * @Description:
 * @FilePath: \governance\src\api\problemManage.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/*获取问题数据采集规则*/
export function getErrorDataCapRuleInfo(params) {
  return http.$http.get(
    BaseUrl.problemDBCfg.getErrorDataCapRuleInfo,
    params,
    'json'
  )
}

/*保存问题数据采集规则*/
export function saveErrorDataCapRuleInfo(params) {
  return http.$http.post(
    BaseUrl.problemDBCfg.saveErrorDataCapRuleInfo,
    params,
    'json'
  )
}

/*采集问题数据类型Options*/
export function errorDataTypeEnum(params) {
  return http.$http.get(BaseUrl.problemDBCfg.errorDataTypeEnum, params, 'json')
}

/*采集数据处理节点Options*/
export function errorDataProcessNodeList(params) {
  return http.$http.get(
    BaseUrl.problemDBCfg.errorDataProcessNodeList,
    params,
    'json'
  )
}

/*采集数据处理节点Options*/
export function objectFieldList(params) {
  return http.$http.get(BaseUrl.problemDBCfg.objectFieldList, params, 'json')
}
