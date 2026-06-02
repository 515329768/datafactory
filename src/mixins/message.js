export default {
  methods: {
    // 消息提示
    messageBox(message, type, userHTML, showClose, duration) {
      const msgInfo = message
      const msgType = type || 'warning'
      const msgUserHTML = userHTML || false
      const msgShowClose = showClose || true
      const msgDuration = duration || 3000
      this.$message({
        message: msgInfo,
        type: msgType,
        dangerouslyUseHTMLString: msgUserHTML,
        showClose: msgShowClose,
        duration: msgDuration,
      })

      // this.$notify({
      //     title: '',
      //     message: msgInfo,
      //     type: msgType,
      //     customClass: 'custom-notification',
      //     showClose: msgShowClose,
      //     duration: msgDuration
      // });
    },
  },
}
