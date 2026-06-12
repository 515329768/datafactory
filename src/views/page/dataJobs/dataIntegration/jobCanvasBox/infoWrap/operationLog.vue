<template>
  <div class="operation-log" v-loading="loading">
    <el-table
      class="table-lined"
      v-if="tableData.length > 0"
      ref="multipleTable"
      border
      :data="tableData"
      height="100%"
      tooltip-effect="light"
      style="width: 100%"
    >
      <el-table-column
        type="index"
        align="center"
        label="序号"
        width="50"
      ></el-table-column>
      <el-table-column
        prop="operator"
        show-overflow-tooltip
        label="操作人员"
        min-width="110px"
      ></el-table-column>
      <el-table-column
        prop="opeTime"
        show-overflow-tooltip
        label="操作时间"
        width="160px"
      ></el-table-column>
      <el-table-column
        prop="ip"
        show-overflow-tooltip
        label="ip地址"
        min-width="110px"
      ></el-table-column>
      <el-table-column
        prop="jobName"
        show-overflow-tooltip
        label="作业名称"
        min-width="120px"
      ></el-table-column>
      <el-table-column
        prop="opeType"
        show-overflow-tooltip
        label="操作类型"
        width="90px"
      ></el-table-column>
      <el-table-column
        prop="opeContent"
        show-overflow-tooltip
        label="操作内容"
        min-width="120px"
      ></el-table-column>
      <el-table-column label="版本" min-width="130" align="center">
        <template #default="scope">
          <el-tooltip
            :disabled="!scope.row.version"
            :content="scope.row.version"
            placement="top"
            effect="light"
          >
            <div class="iconSpan">{{ scope.row.version }}</div>
          </el-tooltip>
          <el-icon class="icon-op"><el-icon-document /></el-icon>
        </template>
      </el-table-column>
    </el-table>
    <div v-else>
      <el-empty
        :image-size="200"
        :image="getImageUrl('@/assets/image/nodata.png')"
      ></el-empty>
    </div>

    <el-dialog
      title="作业Json数据"
      v-model="isShow"
      :close-on-click-modal="false"
      append-to-body
      width="800px"
      @close="closeDialog"
    >
      <div>
        <el-input
          type="textarea"
          placeholder=""
          :rows="20"
          readonly
          v-model.trim="textarea"
        >
        </el-input>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="handleCopy">复制</el-button>
        <!-- <el-button type="primary" v-clipboard:copy="textarea" v-clipboard:success="handleCopy">复制</el-button> -->
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Document as ElIconDocument } from '@element-plus/icons'
import { getLogList } from '@/api/dataIntegration/jobCanvas'
export default {
  components: {
    ElIconDocument,
  },
  props: {
    jobId: {
      type: null
    }
  },
  data() {
    return {
      loading: false,
      tableData: [],
      isShow: false,
      textarea: '',
    }
  },
  created() {
    this.getLogList()
  },
  methods: {
    getImageUrl,
    getLogList() {
      this.loading = true
      return new Promise((resolve, reject) => {
        getLogList({ jobId: this.jobId })
          .then((response) => {
            this.tableData = response.data || []

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    handleView(row) {
      this.isShow = true
      this.textarea = row.jobJson
    },
    // 复制
    handleCopy() {
      let input = document.createElement('input')
      input.value = this.textarea
      input.id = 'creatDom'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      if (!!this.textarea) {
        this.$message.success('复制成功')
      }
    },
    closeDialog() {
      this.isShow = false
    },
  },
}
</script>

<style lang="scss" scoped>
.operation-log {
  height: 100%;
  .iconSpan {
    display: inline-block;
    width: calc(100% - 30px);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: middle;
    padding-right: 5px;
  }
}
</style>
