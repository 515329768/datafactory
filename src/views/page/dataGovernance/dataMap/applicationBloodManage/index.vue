<template>
  <div class="application-blood-container">
    <div class="title-num">
      <span
        >应用系统：<b>{{ applicationNameSum }}</b> 个</span
      >
      <span
        >涉及表：<b>{{ involvedTableSum }}</b> 个</span
      >
    </div>
    <div class="hand-box">
      <div class="app-search-box">
        <simple-search
          placehodlerContent="查询物理表名或中文表字"
          @search="searchHandle"
          @handleEnterKey="searchHandle"
        ></simple-search>
      </div>
      <div>
        <el-button
          size="small"
          plain
          @click="openAddDialog"
          :disabled="disabledAdd"
          >新增</el-button
        >
        <el-button
          size="small"
          plain
          @click="beforeDelete"
          :disabled="disabledDel"
          >删除</el-button
        >
        <el-button
          size="small"
          plain
          @click="_reloadAppRelation"
          :loading="reloadRelationing"
          >重载</el-button
        >
        <el-button
          size="small"
          plain
          @click="exportHandle"
          :disabled="disabledQuery"
          >导出</el-button
        >
        <simple-button
          style="margin: 0 10px"
          buttonValue="导入"
          buttonType="importBut"
          :uploadUrl="uploadAction"
          @fileUploadSuccess="fileUploadSuccess"
          :disabled="disabledAdd"
        ></simple-button>
        <el-button size="small" plain @click="templateDownLoad"
          >模板下载</el-button
        >
      </div>
    </div>

    <div class="table-list">
      <baseTable
        :frontPagination="true"
        :columns="columns"
        :data="applicationBloodList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        :showSelection="true"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @filterChange="tableFilterChange"
        @sortChangeTable="sortChangeTable"
        @handleSelectionChange="handleSelectionChange"
      >
        <template #special_oper><el-table-column align="center" label="操作">
          <template #default="scope">
            <i
              :class="[
                'el-icon-delete icon-op',
                { 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              @click="handleOneRowDelete(scope.row)"
            />
            <i
              :class="[
                'el-icon-document-checked icon-op',
                { 'cursor-not-allow': disabledEdit },
              ]"
              title="标准定义"
              @click="goTostandard(scope.row)"
            />
          </template>
        </el-table-column></template>
      </baseTable>
    </div>
    <div>
      <el-dialog
        title="新增应用血缘"
        @close="cancelNewApplicationBlood('appInfoForm')"
        v-model="newAddDialogVisible"
        :close-on-click-modal="false"
        width="30%"
        height="600px"
      >
        <el-form
          :model="appInfoForm"
          :rules="rules"
          ref="appInfoForm"
          style="margin-left: 5%; margin-right: 5%"
          label-width="100px"
        >
          <el-form-item label="系统名称" prop="appsName">
            <el-select
              v-model="appInfoForm.appsName"
              size="small"
              style="width: 100%"
              placeholder="请选择系统名称"
              filterable
              clearable
              allow-create
              default-first-option
              @change="filteAppSelectList()"
            >
              <el-option
                v-for="item in appNameSelect"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="一级模块" prop="module1">
            <el-select
              v-model="appInfoForm.module1"
              size="small"
              style="width: 100%"
              placeholder="请选择一级模块"
              filterable
              clearable
              allow-create
              default-first-option
              @change="filteModule1SelectList()"
            >
              <el-option
                v-for="item in module1select"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="二级模块" prop="module2">
            <el-select
              v-model="appInfoForm.module2"
              size="small"
              style="width: 100%"
              placeholder="请选择二级模块"
              filterable
              clearable
              allow-create
              default-first-option
              @change="filteModule2SelectList"
            >
              <el-option
                v-for="item in module2Select"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="三级模块" prop="module3">
            <el-select
              v-model="appInfoForm.module3"
              size="small"
              style="width: 100%"
              placeholder="请选择三级模块"
              filterable
              clearable
              allow-create
              default-first-option
            >
              <el-option
                v-for="item in module3Select"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="表英文名" prop="tableNameEn">
            <el-input
              v-model="appInfoForm.tableNameEn"
              size="small"
              style="width: 100%"
              @blur="getTableNameCnByEn"
            ></el-input>
          </el-form-item>
          <el-form-item label="表中文名" prop="tableNameCh">
            <el-input
              v-model="appInfoForm.tableNameCh"
              size="small"
              style="width: 100%"
            ></el-input>
          </el-form-item>
        </el-form>
        <template #footer><span class="dialog-footer">
          <el-button @click="cancelNewApplicationBlood('appInfoForm')"
            >取 消</el-button
          >
          <el-button
            type="primary"
            @click="saveNewApplicationBlood('appInfoForm')"
            >保 存</el-button
          >
        </span></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import BaseUrl from '@/utils/baseUrl'
import {
  getSummaryInfo,
  reloadAppRelation,
  getAppSysInfo,
  deleteAppSysInfo,
  deleteAppSysList,
  getAppColumnFilter,
  exportAppInfoExcel,
  exportAppTemplateExcel,
  saveAppSysInfo,
  getTableNameCn,
} from '@/api/applicationBloodManage'

export default {
  name: 'applicationBloodManage',
  components: {
    'simple-button': SimpleButton,
    'simple-search': SimpleSearch,
    baseTable: baseTable,
  },
  data() {
    var validatePass = (rule, value, callback) => {
      if (value !== '' && value !== null) {
        if (
          this.appInfoForm.module2 == '' ||
          this.appInfoForm.module2 == null
        ) {
          callback(new Error('选择三级模块前请选择二级模块'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    return {
      applicationNameSum: 0,
      involvedTableSum: 0,
      multipleSelection: [],
      uploadAction: BaseUrl.importAppInfoExcelUrl,
      applicationBloodList: [],
      threeLevelModuleFilter: [],
      twoLevelModuleFilter: [],
      oneLevelModuleFilter: [],
      applicationFilter: [],
      appNameSelect: [],
      module1select: [],
      module2Select: [],
      module3Select: [],
      sortOrder: '',
      sort: '',
      inputSearch: '',
      columns: [
        {
          show: true,
          prop: 'appsName',
          label: '应用系统',
          sortable: 'custom',
          filters: [],
          columnKey: 'appsName',
          align: 'left',
        },
        {
          show: true,
          prop: 'module1',
          label: '一级模块',
          sortable: 'custom',
          filters: [],
          columnKey: 'module1',
          align: 'left',
        },
        {
          show: true,
          prop: 'module2',
          label: '二级模块',
          sortable: 'custom',
          filters: [],
          columnKey: 'module2',
          align: 'left',
        },
        {
          show: true,
          prop: 'module3',
          label: '三级模块',
          sortable: 'custom',
          filters: [],
          columnKey: 'module3',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableNameEn',
          label: '物理表名',
          sortable: 'custom',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableNameCh',
          label: '中文表名',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableId',
          label: '数据集编码',
          sortable: 'custom',
          align: 'left',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      reloadRelationing: false,
      newAddDialogVisible: false,
      appInfoForm: {
        appsName: '', //系统名称
        module1: '', // 一级模块
        module2: '', // 二级模块
        module3: '', // 三级模块
        resType: '', //数据源类型
        projectName: '', //表空间
        tableNameEn: '', // 物理表名
        tableNameCh: '', // 表中文名
      },
      rules: {
        appsName: [
          { required: true, message: '请选择系统名称', trigger: 'change' },
        ],
        module1: [
          { required: true, message: '请选择一级模块', trigger: 'change' },
        ],
        module3: [{ validator: validatePass, trigger: 'change' }],
        tableNameEn: [
          { required: true, message: '请填写物理表名', trigger: 'blur' },
        ],
      },
      applicationSystemList: [],
      oneLevelModuleList: [],
      twoLevelModuleList: [],
      threeLevelModuleList: [],
    }
  },
  mounted() {
    this.getSummaryInfo()
    this.getAppSysInfo()
  },
  methods: {
    filteAppSelectList() {
      let appName = this.appInfoForm.appsName
      if (appName != '') {
        let params = {
          appsName: appName,
        }
        this._getAppColumnFilter(params, this.module1select)
      } else {
        this.module1select = []
        this.module2Select = []
        this.module3Select = []
      }
      this.appInfoForm.module1 = ''
      this.appInfoForm.module2 = ''
      this.appInfoForm.module3 = ''
    },
    filteModule1SelectList() {
      let appName = this.appInfoForm.appsName
      let module1 = this.appInfoForm.module1
      if (appName != '' && module1 != '') {
        let params = {
          appsName: appName,
          module1: module1,
        }
        this._getAppColumnFilter(params, this.module2Select)
      } else {
        this.module2Select = []
        this.module3Select = []
      }
      this.appInfoForm.module2 = ''
      this.appInfoForm.module3 = ''
    },
    filteModule2SelectList() {
      let appName = this.appInfoForm.appsName
      let module1 = this.appInfoForm.module1
      let module2 = this.appInfoForm.module2
      if (appName != '' && module1 != '' && module2 != '') {
        let params = {
          appsName: appName,
          module1: module1,
          module2: module2,
        }
        this._getAppColumnFilter(params, this.module3Select)
      } else {
        this.module3Select = []
      }
      this.appInfoForm.module3 = ''
    },
    getTableNameCnByEn() {
      if (this.appInfoForm.tableNameEn === '') {
        return
      }
      return new Promise((resolve, reject) => {
        getTableNameCn(this.appInfoForm.tableNameEn)
          .then((response) => {
            resolve(response)
            if (response.status === 1) {
              this.appInfoForm.tableNameCh = response.data
            }
          })
          .catch((error) => {
            this.appInfoForm.tableNameCh = ''
            this.sendMessage(response.message, 'error')
            reject(error)
          })
      })
    },
    getSummaryInfo() {
      return new Promise((resolve, reject) => {
        getSummaryInfo()
          .then((response) => {
            resolve(response)
            this.applicationNameSum = response.data.applicationNameSum
            this.involvedTableSum = response.data.involvedTableSum
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getAppSysInfo() {
      let params = {
        appFilter: this.applicationFilter,
        module1Filter: this.oneLevelModuleFilter,
        module2Filter: this.twoLevelModuleFilter,
        module3Filter: this.threeLevelModuleFilter,
        order: this.sortOrder,
        sortField: this.sort,
        queryContent: this.inputSearch,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getAppSysInfo(params)
          .then((response) => {
            resolve(response)
            if (response.data) {
              this.pager.total = response.data.total
              this.applicationBloodList = response.data.appNodePos
              let applicationFilter = []
              if (response.data && response.data.appNameFilter) {
                this.applicationSystemList = response.data.appNameFilter
                response.data.appNameFilter.forEach((e) => {
                  let dataMap = {}
                  dataMap['text'] = e
                  dataMap['value'] = e
                  applicationFilter.push(dataMap)
                })
              }
              let oneLevelModuleFilter = []
              if (response.data && response.data.module1Filter) {
                this.oneLevelModuleList = response.data.module1Filter
                response.data.module1Filter.forEach((e) => {
                  let dataMap = {}
                  dataMap['text'] = e
                  dataMap['value'] = e
                  oneLevelModuleFilter.push(dataMap)
                })
              }
              let twoLevelModuleFilter = []
              if (response.data && response.data.module2Filter) {
                this.twoLevelModuleList = response.data.module2Filter.filter(
                  (item, i) => {
                    return item != ''
                  }
                )
                response.data.module2Filter.forEach((e) => {
                  let dataMap = {}
                  dataMap['text'] = e
                  dataMap['value'] = e
                  twoLevelModuleFilter.push(dataMap)
                })
              }
              let threeLevelModuleFilter = []
              if (response.data && response.data.module3Filter) {
                this.threeLevelModuleList = response.data.module3Filter.filter(
                  (item, i) => {
                    return item != ''
                  }
                )
                response.data.module3Filter.forEach((e) => {
                  let dataMap = {}
                  dataMap['text'] = e
                  dataMap['value'] = e
                  threeLevelModuleFilter.push(dataMap)
                })
              }
              this.columns.forEach((element) => {
                if (element.columnKey) {
                  if (element.columnKey == 'appsName') {
                    element.filters = applicationFilter
                  } else if (element.columnKey == 'module1') {
                    element.filters = oneLevelModuleFilter
                  } else if (element.columnKey == 'module2') {
                    element.filters = twoLevelModuleFilter
                  } else if (element.columnKey == 'module3') {
                    element.filters = threeLevelModuleFilter
                  }
                }
              })
            } else {
              this.applicationBloodList = []
            }

            this.loading = false
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    tableFilterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 应用系统 树洞怎么能讲那么多话呢
      if (row === 'appsName') {
        this.applicationFilter = filters.appsName
      } else if (row === 'module1') {
        // 一级模块
        this.oneLevelModuleFilter = filters.module1
      } else if (row === 'module2') {
        // 二级模块
        this.twoLevelModuleFilter = filters.module2
      } else if (row === 'module3') {
        // 三级模块
        this.threeLevelModuleFilter = filters.module3
      }
      this.getAppSysInfo()
    },
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.getAppSysInfo()
    },
    //点击下一页或者选择页数 val为点击的
    handleCurrentChange(val) {
      console.log('点击的页数:' + val)
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      console.log('...handleSizeChange...size:' + size)
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    beforeDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.deleteConfirm()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    _reloadAppRelation() {
      if (this.reloadRelationing) {
        return
      }
      this.reloadRelationing = true
      return new Promise((resolve, reject) => {
        reloadAppRelation()
          .then((response) => {
            resolve(response)
            if (response.success) {
              this.$message.success('重新加载、解析数据血缘完成')
            } else {
              this.$message.error('重新加载数据血缘异常：' + response.message)
            }
          })
          .catch((error) => {
            reject(error)
          })
          .finally(() => {
            this.reloadRelationing = false
            resolve()
          })
      })
    },
    searchHandle(value) {
      this.inputSearch = value
      this.getAppSysInfo()
    },
    fileUploadSuccess(respones) {
      this.loading = true

      let status = respones.status
      if (status === 1) {
        this.sendMessage('文件导入成功', 'success')
        this.getAppSysInfo()
        this.getSummaryInfo()
        this.loading = false
      } else {
        this.sendMessage(respones.message, 'error')
        this.loading = false
      }
    },
    handleOneRowDelete(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = row,
            _this = this
          _this.loading = true
          deleteAppSysInfo(params)
            .then((response) => {
              if (response.status === 1) {
                _this.getAppSysInfo()
                _this.getSummaryInfo()
                _this.$message.success('删除成功')
              } else {
                _this.$message.error(response.message)
              }
            })
            .catch()
            .finally(() => {
              _this.loading = false
            })
        })
        .catch(() => {
          this.$message.info('已取消删除')
        })
    },
    openAddDialog() {
      this.newAddDialogVisible = true
      //获取应用名
      this._getAppColumnFilter({}, this.appNameSelect)
    },
    _getAppColumnFilter(params, result) {
      result.length = 0
      return new Promise((resolve, reject) => {
        getAppColumnFilter(params)
          .then((response) => {
            resolve(response)
            let data = response.data
            data.forEach((element) => {
              let item = {
                label: element,
                value: element,
              }
              result.push(item)
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    cancelNewApplicationBlood(formName) {
      this.newAddDialogVisible = false
      this.$refs[formName].resetFields()
    },
    saveNewAppInfo() {
      let params = { ...this.appInfoForm }
      return new Promise((resolve, reject) => {
        saveAppSysInfo(params)
          .then((response) => {
            resolve(response)
            if (response.status === 1) {
              this.getAppSysInfo()
              this.getSummaryInfo()
              this.$message.success('新增成功')
            } else {
              this.$message.error(response.message)
            }
            this.newAddDialogVisible = false
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    saveNewApplicationBlood(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.saveNewAppInfo()
        } else {
          this.$message.error('请填写提示信息!')
          return false
        }
      })
    },
    deleteConfirm() {
      let params = this.multipleSelection,
        _this = this
      _this.loading = true
      deleteAppSysList(params)
        .then((response) => {
          _this.$message.success('删除成功')
          _this.getAppSysInfo()
          _this.getSummaryInfo()
          _this.loading = false
        })
        .catch()
        .finally(() => {
          _this.loading = false
        })
    },
    exportHandle() {
      let params = this.applicationBloodList
      return new Promise((resolve, reject) => {
        exportAppInfoExcel(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '应用血缘管理.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    templateDownLoad() {
      return new Promise((resolve, reject) => {
        exportAppTemplateExcel()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '应用血缘模板.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    goTostandard(row) {
      if (this.disabledEdit) {
        return
      }
      if (row.tableId && row.tableId !== '' && row.tableId !== null) {
        this.$router.push({
          name: 'resourceManage',
          query: {
            executeMethod: 'query',
            tableId: row.tableId,
          },
        })
      } else {
        this.sendMessage('此条记录无标准表', 'info')
      }
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 240
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据血缘'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  watch: {
    applicationBloodList(newVal, oldVal) {
      this.pager.pageNo = 1
      this.pager.limit = 20
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.application-blood-container {
  padding: 15px;
  .title-num {
    font-size: 14px;
    width: 100%;
    color: #606266;
    span {
      display: inline-block;
      width: 30%;
    }
  }
  .hand-box {
    margin: 10px 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .btn-groups {
      border: 1px solid $mainColor;
      height: 30px;
      display: inline-block;
      .handle-btn {
        width: 70px;
        &:hover {
          @include transitionBg;
        }
      }
    }
  }

  .pointer-box {
    // cursor: pointer;
    padding: 0 8px;
    vertical-align: middle;
    display: inline-block;
    height: 14px;
  }
}
.application-form {
  width: 100%;
  display: flex;
  .el-form-item {
    width: 48.5%;
  }
}
</style>
