<template>
  <div class="page-right mixin-page">
    <el-pagination
      class="pagination-cus"
      small
      @size-change="handleSizeChange"
      :page-sizes="pageSizes"
      :page-size="pageSize"
      layout="total, sizes,slot"
      :total="total"
    >
      <button
        class="pagi-button"
        type="button"
        @click="FirstPage"
        :class="{ disabled: total <= 0, active: currentPage == 1 && total > 0 }"
        :disabled="isFirstDisabled"
      >
        首页
      </button>
    </el-pagination>
    <el-pagination
      class="pagination-cus"
      small
      @current-change="handleCurrentChange"
      :current-page="currentPage"
      :page-size="pageSize"
      layout="prev, pager, next, slot"
      @size-change="handleSizeChange"
      :total="total"
    >
      <button
        type="button"
        class="pagi-button"
        @click="LastPage"
        :disabled="isLastDisabled"
      >
        末页
      </button>
    </el-pagination>
    <el-pagination
      @current-change="handleCurrentChange"
      class="pagination-cus"
      small
      layout="jumper"
    ></el-pagination>
  </div>
</template>

<script>
export default {
  name: 'pagination',
  props: {
    total: {
      type: null,
    },
    currentPage: {
      type: null,
    },
    pageSize: {
      type: null,
    },
    pageSizes: {
      type: null,
    },
    eventName: {
      type: null,
    },
  },
  data() {
    return {
      results: [],
    }
  },
  watch: {
    totalPage(val) {
      const arr = []
      for (let i = 1; i <= val; i += 1) {
        arr.push({
          value: i,
        })
      }
      this.results = arr
    },
  },
  computed: {
    totalPage() {
      return Math.ceil(this.total / this.pageSize)
    },
    isFirstDisabled() {
      return this.currentPage === 1
    },
    isLastDisabled() {
      if (this.totalPage <= 0) {
        return true
      }
      return this.currentPage == this.totalPage
    },
    jumpPage: {
      get() {
        return this.currentPage + ''
      },
      set(val) {
        const reg = /^[0-9]*$/
        if (val === '' || val === '0' || !reg.test(val)) {
          this.jumpPage = 1
          return false
        }
        this.$emit('handleCurrentChange', Number(val), this.eventName)
      },
    },
  },
  methods: {
    handleSizeChange(val) {
      this.$emit('handleSizeChange', val, this.eventName)
    },
    handleCurrentChange(val) {
      this.$emit('handleCurrentChange', val, this.eventName)
    },
    FirstPage() {
      this.handleCurrentChange(1)
    },
    LastPage() {
      this.handleCurrentChange(this.totalPage)
    },
    querySearch(queryString, cb) {
      cb(this.results)
    },
  },
}
</script>

<style lang="scss" scoped>
.mixin-page {
  gap: 8px;
}

.pagination-cus {
  display: inline-block;

  .cus-ele {
    font-size: 13px;
    color: #303133;
  }
}

.pagi-button {
  margin: 0;
  padding: 0;
  line-height: 24px;
  color: #303133;
  cursor: pointer;
}

:deep(.el-input--small .el-input__inner) {
  width: 46px;
  height: 22px;
  line-height: 22px;
}
</style>
