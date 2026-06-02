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

// 对账时间/数据提供方账单生成时间/数据接入方账单生成时间
export const TimeOptions = [
  {
    label: '对账时间',
    value: 'accCreateTime',
  },
  {
    label: '数据提供方账单生成时间',
    value: 'providerBillTime',
  },
  {
    label: '数据接入方账单生成时间',
    value: 'acceptorBillTime',
  },
]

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
  {
    label: '数据提供方账单编号',
    value: 'providerBillNo',
  },
  {
    label: '上次失败对账单编号',
    value: 'lastFailBillNoStr',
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
    text: '未对账',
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

// 关联重报账单:isNotNull(非空)/isNull(空)
export const ReportBillOptions = [
  {
    label: '有',
    value: 'isNotNull',
  },
  {
    label: '无',
    value: 'isNull',
  },
]

// 数据来源
export const DataOrgOptions = [
  {
    label: '数据上报(各地)',
    value: 'JZ',
  },
  {
    label: '自定义的值',
    value: 'OTHER',
  },
]

export function setOptionsText(list) {
  list.forEach((item) => {
    item.text = item.label
  })
  return list
}

// 数据下发对账监控 disabled 用于筛选字段时
export const TableColumns = [
  {
    label: '序号',
    prop: 'jobId',
    type: 'selection',
  },
  {
    label: '数据名称',
    prop: 'dataNameZh',
    sortable: 'custom',
    required: true,
  },
  {
    label: '数据表名',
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
    label: '数据接收方',
    prop: 'acceptCity',
    filterMultiple: false,
    //sortable: "custom",
    filters: [],
  },
  {
    label: '数据交换位置',
    prop: 'exchangePosition',
  },
  {
    label: '基线时间',
    prop: 'baseTime',
    sortable: 'custom',
  },
  {
    label: '启用状态',
    prop: 'baseTimeEnable',
    render: true,
    propMethod: (val) => {
      const name = val === 1 ? '启用' : '停用'
      const className =
        val === 1
          ? 'icon-state icon-state-success'
          : 'icon-state icon-state-error'
      return `<div class="task-state">
        <p class="task-state-p">
          <span class="${className}"></span>
          ${name}
        </p>
      </div>`
    },
    filterMultiple: false,
    filters: [
      {
        text: '启用',
        value: 1,
      },
      {
        text: '停用',
        value: 0,
      },
    ],
  },
  {
    label: '操作',
    prop: 'settings',
    fixed: 'right',
    with: 100,
    required: true,
  },
]
