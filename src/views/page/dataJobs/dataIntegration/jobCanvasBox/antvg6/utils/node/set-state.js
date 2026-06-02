/**
 * @author: winyuan
 * @data: 2019/08/15
 * @repository: https://github.com/winyuan
 * @description: set node state
 */

import theme from '../../theme'

export default function (name, value, item) {
  const group = item.getContainer()
  const shape = group.get('children')[0] // 顺序根据 draw 时确定
  const themeStyle = theme.defaultStyle // todo...先使用默认主题，后期可能增加其它风格的主体
  // console.log(name, value, item, shape)
  if (name === 'active') {
    if (value) {
      shape.attr(themeStyle.nodeStyle.active)
    } else {
      shape.attr(themeStyle.nodeStyle.default)
    }
  } else if (name === 'selected') {
    if (value) {
      shape.attr(themeStyle.nodeStyle.selected)
    } else {
      if (shape.cfg.type === 'rect') {
        shape.attr({
          fill: '#113954',
          fillOpacity: 1,
          stroke: '#a8a8a8',
          lineDash: [2, 2],
          lineWidth: 0.7,
          radius: 2,
        })
      } else {
        shape.attr(themeStyle.nodeStyle.default)
      }
    }
  } else if (name === 'highlight') {
    if (value) {
      shape.attr(themeStyle.edgeStyle.highlight)
    } else {
      shape.attr(themeStyle.edgeStyle.inhighlight)
    }
  }
}
