/**
 *   select 在change 事件中触发前端调接口条件
 *
 *      1、添加 emit: [ 'change' ], emitPrefix: 'select'  配置,
 *
 *      2、 输入算子 判断当前select配置中的 url == jobmng/operator/getTableName ?
 *          是 则获取输出参数 ( jobmng/operator/getTableFields )、获取预览数据 ( jobmng/operator/getExampleData )
 *
 *      3、输出算子 判断当前 select 配置中的 field == 'tableNameEN' ?
 *         是 则获取字段映射目标表数据 ( jobmng/operator/getOutTableFields )
 *
 *         若输出改成url 判断 则以下算子不兼容
 *         数据质量输出 --- 数据名称 field(dataName) url(jobmng/operator/getTableName)  但不需要调用 jobmng/operator/getOutTableFields
 *
 *      4、change时调用的接口
 *          输入 getTableFields、getExampleData 参数为 输入来源tab页下 type、dataResource
 *          输出 getOutTableFields、getExampleData 参数为 输出目标tab页下 dataResource、tableNameEN的值
 *
 */

// 获取动态tab 及表单配置规则 (以oracle算子为例)
let tab = [
  {
    id: 'tab1',
    label: '输入来源',
    type: 'form',
    rule: [],
  },
  {
    id: 'tab2',
    label: '读取范围',
    type: 'sql',
  },
  {
    id: 'tab3',
    label: '读取策略',
    type: 'form',
    rule: [],
  },
]

// 保存配置时的数据格式 (以oracle算子为例)
let contentDisplay = [
  {
    id: 'tab1',
    label: '输入来源',
    value: {}, // 配置输入来源 表单中的值
  },
  {
    id: 'tab2',
    label: '读取范围',
    value: {
      sqlCondition: '', //  配置读取范围需要传的值
    },
  },
  {
    id: 'tab3',
    label: '读取策略',
    value: {}, // 配置读取策略 表单中的值
  },
  {
    id: 'tab4',
    label: '输出参数',
    value: [], //  配置输出参数表格数据
  },
]

export const testRule = [
  {
    type: 'select',
    title: '仓库类型：',
    field: 'type',
    value: {
      value: 'ftp',
    },
    options: [
      {
        label: 'ftp',
        value: {
          value: 'ftp',
        },
      },
      {
        label: 'kafka',
        value: {
          value: 'kafka',
        },
      },
    ],
    update(val, rule, fApi) {
      if (val.value == 'ftp') {
        fApi.hidden(true, 'serialFormat')
        fApi.hidden(false, 'separator')
      } else {
        fApi.hidden(true, 'separator')
        fApi.hidden(false, 'serialFormat')
      }
    },
    props: {
      clearable: true,
    },
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataCenter: '' })
        val.$f.setValue({ dataResource: '' })
      },
    },
  },
  {
    type: 'select',
    title: '字段分隔符：',
    field: 'separator',
    value: '',
    options: [],
    props: {
      disabled: true,
      placeholder: '',
    },
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '序列化格式：',
    field: 'serialFormat',
    value: '',
    options: [
      {
        value: 'json',
        label: 'json格式',
      },
      {
        value: 'txt',
        label: '结构化数据  存在字段分隔符',
      },
      {
        value: 'txtSingle',
        label: '结构化数据  存在行分隔符和字段分隔符',
      },
      {
        value: 'synwayProtobuff',
        label: '三汇输出的 Protobuff 模式',
      },
      {
        value: 'putianProtobuff',
        label: '普天读取的Protobuff 模式',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择数据格式',
        trigger: 'change',
      },
    ],
    props: {
      disabled: true,
      placeholder: '',
    },
    style: { width: '300px' },
  },
]

// autoComplete类表单
// export const autoCompleteRule = [
//    {
//         type: 'autoComplete',
//         title: '=',
//         field:'partition1Val',
//         value:'today',
//         inject: false,
//         props: {
//             fetchSuggestions: function(queryString, cb) {
//                 cb([{value: 'today-1'}, {value: 'today'}]);
//             }
//         },
//         col: {
//             span: 10
//         },
//         wrap: {
//             labelWidth: '20px'
//         },
//         style: {width: '130px'},
//    }
// ]

// 批量读取策略类似布局的表单
export const ftpRule = [
  {
    type: 'el-row',
    children: [
      {
        type: 'radio',
        title: '输出字段名',
        field: 'fieldname',
        value: '0',
        options: [
          {
            value: '0',
            label: '首行输出字段英文名',
          },
          {
            value: '1',
            label: '不输出字段名',
          },
        ],
      },
    ],
  },
  {
    type: 'el-row',
    // native: true,
    children: [
      //     {
      //     type: 'el-col',
      //     props: {
      //         span: 24
      //     },
      //     children: [{
      //         type:'radio',
      //         title:'输出字段名',
      //         field:'fieldname',
      //         value: '0',
      //         options: [{
      //             value: '0',
      //             label: '首行输出字段英文名'
      //         },{
      //             value: '1',
      //             label: '不输出字段名'
      //         }]
      //     }]
      // },
      {
        type: 'el-col',
        props: {
          span: 10,
        },
        children: [
          {
            type: 'checkbox',
            class: 'checkboxAndInputCol',
            title: '批量读取策略：',
            field: 'fieldname1',
            value: ['0', '1', '2'],
            options: [
              {
                value: '0',
                label: '数据缓存时间 >',
              },
              {
                value: '1',
                label: '数据缓存大小 >',
              },
              {
                value: '2',
                label: '数据缓存记录 >',
              },
            ],
            update(val, rule, fApi) {
              if (val.indexOf('0') != -1) {
                fApi.updateValidate('fieldname2', [
                  { required: true, message: '请输入大于0的值' },
                ])
              } else {
                fApi.updateValidate('fieldname2', [{ required: false }])
              }
              if (val.indexOf('1') != -1) {
                fApi.updateValidate('fieldname3', [
                  { required: true, message: '请输入大于0的值' },
                ])
              } else {
                fApi.updateValidate('fieldname3', [{ required: false }])
              }
              if (val.indexOf('2') != -1) {
                fApi.updateValidate('fieldname4', [
                  { required: true, message: '请输入大于0的值' },
                ])
              } else {
                fApi.updateValidate('fieldname4', [{ required: false }])
              }
              fApi.refreshValidate()
            },
            validate: [
              {
                type: 'array',
                required: true,
                min: 1,
                message: '最少选择1个',
                trigger: 'change',
              },
            ],
          },
        ],
      },
      {
        type: 'el-col',
        props: {
          span: 12,
        },
        children: [
          {
            type: 'InputNumber',
            field: 'fieldname2',
            value: '',
            suffix: '秒',
            props: {
              controlsPosition: 'right',
              precision: 0,
              min: 1,
            },
            wrap: {
              labelWidth: '0',
            },
            style: { width: '130px', marginRight: '10px' },
          },
          {
            type: 'InputNumber',
            field: 'fieldname3',
            value: '',
            suffix: '字节',
            props: {
              controlsPosition: 'right',
              precision: 0,
              min: 1,
            },
            wrap: {
              labelWidth: '0',
            },
            style: { width: '130px', marginRight: '10px' },
          },
          {
            type: 'InputNumber',
            field: 'fieldname4',
            value: '',
            suffix: '条',
            props: {
              controlsPosition: 'right',
              precision: 0,
              min: 1,
            },
            wrap: {
              labelWidth: '0',
            },
            style: { width: '130px', marginRight: '10px' },
          },
        ],
      },
    ],
  },
]

// export const txtOutput = [
//     {
//         type:'radio',
//         title:'消费分区：',
//         field:'fieldname1',
//         value: '0',
//         options: [{
//             value: '0',
//             label: '全部分区'
//         },{
//             value: '1',
//             label: '指定分区，请选择分区号'
//         }],
//         update(val, rule, fApi) {
//             if(val == '1') {
//                 fApi.hidden(false, 'fieldname2')
//                 fApi.hidden(false, 'fieldname3')
//             } else {
//                 fApi.hidden(true, 'fieldname2')
//                 fApi.hidden(true, 'fieldname3')
//             }
//         }
//     },
//     {
//         type:'select',
//         field:'fieldname2',
//         value: [],
//         options: [],
//         props: {
//             filterable: true,
//             multiple: true
//         },
//         wrap: {
//             labelWidth: '170px'
//         },
//         style: {width: '300px'},
//     }
// ]

// export const qualityRule = [
//     {
//         type:'radio',
//         title:'分发周期：',
//         field:'fieldname1',
//         value: '0',
//         options: [{
//             value: '0',
//             label: '作业批次调整'
//         },{
//             value: '1',
//             label: '作业实时调度'
//         }],
//         update(val, rule, fApi) {
//             if(val == '1') {
//                 fApi.hidden(false, 'fieldname2')
//                 fApi.hidden(false, 'fieldname3')
//             } else {
//                 fApi.hidden(true, 'fieldname2')
//                 fApi.hidden(true, 'fieldname3')
//             }
//         }
//     },
//     {
//         type:'InputNumber',
//         field:'fieldname2',
//         value:'',
//         prefix: '每隔',
//         props: {
//             controlsPosition: 'right',
//             precision: 0,
//             min: 0
//         },
//         wrap: {
//             labelWidth: '170px'
//         },
//         col: {
//             span: 12
//         },
//         style: {width: '130px', marginLeft: '10px'},
//     },
//     {
//         type:'select',
//         field:'fieldname3',
//         value:'时',
//         options: [{
//             value: '时',
//             label: '时'
//         },{
//             value: '分',
//             label: '分'
//         }],
//         suffix: '执行一次',
//         props: {
//         },
//         col: {
//             span: 10
//         },
//         style: {width: '80px', marginRight: '10px'}
//     }
// ]
export const rule1 = [
  {
    type: 'el-button',
    title: '仓库类型：',
    field: 'type',
    value: {
      value: 'ftp',
    },
    props: {
      type: 'text',
    },
    children: ['文本文件'],
    style: { color: '#aaaaaa' },
  },
  {
    type: 'select',
    title: '数据中心：',
    field: 'dataCenter',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataCenter',
    params: { resTypes: 'type' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataResource: '' })
        val.$f.setValue({ dataName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据仓库：',
    field: 'dataResource',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataResource',
    params: { dataCenterId: 'dataCenter', resTypes: 'type' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据名称：',
    field: 'dataName',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getTableName',
    params: { dataResourceId: 'dataResource', projectName: '' },
    emit: ['focus', 'change'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    update(val, rule, fApi) {
      if (val == '') {
        fApi.setValue({ projectName: '' })
        fApi.setValue({ isRecursion: '' })
        fApi.setValue({ tableNameEN: '' })
        fApi.setValue({ encode: '' })
        fApi.setValue({ separator: '' })
      } else {
        fApi.setValue({ projectName: val.projectName })
        fApi.setValue({ isRecursion: val.isRecursion })
        fApi.setValue({ tableNameEN: val.tableNameEN })
        fApi.setValue({ encode: val.encode })
        fApi.setValue({ separator: val.separator })
        if (val.separator == '\\t') {
          fApi.updateRule('separator', {
            options: [{ label: 'Tab制表符', value: '\\t' }],
          })
        } else if (val.separator == ' ') {
          fApi.updateRule('separator', {
            options: [{ label: '空格', value: ' ' }],
          })
        } else if (val.separator == ',') {
          fApi.updateRule('separator', {
            options: [{ label: '逗号', value: ',' }],
          })
        } else {
          fApi.updateRule('separator', {
            options: [
              { label: '`其他(${val.separator})`', value: val.separator },
            ],
          })
        }
      }
    },
  },
  {
    type: 'input',
    title: '数据位置：',
    field: 'projectName',
    value: '',
    props: {
      disabled: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'radio',
    title: '递归子目录：',
    field: 'isRecursion',
    value: '',
    options: [
      {
        value: 1,
        label: '是',
      },
      {
        value: 0,
        label: '否',
      },
    ],
    props: {
      disabled: true,
    },
  },
  {
    type: 'input',
    title: '文件名通配符：',
    field: 'tableNameEN',
    value: '',
    props: {
      disabled: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'input',
    title: '数据编码：',
    field: 'encode',
    value: '',
    props: {
      disabled: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '字段分隔符：',
    field: 'separator',
    value: '',
    options: [],
    props: {
      disabled: true,
      placeholder: '',
    },
    style: { width: '300px' },
  },
]

export const rule2 = [
  {
    type: 'radio',
    title: '统计账单：',
    field: 'report',
    value: 0,
    options: [
      {
        value: 0,
        label: '关闭',
      },
      {
        value: 1,
        label: '开启',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    suffix: {},
    update(val, rule) {
      if (val == 1) {
        rule.suffix = {
          type: 'el-col',
          props: {
            span: 24,
          },
          children: [
            {
              type: 'el-button',
              props: {
                type: 'text',
              },
              children: ['生成数据提取ID和数据读取时间'],
              style: { color: '#aaaaaa', cursor: 'defalut' },
            },
          ],
        }
      } else {
        rule.suffix = {}
      }
    },
  },
  {
    type: 'InputNumber',
    title: '跳过头部行数：',
    field: 'skipHeaderLine',
    value: 0,
    props: {
      controlsPosition: 'right',
      precision: 0,
      min: 0,
    },
  },
  {
    type: 'radio',
    title: '读取方式：',
    field: 'readType',
    value: 'cut',
    options: [
      {
        value: 'copy',
        label: '拷贝',
      },
      {
        value: 'cut',
        label: '剪切',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
  },
  {
    type: 'radio',
    title: '读取模式：',
    field: 'inceptMode',
    value: 'all',
    options: [
      {
        value: 'all',
        label: '全量',
      },
      {
        value: 'inc',
        label: '增量',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    update(val, rule, fApi) {
      if (val == 'inc') {
        fApi.disabled(false, 'incrementLowerLimit')
      } else {
        fApi.disabled(true, 'incrementLowerLimit')
      }
    },
  },
  {
    type: 'DatePicker',
    field: 'incrementLowerLimit',
    title: '读取起始时间：',
    value: new Date(),
    props: {
      type: 'datetime',
      format: 'yyyy-MM-dd HH:mm:ss',
      valueFormat: 'yyyy-MM-dd HH:mm:ss',
      disabled: true,
    },
  },
]

// orale输入
export const oracleRule1 = [
  {
    type: 'el-button',
    title: '仓库类型：',
    field: 'type',
    value: {
      value: 'oracle',
    },
    props: {
      type: 'text',
    },
    children: ['Oracle'],
    style: { color: '#aaaaaa' },
  },
  {
    type: 'select',
    title: '数据中心：',
    field: 'dataCenter',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataCenter',
    params: { resTypes: 'type' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataResource: '' })
        val.$f.setValue({ projectName: '' })
        val.$f.setValue({ tableNameEN: '' })
        val.$f.setValue({ dataName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据仓库：',
    field: 'dataResource',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataResource',
    params: { resTypes: 'type', dataCenterId: 'dataCenter' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ projectName: '' })
        val.$f.setValue({ tableNameEN: '' })
        val.$f.setValue({ dataName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '项目名：',
    field: 'projectName',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
      remote: true,
      remoteMethod: (inject, query) => {
        remoteMethodFun(inject, query)
      },
    },
    url: 'jobmng/operator/getProject',
    params: { dataResourceId: 'dataResource' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ tableNameEN: '' })
        val.$f.setValue({ dataName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '表名：',
    field: 'tableNameEN',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
      remote: true,
      remoteMethod: (inject, query) => {
        remoteMethodFun(inject, query)
      },
    },
    url: 'jobmng/operator/getTableName',
    params: { dataResourceId: 'dataResource', projectName: 'projectName' },
    emit: ['focus', 'change'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.self.options.forEach((item) => {
          if (item.value.value == val.self.value.value) {
            val.$f.setValue({ dataName: item.tableName || '' })
          }
        })
      },
    },
  },
  {
    type: 'input',
    title: '数据名称：',
    field: 'dataName',
    value: '',
    style: { width: '300px' },
  },
]

export const oracleRule2 = [
  {
    type: 'radio',
    title: '统计账单：',
    field: 'report',
    value: 0,
    options: [
      {
        value: 0,
        label: '关闭',
      },
      {
        value: 1,
        label: '开启',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    suffix: {},
    update(val, rule) {
      if (val == 1) {
        rule.suffix = {
          type: 'el-col',
          props: {
            span: 24,
          },
          children: [
            {
              type: 'el-button',
              props: {
                type: 'text',
              },
              children: ['生成数据提取ID和数据读取时间'],
              style: { color: '#aaaaaa', cursor: 'defalut' },
            },
          ],
        }
      } else {
        rule.suffix = {}
      }
    },
  },
  {
    type: 'radio',
    title: '分片读取：',
    field: 'splitPkSwitch',
    value: 0,
    options: [
      {
        value: 0,
        label: '关闭',
      },
      {
        value: 1,
        label: '开启',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    update(val, rule, fApi) {
      if (val == 1) {
        fApi.disabled(false, 'splitPkExpression')
        fApi.disabled(false, 'splitPk')
      } else {
        fApi.disabled(true, 'splitPkExpression')
        fApi.disabled(true, 'splitPk')
      }
    },
  },
  {
    type: 'select',
    title: '分片字段格式：',
    field: 'splitPkExpression',
    value: 'yyyy-MM-dd',
    options: [
      {
        value: 'yyyy-MM-dd',
        label: 'yyyy-MM-dd',
      },
      {
        value: 'yyyyMMdd',
        label: 'yyyyMMdd',
      },
      {
        value: 'yyyy-MM-dd HH:mm:ss',
        label: 'yyyy-MM-dd HH:mm:ss',
      },
      {
        value: 'yyyyMMddHHmmss',
        label: 'yyyyMMddHHmmss',
      },
    ],
    props: {
      clearable: true,
      disabled: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '分片字段：',
    field: 'splitPk',
    value: '',
    options: [],
    props: {
      clearable: true,
      disabled: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'radio',
    title: '读取模式：',
    field: 'inceptMode',
    value: 'inc',
    options: [
      {
        value: 'all',
        label: '全量',
      },
      {
        value: 'inc',
        label: '增量',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    update(val, rule, fApi) {
      if (val == 'inc') {
        fApi.disabled(false, 'incrementField')
        fApi.disabled(false, 'incrementFieldType')
        fApi.disabled(false, 'incrementValueExpression')
        fApi.disabled(false, 'incrementLowerLimit')
        fApi.disabled(false, 'incrementUpperLimit')
      } else {
        fApi.disabled(true, 'incrementField')
        fApi.disabled(true, 'incrementFieldType')
        fApi.disabled(true, 'incrementValueExpression')
        fApi.disabled(true, 'incrementLowerLimit')
        fApi.disabled(true, 'incrementUpperLimit')
      }
    },
  },
  {
    type: 'select',
    title: '增量字段：',
    field: 'incrementField',
    value: '',
    options: [],
    props: {
      clearable: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '增量字段类型：',
    field: 'incrementFieldType',
    value: 'Date',
    options: [
      {
        value: 'Date',
        label: 'Date',
      },
      {
        value: 'DateString',
        label: 'DateString',
      },
    ],
    props: {
      clearable: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '增量字段格式：',
    field: 'incrementValueExpression',
    value: 'yyyy-MM-dd',
    options: [
      {
        value: 'yyyy-MM-dd',
        label: 'yyyy-MM-dd',
      },
      {
        value: 'yyyyMMdd',
        label: 'yyyyMMdd',
      },
      {
        value: 'yyyy-MM-dd HH:mm:ss',
        label: 'yyyy-MM-dd HH:mm:ss',
      },
      {
        value: 'yyyyMMddHHmmss',
        label: 'yyyyMMddHHmmss',
      },
    ],
    props: {
      clearable: true,
    },
    style: { width: '300px' },
    update(val, rule, fApi) {
      if (val == 'yyyy-MM-dd' || val == 'yyyyMMdd') {
        fApi.getRule('incrementLowerLimit').props.type = 'date'
        fApi.getRule('incrementUpperLimit').props.type = 'date'
      } else {
        fApi.getRule('incrementLowerLimit').props.type = 'datetime'
        fApi.getRule('incrementUpperLimit').props.type = 'datetime'
      }
      fApi.getRule('incrementLowerLimit').props.format = val
      fApi.getRule('incrementLowerLimit').props.valueFormat = val
      fApi.getRule('incrementUpperLimit').props.format = val
      fApi.getRule('incrementUpperLimit').props.valueFormat = val
    },
    on: {
      change(val) {
        val.$f.setValue({ incrementLowerLimit: '' })
        val.$f.setValue({ incrementUpperLimit: '' })
      },
    },
  },
  {
    type: 'DatePicker',
    field: 'incrementLowerLimit',
    title: '增量起始值：',
    value: '',
    props: {
      type: 'date',
      format: 'yyyy-MM-dd',
      valueFormat: 'yyyy-MM-dd',
    },
    style: { width: '300px' },
  },
  {
    type: 'DatePicker',
    field: 'incrementUpperLimit',
    title: '增量结束值：',
    value: '',
    props: {
      type: 'date',
      format: 'yyyy-MM-dd',
      valueFormat: 'yyyy-MM-dd',
    },
    style: { width: '300px' },
  },
]

// hive输出
export const outputRule1 = [
  {
    type: 'el-button',
    title: '仓库类型：',
    field: 'type',
    value: {
      value: 'hive',
    },
    props: {
      type: 'text',
    },
    children: ['Hive'],
    style: { color: '#aaaaaa' },
  },
  {
    type: 'select',
    title: '数据中心：',
    field: 'dataCenter',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataCenter',
    params: { resTypes: 'type' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataResource: '' })
        val.$f.setValue({ projectName: '' })
        val.$f.setValue({ tableNameEN: '' })
        val.$f.setValue({ dataName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据仓库：',
    field: 'dataResource',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataResource',
    params: { resTypes: 'type', dataCenterId: 'dataCenter' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ projectName: '' })
        val.$f.setValue({ tableNameEN: '' })
        val.$f.setValue({ dataName: '' })
        val.$f.setValue({ partitionName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '项目空间：',
    field: 'projectName',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getProject',
    params: { dataResourceId: 'dataResource' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ tableNameEN: '' })
        val.$f.setValue({ dataName: '' })
        val.$f.setValue({ partitionName: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据表名：',
    field: 'tableNameEN',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getTableName',
    params: { dataResourceId: 'dataResource', projectName: 'projectName' },
    emit: ['focus', 'change'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ partitionName: '' })
        val.self.options.forEach((item) => {
          if (item.value.value == val.self.value.value) {
            val.$f.setValue({ dataName: item.tableName || '' })
          }
        })
      },
    },
  },
  {
    type: 'input',
    title: '数据名称：',
    field: 'dataName',
    value: '',
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '入库分区：',
    field: 'partitionName',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getPartitionNames',
    params: {
      dataResourceId: 'dataResource',
      projectName: 'projectName',
      tableName: 'tableNameEN',
    },
    emit: ['focus'],
    emitPrefix: 'select',
    info: '不填：根据分区字段的值入库到相应分区；\n常量：入库到指定分区；\n[TODAY]：当天日期作为分区；\n[TODAY]-1：前一天日期作为分区；',
    col: {
      span: 11,
    },
    style: { width: '135px' },
  },
  {
    type: 'input',
    title: '=',
    field: 'partitionValue',
    value: '',
    col: {
      span: 10,
    },
    wrap: {
      labelWidth: '20px',
    },
    style: { width: '130px' },
  },

  // {
  //     type:'select',
  //     title:'数据表名：',
  //     field:'field15',
  //     value:'',
  //     options: [],
  //     props: {
  //         filterable: true
  //     },
  //     url: '/dataStandardManager/getCodeValIdList',
  //     emit: ['focus'],
  //     emitPrefix: 'select',
  //     validate: [{
  //         required: true,
  //         message: '请选择',
  //         trigger: 'change'
  //     }],
  //     col: {
  //         span: 17
  //     },
  // },
  // {
  //     type: 'el-col',
  //     props: {
  //         span: 7
  //     },
  //     children: [
  //         {
  //             type:'el-button',
  //             class: 'el-icon-refresh',
  //             props: {
  //                 type: 'text',
  //             },
  //             on: {
  //                 click() {
  //                     console.log('刷新')
  //                 }
  //             }
  //         },
  //         {
  //             type:'el-button',
  //             props: {
  //                 type: 'primary',
  //                 size: 'mini'
  //             },
  //             children: ['新建表'],
  //             on: {
  //                 click() {
  //                     console.log('新建表')
  //                 }
  //             }
  //         },

  //     ]
  // },
  // {
  //     type:'select',
  //     title:'入库分区：',
  //     field:'field222',
  //     value:'',
  //     options: [{
  //         label: '最新分区', value: '1'
  //     }],
  //     col: {
  //         span: 17
  //     }
  // },
  // {
  //     type: 'el-col',
  //     props: {
  //         span: 7
  //     },
  //     children: [
  //         {
  //             type:'el-button',
  //             class: 'el-icon-refresh',
  //             props: {
  //                 type: 'text',
  //             },
  //             on: {
  //                 click() {
  //                     console.log('刷新')
  //                 }
  //             },
  //         },
  //     ]
  // },
]

export const outputRule2 = [
  {
    type: 'radio',
    title: '统计账单：',
    field: 'report',
    value: 0,
    options: [
      {
        value: 0,
        label: '关闭',
      },
      {
        value: 1,
        label: '开启',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    suffix: {},
    update(val, rule) {
      if (val == 1) {
        rule.suffix = {
          type: 'el-col',
          props: {
            span: 24,
          },
          children: [
            {
              type: 'el-button',
              props: {
                type: 'text',
              },
              children: ['统计数据提取ID和数据读取时间'],
              style: { color: '#aaaaaa', cursor: 'defalut' },
            },
          ],
        }
      } else {
        rule.suffix = {}
      }
    },
  },
  {
    type: 'radio',
    title: '导入模式：',
    field: 'readType',
    value: 0,
    options: [
      {
        value: 0,
        label: '追加',
      },
      {
        value: 1,
        label: '覆盖',
      },
    ],
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
  },
  {
    type: 'InputNumber',
    title: '批量提交记录数：',
    field: 'batchRecords',
    value: undefined,
    props: {
      controlsPosition: 'right',
      precision: 0,
      min: 1,
    },
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: '文件类型：',
    field: 'fileType',
    value: '',
    options: [
      {
        value: 'orc',
        label: 'orc',
      },
      {
        value: 'text',
        label: 'text',
      },
      {
        value: 'parquet',
        label: 'parquet',
      },
    ],
    style: { width: '300px' },
  },
  {
    type: 'select',
    title: ' 字段分隔符：',
    field: 'fieldSplitAlias',
    value: 'Tab制表符',
    options: [
      {
        value: 'Tab制表符',
        label: 'Tab制表符',
      },
      {
        value: '逗号',
        label: '逗号',
      },
      {
        value: '空格',
        label: '空格',
      },
      {
        value: '其他',
        label: '其他',
      },
    ],
    col: {
      span: 11,
    },
    update(val, rule, fApi) {
      if (val == '其他') {
        fApi.disabled(false, 'fieldSplit')
      } else {
        fApi.disabled(true, 'fieldSplit')
      }
    },
    on: {
      change(val) {
        if (val.self.value == 'Tab制表符') {
          val.$f.setValue({ fieldSplit: '\\t' })
        } else if (val.self.value == '逗号') {
          val.$f.setValue({ fieldSplit: ',' })
        } else if (val.self.value == '空格') {
          val.$f.setValue({ fieldSplit: 'space' })
        } else {
          val.$f.setValue({ fieldSplit: '' })
        }
      },
    },
  },
  {
    type: 'input',
    title: '',
    field: 'fieldSplit',
    value: '\\t',
    props: {
      disabled: true,
    },
    col: {
      span: 6,
    },
    style: { width: '150px' },
  },
]

// 关联算子
export const associateRule1 = [
  {
    type: 'select',
    title: '仓库类型：',
    field: 'type',
    value: '',
    options: [
      {
        label: 'Oracle',
        value: {
          value: 'oracle',
        },
      },
      {
        label: 'Redis',
        value: {
          value: 'redis',
        },
      },
    ],
    props: {
      clearable: true,
    },
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataCenter: '' })
        val.$f.setValue({ dataResource: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据中心：',
    field: 'dataCenter',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataCenter',
    params: { resTypes: 'type' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
    on: {
      change(val) {
        val.$f.setValue({ dataResource: '' })
      },
    },
  },
  {
    type: 'select',
    title: '数据仓库：',
    field: 'dataResource',
    value: '',
    options: [],
    props: {
      filterable: true,
      loading: false,
    },
    url: 'jobmng/operator/getDataResource',
    params: { resTypes: 'type', dataCenterId: 'dataCenter' },
    emit: ['focus'],
    emitPrefix: 'select',
    validate: [
      {
        required: true,
        message: '请选择',
        trigger: 'change',
      },
    ],
    style: { width: '300px' },
  },
]

export const associateRule2 = [
  {
    type: 'select',
    title: '源数据ECGI格式：',
    field: 'ecgiFormatType',
    value: '十六进制(460006318a03)',
    options: [
      {
        value: '十六进制(460006318a03)',
        label: '十六进制(460006318a03)',
      },
      {
        value: '十进制(460-00-1234-5678)',
        label: '十进制(460-00-1234-5678)',
      },
    ],
    props: {
      clearable: true,
    },
    style: { width: '300px' },
  },
  {
    type: 'el-col',
    props: {
      span: 12,
    },
    children: [
      {
        type: 'el-button',
        props: {
          type: 'text',
        },
        children: ['条件字段'],
        style: { marginLeft: '200px', color: '#333333' },
      },
      {
        type: 'select',
        title: 'ECGI：',
        field: 'ecgi',
        value: [],
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
          multiple: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        validate: [
          {
            required: true,
            message: '请选择',
            trigger: 'change',
          },
        ],
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'LAC(位置区)：',
        field: 'lac',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'CI(小区)：',
        field: 'ci',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'TAI(跟踪区标识)：',
        field: 'tai',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'MSC_ID(交换机)：',
        field: 'msc_id',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'YYS(运营商)：',
        field: 'yys',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        validate: [
          {
            required: true,
            message: '请选择',
            trigger: 'change',
          },
        ],
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'DATA_SOURCE(数据来源)：',
        field: 'dataSource',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'MNC：',
        field: 'mnc',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '归属区号：',
        field: 'quhao',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getPreOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
    ],
  },
  {
    type: 'el-col',
    props: {
      span: 12,
    },
    children: [
      {
        type: 'el-button',
        props: {
          type: 'text',
        },
        children: ['回填字段'],
        style: { marginLeft: '200px', color: '#333333' },
      },
      {
        type: 'select',
        title: 'ECGI(十进制回填)：',
        field: 'ecgiBackFill',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '经度：',
        field: 'longitude',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '纬度：',
        field: 'latitude',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '海拔：',
        field: 'height',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '基站名称：',
        field: 'aliasName',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'GEOHASH：',
        field: 'geohash',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'GEOHASH4：',
        field: 'geohash4',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'GEOHASH5：',
        field: 'geohash5',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: 'GEOHASH6：',
        field: 'geohash6',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '上网地：',
        field: 'internetCode',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '采集地：',
        field: 'cityCode',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '采集地区号：',
        field: 'cityQuhao',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '己方通话地：',
        field: 'pos',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
      {
        type: 'select',
        title: '区县标识：',
        field: 'district',
        value: '',
        options: [],
        props: {
          filterable: true,
          loading: false,
          clearable: true,
        },
        url: 'jobmng/operator/getOperatorFields',
        externalParam: true,
        emit: ['focus'],
        emitPrefix: 'select',
        style: { width: '160px' },
      },
    ],
  },
]

// 数组组件
export const groupRule = [
  {
    type: 'group',
    // title: 'group',
    field: 'group',
    value: [
      {
        ecgi: '',
        lac: '',
        yys: '',
        ecgiBackFill: '',
        longitude: '',
        geohash: '',
      },
    ],
    props: {
      button: true,
      rules: [
        {
          type: 'el-col',
          props: {
            span: 12,
          },
          children: [
            {
              type: 'el-button',
              props: {
                type: 'text',
              },
              children: ['条件字段'],
              style: { marginLeft: '200px', color: '#333333' },
            },
            {
              type: 'input',
              title: 'ECGI：',
              field: 'ecgi',
              value: '',
              style: { width: '100px' },
            },
            {
              type: 'input',
              title: 'LAC(位置区)：',
              field: 'lac',
              value: '',
              style: { width: '100px' },
            },
            {
              type: 'input',
              title: 'YYS(运营商)：',
              field: 'yys',
              value: '',
              style: { width: '100px' },
            },
          ],
        },
        {
          type: 'el-col',
          props: {
            span: 12,
          },
          children: [
            {
              type: 'el-button',
              props: {
                type: 'text',
              },
              children: ['回填字段'],
              style: { marginLeft: '200px', color: '#333333' },
            },
            {
              type: 'input',
              title: 'ECGI(十进制回填)：',
              field: 'ecgiBackFill',
              value: '',
              style: { width: '100px' },
            },
            {
              type: 'input',
              title: '经度：',
              field: 'longitude',
              value: '',
              style: { width: '100px' },
            },
            {
              type: 'input',
              title: 'GEOHASH：',
              field: 'geohash',
              value: '',
              style: { width: '100px' },
            },
          ],
        },
      ],
    },
  },
]
