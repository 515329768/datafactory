/*
 * @Author: your name
 * @Date: 2024-06-06 15:24:26
 * @LastEditTime: 2024-06-24 09:15:55
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \datafactory-V2.4.0-20240205\src\views\page\dataJobs\dataReconciliation\dataReconcilitionStatistics\components\inventoryAnalysis\config.js
 */

// 检索关键字:all(全部)/dataResourceId(数据资源标识)/dataResourceName(数据资源名称)/providerBillNo(数据提供方账单编号)/lastFailBillNoStr(上次失败对账单编号)
export const SearchTypeOption = [
  {
    label: '全部',
    value: 'all',
  },
  {
    label: '数据资源标识',
    value: 'dataResourceId',
  },
  {
    label: '数据资源名称',
    value: 'dataResourceName',
  },
]

export const allColumnList = [
  { value: 'accDateTimeStr', label: '账单日期' },
  { value: 'dataResourceName', label: '数据资源名称' },
  { value: 'dataResourceId', label: '数据资源标识' },
  { value: 'dataOrg', label: '数据来源' },
  { value: 'prdBillNum', label: '对账单信息-提供' },
  { value: 'acpBillNum', label: '对账单信息-接入' },
  { value: 'accSuccessNum', label: '对账单信息-成功' },
  { value: 'accFailNum', label: '对账单信息-失败' },
  { value: 'cancelBillNum', label: '对账单信息-已销账' },
  { value: 'notAccountNum', label: '对账单信息-未对账' },
  { value: 'accSuccessRatio', label: '对账单信息-成功率' },
  { value: 'prdRecNum', label: '数据量信息-提供' },
  { value: 'acpRecNum', label: '数据量信息-接入' },
  { value: 'acpRatio', label: '数据量信息-接入率' },
  { value: 'reReportBillCount', label: '补报信息-单数' },
  { value: 'reReportRecordNum', label: '补报信息-数据条数' },
  { value: 'reReportSuccessNum', label: '补报信息-成功条数' },
  { value: 'reReportSuccessRatio', label: '补报信息-补报成功率' },
  { value: 'cancelNum', label: '核销信息-核销条数' },
  { value: 'notCancelNum', label: '核销信息-未核销条数' },
  { value: 'cancelRatio', label: '核销信息-核销率' },
  { value: 'updateTimeStr', label: '核销信息-更新时间' },
]

export const columnList = [
  'accDateTimeStr',
  'dataResourceName',
  'dataResourceId',
  'dataOrg',
  'prdBillNum',
  'acpBillNum',
  'accSuccessNum',
  'accFailNum',
  'cancelBillNum',
  'notAccountNum',
  'accSuccessRatio',
  'prdRecNum',
  'acpRecNum',
  'acpRatio',
  'reReportBillCount',
  'reReportRecordNum',
  'reReportSuccessNum',
  'reReportSuccessRatio',
  'cancelNum',
  'notCancelNum',
  'cancelRatio',
  'updateTimeStr',
]
