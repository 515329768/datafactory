<template>
  <div class="gather-log" v-loading="loading">
    <div v-for="(item, index) in resArr" :key="index" class="list-line">
      <div class="list-content">{{ item }}</div>
    </div>
  </div>
</template>

<script>
import { gatherLog } from '@/api/dataIntegration/jobCanvas'
export default {
  props: {
    jobId: {
      type: null
    }
  },
  data() {
    return {
      loading: false,
      resArr: [],
    }
  },
  created() {
    this.getLog()
  },
  methods: {
    getLog() {
      this.loading = true
      return new Promise((resolve, reject) => {
        gatherLog({ taskId: this.jobId })
          .then((response) => {
            this.resArr = response.data || []

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.resArr = []

            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.gather-log {
  height: 100%;
  padding: 20px 30px;

  .list-line {
    margin-bottom: 6px;
    .list-content {
      letter-spacing: 1px;
    }
  }
}
</style>
