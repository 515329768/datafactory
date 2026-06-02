/**
 * @author: winyuan
 * @data: 2019/07/18
 * @repository: https://github.com/winyuan
 * @description: 直线
 */

// import { getModelComponentIdDowns } from '../../../../../assets/js/modelComponentCheck.js'
import base from './base'
let vm = null

const sendThis = (_this) => {
  vm = _this
}
export default {
  sendThis,
  name: 'cc-line',
  extendName: 'line',
  options: {
    ...base,
    afterUpdate(cfg, edge) {
      // const group = edge.getContainer()
      // const shape = group.get('children')[0];
      // const startPoint = shape.getPoint(0);
      // const circle = group.addShape('circle', {
      //   attrs: {
      //     x: startPoint.x,
      //     y: startPoint.y,
      //     fill: '#FEB91A',
      //     r: 2,
      //   },
      //   name: 'edge-circle-shape',
      // });
      // // animation for the red circle
      // circle.animate(
      //   (ratio) => {
      //     const tmpPoint = shape.getPoint(ratio);
      //     return {
      //       x: tmpPoint.x,
      //       y: tmpPoint.y,
      //     }
      //   },
      //   {
      //     repeat: true, // Whether executes the animation repeatly
      //     duration: 6000, // the duration for executing once
      //     delay: 500
      //   },
      // );
    },
  },
}
