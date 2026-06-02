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

// 操作按钮配置数据 一键禁用0、启用1、清空2
export const ManageButtons = [
  {
    label: '启用',
    value: 1,
  },
  {
    label: '停用',
    value: 0,
  },
  // {
  //   label: "清空",
  //   value: 2
  // },
  {
    label: '批量设置',
    value: 'multiple',
  },
]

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
    label: '地市接收数据源',
    prop: 'underWriteSource',
  },
  {
    label: '基线时间',
    prop: 'baseDateTimeStr',
    sortable: 'custom',
  },
  {
    label: '数据说明',
    prop: 'explain',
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

// 默认表单参数
export const DefaultFormData = {
  pageNum: 1,
  pageSize: 10,
  searchContent: '',
  sortFiled: '',
  sortType: '',
  isPartition: 0,
  acceptCity: '',
}
