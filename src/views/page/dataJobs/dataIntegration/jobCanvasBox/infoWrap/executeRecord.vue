<template>
  <div class="execute-record" v-loading="loading">
    <el-table
      class="table-lined"
      v-if="recordList.length > 0"
      :data="recordList"
      height="100%"
      border
      tooltip-effect="light"
      style="width: 100%"
    >
      <el-table-column
        type="index"
        label="序号"
        width="50"
        align="center"
      ></el-table-column>
      <el-table-column
        prop="jobName"
        label="作业名称"
        show-overflow-tooltip
        min-width="100px"
      ></el-table-column>
      <el-table-column
        prop="dispatchType"
        label="调度类型"
        show-overflow-tooltip
        min-width="100px"
      ></el-table-column>
      <el-table-column
        prop="dispatchStrategy"
        label="调度策略"
        show-overflow-tooltip
        min-width="100px"
      ></el-table-column>
      <el-table-column
        prop="startTime"
        sortable
        label="调度开始时间"
        show-overflow-tooltip
        width="160px"
      ></el-table-column>
      <el-table-column
        prop="endTime"
        sortable
        label="调度结束时间"
        show-overflow-tooltip
        width="160px"
      ></el-table-column>
      <el-table-column
        prop="costTime"
        sortable
        label="耗时(秒)"
        show-overflow-tooltip
        min-width="100px"
      ></el-table-column>
      <el-table-column
        prop="costTime1"
        sortable
        label="CPU"
        show-overflow-tooltip
        min-width="90px"
      ></el-table-column>
      <el-table-column
        prop="costTime1"
        sortable
        label="Mem"
        show-overflow-tooltip
        min-width="90px"
      ></el-table-column>
      <el-table-column
        prop="costTime1"
        sortable
        label="I/O"
        show-overflow-tooltip
        min-width="90px"
      ></el-table-column>
      <el-table-column
        prop="inputNums"
        sortable
        label="输入(行)"
        show-overflow-tooltip
        min-width="100px"
      ></el-table-column>
      <el-table-column
        prop="outputNums"
        sortable
        label="输出(行)"
        show-overflow-tooltip
        min-width="100px"
      ></el-table-column>
      <el-table-column
        prop="taskStatus"
        label="运行状态"
        show-overflow-tooltip
        width="100px"
      ></el-table-column>
    </el-table>
    <div v-else>
      <el-empty
        :image-size="200"
        :image="getImageUrl('@/assets/image/nodata.png')"
      ></el-empty>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { dispatchHistoryJobData } from '@/api/dataIntegration/jobCanvas'
export default {
  props: {
    jobId: {
      type: null
    }
  },
  data() {
    return {
      loading: false,
      recordList: [],
    }
  },
  watch: {
    jobId(val) {
      if (!!val) {
        this.getDispatchHistory()
      }
    },
  },
  created() {
    this.getDispatchHistory()
  },
  methods: {
    getImageUrl,
    getDispatchHistory() {
      this.loading = true
      return new Promise((resolve, reject) => {
        dispatchHistoryJobData({
          jobId: this.jobId,
        })
          .then((response) => {
            this.loading = false
            resolve(response)
            this.recordList = response.data || []
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.execute-record {
  height: 100%;
}
</style>
