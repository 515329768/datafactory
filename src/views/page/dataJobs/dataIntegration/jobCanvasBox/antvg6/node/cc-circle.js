/**
 * @author: winyuan
 * @data: 2019/07/05
 * @repository: https://github.com/winyuan
 * @description: 圆形节点
 */

import G6 from '@antv/g6'
import base from './base'
import theme from '../theme'
import utils from '../utils'

let vm = null

const sendThis = (_this) => {
  vm = _this
}
export default {
  sendThis,
  name: 'cc-circle',
  extendName: 'circle',
  options: {
    ...base,
    afterUpdate(cfg, node) {
      const group = node.getContainer()
      let shapes = group.get('children')

      // 先移除校验结果、编辑状态图标
      shapes &&
        shapes.forEach((ele) => {
          if (
            (ele.cfg.name && ele.cfg.name === 'checkstatus-shape') ||
            ele.cfg.name === 'changeStatus-shape'
          ) {
            ele.remove()
          }
        })

      // 添加校验结果图标
      let img = ''
      if (cfg.checkStatus === 1) {
        img =
          'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAAfpJREFUOE+lk79rU1EUxz/nxVa0pQh2EUSlubH4E5FSOgjBoYibU7EUik4q+Gto3411iWj1vZSCOpnBToJYEIso9E/ootIsxeZFi4KgOHRSKUlOeXkNSZpUB+9y4Z7z/XzPPfdc4T+XtNQvjnXQue0wJY7gaDdazhFrW6Tn/vfN+c2AvB1CmEJklbLmEAlFfaBJkDGMN10PaQQE9iUwgDiXiD940+BWuHUQLWeBvRg/UY3VAIF9AvRj/JN/bUtgfYQkcX8gzIsAy+4gMZmjre04++4V/tnXwM6jukAik44AgXsVnH6MN7qlOLB3US2FIgqpy6gmMf5wFZBFWSKReVgB5N10JbG6AvsYOIWjw/RkPrI8fgLHeYHxeyNAwb5GdQaTmduoaLaym8wQeTuDIwaNjWAmv1bOP9/cRWn7F4zfFQFCR5EOjD9ec3UjCNJJqThK7/TPutg5kBsY//TGFex5RC4S98409CBwZ1ndeYG+9K+G84qhsxvjXYsAYUnF9vc4setN77+5qysTeyiWvoGcxXjzdXPghmW9QsuGxNTWT1mwCyAfiHtXanNQdSmkRlB9hsoERZ5zyFuJepTuQv8MIppFeIrxbVXS/Bc+3d5PufioMtLIGugPlGOg73Bkkrj/tv5WrX9jNWMpdYD2cje/d+Q4emet1ZCtA1a3qhHIvtDtAAAAAElFTkSuQmCC'
      }
      if (cfg.checkStatus === 2) {
        img =
          'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAAXNSR0IArs4c6QAAARdJREFUOE+tkz0vBFEUhp939i8o6HQ6ChJR0Nq9N9tIqBB6rfgNfoGoSHQoxGbubLSr0OgkWgWdSr3myOyY2bFUM05zk5vzPudbNDRN6q3bnWI4PEKaBxaQPjF7BJ5J0xP1+y9VzQ+Aeb+K2Q1m10j3pOkAaUgUrWDWBTaAA4VwXkBKgDm3B5whLSmOs4i/zLzfxOwSaU1xPMgcRgBrt2eJoiekfcXxVeaYvVVC8WfeL2J2R6s1p17vPQc4dwzMKITdSpStAjL5Z53OKfChJDksALdIF38JRlnkaY+Bzu0A2wphPQd4/0aaLitJXou0y6ijQsfiSskPCmH6nwDONSyhcRObjvF7lPUXqdL5+qtcQpocU53L/gIv1vYRPlsBzQAAAABJRU5ErkJggg=='
      }
      if (cfg.checkStatus != undefined && cfg.checkStatus != null) {
        group.addShape('image', {
          attrs: {
            x: 21,
            y: -24,
            width: 16,
            height: 16,
            img: img,
          },
          name: 'checkstatus-shape',
        })
      }

      // 算子的编辑状态
      if (cfg.isChange == 1) {
        group.addShape('image', {
          attrs: {
            x: 21,
            y: -24,
            width: 13,
            height: 13,
            img: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAABGklEQVR4nJWTwVHDMBBF/+qQK+kAlApCB1ABLZgKTK664APx2VRA0gGpwHSAKSBRSgjXHLz8nQwzZGwF+81orJH2fY28tmAsMWRQ5BD5gF8uBNtQQPDMrX5k4uGLPYyT/AaRBZ+c66dgF5QBt/Blw5I0vzJwYP094KbQtj4FzErhRpoY5pRrijxZ7gB9gKFY/x/wV/blCrGYQo+Rd9tgtswuB/TLNeUvk0HSAQNkoz9goGx13QAuDpINut2Abago5wxZwU341hOyQbcbsAsR4h75kVTs0zXlTa9s0D0PiMUNT4ycNRxzyuukbNDtBrTHDM418C/vXLkM3fOAsdC1gAN/jhxwe4yi5XX1Vdi2DIqKK1ccY/hmt55+AJmetdnJPEHRAAAAAElFTkSuQmCC',
          },
          name: 'changeStatus-shape',
        })
      }

      // 运行中状态,添加动画效果 -100:配置异常 100:未配置 9:等待槽位 -6:终止 99:未运行 0:运行中 1:运行成功 19:局部运行成功 -1:运行失败
      // shapes && shapes.forEach((ele) => {
      //   if (ele.cfg.name && (ele.cfg.name === 'dot-shape' || ele.cfg.name === 'runstatus-shape')) {
      //     ele.stopAnimate()
      //     ele.remove()
      //   }
      // });

      // if (cfg.runstatus === 0) {
      //   if (!node.hasState('active')) {
      //     node.setState('active', true)
      //   }
      //   const size = cfg.size;
      //   const width = size[0] - 12;
      //   const height = size[1] - 12;
      //   const dot = group.addShape('circle', {
      //     attrs: {
      //       x: width / 2,
      //       y: height / 2,
      //       r: 4,
      //       fill: '#FEB91A'
      //     },
      //     name: 'dot-shape'
      //   });
      //   dot.animate(
      //     (ratio) => {
      //       const matrix = G6.Util.mat3.create();
      //       const toMatrix = G6.Util.transform(matrix, [['r', ratio * Math.PI * 2]]);
      //       return {
      //         matrix: toMatrix
      //       }
      //     },
      //     {
      //       repeat: true,
      //       duration: 3000
      //     }
      //   )
      // } else {
      //   node.setState('active', false)
      // }

      // let img = '', fillColor = '#444';
      // if (cfg.runstatus === 1) {
      //   img = 'runstatus_success.png'
      //   fillColor = '#29b618'
      // }
      // if (cfg.runstatus === 19) {
      //   img = 'runstatus_success_part.png'
      //   fillColor = '#EE890D'
      // }
      // if (cfg.runstatus === -100) {
      //   img = 'runstatus_peizhi.png'
      //   fillColor = '#f78a08'
      // }
      // if (cfg.runstatus === 100) {
      //   img = 'runstatus_weipeizhi.png'
      //   fillColor = '#8c8e8c'
      // }
      // if (cfg.runstatus === -6) {
      //   img = 'runstatus_stop.png'
      //   fillColor = '#de1c08'
      // }
      // if (cfg.runstatus === -1) {
      //   img = 'runstatus_yunxing.png'
      //   fillColor = '#de2410'
      // }
      // if (cfg.runstatus === 99) {
      //   img = 'runstatus_weiyunxing.png'
      //   fillColor = '#8c8e8c'
      // }
      // if (cfg.runstatus !== 0) {
      //   shapes && shapes.forEach((ele) => {
      //     if (ele.cfg.name && ele.cfg.name === 'runstatus-shape') {
      //       ele.remove()
      //     }
      //   })
      //   group.addShape('image', {
      //     attrs: {
      //       x: 21,
      //       y: -22,
      //       width: 14,
      //       height: 14,
      //       img: './static/img/'+img
      //     },
      //     name: 'runstatus-shape'
      //   })
      // }

      // shapes && shapes.forEach((ele) => {
      //   if (ele.cfg.name && ele.cfg.name === 'alert-shape') {
      //     ele.remove()
      //   }
      // })
      // if (cfg.alert && cfg.alert.length >= 1) {
      //   group.addShape('text', {
      //     attrs: {
      //       x: 36,
      //       y: -9,
      //       text: cfg.alert,
      //       fontSize: 10,
      //       lineHeight: 16,
      //       fill: fillColor
      //     },
      //     name: 'alert-shape'
      //   })
      // }
    },
    getShapeStyle(cfg) {
      const size = this.getSize(cfg) || [48, 48]
      const width = size[0]
      const height = size[1]
      const themeStyle = theme.defaultStyle // todo...先使用默认主题，后期可能增加其它风格的主体
      const style = {
        width: width,
        height: height,
        ...themeStyle.nodeStyle.default,
      }
      return style
    },
  },
}
