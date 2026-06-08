/*
 * @Author: dingguanfei dingguanfei
 * @Date: 2023-09-01 10:49:07
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2025-11-03 16:49:57
 * @FilePath: \governance-jiaohuan\src\views\page\dataReconciliation\distribute\reconciliationMonitoring\config\historical-config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { formatDateDayjs } from '@/utils/dayjs'

/**
 * @description 添加秒
 */
function formatSeconds(val) {
  if (!val) return val
  return val + '(s)'
}

// 时间类型
// 总队开始读出时间、总队推送完成时间、地市开始接收时间、地市入库完成时间
export const TimeTypeOptions = [
  {
    label: '总队开始读出时间',
    value: 'providerStartTime',
  },
  {
    label: '总队推送完成时间',
    value: 'providerEndTime',
  },
  {
    label: '地市开始接收时间',
    value: 'acceptorStartTime',
  },
  {
    label: '地市入库完成时间',
    value: 'acceptorEndTime',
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

// 数据量类型
// 源表数据量、总队读出数据量、总队推送数据量、地市接收数据量、地市入库数据量、目标表数据量
export const DataTypeOptions = [
  {
    label: '源表数据量',
    value: 'sourceCount',
  },
  {
    label: '总队读出数据量',
    value: 'providerReadCount',
  },
  {
    label: '总队推送数据量',
    value: 'providerWriteCount',
  },
  {
    label: '地市接收数据量',
    value: 'acceptorReadCount',
  },
  {
    label: '地市入库数据量',
    value: 'acceptorWriteCount',
  },
  {
    label: '目标表数据量',
    value: 'destCount',
  },
]

// 数据下发对账监控
export const TableColumns = [
  {
    label: '账单日期',
    prop: 'checkTime',
    propMethod: (val) => formatDateDayjs(val, 'YYYY-MM-DD'),
  },
  {
    label: '对账结果',
    prop: 'updateResult',
    render: true,
    propFilter: 'updateResultReason',
    propMethod: (val) => {
      if (val === 0) return `<span class="orange">异常</span>`
      if (val === 1) return '正常'
      if (val === 2) return '执行中'
    },
  },
  {
    label: '基线时间',
    prop: 'baseTime',
  },
  {
    label: '源表数据量',
    prop: 'sourceCount',
  },
  {
    label: '总队读出数据量',
    prop: 'providerReadCount',
  },
  {
    label: '总队推送数据量',
    prop: 'providerWriteCount',
  },
  {
    label: '地市接收数据量',
    prop: 'acceptorReadCount',
  },
  {
    label: '地市入库数据量',
    prop: 'acceptorWriteCount',
  },
  {
    label: '目标表数据量',
    prop: 'destCount',
  },
  {
    label: '历程环比',
    prop: 'courseChainRatio',
  },
  {
    label: '总队开始读出时间',
    prop: 'providerStartTime',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '总队推送完成时间',
    prop: 'providerEndTime',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '总队下发结果',
    prop: 'upperTaskState',
    render: true,
    propFilter: 'upperTaskState',
    propMethod: (val) => {
      const arr = ['失败', '成功', '执行中'] // 0 失败，  1，成功， 2执行中
      const html =
        `${val}` === '0'
          ? `<span  class="orange">失败<svg viewBox="0 0 1024 1024" width="1em" height="1em" style="vertical-align: -0.125em; fill: currentColor;"><path d="M512 64a448 448 0 1 1 0 896 448 448 0 0 1 0-896zm0 192a58.432 58.432 0 0 0-58.24 63.744l23.36 256.384a35.072 35.072 0 0 0 69.76 0l23.296-256.384A58.432 58.432 0 0 0 512 256zm0 512a51.2 51.2 0 1 0 0-102.4 51.2 51.2 0 0 0 0 102.4z" fill="currentColor"></path></svg></span>`
          : arr[val]
      return html || '-'
    },
  },
  {
    label: '地市开始接收时间',
    prop: 'acceptorStartTime',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '地市入库完成时间',
    prop: 'acceptorEndTime',
    width: 220,
    propMethod: (val) => formatDateDayjs(val),
  },
  {
    label: '地市接收结果',
    prop: 'underTaskState',
    propFilter: 'underTaskState',
    render: true,
    propMethod: (val) => {
      const arr = ['失败', '成功', '执行中'] // 0 失败，  1，成功， 2执行中
      const html =
        `${val}` === '0'
          ? `<span class="orange">失败<i class="el-icon-warning"></i></span>`
          : arr[val]
      return html || '-'
    },
  },
  {
    label: '地市接收数据源',
    prop: 'underWriteSource',
  },
]

export const ChartSeriesData = [
  {
    tagSelected: 'sourceCount',
    name: '源表数据量',
    type: 'bar',
    yAxisIndex: 0,
    data: [],
    barWidth: '15',
    label: {
      show: false,
      color: '#ffffff',
    },
    itemStyle: {
      normal: {
        color: '#1168e8',
      },
    },
  },
  {
    tagSelected: 'providerReadCount',
    name: '总队读出数据量',
    type: 'bar',
    yAxisIndex: 0,
    data: [],
    barWidth: '15',
    label: {
      show: false,
      color: '#ffffff',
    },
    itemStyle: {
      normal: {
        color: '#2476f0',
      },
    },
  },
  {
    tagSelected: 'providerWriteCount',
    name: '总队推送数据量',
    type: 'bar',
    yAxisIndex: 0,
    data: [],
    barWidth: '15',
    label: {
      show: false,
      color: '#ffffff',
    },
    itemStyle: {
      normal: {
        color: '#3785f9',
      },
    },
  },
  {
    tagSelected: 'acceptorReadCount',
    name: '地市接收数据量',
    type: 'bar',
    yAxisIndex: 0,
    data: [],
    barWidth: '15',
    label: {
      show: false,
      color: '#ffffff',
    },
    itemStyle: {
      normal: {
        //color: "#00c2de"
        color: '#0ab6cf',
      },
    },
  },
  {
    tagSelected: 'acceptorWriteCount',
    name: '地市入库数据量',
    type: 'bar',
    yAxisIndex: 0,
    data: [],
    barWidth: '15',
    label: {
      show: false,
      color: '#ffffff',
    },
    itemStyle: {
      normal: {
        color: '#21c8e1',
        //color: "#00dec6"
      },
    },
  },
  {
    tagSelected: 'destCount',
    name: '目标表数据量',
    type: 'bar',
    yAxisIndex: 0,
    data: [],
    barWidth: '15',
    label: {
      show: false,
      color: '#ffffff',
    },
    itemStyle: {
      normal: {
        color: '#3addf5',
        //color: "#8693f3"
      },
    },
  },
  {
    tagSelected: 'providerStartTime',
    name: '总队开始读出时间',
    type: 'line',
    yAxisIndex: 1,
    data: [],
    itemStyle: {
      normal: {
        //color: "#99DFFF"
        color: 'rgba(255, 167, 131, 1)',
      },
    },
  },
  {
    tagSelected: 'providerEndTime',
    name: '总队推送完成时间',
    type: 'line',
    yAxisIndex: 1,
    data: [],
    itemStyle: {
      normal: {
        //color: "#FFA783"
        color: 'rgba(255, 167, 131, 0.7)',
      },
    },
  },
  {
    tagSelected: 'acceptorStartTime',
    name: '地市开始接收时间',
    type: 'line',
    yAxisIndex: 1,
    data: [],
    itemStyle: {
      normal: {
        color: '#8879f9',
        //color: "rgba(208, 153, 255, 1)"
      },
    },
  },
  {
    tagSelected: 'acceptorEndTime',
    name: '地市入库完成时间',
    type: 'line',
    yAxisIndex: 1,
    data: [],
    itemStyle: {
      normal: {
        //color: "#83FFC0"
        color: '#b5acfb',
      },
    },
  },
  {
    tagSelected: 'baseTime',
    name: '基线时间',
    type: 'line',
    yAxisIndex: 1,
    lineStyle: {
      normal: {
        width: 1.5,
        type: 'dashed',
        color: 'red',
      },
    },
    data: [],
  },
]

/**
 * @description 千分位
 * @param {Number} num 数值
 */
function formatNumber(num) {
  return String(num)
    .split('')
    .reverse()
    .reduce((pre, next, index) => {
      return index % 3 ? next + '' + pre : next + ',' + pre
    })
}

/**
 * @description echart foramat value
 */
function tooltipFormatterValue(item) {
  const { seriesType, value, dataIndex, seriesName } = item
  if (seriesType === 'line') {
    if (ChartOptions && ChartOptions.__result && ChartOptions.__result.length) {
      const series = ChartOptions.series.find((s) => s.name === seriesName)
      const data = ChartOptions.__result[dataIndex]
      if (data && series && series.tagSelected) {
        if (series.tagSelected === 'baseTime') {
          return data[series.tagSelected] || '-'
        } else {
          return formatDateDayjs(data[series.tagSelected]) || '-'
        }
      }
    }
  } else {
    return value ? formatNumber(value) : value
  }
}

/**
 * @description echart foramat
 */
function tooltipFormatter(params) {
  let html = `<div style="padding: 5px;"><div class="title">${params[0]['axisValue']}</div>`
  params.forEach((item) => {
    const color = item.seriesName === '基线时间' ? 'red' : '#fff'
    const s = `<div class="display:flex;justify-content:center;">
      ${item.marker}
      <span style="color:${color}">${item.seriesName}:</span>
      <span style="margin-left:3px;color:${color}">
        ${tooltipFormatterValue(item)}
      </span>
    </div>`
    html += s
  })
  html + '</div>'
  return html
}

// echart option
export const ChartOptions = {
  tooltip: {
    show: true,
    trigger: 'axis',
    confine: true,
    formatter: tooltipFormatter,
    axisPointer: {
      type: 'shadow',
      shadowStyle: {
        color: 'rgba(255,255,255,0)',
        width: 0,
      },
    },
  },
  grid: {
    left: '5%',
    right: '5%',
    bottom: '10%',
    top: '10%', //,
    //containLabel: true
  },
  xAxis: [
    {
      show: true,
      type: 'category',
      axisLabel: {
        textStyle: {
          color: '#666666',
        },
        interval: 0,
      },
      axisTick: {
        show: false,
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#666',
          width: 2,
        },
      },
      axisPointer: {
        type: 'shadow',
      },
      splitLine: {
        show: false,
      },
      data: [],
    },
  ],
  yAxis: [
    {
      name: '数据量(条)',
      nameLocation: 'end',
      nameTextStyle: {
        align: 'left',
        color: '#666',
        padding: [0, 0, 0, 0],
      },
      type: 'value',
      axisTick: {
        show: false,
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#9199ff',
          width: 2,
        },
      },
      axisLabel: {
        formatter: '{value}',
        color: '#666666',
        rotate: 50,
      },
      splitLine: {
        show: false,
      },
    },
    {
      name: '下发完成时间(时)',
      nameLocation: 'end',
      nameTextStyle: {
        align: 'right',
        color: '#666',
        padding: [0, 0, 0, 0],
      },
      type: 'value',
      axisTick: {
        show: false,
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e7c684',
          width: 2,
        },
      },
      axisLabel: {
        formatter: '{value}',
        color: '#666666',
      },
      splitLine: {
        show: false,
      },
    },
  ],
  series: [],
  dataZoom: [{ type: 'inside' }, { type: 'slider' }],
}
