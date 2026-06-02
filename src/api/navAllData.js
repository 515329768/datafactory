/*
 * @Author: chengqiaoli
 * @Date: 2024-04-25 13:15:46
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-07-05 16:45:14
 * @Description:
 * @FilePath: \governance-v2.3.0\src\api\navAllData.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 导航栏信息
export function getNavBarData(param) {
  return http.$http.get(BaseUrl.getNavBarUrl, param, 'json')
}

// 设置信息
export function getSetData() {
  return http.$http.get(BaseUrl.getSetUrl, 'json')
}

// 新版导航栏信息
export function getNewNavBarData() {
  return http.$http.get(BaseUrl.getAllNavBarUrl, {}, 'json')
}

//导航栏右上角下载用户手册
export function downloadPDF(param) {
  return http.$http.post(BaseUrl.downloadUrl, param, 'json', 'arraybuffer')
}
