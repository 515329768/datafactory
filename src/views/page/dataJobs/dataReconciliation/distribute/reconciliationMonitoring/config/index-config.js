import { formatDateDayjs } from '@/utils/dayjs'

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
    label: '执行中',
    className: 'icon-state-warning',
  },
  {
    value: '3',
    label: '等待执行',
    className: 'icon-state-warning',
  },
]

// 数据下发对账监控 disabled 用于筛选字段时
export const TableColumns = [
  {
    label: '日期',
    prop: 'checkTime',
    sortable: 'custom',
    required: true,
    propMethod: (val) => formatDateDayjs(val, 'YYYY-MM-DD'),
  },
  {
    label: '数据名称',
    prop: 'dataNameZh',
    sortable: 'custom',
    required: true,
  },
  {
    label: '表名',
    prop: 'dataNameEn',
    sortable: 'custom',
  },
  {
    label: '表类型', // 表类型 0不是分区表 1是分区表 |
    prop: 'isPartition',
    sortable: false,
    propMethod: (val) => {
      return val === 1 ? '分区表' : '非分区表'
    },
    filterMultiple: false,
    filters: [
      {
        text: '分区表',
        value: 1,
      },
      {
        text: '非分区表',
        value: 0,
      },
    ],
  },
  {
    label: '接收方',
    prop: 'acceptCity',
    filterMultiple: false,
    //sortable: "custom",
    filters: [],
  },
  {
    label: '交换位置',
    prop: 'exchangePosition',
    sortable: 'custom',
  },
  {
    label: '地市接收数据源',
    prop: 'underWriteSource',
  },
  {
    label: '更新结果', // updateResult 对账结果 0异常 1正常 展示效果代码在页面中
    prop: 'updateResult',
    required: true,
    filterMultiple: false,
    filters: [
      {
        text: '等待执行',
        value: 3,
      },
      {
        text: '执行中',
        value: 2,
      },
      {
        text: '正常',
        value: 1,
      },
      {
        text: '异常',
        value: 0,
      },
    ],
  },
  {
    label: '总队下发结果',
    prop: 'upperTaskState',
    required: true,
    filterMultiple: false,
    filters: [
      {
        text: '等待执行',
        value: 3,
      },
      {
        text: '执行中',
        value: 2,
      },
      {
        text: '成功',
        value: 1,
      },
      {
        text: '失败',
        value: 0,
      },
    ],
  },
  {
    label: '地市接收结果',
    prop: 'underTaskState',
    required: true,
    filterMultiple: false,
    filters: [
      {
        text: '等待执行',
        value: 3,
      },
      {
        text: '执行中',
        value: 2,
      },
      {
        text: '成功',
        value: 1,
      },
      {
        text: '失败',
        value: 0,
      },
    ],
  },
  {
    label: '基线时间',
    prop: 'baseTime',
    sortable: 'custom',
    width: 200,
    filterMultiple: false, // 基线时间 传原异常任务字段  isExceptionJob  是否异常任务 0不是 1是 |
  },
  {
    label: '源表数据量',
    prop: 'sourceCount',
    sortable: 'custom',
  },
  {
    label: '总队读出数据量',
    prop: 'providerReadCount',
    sortable: 'custom',
    render: true,
    propFilter: 'exceptionField',
    propMethod: (val, exception) => {
      return formatExceptionVal(val, exception, 'providerReadCount')
    },
  },
  {
    label: '总队推送数据量',
    prop: 'providerWriteCount',
    sortable: 'custom',
    render: true,
    propFilter: 'exceptionField',
    propMethod: (val, exception) => {
      return formatExceptionVal(val, exception, 'providerWriteCount')
    },
  },
  {
    label: '地市接收数据量',
    prop: 'acceptorReadCount',
    sortable: 'custom',
    render: true,
    propFilter: 'exceptionField',
    propMethod: (val, exception) => {
      return formatExceptionVal(val, exception, 'acceptorReadCount')
    },
  },
  {
    label: '地市入库数据量',
    prop: 'acceptorWriteCount',
    sortable: 'custom',
    render: true,
    propFilter: 'exceptionField',
    propMethod: (val, exception) => {
      return formatExceptionVal(val, exception, 'acceptorWriteCount')
    },
  },
  {
    label: '目标表数据量',
    prop: 'destCount',
    sortable: 'custom',
    render: true,
    propFilter: 'exceptionField',
    propMethod: (val, exception) => {
      return formatExceptionVal(val, exception, 'destCount')
    },
  },
  {
    label: '历程环比',
    prop: 'courseChainRatio',
    sortable: 'custom',
    render: true,
    propFilter: 'exceptionField',
    propMethod: (val, exception) => {
      if (val != '100%') {
        exception = 'courseChainRatio'
      }
      return formatExceptionVal(val, exception, 'courseChainRatio')
    },
  },
  // {
  //   label: "历史同比",
  //   prop: "historicalComparison",
  //   sortable: "custom"
  // },
  {
    label: '总队开始时间',
    prop: 'providerStartTime',
    sortable: 'custom',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '总队完成时间',
    prop: 'providerEndTime',
    sortable: 'custom',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '地市开始时间',
    prop: 'acceptorStartTime',
    sortable: 'custom',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '地市完成时间',
    prop: 'acceptorEndTime',
    sortable: 'custom',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '数据说明',
    prop: 'explain',
    sortable: 'custom',
    width: 220,
  },
  {
    label: '操作',
    prop: 'settings',
    fixed: 'right',
    with: 100,
    required: true,
  },
]

// 数据下发对账监控
export const DefaultFormData = {
  startTime: '', // 开始日期
  endTime: '', // 结束日期
  searchContent: '', // 检索关键字
  isBaseJob: 0, // 基线任务
  isExceptionJob: 0, // 异常任务
}

// 数据下发对账监控 入参
export const DefaultParams = {
  sortFiled: 'checkTime',
  sortType: 'desc',
}
