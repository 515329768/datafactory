<template>
  <div class="created-tab">
    <div class="handle-area mb-m">
      <el-button
        @click="refreshCreateTableHandle"
        plain
        size="small"
        :disabled="refreshButtonDisabled"
        >刷新已建表</el-button
      >
      <el-popover placement="right" width="300" trigger="hover">
        <div class="popover-text">
          通过与平台中物理表进行核对，同步在大数据平台中手动删除表或建表信息，获取最新建表情况。
        </div>
        <el-icon style="margin-left: 5px"><el-icon-question /></el-icon>
      </el-popover>
    </div>
    <df-base-table
      :frontPagination="true"
      style="width: 100%"
      :columns="columns"
      :data="createdInfoData"
      :pager="pager"
      :loading="loading"
      @selectChange="selectChange"
    >
      <template #special_oper><el-table-column align="center" label="资产详情">
        <template #default="scope">
          <span
            @click="goToOrganizationDetail(scope.row)"
            :class="{ isDisabled: refreshButtonDisabled }"
            class="blue-handle"
            >查看</span
          >
        </template>
      </el-table-column></template>
    </df-base-table>
    <el-dialog
      title="字段对比"
      v-model="contrastDialogVisible"
      :close-on-click-modal="false"
      width="94%"
      class="contrast-box"
    >
      <el-row :loading="contrastLoading" :gutter="10">
        <el-col :span="12">
          <div style="margin-bottom: 10px">数据定义字段</div>
          <df-base-table
            :frontPagination="true"
            :headerStyle="{ height: '20px', padding: '6px 0' }"
            style="width: 100%"
            :columns="leftColumns"
            :data="leftTableData"
            :pager="leftPager"
          >
            <template #special_oper><el-table-column
 align="center"
 label="字段类型"
>
              <template #default="scope">
                <el-popover
                  placement="bottom"
                  width="250"
                  trigger="click"
                  :ref="'columnType' + scope.$index"
                  @show="
                    openColumnTypePopover(
                      scope.row.columnType,
                      'columnType' + scope.$index
                    )
                  "
                >
                  <div
                    class="popover-wrap"
                    style="text-align: right; margin: 0"
                  >
                    <el-select
                      size="mini"
                      style="width: 150px; float: left"
                      v-model="columnType"
                      placeholder="请选择字段类型"
                    >
                      <el-option
                        v-for="(item, index) in columnDataList"
                        :key="index"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                    <el-button
                      type="primary"
                      :icon="ElIconCheck"
                      size="mini"
                      @click="
                        updateColumnType(scope.row, 'columnType' + scope.$index)
                      "
                    ></el-button>
                    <el-button
                      size="mini"
                      :icon="ElIconClose"
                      @click="closePopover('columnType' + scope.$index)"
                    ></el-button>
                  </div>
                  <template #reference><div class="row-handle-btn">
                    {{ scope.row.columnType }}
                  </div></template>
                </el-popover>
              </template>
            </el-table-column>
            <el-table-column align="center" label="操作">
              <template #default="scope">
                <span
                  v-if="scope.row.needAdd"
                  class="blue-handle"
                  @click="addColumnToTable(scope.row)"
                  >添加到列</span
                >
              </template>
            </el-table-column></template>
          </df-base-table>
        </el-col>
        <el-col :span="12">
          <div style="margin-bottom: 10px">{{ rightTitle }}建表字段</div>
          <df-base-table
            :frontPagination="true"
            :headerStyle="{ height: '20px', padding: '6px 0' }"
            style="width: 100%"
            :columns="rightColumns"
            :data="rightTableData"
            :pager="rightPager"
          >
            <template #special_oper><el-table-column align="center" label="操作">
              <template #default="scope">
                <span
                  v-if="scope.row.type == 'left'"
                  class="blue-handle"
                  style="color: red"
                  @click="cancelAddColumn(scope.row, scope.$index)"
                  >取消添加</span
                >
              </template>
            </el-table-column></template>
          </df-base-table>
        </el-col>
      </el-row>
      <template #footer><span class="dialog-footer">
        <el-button @click="cancelSaveFieldComparison">取 消</el-button>
        <el-button type="primary" @click="saveFieldComparisonPrompt"
          >保 存</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Check as ElIconCheck,
  Close as ElIconClose,
} from '@element-plus/icons'
import baseTable from '@/components/df-base-table/index'
import {
  getAllStandardTableCreatedList,
  getOrganizationDetailUrl,
  getColumnType,
  getCreatedFieldComparision,
  editImportFlagSave,
  refreshCreateTable,
  refreshCreateTableOneTable,
  saveFieldComparison,
} from '@/api/dataStandardManager/resourceManage'

export default {
  data() {
    return {
      refreshButtonDisabled: false,
      isChildEdit: this.isEdit,
      createdInfoData: [],
      pager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      loading: false,
      columns: [
        {
          show: true,
          prop: 'tableBase',
          label: '平台',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'tableProject',
          label: '项目名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'tableName',
          label: '表名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'importFlag',
          label: '是否自动入库',
          type: 'select',
          selectOptions: [
            { label: '是', value: 1 },
            { label: '否', value: 0 },
          ],
          minWidth: '140',
        },
        {
          show: true,
          prop: 'createTime',
          label: '创建时间',
          align: 'left',
          minWidth: '140',
        },
        {
          show: true,
          prop: 'createUser',
          label: '创建人',
          align: 'left',
          minWidth: '120',
        },
      ],
      contrastDialogVisible: false,
      contrastLoading: false,
      leftColumns: [
        {
          show: true,
          prop: 'rowNum',
          label: '序号',
          width: '50',
        },
        {
          show: true,
          prop: 'columnEngname',
          label: '英文名',
          minWidth: '100',
        },
        {
          show: true,
          prop: 'columnChinese',
          label: '中文名',
          minWidth: '100',
        },
        {
          show: true,
          prop: 'columnType',
          label: '字段类型',
          minWidth: '120',
        },
      ],
      leftPager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      leftTableData: [],
      rightColumns: [
        {
          show: true,
          prop: 'rowNum',
          label: '序号',
          width: '50',
        },
        {
          show: true,
          prop: 'columnEngname',
          label: '英文名',
          minWidth: '100',
        },
        {
          show: true,
          prop: 'columnChinese',
          label: '中文名',
          minWidth: '100',
        },
        {
          show: true,
          prop: 'columnType',
          label: '字段类型',
          minWidth: '120',
        },
      ],
      rightPager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      rightTableData: [],
      rightTitle: '',
      createdTableIsPartition: false,
      objectFieldList: [],
      columnDataList: [],
      columnType: '',
      addColumnList: [],
      createdTableMessage: {},
      localIp: '',
      ElIconCheck,
      ElIconClose,
    }
  },
  components: {
    baseTable: baseTable,
    ElIconQuestion,
  },
  name: 'CreatedInfoTab',
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    editButtonDisabled: {
      type: Boolean,
      default: false,
    },
    dataInfoForm: {
      type: Object,
      default: () => {
        return {
          dataSourceName: '', // 数据中文名
          ownerFactory: '', //源提供厂商
          codeTextTd: '', // 系统名称id
          codeTextCh: '', // 系统名称
          tableId: '', // 资源标识
          realTablename: '', // 物理表名
          isActiveTable: '', // 物理存储类型
          storageTableStatus: '', // 存储表状态
          creator: '', // 创建人
          createTime: '', // 创建时间
          updater: '', // 修改人
          updateTime: '', // 修改时间
          objectMemo: '', // 数据描述
          sourceClassify: '', // 数据来源分类
          organizationClassify: '', // 数据组织分类
          organizationClassifyId: [], // 数据组织分类ids
          sourceClassifyId: [], // 数据来源分类ids
          sourceId: '', // 表ID的数据信息
          objectId: '', //
        }
      },
    },
  },
  methods: {
    clearData() {
      this.createdInfoData = []
    },
    /**
     * 获取本地的ip地址信息
     */
    findIp(callback) {
      let myPeerConnection =
        window.RTCPeerConnection ||
        window.mozRTCPeerConnection ||
        window.webkitRTCPeerConnection
      let pc = new myPeerConnection({ iceServers: [] }),
        noop = function () {},
        localIPs = {},
        ipRegex =
          /([0-9]{1,3}(\.[0-9]{1,3}){3}|[a-f0-9]{1,4}(:[a-f0-9]{1,4}){7})/g,
        key
      function ipIterate(ip) {
        // if( !localIPs[ip])
        callback(ip)
        localIPs[ip] = true
      }
      pc.createDataChannel('')
      pc.createOffer().then(function (sdp) {
        sdp.sdp.split('\n').forEach(function (line) {
          if (line.indexOf('candidate') < 0) return
          line.match(ipRegex).forEach(ipIterate)
        })
        pc.setLocalDescription(sdp, noop, noop)
      })
      pc.onicecandidate = function (ice) {
        if (
          !ice ||
          !ice.candidate ||
          !ice.candidate.candidate ||
          !ice.candidate.candidate.match(ipRegex)
        )
          return
        ice.candidate.candidate.match(ipRegex).forEach(ipIterate)
      }
    },
    cancelSaveFieldComparison() {
      this.contrastDialogVisible = false
      this.addColumnList = []
    },
    /** 对比后保存 */
    saveFieldComparisonPrompt() {
      if (this.addColumnList.length == 0) {
        this.$message.warning('没有需要新增的字段信息,请检查相关操作')
        /** 关闭弹窗 */
        return
      }
      let str = ''
      for (let i = 0; i < this.addColumnList.length; i++) {
        str += this.addColumnList[i].columnEngname + ' '
      }
      this.$confirm('新增的字段信息为：' + str + '?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.saveFieldComparison()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消新增',
          })
        })
    },
    saveFieldComparison() {
      let _this = this
      if (this.addColumnList.length === 0) {
        this.$message.warning('没有需要新增的字段信息')
        return
      }
      this.findIp(function (ip) {
        _this.localIp = ip
        console.log('get ip: ', ip)
        _this.ajaxSaveFieldComparison()
        return
      })
    },
    ajaxSaveFieldComparison() {
      let params = {
        columnList: this.addColumnList,
        createdTableData: this.createdTableMessage,
        tableId: this.dataInfoForm.tableId,
        createdTableIsPartition: this.createdTableIsPartition,
        localIp: this.localIp,
        userId: this.getUserId(),
      }
      return new Promise((resolve, reject) => {
        saveFieldComparison(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            if (response.data.approvalInfo === 'true') {
              this.$emit('openIframe', response.data.message)
            } else {
              this.$message.info(response.data.message)
            }
            this.cancelSaveFieldComparison()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 添加到列 */
    addColumnToTable(row) {
      let addRow = { ...row }
      addRow.rowNum =
        Number(this.rightTableData[this.rightTableData.length - 1].rowNum) + 1
      if (row.partition === false) {
        this.addColumnList.push(addRow)
        this.rightTableData.push(addRow)
        this.rightPager.total = this.rightTableData.length
        row.needAdd = false
      } else {
        this.$message.info('分区字段不能添加')
      }
    },
    /** 取消添加 */
    cancelAddColumn(row, index) {
      let delIndex =
        (this.rightPager.pageNo - 1) * this.rightPager.limit + index
      this.rightTableData.splice(delIndex, 1)
      this.rightPager.total = this.rightTableData.length
      this.addColumnList.forEach((element, index) => {
        if (element.columnEngname == row.columnEngname) {
          this.addColumnList.splice(index, 1)
        }
      })
      this.leftTableData.forEach((element) => {
        if (element.columnEngname == row.columnEngname) {
          element.needAdd = true
        }
      })
    },
    closePopover(index) {
      this.$refs[index].doClose()
      this.$message.info('取消修改')
    },
    openColumnTypePopover(columnType, index) {
      this.columnType = columnType
    },
    updateColumnType(params, index) {
      params.columnType = this.columnType
      this.$refs[index].doClose()
    },
    /** 刷新已建表 */
    refreshCreateTableHandle() {
      if (this.isChildEdit) {
        this.$message.error('请先保存整个标准信息')
        return
      }
      let data = {}
      data.tableName = this.dataInfoForm.realTablename
      data.tableId = this.dataInfoForm.tableId
      data.userName = this.getUserName()
      data.userId = this.getUserId()
      data.objectName = this.dataInfoForm.dataSourceName
      this.refreshCreateTable(data)
    },
    refreshCreateTable(params) {
      return new Promise((resolve, reject) => {
        refreshCreateTableOneTable(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            this.$message.info(response.data)

            this.getAllStandardTableCreatedList(params.tableId)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    contrastHandle(row) {
      if (this.refreshButtonDisabled) {
        return
      }
      if (this.isChildEdit) {
        this.$message.warning('请先保存整个标准信息')
        return
      }
      if (
        'datahub' === row.tableBase.toLowerCase() ||
        'hbase' === row.tableBase.toLowerCase()
      ) {
        this.$message.info(row.tableBase + '类型的表不能新增字段')
        return
      }
      this.addColumnList = []
      this.createdTableMessage = row
      this.getColumnTypeByBase(row.tableBase).then((result) => {
        if (result) {
          this.columnDataList = result.data || []
        }
      })
      this.contrastDialogVisible = true

      this.rightTitle = row.tableBase
      this.getCreatedFieldComparision(row)
    },
    getCreatedFieldComparision(row) {
      let params = {
        createdTableMessage: row,
        leftStandardColumn: this.objectFieldList,
      }
      this.contrastLoading = true
      return new Promise((resolve, reject) => {
        getCreatedFieldComparision(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            this.contrastLoading = false
            this.leftTableData = response.data.leftTableColumn
            this.leftPager.total = this.leftTableData.length
            this.rightTableData = response.data.rightTableColumn
            this.rightPager.total = this.rightTableData.length
            this.createdTableIsPartition = response.tablePartition
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getColumnTypeByBase(dataBaseType) {
      let params = {
        dataBaseType: dataBaseType,
      }
      return new Promise((resolve, reject) => {
        getColumnType(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    goToOrganizationDetail(row) {
      if (this.refreshButtonDisabled) {
        return
      }
      // 如果已建表信息在弹窗里要关闭弹窗再跳转
      this.$emit('closeModal')
      let query = {
        tableId: row.tableId,
        objectId: row.objectId,
        tableNameEn: row.tableName,
        tableNameCh: row.tableNameCh,
        tableProject: row.tableProject,
        tableType: row.tableBase,
        resourceId: row.dataId,
        registerState: 1,
      }
      this.$router.push({
        name: 'organizationDetail',
        query: query,
      })
    },
    getUserId() {
      let userId
      try {
        userId = sessionStorage.getItem('userId')
      } catch (e) {
        userId = ''
      }
      return userId
    },
    getUserName() {
      let userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },
    editImportFlagSave(createdTableData, tableId) {
      let userId = this.getUserId()
      let params = {
        tableId: tableId,
        userId: userId,
        createdTableData: createdTableData,
      }
      return new Promise((resolve, reject) => {
        editImportFlagSave(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            this.$message.info(response.data)

            this.getAllStandardTableCreatedList(tableId)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    selectChange(row) {
      if (this.isChildEdit) {
        this.$message.error('请先保存整个标准信息')
        return
      }
      let tableId = this.dataInfoForm.tableId
      let name = row.tableBase + '.' + row.tableNameEn
      this.$confirm(
        '是重启入库程序后配置生效。确定要修改表【 ' + name + ' 】入库操作？',
        '提示',
        {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning',
        }
      )
        .then(() => {
          this.editImportFlagSave(row, tableId)
        })
        .catch(() => {
          this.getAllStandardTableCreatedList(tableId)
        })
    },
    getAllStandardTableCreatedList(tableId) {
      let params = {
        tableId: tableId,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getAllStandardTableCreatedList(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.createdInfoData = response.data
            this.pager.total = this.createdInfoData.length
          })
          .catch((error) => {
            reject(error)
            this.loading = false
          })
      })
    },
  },
  mounted() {
    this.$bus.on('objectFieldList', (data) => {
      this.objectFieldList = data
    })
  },
  watch: {
    isEdit(newVal, oldVal) {
      this.isChildEdit = newVal
    },
    editButtonDisabled(newVal, oldVal) {
      if (newVal == true) {
        this.refreshButtonDisabled = true
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.created-tab {
  padding: 10px 0;
  .handle-area {
    .handler-button {
      height: 30px;
      padding: 5px 5px;
      width: 96px;
      border: 1px solid $mainColor;
      color: $mainColor;
      border-radius: 2px;
      &:hover {
        @include transitionBg;
      }
    }
  }
  .blue-handle {
    cursor: pointer;
    color: $mainColor;
  }
  .row-handle-btn {
    color: $mainColor;
    cursor: pointer;
  }
  .el-dialog {
    min-width: 560px;
  }
}
.popover-wrap {
  .el-button--mini {
    padding: 7px 8px;
  }
  .el-button + .el-button {
    margin-left: 5px;
  }
}
.isDisabled {
  cursor: not-allowed !important;
}
</style>

<style lang="scss">
.contrast-box {
  .el-pagination {
    white-space: initial;
  }
}
</style>
