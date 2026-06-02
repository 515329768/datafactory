/*
 * @Author: dingguanfei dingguanfei@sanhui.cn
 * @Date: 2024-03-28 19:07:55
 * @LastEditors: Do not edit
 * @LastEditTime: 2024-10-09 13:41:05
 * @FilePath: \governance\src\views\page\dataJobs\dataReconciliation\basicConfiguration\components\config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 账单采集策略
export const BillCollectionStrategyColumns = [
  {
    label: '序号',
    prop: 'selectionId',
    type: 'selection',
  },
  {
    label: '采集来源',
    prop: 'memo',
  },
  {
    label: '采集类型',
    prop: 'resType',
  },
  {
    label: '数据中心',
    prop: 'resCenter',
  },
  {
    label: '数据仓库',
    prop: 'resName',
  },
  {
    label: '账单位置',
    prop: 'location',
  },
  {
    label: '账单类型',
    prop: 'billType',
    propMethod: (val) => {
      const obj = {
        PROVIDER: '数据提供方账单',
        PROVIDER_STREAM: '数据提供方账单（流水）',
        ACCEPTOR: '数据接入方账单',
        ACCEPTOR_STREAM: '数据接入方账单（流水）',
        ACCEPTOR_RESULT: '数据接入方账单（结果）',
      }
      return obj[val] || '-'
    },
  },
  {
    label: '状态',
    prop: 'status',
    propMethod: (val) => {
      const obj = {
        enable: '启用',
        disable: '禁用',
      }
      return obj[val] || '-'
    },
  },
]

// 账单推送策略
export const BillPushStrategyColumns = [
  {
    label: '序号',
    prop: 'selectionsId',
    type: 'selection',
  },
  {
    label: '推送去向',
    prop: 'memo',
  },
  {
    label: '推送类型',
    prop: 'resType',
  },
  {
    label: '数据中心',
    prop: 'resCenter',
  },
  {
    label: '数据仓库',
    prop: 'resName',
  },
  {
    label: '账单位置',
    prop: 'location',
  },
  {
    label: '账单类型',
    prop: 'billType',
    propMethod: (val) => {
      const obj = {
        PROVIDER: '数据提供方账单',
        PROVIDER_STREAM: '数据提供方账单（流水）',
        ACCEPTOR: '数据接入方账单',
        ACCEPTOR_STREAM: '数据接入方账单（流水）',
        ACCEPTOR_RESULT: '数据接入方账单（结果）',
      }
      return obj[val] || '-'
    },
  },
  {
    label: '状态',
    prop: 'status',
    propMethod: (val) => {
      const obj = {
        enable: '启用',
        disable: '禁用',
      }
      return obj[val] || '-'
    },
  },
]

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
  PDDZSB: 'pddzsb', // 盘点对账（双边）
}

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

// 日期
export const DateOptions = [
  {
    label: '天',
    value: 'day',
  },
  {
    label: '周',
    value: 'week',
  },
  {
    label: '月',
    value: 'month',
  },
]

// 时间
export const TimeOptions = [
  {
    label: '小时',
    value: 'hour',
  },
  {
    label: '分钟',
    value: 'minute',
  },
]

// serious(严重)/warn(警告)/common(一般)
export const AlarmLevelOptions = [
  {
    label: '严重',
    value: 'serious',
  },
  {
    label: '警告',
    value: 'warn',
  },
  {
    label: '一般',
    value: 'common',
  },
]
