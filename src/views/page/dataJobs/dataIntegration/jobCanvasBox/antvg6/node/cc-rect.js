/**
 * @author: winyuan
 * @data: 2019/07/05
 * @repository: https://github.com/winyuan
 * @description: 矩形节点
 */

import G6 from '@antv/g6'
import base from './base'
import theme from '../theme'

let vm = null

const sendThis = (_this) => {
  vm = _this
}
export default {
  sendThis,
  name: 'cc-rect',
  extendName: 'rect',
  options: {
    ...base,
    getShapeStyle(cfg) {
      const width = cfg.width
      const height = cfg.height
      const themeStyle = theme.defaultStyle // todo...先使用默认主题，后期可能增加其它风格的主体
      const style = {
        width: width,
        height: height,

        fill: '#113954',
        fillOpacity: 1,
        stroke: '#a8a8a8',
        lineDash: [2, 2],
        lineWidth: 0.7,
        radius: 2,
        // ...themeStyle.nodeStyle.default
      }
      // console.log("rect:", style)
      return style
    },
  },
}
