<template>
  <div></div>
</template>

<script>
export default {
  props: {
    // 显示的水印文本
    inputText: {
      type: Object,
      default: () => {},
    },
    // 是否允许通过js或开发者工具等途径修改水印DOM节点（水印的id，attribute属性，节点的删除）
    // true为允许，默认不允许
    inputAllowDele: {
      type: Boolean,
      default: false,
    },
    // 是否在组件销毁时去除水印节点（前提是允许用户修改DOM，否则去除后会再次自动生成）
    // true会，默认不会
    inputDestroy: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      maskDiv: {}, // 当前显示的水印div节点DOM对象
    }
  },
  computed: {
    infoObj() {
      if (this.inputText && Object.keys(this.inputText).length > 0) {
        return this.inputText
      }
      const a = new Date()
      return {
        time:
          this.$store.getters.userInfo.systemTime ||
          `${a.getFullYear()}-${
            a.getMonth() + 1
          }-${a.getDay()} ${a.getHours()}:${a.getMinutes()}:${a.getSeconds()}`,
        organName: this.$store.getters.userInfo.organName,
        idCard: this.formatIdCard(this.$store.getters.userInfo.idCard),
        userName: this.$store.getters.userInfo.userName,
        // eslint-disable-next-line
        waringInfo: yjAlarmSpacetimetrackWebWaterMarkText, // 变量在public/infoConfiguration.js中修改
      }
    },
  },
  mounted() {
    // 确认DOM渲染后再执行
    this.$nextTick(() => {
      // 创建水印节点
      this.init()
      if (!this.inputAllowDele) {
        // 设置水印节点修改的DOM事件
        this.Monitor()
      }
    })
  },
  methods: {
    /**
     * 初始化身份证号码
     */
    formatIdCard(val) {
      if (!val) {
        return '无身份证信息'
      }
      const a = val //"230231198705120833"
      const start = a.substring(0, 6)
      const end = a.substring(a.length - 4, a.length)
      const center = a.substring(6, a.length - 4)
      const centerMiddle = center.replace(/[0-9]/g, '*')
      console.log(start, centerMiddle, end)
      return `${start}${centerMiddle}${end}`
    },
    init() {
      let canvas = document.createElement('canvas')
      canvas.id = 'canvas'
      canvas.width = '450' // 单个水印的宽高
      canvas.height = '200'
      this.maskDiv = document.createElement('div')
      let ctx = canvas.getContext('2d')
      ctx.font = 'normal 14px Microsoft Yahei' // 设置样式
      ctx.lineWidth = 2
      // ctx.strokeStyle = 'rgba(112, 113, 114, 0.3)' // 水印字体颜色
      ctx.fillStyle = 'rgba(112, 113, 114, 0.11)' // 水印字体颜色
      ctx.translate(50, 50)
      ctx.rotate((340 * Math.PI) / 180) // 水印偏转角度
      ctx.fillText(`${this.infoObj.time} ${this.infoObj.organName}`, 10, 30)
      ctx.fillText(`${this.infoObj.idCard} ${this.infoObj.userName}`, 10, 54)
      ctx.fillText(`${this.infoObj.waringInfo}`, 10, 78)
      let src = canvas.toDataURL('image/png')
      this.maskDiv.style.position = 'fixed'
      this.maskDiv.style.zIndex = '9999'
      this.maskDiv.id = '_waterMark'
      this.maskDiv.style.top = '72px'
      this.maskDiv.style.left = '0'
      this.maskDiv.style.height = '100%'
      this.maskDiv.style.width = '100%'
      this.maskDiv.style.pointerEvents = 'none'
      this.maskDiv.style.backgroundImage = 'URL(' + src + ')'
      // 水印节点插到body下
      document.body.appendChild(this.maskDiv)
    },
    Monitor() {
      let body = document.getElementsByTagName('body')[0]
      let options = {
        childList: true,
        attributes: true,
        characterData: true,
        subtree: true,
        attributeOldValue: true,
        characterDataOldValue: true,
      }
      let observer = new MutationObserver(this.callback)
      observer.observe(body, options) // 监听body节点
    },
    // DOM改变执行callback
    callback(mutations) {
      // 当attribute属性被修改
      if (mutations[0].target.id === '_waterMark') {
        this.removeMaskDiv()
      }
      // 当id被改变时
      if (mutations[0].attributeName === 'id') {
        this.removeMaskDiv()
        this.init()
      }
      // 当节点被删除
      if (
        mutations[0].removedNodes[0] &&
        mutations[0].removedNodes[0].id === '_waterMark'
      ) {
        this.init()
      }
    },
    /* public */
    // 手动销毁水印DOM
    removeMaskDiv() {
      document.body.removeChild(this.maskDiv)
    },
    // 手动生成水印
    createMaskDiv() {
      this.init()
    },
  },
  watch: {
    // 监听传入水印文本变化
    inputText: {
      handler() {
        this.$nextTick(() => {
          this.removeMaskDiv()
        })
      },
      deep: true,
    },
  },
  destroy() {
    // 组件销毁时去除生成在body节点下的水印节点
    if (this.inputDestroy) {
      this.removeMaskDiv()
    }
  },
}
</script>
