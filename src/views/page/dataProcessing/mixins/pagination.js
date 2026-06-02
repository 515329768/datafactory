export const mixin = {
  data() {
    return {
      currentPage: 1,
      total: 0,
    }
  },
  methods: {
    handleSizeChange(val, eventName) {
      this.currentPage = 1
      this.pageSize = val
      this[eventName]()
    },
    handleCurrentChange(val, eventName) {
      this.currentPage = val
      this[eventName]()
    },
  },
}
