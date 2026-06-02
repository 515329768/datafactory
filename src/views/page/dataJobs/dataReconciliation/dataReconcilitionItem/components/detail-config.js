// 数据提供方对账单详情：

export const ProviderDetails = [
  {
    label: '数据资源名称',
    prop: 'resourceName',
    value: '',
  },
  {
    label: '数据提供方对账单编号',
    prop: 'providerBillNo',
    value: '',
  },
  {
    label: '数据资源标识',
    prop: 'resourceId',
    value: '',
  },
  {
    label: '数据条数',
    prop: 'dataCount',
    value: '',
  },
  {
    label: '数据大小',
    prop: 'dataSize',
    value: '',
  },
  {
    label: '数据校验值',
    prop: 'dataFingerprint',
    value: '',
  },
  {
    label: '数据校验算法名称',
    prop: 'fingerprintType',
    value: '',
  },

  {
    label: '数据起始编号',
    prop: 'startNo',
    value: '',
  },
  {
    label: '数据结尾编号',
    prop: 'endNo',
    value: '',
  },
  {
    label: '数据接收位置',
    prop: 'sourceLocation',
    value: '',
  },
  {
    label: '数据项集编码',
    prop: 'dataSetCode',
    value: '',
  },
  {
    label: '上次失败对账单编号',
    prop: 'lastFailBillNo',
    value: '',
  },
  {
    label: '生成时间',
    prop: 'sendTimeStr',
    value: '',
  },
  {
    label: '对账方法',
    prop: 'checkMethod',
    value: '',
    propMethod: (val) => {
      //（1.及时对账，2定时对账，3盘点对账）
      const obj = {
        k_1: '及时对账',
        k_2: '定时对账',
        k_3: '盘点对账',
      }
      return obj[`k_${val}`] || '-'
    },
  },
  {
    label: '数据存储形式',
    prop: 'dataSourceType',
    value: '',
    propMethod: (val) => {
      // （1.数据包 2.数据文件 3.数据库）
      const obj = {
        k_1: '数据包',
        k_2: '数据文件',
        k_3: '数据库',
      }
      return obj[`k_${val}`] || '-'
    },
  },
  {
    label: '数据文件名称',
    prop: 'inceptDataId',
    value: '',
  },
  {
    label: '消息任务编号',
    prop: 'inceptDataTime',
    value: '',
  },
  {
    label: '数据提供方管理员_姓名',
    prop: 'providerAdmin',
    value: '',
  },
  {
    label: '数据提供方管理员_电话',
    prop: 'providerTel',
    value: '',
  },
]

// 根据账单编号获取接收方账单详情
export const AcceptorDetails = [
  {
    label: '数据资源名称',
    prop: 'resourceName',
    value: '',
  },
  {
    label: '数据接入方对账单编号',
    prop: 'acceptorBillNo',
    value: '',
  },
  {
    label: '数据资源标识',
    prop: 'resourceId',
    value: '',
  },
  {
    label: '数据条数',
    prop: 'dataCount',
    value: '',
  },
  {
    label: '数据大小',
    prop: 'dataSize',
    value: '',
  },
  {
    label: '数据校验值',
    prop: 'dataFingerprint',
    value: '',
  },
  {
    label: '数据校验算法名称',
    prop: 'fingerprintType',
    value: '',
  },

  {
    label: '数据起始编号',
    prop: 'startNo',
    value: '',
  },
  {
    label: '数据结尾编号',
    prop: 'endNo',
    value: '',
  },
  {
    label: '数据接收位置',
    prop: 'sourceLocation',
    value: '',
  },

  {
    label: '数据项集编码',
    prop: 'dataSetCode',
    value: '',
  },
  {
    label: '上次失败对账单编号',
    prop: 'lastFailBillNo',
    value: '',
  },
  {
    label: '生成时间',
    prop: 'acceptTime',
    value: '',
  },
  {
    label: '对账方法',
    prop: 'checkMethod',
    value: '',
    propMethod: (val) => {
      //（1.及时对账，2定时对账，3盘点对账）
      const obj = {
        k_1: '及时对账',
        k_2: '定时对账',
        k_3: '盘点对账',
      }
      return obj[`k_${val}`] || '-'
    },
  },
  {
    label: '数据存储形式',
    prop: 'dataSourceType',
    value: '',
    propMethod: (val) => {
      // （1.数据包 2.数据文件 3.数据库）
      const obj = {
        k_1: '数据包',
        k_2: '数据文件',
        k_3: '数据库',
      }
      return obj[`k_${val}`] || '-'
    },
  },
  {
    label: '数据文件名称',
    prop: 'inceptDataId',
    value: '',
  },

  {
    label: '消息任务编号',
    prop: 'inceptDataTime',
    value: '',
  },
  {
    label: '数据接入方管理员_姓名',
    prop: 'userName',
    value: '',
  },
  {
    label: '数据接入方管理员_电话',
    prop: 'acceptorTel',
    value: '',
  },
  {
    label: '数据提供方对账单编号',
    prop: 'providerNo',
    value: '',
  },
  {
    label: '对账时间',
    prop: 'checkTime',
    value: '',
  },
  {
    label: '对账单类型',
    prop: 'billType',
    value: '',
    propMethod: (val) => {
      // （0:接入方账单、1:提供方账单、2:接入方盘点对账单、3:提供方盘点对账单）
      const obj = {
        k_0: '接入方账单',
        k_1: '提供方账单',
        k_2: '接入方盘点对账单',
        k_3: '提供方盘点对账单',
      }
      return obj[`k_${val}`] || '-'
    },
  },

  {
    label: '对账单状态',
    prop: 'billState',
    value: '',
    propMethod: (val) => {
      // 账单状态（0.未对账1.对账成功2.对账失败3.已销账）
      const obj = {
        k_0: '未对账',
        k_1: '对账成功',
        k_2: '对账失败',
        k_3: '已销账',
      }
      return obj[`k_${val}`] || '-'
    },
  },
  {
    label: '对账结果',
    prop: 'resultDes',
    value: '',
  },
]
