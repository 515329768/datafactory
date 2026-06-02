<template>
  <div class="standard-info">
    <div class="standard-info-content">
      <div class="header-bar">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入关键字"
          @search="searchHandle"
        ></simple-search>
        <div>
          <span>编辑模式：</span>
          <el-switch v-model="isEdit" style="margin-right: 25px"></el-switch>
          <el-button plain size="small" @click="handleAdd" :disabled="!isEdit"
            >新增标准</el-button
          >
          <el-button
            plain
            size="small"
            @click="changeStatus(true)"
            :disabled="!isEdit"
            >全部启用</el-button
          >
          <el-button
            plain
            size="small"
            @click="changeStatus(false)"
            :disabled="!isEdit"
            >全部禁用</el-button
          >
        </div>
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="standardTableData"
        @selection-change="handleSelectionChange"
        tooltip-effect="light"
        v-loading="loading"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <el-table-column fixed type="selection" width="40"></el-table-column>
        <el-table-column
          type="index"
          align="center"
          label="序号"
          width="50"
        ></el-table-column>
        <el-table-column
          prop="dataName"
          show-overflow-tooltip
          label="标准编码"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="dataChiName"
          show-overflow-tooltip
          label="标准名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="tableName"
          show-overflow-tooltip
          label="标准表名"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="select"
          show-overflow-tooltip
          label="启用状态"
          align="center"
          min-width="100px"
        >
          <template slot-scope="scope">
            {{ scope.row.select ? '启用' : '禁用' }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center">
          <template slot-scope="scope">
            <el-icon class="my-icon"><el-icon-view /></el-icon>
            <i
              :class="[
                'el-icon-edit-outline my-icon',
                { 'cursor-not-allow': !isEdit },
              ]"
              title="编辑"
              @click="handleDetail(scope.row, true)"
            />
            <i
              :class="[
                'el-icon-delete my-icon',
                { 'cursor-not-allow': !isEdit },
              ]"
              title="删除"
              @click="handleDeleteRow(scope.row)"
            />
            <el-popover placement="bottom" trigger="hover">
              <el-icon class="my-icon"><el-icon-view /></el-icon>
              <i
                :class="[
                  'el-icon-edit-outline my-icon',
                  { 'cursor-not-allow': !isEdit },
                ]"
                title="编辑"
                @click="handleDetail(scope.row, true)"
              />
              <i
                :class="[
                  'el-icon-delete my-icon',
                  { 'cursor-not-allow': !isEdit },
                ]"
                title="删除"
                @click="handleDeleteRow(scope.row)"
              />
              <i
                :class="[
                  'el-icon-video-pause my-icon',
                  { 'cursor-not-allow': !(isEdit && scope.row.select) },
                ]"
                title="禁用"
                @click="stopNotifyStandDataInfo(scope.row)"
              />
              <i
                :class="[
                  'el-icon-video-play my-icon',
                  { 'cursor-not-allow': !(isEdit && !scope.row.select) },
                ]"
                title="启用"
                @click="startNotifyStandDataInfo(scope.row)"
              />
              <template slot="reference">
                <el-icon class="my-icon ml-s"><el-icon-more /></el-icon>
              </template>
            </el-popover>
          </template>
        </el-table-column>
        <template slot="empty">
          <el-empty
            :image-size="300"
            :image="require(`@/assets/image/nodata.png`)"
          ></el-empty>
        </template>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin-top: 10px"
        :current-page="page.currentpage"
        :page-size="page.pagesize"
        :page-sizes="page.sizes"
        :total="page.total"
        layout="total, sizes, prev, pager, next, jumper"
      >
      </el-pagination>

      <!-- 新增标准 -->
      <el-dialog
        title="新增标准"
        :visible.sync="addVisible"
        width="800px"
        :close-on-click-modal="false"
      >
        <div>
          <simple-search
            ref="addSimpleSearch"
            placehodlerContent="请输入关键字"
            @search="addSearchHandle"
            style="float: left"
            class="mb-m"
          ></simple-search>
          <el-button plain style="float: right" @click="handleAddAll"
            >批量添加</el-button
          >
          <el-table
            class="my-table mb-m"
            v-loading="addLoading"
            ref="addMultipleTable"
            border
            :data="addTableData"
            @selection-change="addHandleSelectionChange"
            tooltip-effect="light"
            height="calc(100vh - 500px)"
            style="width: 100%"
          >
            <el-table-column
              type="selection"
              :selectable="selectable"
              width="45"
              align="center"
            ></el-table-column>
            <el-table-column
              type="index"
              align="center"
              label="序号"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="dataName"
              show-overflow-tooltip
              label="标准编码"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="dataChiName"
              show-overflow-tooltip
              label="标准名称"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="tableName"
              show-overflow-tooltip
              label="标准表名"
              min-width="120px"
            ></el-table-column>
            <el-table-column label="操作" width="140" align="center">
              <template slot-scope="scope">
                <el-link
                  type="primary"
                  :underline="false"
                  v-if="selectable(scope.row)"
                  @click="handleRowAdd(scope.row)"
                  >添加</el-link
                >
                <el-link type="info" disabled :underline="false" v-else
                  >已添加</el-link
                >
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            @size-change="addHandleSizeChange"
            @current-change="addHandleCurrentChange"
            style="text-align: right; margin-top: 10px"
            :current-page="addPage.currentpage"
            :page-size="addPage.pagesize"
            :page-sizes="addPage.sizes"
            :total="addPage.total"
            layout="total, sizes, prev, pager, next, jumper"
          >
          </el-pagination>
          <div class="add-container">
            <el-tag
              type="info"
              size="small"
              closable
              @close="handleClose(index)"
              v-for="(item, index) in addFieldData"
              :key="index"
              >{{ item.tableName }}</el-tag
            >
          </div>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="addVisible = false">取 消</el-button>
          <el-button type="primary" @click="addConfirm">提 交</el-button>
        </span>
      </el-dialog>

      <!-- 查看、编辑 -->
      <el-dialog
        :title="detailTitle"
        :visible.sync="detailVisible"
        width="840px"
        :close-on-click-modal="false"
      >
        <div>
          <span>输出表名：</span>
          <el-input
            v-model.trim="outTableName"
            :disabled="detailTitle == '查看标准信息'"
            onkeyup="value=value.replace(/[^\w\.\/]/ig, '')"
            size="small"
            class="mb-m"
            style="width: 260px"
          ></el-input>
          <el-table
            class="my-table mb-m"
            v-loading="detailLoading"
            ref="multipleFieldInfo"
            border
            :data="detailTableData"
            @select="handleSelect"
            @select-all="handleSelectAll"
            tooltip-effect="light"
            height="calc(100vh - 340px)"
            style="width: 100%"
          >
            <el-table-column
              type="index"
              align="center"
              label="序号"
              width="50"
            ></el-table-column>
            <el-table-column
              type="selection"
              width="70"
              align="center"
              label-class-name="selectText"
            ></el-table-column>
            <el-table-column
              prop="fieldName"
              show-overflow-tooltip
              label="字段名称"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="fieldDescription"
              show-overflow-tooltip
              label="字段描述"
              min-width="120px"
            ></el-table-column>
            <el-table-column
              prop="fieldType"
              show-overflow-tooltip
              label="类型"
              min-width="90px"
            ></el-table-column>
            <el-table-column
              prop="fieldLength"
              show-overflow-tooltip
              label="长度"
              min-width="90px"
            ></el-table-column>
            <el-table-column
              prop="fieldId"
              show-overflow-tooltip
              label="元素编码"
              min-width="120px"
            ></el-table-column>
            <el-table-column label="操作" width="120" align="center">
              <template slot-scope="scope">
                <el-link
                  :type="scope.$index == 0 ? 'info' : 'primary'"
                  :underline="false"
                  :disabled="scope.$index == 0"
                  @click="upGo(scope.row, scope.$index)"
                  >上移</el-link
                >
                <el-link
                  type="primary"
                  :underline="false"
                  :disabled="!scope.row.relyField"
                  style="margin: 0 10px"
                  >|</el-link
                >
                <el-link
                  :type="
                    scope.$index == detailTableData.length - 1
                      ? 'info'
                      : 'primary'
                  "
                  :underline="false"
                  :disabled="scope.$index == detailTableData.length - 1"
                  @click="downGo(scope.row, scope.$index)"
                  >下移</el-link
                >
              </template>
            </el-table-column>
          </el-table>
        </div>
        <span
          slot="footer"
          class="dialog-footer"
          v-if="detailTitle == '编辑标准信息'"
        >
          <el-button @click="detailVisible = false">取 消</el-button>
          <el-button type="primary" @click="saveDetail">提 交</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { View as ElIconView, More as ElIconMore } from '@element-plus/icons'
import {
  getNotifyStandInfo,
  deleteNotifyStandDataInfo,
  getNotifyStandFieldInfo,
  saveNotifyStandFieldInfo,
  startAllNotifyStandDataInfo,
  startNotifyStandDataInfo,
  stopAllNotifyStandDataInfo,
  stopNotifyStandDataInfo,
  queryStandDataInfo,
  addNotifyStandDataInfo,
  getNotifyStandOutTableName,
} from '@/api/resourceManage/notificationSettings'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconView,
    ElIconMore,
  },
  name: 'standardInfo',
  data() {
    return {
      loading: false,
      isEdit: false,
      standardTableData: [],
      currentInputVal: '',
      multipleSelection: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      addVisible: false,
      addLoading: false,
      addCurrentInputVal: '',
      addMultipleSelection: [],
      addTableData: [],
      addFieldData: [],
      addPage: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      detailVisible: false,
      detailTitle: '查看标准信息',
      detailLoading: false,
      detailTableData: [],
      dataName: '',
      outTableName: '',
    }
  },
  created() {
    this.getNotifyStandInfo()
  },
  methods: {
    searchHandle(val) {
      this.currentInputVal = val
      this.page.currentpage = 1
      this.getNotifyStandInfo()
    },
    getNotifyStandInfo() {
      this.loading = true
      let params = {
        key: this.currentInputVal,
        pageNum: this.page.currentpage,
        pageSize: this.page.pagesize,
      }
      return new Promise((resolve, reject) => {
        getNotifyStandInfo(params)
          .then((response) => {
            this.loading = false
            this.standardTableData = response.data.list || []
            this.page.total = response.data.total

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.page.total = 0
            reject(error)
          })
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getNotifyStandInfo()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getNotifyStandInfo()
    },

    /** S 启用、禁用 */
    changeStatus(val) {
      let tips = '本操作将启用所有标准，是否确认全部启用？'
      if (!val) {
        tips = '本操作将禁用所有标准，是否确认全部禁用？'
      }
      this.$confirm(tips, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          if (val) {
            this.startAllNotifyStandDataInfo()
          } else {
            this.stopAllNotifyStandDataInfo()
          }
        })
        .catch(() => {})
    },
    // 全部启用
    startAllNotifyStandDataInfo() {
      return new Promise((resolve, reject) => {
        startAllNotifyStandDataInfo()
          .then((response) => {
            this.$message.success('全部启用成功')
            this.getNotifyStandInfo()

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    startNotifyStandDataInfo(row) {
      if (!(this.isEdit && !row.select)) {
        return
      }

      this.$confirm('是否启用该标准？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let params = {
            dataName: row.dataName,
          }
          return new Promise((resolve, reject) => {
            startNotifyStandDataInfo(params)
              .then((response) => {
                this.$message.success('启用成功')
                this.getNotifyStandInfo()

                resolve(response)
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 全部禁用
    stopAllNotifyStandDataInfo() {
      return new Promise((resolve, reject) => {
        stopAllNotifyStandDataInfo()
          .then((response) => {
            this.$message.success('全部禁用成功')
            this.getNotifyStandInfo()

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    stopNotifyStandDataInfo(row) {
      if (!(this.isEdit && row.select)) {
        return
      }
      this.$confirm('是否禁用该标准？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let params = {
            dataName: row.dataName,
          }
          return new Promise((resolve, reject) => {
            stopNotifyStandDataInfo(params)
              .then((response) => {
                this.$message.success('禁用成功')
                this.getNotifyStandInfo()

                resolve(response)
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    /** E 启用、禁用 */

    /** S 新增标准 */
    handleAdd() {
      this.addVisible = true
      this.addFieldData = []
      this.addPage.currentpage = 1
      this.clearSearchHandle()
      this.queryStandDataInfo()
    },
    addSearchHandle(val) {
      this.addCurrentInputVal = val
      this.addPage.currentpage = 1
      this.queryStandDataInfo()
    },
    clearSearchHandle() {
      this.addCurrentInputVal = ''
      this.$refs.addSimpleSearch && this.$refs.addSimpleSearch.clearInputVal()
    },
    queryStandDataInfo() {
      this.addLoading = true
      let params = {
        key: this.addCurrentInputVal,
        pageNum: this.addPage.currentpage,
        pageSize: this.addPage.pagesize,
      }
      return new Promise((resolve, reject) => {
        queryStandDataInfo(params)
          .then((response) => {
            this.addLoading = false
            this.addTableData = response.data.list || []
            this.addPage.total = response.data.total

            resolve(response)
          })
          .catch((error) => {
            this.addLoading = false
            this.addPage.total = 0
            reject(error)
          })
      })
    },
    handleRowAdd(row) {
      this.addFieldData.push(row)
    },
    selectable(row) {
      return (
        !this.addFieldData.some((item) => item.tableName == row.tableName) &&
        !row.select
      )
    },
    handleClose(index) {
      this.addFieldData.splice(index, 1)
    },
    addHandleSelectionChange(val) {
      this.addMultipleSelection = val
    },
    addHandleCurrentChange(val) {
      this.addPage.currentpage = val
      this.queryStandDataInfo()
    },
    addHandleSizeChange(val) {
      this.addPage.pagesize = val
      this.queryStandDataInfo()
    },
    // 批量添加
    handleAddAll() {
      if (this.addMultipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.addFieldData = this.addFieldData.concat(this.addMultipleSelection)
      this.$refs.addMultipleTable.clearSelection()
    },
    addConfirm() {
      if (this.addFieldData.length == 0) {
        this.$message.warning('请先添加标准数据')
        return
      }
      this.addNotifyStandDataInfo()
    },
    addNotifyStandDataInfo() {
      return new Promise((resolve, reject) => {
        addNotifyStandDataInfo(this.addFieldData)
          .then((response) => {
            this.addLoading = false
            this.addVisible = false
            this.getNotifyStandInfo()

            resolve(response)
          })
          .catch((error) => {
            this.addLoading = false
            this.addPage.total = 0
            reject(error)
          })
      })
    },

    /** E 新增标准 */

    // 删除
    handleDeleteRow(row) {
      if (!this.isEdit) {
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          return new Promise((resolve, reject) => {
            deleteNotifyStandDataInfo([row])
              .then((response) => {
                this.getNotifyStandInfo()

                resolve(response)
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },

    /** 查看、编辑 */
    handleDetail(row, flag) {
      // flag是true 是编辑
      if (flag && !this.isEdit) {
        return
      }
      this.detailVisible = true
      this.detailTitle = flag ? '编辑标准信息' : '查看标准信息'
      this.dataName = row.dataName || ''
      this.outTableName = ''
      this.detailTableData = []
      this.getNotifyStandFieldInfo()
      this.getNotifyStandOutTableName()
    },
    // 获取输出表名
    getNotifyStandOutTableName() {
      let params = {
        dataName: this.dataName,
      }
      return new Promise((resolve, reject) => {
        getNotifyStandOutTableName(params)
          .then((response) => {
            this.outTableName = response.data

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取标准字段信息
    getNotifyStandFieldInfo() {
      this.detailLoading = true
      let params = {
        dataName: this.dataName,
        pageNum: 1,
        pageSize: 500,
      }
      return new Promise((resolve, reject) => {
        getNotifyStandFieldInfo(params)
          .then((response) => {
            this.detailLoading = false
            this.detailTableData = response.data.list || []
            this.$nextTick(() => {
              this.detailTableData.forEach((item) => {
                this.$refs.multipleFieldInfo.toggleRowSelection(
                  item,
                  item.select
                )
              })
            })

            resolve(response)
          })
          .catch((error) => {
            this.detailLoading = false
            reject(error)
          })
      })
    },
    handleSelect(selection, row) {
      this.detailTableData.forEach((item) => {
        if (item.fieldName == row.fieldName) {
          if (row.select) {
            this.$set(item, 'select', false)
          } else {
            this.$set(item, 'select', true)
          }
        }
      })
    },
    handleSelectAll(selection) {
      this.detailTableData.forEach((item) => {
        if (selection.length == 0) {
          this.$set(item, 'select', false)
        } else {
          this.$set(item, 'select', true)
        }
      })
    },
    // 上移
    upGo(row, index) {
      let fieldIndex = this.detailTableData.findIndex(
        (item) => item.fieldName == row.fieldName
      )
      this.detailTableData[fieldIndex] = this.detailTableData.splice(
        fieldIndex - 1,
        1,
        this.detailTableData[fieldIndex]
      )[0]
    },
    // 下移
    downGo(row, index) {
      let fieldIndex = this.detailTableData.findIndex(
        (item) => item.fieldName == row.fieldName
      )
      this.detailTableData[fieldIndex] = this.detailTableData.splice(
        fieldIndex + 1,
        1,
        this.detailTableData[fieldIndex]
      )[0]
    },
    saveDetail() {
      if (!this.outTableName) {
        this.$message.warning('请输入表名')
        return
      }
      let params = {
        dataName: this.dataName,
        notifyStandFieldVOS: this.detailTableData,
        outTableName: this.outTableName,
      }
      return new Promise((resolve, reject) => {
        saveNotifyStandFieldInfo(params)
          .then((response) => {
            this.$message.success('编辑成功')
            this.detailVisible = false

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.standard-info {
  width: 100%;
  height: 100%;
  color: #606266;
  padding: 15px 20px;
  background-color: #ebeef7;
  .standard-info-content {
    width: 100%;
    height: 100%;
    background-color: #ffffff;
    border-radius: 4px;
    padding: 15px 20px;
  }
  .header-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 7px;
    margin-bottom: 8px;
    span {
      font-size: 12px;
    }
  }
  .add-container {
    height: 120px;
    border: 1px solid #ccc;
    margin-top: 20px;
    overflow: auto;
  }
  .el-tag {
    margin: 5px 0 5px 10px;
  }
  .el-table /deep/ .selectText .cell .el-checkbox__inner {
    margin-left: -30px;
    position: relative;
  }
  .el-table /deep/ .selectText .cell:before {
    content: '输出';
    position: absolute;
    right: 10px;
  }
}
</style>
