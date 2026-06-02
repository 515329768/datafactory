/*
 * @Author: chengqiaoli
 * @Date: 2024-09-20 10:21:51
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-11-25 09:31:10
 * @Description:
 * @FilePath: \governance\src\views\page\dataJobs\dataReconciliation\deliveryMonitoring\config.js
 */

export const TableColumns = [
  {
    label: '日期',
    prop: 'dataDate',
    width: '120px',
    sortable: 'custom',
    'show-overflow-tooltip': true,
  },
  {
    label: '数据名称', // 表类型 0不是分区表 1是分区表 |
    prop: 'objChiName',
    sortable: 'custom',
    width: '180px',
    'show-overflow-tooltip': true,
  },
  {
    label: '协议号',
    prop: 'objEngName',
    sortable: 'custom',
    width: '180px',

    'show-overflow-tooltip': true,
  },
  {
    label: '接收方',
    prop: 'cityName',
    sortable: false,
    filterMultiple: false,
    width: '120px',
    filters: [],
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
    sortable: false,
    filterMultiple: false,
    filters: [],
    width: '120px',
    'show-overflow-tooltip': true,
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
