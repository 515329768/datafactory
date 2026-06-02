/*
 * @Author: chengqiaoli
 * @Date: 2024-08-28 14:36:11
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2026-05-19 09:44:15
 * @Description:
 * @FilePath: \governance\src\api\dataUpdate\dataUpdate.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/************************ 告警中心 **********************/
export function getAlarmData(params) {
  return http.$http.post(BaseUrl.getAlarmData, params, 'json')
}
export function getAlarmList(params) {
  return http.$http.post(BaseUrl.getAlarmList, params, 'json')
}

/************************ 数据治理跟踪 **********************/
export function getDGFData(params) {
  return http.$http.post(BaseUrl.getDGFData, params, 'json')
}
export function alarmcenterGetSelectList(params) {
  return http.$http.post(BaseUrl.alarmcenterGetSelectList, params, 'json')
}
export function deleteDFGData(params) {
  return http.$http.post(BaseUrl.deleteDFGData, params, 'json')
}
export function saveDGFData(params) {
  return http.$http.post(BaseUrl.saveDGFData, params, 'json')
}
export function updateConclusion(params) {
  return http.$http.post(BaseUrl.updateConclusion, params, 'json')
}
export function exportDFGData(params) {
  return http.$http.post(BaseUrl.exportDFGData, params, 'json', 'arraybuffer')
}

/************************ 历史数据监测 **********************/

export function getHDMCommon(params) {
  return http.$http.get(BaseUrl.getHDMCommon, params, 'json')
}
export function getHDMData(params) {
  return http.$http.post(BaseUrl.getHDMData, params, 'json')
}

/************************ 数据量监测 **********************/
export function getDataSumMonitor(params) {
  return http.$http.get(BaseUrl.dataSumMonitorUrl, params, 'json')
}
export function getChartData(params) {
  return http.$http.post(BaseUrl.getChartDataUrl, params, 'json')
}
export function getDataJitterMonitor(params) {
  return http.$http.get(BaseUrl.dataJitterMonitorUrl, params, 'json')
}
export function getChartDataDJM(params) {
  return http.$http.post(BaseUrl.chartDataDJMUrl, params, 'json')
}
export function getDataPiledMonitor(params) {
  return http.$http.get(BaseUrl.dataPiledMonitorUrl, params, 'json')
}
export function getChartDataDPM(params) {
  return http.$http.post(BaseUrl.chartDataDPMUrl, params, 'json')
}

// 获取操作标识接口：
export function getOpeType(params) {
  return http.$http.get(BaseUrl.getOpeType, params, 'json')
}
// 获取操作日志列表接口
export function getOperatorLogList(params) {
  return http.$http.post(BaseUrl.getOperatorLogList, params, 'json')
}

export function getFilterDataList(params) {
  return http.$http.get(BaseUrl.getFilterDataList, params, 'json')
}
