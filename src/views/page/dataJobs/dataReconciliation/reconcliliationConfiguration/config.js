import { formatDateDayjs } from '@/utils/dayjs'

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

// 对账方法 数据提供方对账单、数据接入方对账单、数据提供方对账单（发送）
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

/**
 * @description 添加秒
 */
function formatSeconds(val) {
  if (!val) return val
  return val + '(s)'
}

/**
 * @description 异常数据添加classname
 */
function formatExceptionVal(val, exceptions, exceptionKey) {
  if (exceptions) {
    const className = exceptions.indexOf(exceptionKey) > -1 ? 'orange' : ''
    return `<span class=${className}>${val}</span>`
  }
  return val
}

// 日期按钮配置数据
export const DateButtons = [
  {
    label: '今日',
    value: 0,
  },
  {
    label: '昨日',
    value: 1,
  },
  {
    label: '全部',
    value: 'all',
  },
]
// 表单按钮配置数据
export const FormButtons = [
  {
    label: '搜索',
    value: null,
  },
  {
    label: '重置',
    value: 'reset',
  },
]

// 0失败 1成功 2进行
const TaskStateList = [
  {
    value: '0',
    label: '失败',
    className: 'icon-state-error',
  },
  {
    value: '1',
    label: '成功',
    className: 'icon-state-success',
  },
  {
    value: '2',
    label: '进行',
    className: 'icon-state-warning',
  },
]

// 对账字段
const AccMethodObj = {
  dsdz: '定时对账',
  pddzdb: '单边盘点对账',
  pddzsb: '双边盘点对账',
  sbpddz: '双边盘点对账',
  dbpddz: '单边盘点对账',
  nbdz: '内部对账',
}

// 数据下发对账监控 disabled 用于筛选字段时
// 列表默认展示“数据资源名称、数据资源标识、数据提供方对账单编号、上次失败对账单编号、数据条数、对账单生成时间”信息。
export const TableColumns = [
  {
    label: '序号',
    prop: 'jobId',
    type: 'selection',
  },
  {
    label: '数据资源名称',
    prop: 'dataResourceName',
  },
  {
    label: '数据资源标识',
    prop: 'dataResourceId',
    sortable: 'custom',
  },
  {
    label: '标准数据集编码',
    prop: 'dataSetCode',
    sortable: 'custom',
  },
  {
    label: '数据来源',
    prop: 'dataOrgType',
    sortable: false,
    filterMultiple: true,
    columnKey: 'dataOrgVal',
    propMethod: (val, f, row) => {
      if (val === 'JZ') {
        return '数据上报'
      } else {
        return row['dataOrgVal'] || '-'
      }
    },
    filters: [
      {
        text: '数据上报(各地)',
        value: 'JZ',
      },
      {
        text: '自定义的值',
        value: 'OTHER',
      },
    ],
  },
  {
    label: '对账方法',
    prop: 'accMethod',
    sortable: false,
    filterMultiple: true,
    propMethod: (val) => {
      return AccMethodObj[val] || '-'
    },
    filters: [
      // 定时对账、双边盘点对账、单边盘点对账、内部对账
      {
        text: '定时对账',
        value: 'dsdz',
      },
      {
        text: '双边盘点对账',
        value: 'sbpddz',
      },
      {
        text: '单边盘点对账',
        value: 'dbpddz',
      },
    ],
  },
  {
    label: '状态',
    prop: 'status',
    sortable: false,
    render: true,
    propMethod: (val) => {
      return val === 'enable' ? '启用' : '禁用'
      //const name = val === 'enable' ? '启用' : '禁用';
      // const className = val === 'enable' ? 'icon-state icon-state-success' : 'icon-state icon-state-error';
      // return `<div class='task-state'>
      //   <p class='task-state-p'>
      //     <span class='${className}'></span>
      //     ${name}
      //   </p>
      // </div>`;
    },
    filterMultiple: true, //状态:启用/禁用(启用 enable,禁用 disable)
    filters: [
      {
        text: '启用',
        value: 'enable',
      },
      {
        text: '禁用',
        value: 'disable',
      },
    ],
  },
  {
    label: '最新对账时间',
    prop: 'accTimeStr',
    sortable: 'custom',
    width: 220,
    //propMethod: val => formatDateDayjs(val)
  },
  {
    label: '配置更新时间',
    prop: 'updateTime',
    sortable: 'custom',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '操作',
    prop: 'settings',
    fixed: 'right',
    with: 100,
    required: true,
  },
]

// 对账配置列表重置数据
export const DefaultFormData = {
  updateTimeBegin: '', // 开始日期
  updateTimeEnd: '', // 结束日期
  searchVal: '', // 关键词
  searchType: 'all', // 查询类型
}

// 数据下发对账监控 入参
export const DefaultParams = {
  sortFiled: 'checkTime',
  sortType: 'desc',
}
