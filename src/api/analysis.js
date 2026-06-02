/*
 * @Author: your name
 * @Date: 2025-11-10 16:25:17
 * @LastEditTime: 2026-04-02 11:16:24
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\api\analysis.js
 */
import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

export function getReconciliationAnalysisInfo(params) {
  return http.$http.post(BaseUrl.getReconciliationAnalysisInfo, params, 'json')
}
