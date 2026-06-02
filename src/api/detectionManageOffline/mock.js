import http from '@/plugins/axios'
import BaseUrl from '@/utils/baseUrl'

/**
 * 唯一性-柱状图
 * @returns {*}
 */
export function uniqueCharBar() {
  return http.$http.post(
    BaseUrl.offline,
    {
      reportID: 'rp-ri-983-f',
      date1: '2019/07/28',
      date2: '2019/07/27',
      date3: '2019/07/26',
    },
    'json'
  )
}

/**
 * 唯一性-表格
 * @returns {*}
 */
export function uniqueTable() {
  return http.$http.post(
    BaseUrl.offlineTable,
    {
      reportID: 'RP-o2339d',
    },
    'json'
  )
}

/**
 * 历史合格率-折线图
 * @returns {*}
 */
export function historicalPassRatio() {
  return http.$http.post(
    BaseUrl.historicalPassRatio,
    {
      date: '2019/07/28,2019/07/27,2019/07/26',
      reportID: 'reportID-d90o-ewier-df',
    },
    'json'
  )
}

/**
 * 值域检测结果-表格
 * @returns {*}
 */
export function fieldDetectionDetail() {
  return http.$http.post(
    BaseUrl.fieldDetectionDetail,
    {
      fieldID: 'field02983',
      reportID: 'reportID-d90o-ewier-df',
    },
    'json'
  )
}

/**
 * 数据项检测-表格
 * @returns {*}
 */
export function fieldDetection() {
  return http.$http.post(
    BaseUrl.fieldDetection,
    {
      reportID: 'reportID-d90o-ewier-df',
      currentPage: 2,
      pageSize: 20,
    },
    'json'
  )
}
