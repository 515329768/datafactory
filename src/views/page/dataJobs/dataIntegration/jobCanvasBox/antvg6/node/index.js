/**
 * @author: winyuan
 * @data: 2019/07/05
 * @repository: https://github.com/winyuan
 * @description: register nodes
 */

import ccCircle from './cc-circle'
import ccRect from './cc-rect'

const obj = {
  ccCircle,
  ccRect,
}

export default {
  obj,
  register(G6) {
    Object.values(obj).map((item) => {
      G6.registerNode(item.name, item.options, item.extendName)
    })
  },
}
