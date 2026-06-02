/*
 * @Author: chengqiaoli
 * @Date: 2024-09-13 10:50:05
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-11-22 17:27:41
 * @Description:
 * @FilePath: \governance\src\views\page\dataJobs\dataReconciliation\historicalAnalysis\config.js
 */
export const HistoryTableColumns = [
  {
    label: '日期',
    prop: 'dataDate',
    'show-overflow-tooltip': true,
  },
  {
    label: '数据名称', // 表类型 0不是分区表 1是分区表 |
    prop: 'objChiName',
    'show-overflow-tooltip': true,
  },
  {
    label: '协议号',
    prop: 'objEngName',
    'show-overflow-tooltip': true,
    width: 180,
  },
  {
    label: '接收方',
    prop: 'cityName',
    'show-overflow-tooltip': true,
  },
  {
    label: '交换位置',
    prop: 'exchangePosition',
    'show-overflow-tooltip': true,
  },
  {
    label: '更新结果',
    prop: 'updateResult',
    'show-overflow-tooltip': false,
  },
  {
    label: '总队推送据量',
    prop: 'pushDataCount',
    'show-overflow-tooltip': true,
  },
  {
    label: '地市接收据量',
    prop: 'receiverDataCount',
    'show-overflow-tooltip': true,
  },
  {
    label: '下发历程环比',
    prop: 'rate',
    'show-overflow-tooltip': true,
  },
]

// 总队开始读出时间、总队推送完成时间、地市开始接收时间、地市入库完成时间
export const DayOptions = [
  {
    label: '7天',
    value: 7,
  },
  {
    label: '30天',
    value: 30,
  },
]

export const labelOption = {
  show: true,
  position: 'insideBottom',
  distance: 15,
  align: 'left',
  verticalAlign: 'middle',
  rotate: 0,
  formatter: '{c}  {name|{a}}',
  fontSize: 16,
  rich: {
    name: {},
  },
}
