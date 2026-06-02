/**
 * @author: winyuan
 * @data: 2019/07/18
 * @repository: https://github.com/winyuan
 * @description: 线公共方法
 */

import utils from '../utils'
import G6 from '@antv/g6'

export default {
  draw(cfg, group) {
    const { startPoint, endPoint } = cfg
    const keyShape = group.addShape('path', {
      attrs: {
        path: [
          ['M', startPoint.x, startPoint.y],
          ['L', endPoint.x, endPoint.y],
        ],
        stroke: '#0f91ff',
        lineWidth: 1,
        strokeOpacity: 0.92,
        lineAppendWidth: 10,
        cursor: 'pointer',
        endArrow: {
          path: G6.Arrow.triangle(10, 8, 8),
          d: 8,
          fill: '#0f91ff',
        },
      },
      name: 'path-shape',
    })
    return keyShape
  },
  setState(name, value, item) {
    // 设置边状态
    utils.edge.setState(name, value, item)
  },
}
