/**
 * @author: winyuan
 * @data: 2019/08/15
 * @repository: https://github.com/winyuan
 * @description: default style
 */

export default {
  // 节点样式
  nodeStyle: {
    default: {
      stroke: '',
      lineWidth: 0,
      cursor: 'pointer',
    },
    selected: {
      stroke: '#06CBEC',
      lineWidth: 3,
    },
    unselected: {
      stroke: '',
      lineWidth: 0,
    },
    active: {
      stroke: '#FEB91A',
      lineWidth: 3,
    },
    inactive: {
      stroke: '',
      lineWidth: 0,
    },
    highlight: {
      shadowColor: '#06CBEC',
      shadowBlur: 10,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    },
    inhighlight: {
      shadowColor: '',
    },
  },
  // 节点标签样式
  nodeLabelCfg: {
    positions: 'bottom',
    style: {
      fill: '#000',
    },
  },
  // 连线样式
  edgeStyle: {
    default: {
      stroke: '#CC99FF', // '#A3B1BF',
      lineWidth: 1,
      strokeOpacity: 0.92,
      lineAppendWidth: 10,
    },
    active: {
      shadowColor: 'red',
      shadowBlur: 4,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    },
    inactive: {
      shadowColor: '',
    },
    selected: {
      stroke: '#06CBEC',
      // shadowColor: '#ff240b',
      // shadowBlur: 4,
      // shadowOffsetX: 0,
      // shadowOffsetY: 0
    },
    unselected: {
      stroke: '#0f91ff',
    },
    highlight: {
      shadowColor: '#06CBEC',
      shadowBlur: 5,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
    },
    inhighlight: {
      shadowColor: '',
    },
  },
  // 连线标签样式
  edgeLabelCfg: {
    position: 'center',
    autoRotate: false,
    style: {
      fill: '#000',
    },
  },
  // 锚点样式
  anchorStyle: {
    default: {
      r: 6,
      symbol: 'circle',
      fill: '#FFFFFF',
      fillOpacity: 0,
      stroke: '#1890FF',
      strokeOpacity: 0,
      cursor: 'crosshair',
    },
    hover: {
      fillOpacity: 1,
      strokeOpacity: 1,
      // fillOpacity: 0,
      // strokeOpacity: 0
    },
    unhover: {
      fillOpacity: 0,
      strokeOpacity: 0,
    },
    active: {
      fillOpacity: 1,
      strokeOpacity: 1,
      // fillOpacity: 0,
      // strokeOpacity: 0
    },
    inactive: {
      fillOpacity: 0,
      strokeOpacity: 0,
    },
  },
  // 锚点背景样式
  anchorBgStyle: {
    default: {
      r: 8,
      symbol: 'circle',
      fill: '#1890FF',
      fillOpacity: 0,
      stroke: '#1890FF',
      strokeOpacity: 0,
      cursor: 'crosshair',
    },
    hover: {
      // fillOpacity: 1,
      // strokeOpacity: 1
      fillOpacity: 0,
      strokeOpacity: 0,
    },
    unhover: {
      fillOpacity: 0,
      strokeOpacity: 0,
    },
    active: {
      // fillOpacity: 0.3,
      // strokeOpacity: 0.5
      fillOpacity: 0,
      strokeOpacity: 0,
    },
    inactive: {
      fillOpacity: 0,
      strokeOpacity: 0,
    },
  },
  // 分组样式
  comboStyle: {
    default: {
      lineWidth: 1,
    },
    hover: {
      lineWidth: 3,
    },
  },
  // 分组标签样式
  comboLabelCfg: {
    position: 'top',
    style: {
      fontSize: 20,
      fill: '#4682B4',
    },
  },
}
