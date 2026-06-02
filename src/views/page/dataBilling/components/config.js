/*
 * @Author: your name
 * @Date: 2026-04-02 15:49:06
 * @LastEditTime: 2026-04-02 15:49:07
 * @LastEditors: Please set LastEditors
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance\src\views\page\dataBilling\components\config.ts
 */
/*
 * @Author: dingguanfei dingguanfei@sanhui.cn
 * @Date: 2024-03-21 17:37:36
 * @LastEditors: dingguanfei dingguanfei@sanhui.cn
 * @LastEditTime: 2024-04-01 16:48:44
 * @FilePath: \governance04\src\views\page\dataJobs\dataReconciliation\billingManagement\config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export const TYPE_CONFIG = {
  DISABLE: 'disable',
  ENABLE: 'enable',
  JZ: 'JZ',
  OTHER: 'OTHER',
  INTERVAL: 'interval',
  CRON: 'cron',
  ONE: 'one',
  IMMEDIATE: 'immediate',
  JRSDZ: 'jrsdz', // 接入时对账
  RKHPDDZ: 'rkhpddz', // 入库后盘点对账
  NBDZ: 'nbdz', // 内部对账
  DAY: 'day',
  WEEK: 'week',
  MONTH: 'month',
  KAFKA: 'kafka',
  FTP: 'ftp',
  DSDZ: 'dsdz', // 定时对账
  PDDZDB: 'pddzdb', // 盘点对账（单边）
  PDDZSB: 'pddzsb', // 盘点对账（双边
  SERIOUS: 'serious',
  WARN: 'warn',
  COMMON: 'common',
}

// serious(严重)/warn(警告)/common(一般)
export const AlarmLevelOptions = [
  {
    label: '严重',
    value: TYPE_CONFIG.SERIOUS,
  },
  {
    label: '警告',
    value: TYPE_CONFIG.WARN,
  },
  {
    label: '一般',
    value: TYPE_CONFIG.COMMON,
  },
]

// 对账方法
export const AccMethodOptions = [
  {
    label: '定时对账',
    value: 'dsdz',
  },
  {
    label: '盘点对账（单边）',
    value: 'pddzdb',
  },
  {
    label: '盘点对账（双边）',
    value: 'pddzsb',
  },
]

// 对账场景
export const AccTypeOptions = [
  {
    label: '接入时对账',
    value: TYPE_CONFIG.JRSDZ,
  },
  {
    label: '入库后盘点对账',
    value: TYPE_CONFIG.RKHPDDZ,
  },
  {
    label: '内部对账',
    value: TYPE_CONFIG.NBDZ,
  },
]

// 对账内容(recordCount(数据条数)、totalSize(数据大小)、fingerMark(数据指纹))
export const AccFromOptions = [
  {
    label: '数据条数',
    value: 'recordCount',
    disabled: true,
  },
  {
    label: '数据大小',
    value: 'totalSize',
    disabled: false,
  },
  {
    label: '数据指纹',
    value: 'fingerMark',
    disabled: false,
  },
]
// const arr = [{ label: '未对账', className: 'row-item-warn' }, { label: '对账成功', className: 'row-item-success' }, { label: '对账失败', className: 'row-item-error' }, { label: '已销账', className: 'row-item-info' }]
// 数据来源:账单状态:0(未对账)1(对账成功)2(对账失败)3(已销账)
export const BillStateOptions = [
  {
    label: '未对账',
    text: '未对账',
    value: '0',
    className: 'row-item-warn',
  },
  {
    label: '对账成功',
    text: '对账成功',
    value: '1',
    className: 'row-item-success',
  },
  {
    label: '对账失败',
    text: '对账失败',
    value: '2',
    className: 'row-item-error',
  },
  {
    label: '已销账',
    text: '已销账',
    value: '3',
    className: 'row-item-info',
  },
]

import { formatDateDayjs } from '@/utils/dayjs'
// 数据下发对账监控 disabled 用于筛选字段时
// 列表默认展示“数据资源名称、数据资源标识、数据提供方对账单编号、上次失败对账单编号、数据条数、对账单生成时间”信息。
export const AcceptorTableColumns = [
  {
    label: '数据资源名称',
    prop: 'resourceName',
  },
  {
    label: '数据资源标识',
    prop: 'resourceId',
    sortable: 'custom',
  },
  {
    label: '数据接入方对账单编号',
    prop: 'acceptorBillNo',
    sortable: 'custom',
    width: 260,
    render: true,
    rowItemClick: true,
    propMethod: (val) => {
      return val ? `<span class="row-item-primary pointer">${val}</span>` : '-'
    },
  },
  {
    label: '数据提供方对账单编号',
    prop: 'providerBillNo',
    sortable: 'custom',
    width: 260,
    render: true,
    propMethod: (val) => {
      return val ? `<span class="row-item-primary pointer">${val}</span>` : '-'
    },
    rowItemClick: true,
  },
  {
    label: '上次失败数据提供方对账单编号',
    prop: 'lastFailBillNo',
    sortable: false,
    width: 260,
    render: true,
    propMethod: (val) => {
      return val ? `<span class="row-item-primary pointer">${val}</span>` : '-'
    },
    rowItemClick: true,
    filterMultiple: true,
    filters: [
      {
        text: '有',
        value: 'isNotNull',
      },
      {
        text: '无',
        value: 'isNull',
      },
    ],
  },
  {
    label: '数据条数',
    prop: 'dataCount',
    width: 120,
  },
  {
    label: '对账单生成时间',
    prop: 'sendTimeStr',
    sortable: 'custom',
    width: 180,
    //propMethod: val => formatDateDayjs(val)
  },
  {
    // 账单状态（0.未对账1.对账成功2.对账失败3.已销账）
    label: '对账状态',
    prop: 'billState',
    width: 120,
    render: true,
    filterMultiple: true,
    filters: BillStateOptions,
    propMethod: (val) => {
      return `<span class="${BillStateOptions[val].className}">${BillStateOptions[val].label}</span>`
    },
  },
  {
    label: '对账时间',
    prop: 'checkTimeStr',
    sortable: 'custom',
    width: 180,
    //propMethod: val => formatDateDayjs(val),
  },
]

export const ProviderTableColumns = [
  {
    label: '数据资源名称',
    prop: 'resourceName',
  },
  {
    label: '数据资源标识',
    prop: 'resourceId',
    sortable: 'custom',
  },
  {
    label: '数据提供方对账单编号',
    prop: 'providerBillNo',
    sortable: 'custom',
    width: 350,
    render: true,
    propMethod: (val) => {
      return val ? `<span class="row-item-primary pointer">${val}</span>` : '-'
    },
    rowItemClick: true,
  },
  {
    label: '上次失败对账单编号',
    prop: 'lastFailBillNo',
    sortable: false,
    width: 350,
    render: true,
    propMethod: (val) => {
      return val ? `<span class="row-item-primary pointer">${val}</span>` : '-'
    },
    rowItemClick: true,
    filterMultiple: true,
    filters: [
      {
        text: '有',
        value: 'isNotNull',
      },
      {
        text: '无',
        value: 'isNull',
      },
    ],
  },
  {
    label: '数据条数',
    prop: 'dataCount',
    width: 120,
  },
  {
    label: '对账单生成时间',
    prop: 'sendTimeStr',
    sortable: 'custom',
    width: 220,
    //propMethod: val => formatDateDayjs(val)
  },
]
// 数据接入方对账单编号, 对账状态, 对账时间

// 数据提供方对账单、数据接入方对账单、数据提供方对账单（发送）
export const BillTypeOptions = [
  {
    label: '数据提供方对账单',
    value: '4',
  },
  {
    label: '数据接入方对账单',
    value: '2',
  },
  {
    label: '数据提供方对账单（发送）',
    value: '1',
  },
]

// 数据提供方对账单、数据接入方对账单、数据提供方对账单（发送）
export const SearchTypeOption = [
  {
    label: '全局搜索',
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
  {
    label: '标准数据集编码',
    value: 'dataSetCode',
  },
]
