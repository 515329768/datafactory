<template>
  <div class="queue-manage">
    <div class="queue-manage-content">
      <simple-search
        ref="simpleSearch"
        placehodlerContent="输入任务名称关键词"
        @search="searchHandle"
        style="float: left"
        class="mb-m"
      ></simple-search>
      <div style="float: right">
        <span v-if="isEdit" style="margin-right: 15px">
          提示：任务暂停，保存或倒计时结束后开始：<el-link
            type="danger"
            :underline="false"
            >{{ countTimer }}秒</el-link
          >
        </span>
        <el-button plain size="small" @click="handleRefresh" :disabled="isEdit"
          >刷新</el-button
        >
        <el-button v-if="!isEdit" plain size="small" @click="handleEdit"
          >编辑</el-button
        >
        <el-button v-else plain size="small" @click="handleSave"
          >保存</el-button
        >
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        v-loading="loading"
        height="calc(100% - 42px)"
        style="width: 100%"
      >
        <el-table-column
          type="index"
          show-overflow-tooltip
          label="排队序号"
          width="160px"
        ></el-table-column>
        <el-table-column
          prop="jobName"
          show-overflow-tooltip
          label="任务名称"
          min-width="180px"
        ></el-table-column>
        <el-table-column
          prop="waitTime"
          show-overflow-tooltip
          label="插入队列时间"
          min-width="150px"
        ></el-table-column>
        <el-table-column
          prop="waitSecond"
          show-overflow-tooltip
          label="等待时长(秒)"
          min-width="150px"
          align="right"
        ></el-table-column>
        <el-table-column label="操作" width="180" align="center">
          <template #default="scope">
            <div v-if="editIndex == scope.$index">
              <el-input-number
                v-model="editNum"
                placeholder="请输入新序号"
                size="mini"
                :controls="false"
                :min="1"
                :max="tableData.length"
                style="width: 80px; margin-right: 5px"
              ></el-input-number>
              <el-button
                type="primary"
                size="mini"
                @click="sortConfirm(scope.$index)"
                >确认</el-button
              >
            </div>
            <div v-else>
              <el-link
                :type="scope.$index == 0 ? 'info' : 'primary'"
                :underline="false"
                :disabled="scope.$index == 0 || !isEdit"
                @click="upGo(scope.row, scope.$index)"
              >
                <el-icon><el-icon-top /></el-icon>
              </el-link>
              <el-link
                :type="
                  scope.$index == tableData.length - 1 ? 'info' : 'primary'
                "
                :underline="false"
                :disabled="scope.$index == tableData.length - 1 || !isEdit"
                style="margin: 0 10px"
                @click="downGo(scope.row, scope.$index)"
              >
                <el-icon><el-icon-bottom /></el-icon>
              </el-link>
              <el-link
                type="primary"
                :underline="false"
                :disabled="!isEdit"
                @click="handleSort(scope.row, scope.$index)"
              >
                <el-icon><el-icon-edit-outline /></el-icon>
              </el-link>
            </div>
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Top as ElIconTop,
  Bottom as ElIconBottom,
  Edit as ElIconEditOutline,
} from '@element-plus/icons'
import {
  queryWaitInfoPageByTaskName,
  getUpdateWaitOrderPower,
  updateWaitOrder,
} from '@/api/dataAccess/dataAccess'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import { clearInterval } from 'timers'
import { ElMessageBox as MessageBox } from 'element-plus'
export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconTop,
    ElIconBottom,
    ElIconEditOutline,
  },
  name: 'recordManage',
  data() {
    return {
      loading: false,
      tableData: [],
      isEdit: false,
      countTimer: 200,
      timerId: null,
      editIndex: -1,
      editNum: undefined,
    }
  },
  created() {
    this.getTableData()
  },
  methods: {
    getImageUrl,
    searchHandle(val) {
      this.currentInputVal = val
      this.getTableData()
    },
    clearSearchHandle() {
      this.currentInputVal = ''
      this.$nextTick(() => {
        this.$refs.simpleSearch && this.$refs.simpleSearch.clearInputVal()
      })
    },
    getTableData() {
      this.loading = true
      let params = {
        taskName: this.currentInputVal,
      }
      return new Promise((resolve, reject) => {
        queryWaitInfoPageByTaskName(params)
          .then((response) => {
            this.loading = false
            this.tableData = response.data.list || []

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 刷新
    handleRefresh() {
      this.clearSearchHandle()
      this.getTableData()
    },
    // 编辑
    handleEdit() {
      return new Promise((resolve, reject) => {
        getUpdateWaitOrderPower()
          .then((response) => {
            this.loading = false
            if (response.data == true) {
              this.isEdit = true
              // 开始倒计时
              this.countDown()
            } else {
              this.$message.warning('正在编辑中...')
            }
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
      // 刷新
      this.handleRefresh()
    },
    // 保存
    handleSave() {
      let params = this.tableData
      return new Promise((resolve, reject) => {
        updateWaitOrder(params)
          .then((response) => {
            this.loading = false
            // 停止倒计时
            this.closeCount()
            this.$message.success('保存成功')

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 开启倒计时
    countDown() {
      this.countTimer = 200
      this.timerId = setInterval(() => {
        if (this.countTimer > 0) {
          this.countTimer--
          // 在剩余20s时提醒！
          if (this.countTimer === 20) {
            this.couneText()
            const h = this.$createElement
            const text = h('p', { key: new Date().getTime() }, [
              h('span', null, '剩余 '),
              h(
                'span',
                { class: 'queueTime', style: 'color: #FF5959' },
                '20秒'
              ),
              h('span', null, ' 修改时间，是否立即保存?'),
            ])
            MessageBox.confirm(text, '警告', {
              confirmButtonText: '保存',
              cancelButtonText: '取消',
              type: 'warning',
            })
              .then(() => {
                this.handleSave()
              })
              .catch(() => {})
          }
          if (this.countTimer < 20) {
            this.couneText()
          }
        }
        // 倒计时结束！
        else {
          this.closeCount()
          // 倒计时结束，未保存，则刷新数据
          this.handleRefresh()
        }
      }, 1000)
    },
    closeCount() {
      window.clearInterval(this.timerId)
      MessageBox.close()
      this.editIndex = -1
      this.isEdit = false
    },
    // 修改弹框内的提示时间
    couneText() {
      try {
        let messageDom = document.querySelector('.el-message-box__message')
          .children[0]
        messageDom.getElementsByClassName(
          'queueTime'
        )[0].innerHTML = `${this.countTimer}秒`
      } catch (e) {}
    },
    // 排序
    handleSort(row, index) {
      this.editIndex = index
      this.editNum = undefined
    },
    sortConfirm(index) {
      if (this.editNum) {
        this.tableData[index] = this.tableData.splice(
          this.editNum - 1,
          1,
          this.tableData[index]
        )[0]
      }
      this.editIndex = -1
    },
    // 上移
    upGo(row, index) {
      let fieldIndex = this.tableData.findIndex((item) => item.id == row.id)
      this.tableData[fieldIndex] = this.tableData.splice(
        fieldIndex - 1,
        1,
        this.tableData[fieldIndex]
      )[0]
    },
    // 下移
    downGo(row, index) {
      let fieldIndex = this.tableData.findIndex((item) => item.id == row.id)
      this.tableData[fieldIndex] = this.tableData.splice(
        fieldIndex + 1,
        1,
        this.tableData[fieldIndex]
      )[0]
    },
  },
}
</script>

<style lang="scss" scoped>
.queue-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .queue-manage-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
}
</style>
