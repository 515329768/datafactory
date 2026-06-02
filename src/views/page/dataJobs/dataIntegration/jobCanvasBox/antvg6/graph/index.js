/*
 * @Author: your name
 * @Date: 2024-04-25 13:15:02
 * @LastEditTime: 2024-05-29 16:27:47
 * @LastEditors: your name
 * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 * @FilePath: \governance-v2.3.0\src\views\page\dataJobs\dataIntegration\jobCanvasBox\antvg6\graph\index.js
 */
/**
 * @author: winyuan
 * @data: 2019/07/05
 * @repository: https://github.com/winyuan
 * @description: 图的布局方式/图的初始化
 */

import theme from '../theme'

/**
 * 图的布局方式/图的初始化
 * @type {{commonGraph: (function(*, *): G6.Graph)}}
 */
const initGraph = {
  /**
   * 一般布局
   * @param G6
   * @param options
   * @returns {G6.Graph}
   */
  commonGraph: function (G6, options) {
    let graphData = options.graphData

    /** S 处理分别在开发环境和生产环境中保存节点时，节点图标只能在当前所保存的环境中显示的问题 */
    // let dev = process.env.NODE_ENV === "development";

    let dev = false
    let imgPrefix = dev
      ? '/jobCanvasCurl/jobmng/img/'
      : `/factorygateway/jobmng/jobmng/img/`
    graphData.nodes.forEach((item) => {
      if (!item.img) return
      let strArr = item.img.split('/img/')
      if (strArr.length > 0 && !!strArr[1]) {
        let imgUrl = imgPrefix + strArr[1]
        item.img = imgUrl
        item.icon.img = imgUrl
      }
    })
    /** E 处理分别在开发环境和生产环境中保存节点时，节点图标只能在当前所保存的环境中显示的问题 */

    let themeStyle = theme.defaultStyle // todo...先使用默认主题，后期可能增加其它风格的主体
    // 生成G6实例
    let graph = new G6.Graph({
      // enabledStack: true,  // 开启栈操作
      plugins: options.plugins,
      container: options.container,
      width: options.width,
      height: options.height,
      groupByTypes: options.graphMode === 'edit', // TODO...G6 节点与边的层级(临时方案)
      defaultNode: {
        labelCfg: themeStyle.nodeLabelCfg,
      },
      defaultEdge: {
        type: 'cc-line',
        labelCfg: themeStyle.edgeLabelCfg,
      },
      defaultCombo: {
        type: 'circle',
        style: themeStyle.comboStyle.default,
        labelCfg: themeStyle.comboLabelCfg,
      },
      // nodeStateStyles: themeStyle.nodeStyle,
      edgeStateStyles: themeStyle.edgeStyle,
      comboStateStyles: themeStyle.comboStyle,
      modes: options.modes,
    })
    // 将 read 方法分解成 data() 和 render 方法，便于整个生命周期的管理
    graph.read(graphData)
    graph.render()
    // 返回G6实例
    return graph
  },
}

export default initGraph
