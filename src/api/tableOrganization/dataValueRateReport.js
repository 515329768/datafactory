import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

// 获取汇总信息
export function getDataValueRateReport(
  mainClassify,
  primaryClassifyCh,
  secondaryClassifyCh,
  tableName,
  createTime
) {
  return http.$http.get(
    BaseUrl.getDataValueRateReportUrl,
    {
      mainClassify,
      primaryClassifyCh,
      secondaryClassifyCh,
      tableName,
      createTime,
    },
    'json'
  )
}
