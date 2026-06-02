export default {
  bind(shpt, binding) {
    const SELECTWRAP_DOM = shpt.querySelector(
      '.el-select-dropdown .el-select-dropdown__wrap'
    )
    SELECTWRAP_DOM.addEventListener('scroll', function () {
      const condition =
        this.scrollHeight - this.scrollTop <= this.clientHeight + 6
      if (condition) {
        console.log('binding')
        binding.value()
      }
    })
  },
}
