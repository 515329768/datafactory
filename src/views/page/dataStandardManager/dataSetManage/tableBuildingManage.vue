<template>
  <div class="tableBuilding-Manage">
    <div class="tableBuilding-content">
      <div class="searchBar">
        <div>
          <el-select v-model="searchType" size="small" placeholder="请选择">
            <el-option
              v-for="item in options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            >
            </el-option>
          </el-select>
          <el-input
            v-model="searchText"
            placeholder="请输入搜索关键字"
            size="small"
            clearable
            @keyup.enter.native="searchHandle"
            style="width: 200px; margin: 0 10px"
          ></el-input>
          <el-button
            plain
            :icon="ElIconSearch"
            size="small"
            @click="searchHandle"
            :disabled="disabledQuery"
            >搜索</el-button
          >
        </div>
        <div>
          <el-dropdown trigger="click">
            <el-button type="primary" size="small" :loading="refreshStatus">
              {{ !refreshStatus ? '刷新' : '刷新中' }}
              <el-icon class="el-icon--right"><el-icon-arrow-down /></el-icon>
            </el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item command="start">
                <el-button
                  size="small"
                  type="text"
                  :loading="refreshStatus"
                  :disabled="refreshStatus"
                  @click="handleRefresh"
                  >刷新数据源</el-button
                >
              </el-dropdown-item>
              <el-dropdown-item command="stop">
                <el-button size="small" type="text" @click="handleSearchRefresh"
                  >刷新数据库</el-button
                >
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>

          <el-button
            plain
            size="small"
            @click="handleAdd"
            style="margin-left: 10px"
            :disabled="disabledAdd"
            >添加</el-button
          >
          <el-button
            plain
            size="small"
            @click="downloadObjectStoreInfoExcel"
            style="margin-left: 10px"
            :disabled="disabledAdd"
            >导出</el-button
          >
          <el-popover
            placement="bottom"
            width="150"
            trigger="click"
            popper-class="control-height"
            visible-arrow="true"
          >
            <el-checkbox
              class="checkbox-div"
              :indeterminate="isIndeterminate"
              v-model="colnumCheckAll"
              @change="getAllSelect"
              >全选</el-checkbox
            >
            <el-checkbox-group
              v-model="columnListValue"
              @change="columnShowFilter"
            >
              <el-checkbox
                v-for="(item, index) in columnList"
                :label="item.value"
                :model-value="item.value"
                :key="index"
              >
                {{ item.label }}
              </el-checkbox>
            </el-checkbox-group>
            <el-button
              plain
              size="small"
              slot="reference"
              :icon="ElIconSetting"
              title="列表显示控制"
              style="width: 60px; margin-left: 10px"
            ></el-button>
          </el-popover>
        </div>
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="tableList"
        @filter-change="filterChange"
        @sort-change="sortChange"
        v-loading="loading"
        tooltip-effect="light"
        height="calc(100% - 84px)"
        style="width: 100%"
      >
        <!-- :row-class-name="tableRowClass" -->

        <el-table-column
          fixed
          prop="sIndex"
          label="序号"
          align="center"
          width="50"
        ></el-table-column>
        <el-table-column
          fixed
          prop="objectName"
          key="objectName"
          label="数据中文名"
          min-width="160px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          fixed
          prop="tableName"
          key="tableName"
          label="数据英文名"
          min-width="160px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('tableId')"
          key="tableId"
          prop="tableId"
          sortable
          label="数据集编码"
          min-width="160px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('storeTypeCh')"
          key="storeTypeCh"
          prop="storeTypeCh"
          column-key="storeTypeCh"
          :formatter="changeStoreTypeCh"
          :filters="storeTypeList"
          :filter-method="filterMethod"
          sortable
          label="平台类型"
          min-width="120px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('resName')"
          key="resName"
          prop="resName"
          column-key="resName"
          :filters="resNameList"
          :filter-method="filterMethod"
          sortable
          label="存储数据源"
          min-width="130px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('projectName')"
          key="projectName"
          prop="projectName"
          column-key="projectName"
          :filters="projectList"
          :filter-method="filterMethod"
          sortable
          label="存储位置"
          min-width="120px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('realTableName')"
          key="realTableName"
          prop="realTableName"
          label="入库表名/主题"
          min-width="160px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('importFlag')"
          key="importFlag"
          prop="importFlag"
          label="标准化输出"
          align="center"
          width="120px"
          show-overflow-tooltip
        >
          <template slot-scope="scope">
            <el-switch
              class="tableBuilding-switch"
              :model-value="scope.row.importFlag"
              active-color="#00c2de"
              :disabled="disabledEdit"
              :active-value="1"
              :inactive-value="0"
              @click.native="changeState(scope.row)"
            ></el-switch>
          </template>
        </el-table-column>

        <el-table-column
          v-if="columnListValue.includes('comparison')"
          key="comparison"
          prop="comparison"
          label="字段差异化比对"
          align="center"
          width="150px"
          show-overflow-tooltip
        >
          <template slot="header">
            <span>字段差异化比对</span>
            <el-popover placement="right" trigger="hover">
              平台字段/标准字段，增加平台表字段与标准字段比对功能，展示为13/13。如果两个数字不一致则红色显示
              <el-icon><el-icon-question /></el-icon>
            </el-popover>
          </template>

          <template slot-scope="scope">
            <div :class="{ 'red-text': scope.row.notSame }">
              {{ scope.row.comparison }}
            </div>
          </template>
        </el-table-column>

        <el-table-column
          v-if="columnListValue.includes('partitionType')"
          key="partitionType"
          prop="partitionType"
          :formatter="changePartitionType"
          label="分区类型"
          min-width="120px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('tableCreateTime')"
          key="tableCreateTime"
          prop="tableCreateTime"
          label="创建时间"
          min-width="165px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          v-if="columnListValue.includes('creater')"
          key="creater"
          prop="creater"
          column-key="creater"
          :filters="creatorList"
          :filter-method="filterMethod"
          sortable
          label="创建人"
          min-width="120px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column align="center" label="操作" width="180px">
          <template slot-scope="scope">
            <el-link
              type="primary"
              :underline="false"
              @click="toJumpPage(scope.row)"
              :disabled="isDisabled(scope.row) || disabledEdit"
              >建表策略</el-link
            >
            <el-link
              type="primary"
              :underline="false"
              @click="jumpTableBuildingAdd(scope.row)"
              style="margin-left: 5px"
              :disabled="disabledEdit"
              >标准映射</el-link
            >
            <el-link
              type="primary"
              :underline="false"
              @click="deleteObjectStore(scope.row)"
              :disabled="disabledDel"
              style="margin-left: 5px"
              >删除</el-link
            >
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
    </div>

    <!-- 刷新弹框 -->
    <el-dialog
      title="刷新存储位置设置"
      :visible.sync="refreshVisible"
      :close-on-click-modal="false"
      width="600px"
    >
      <div class="header-title">
        标准表存储位置信息
        <el-popover placement="right" trigger="hover" width="300">
          <span
            >将指定存储位置包含的所有表与标准数据集英文名进行比对，分析出标准物理表记录，并更新至列表中</span
          >
          <el-icon style="color: #999999; margin-left: 8px"
            ><el-icon-question
          /></el-icon>
        </el-popover>
      </div>
      <el-form
        ref="refreshForm"
        :model="refreshForm"
        label-width="180px"
        size="small"
        style="margin-top: 15px"
      >
        <el-form-item
          label="所属数据中心："
          prop="dataCenterId"
          :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
        >
          <el-select
            v-model="refreshForm.dataCenterId"
            @focus.stop="getDataCenter"
            @change="dataCenterChange"
            :loading="loadingSelect"
            filterable
            placeholder="请选择"
            style="width: 260px"
          >
            <el-option
              v-for="item in dataCenterList"
              :key="item.label"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="所属仓库数据源："
          prop="resId"
          :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
        >
          <el-select
            v-model="refreshForm.resId"
            @focus.stop="getTableBuldingManageDataResource"
            @change="dataResourceChange"
            :loading="loadingSelect"
            filterable
            placeholder="请选择"
            style="width: 260px"
          >
            <el-option
              v-for="item in dataResourceList"
              :key="item.label"
              :label="item.label"
              :value="item.value"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="所属项目空间：" prop="projectId">
          <el-select
            v-model="refreshForm.projectId"
            @focus.stop="getProjectNameList"
            @change="projectNameChange"
            :loading="loadingSelect"
            filterable
            placeholder="请选择"
            style="width: 260px"
          >
            <el-option
              v-for="item in projectNameList"
              :key="item"
              :label="item"
              :value="item"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button class="footer-btn" @click="refreshVisible = false"
          >取 消</el-button
        >
        <el-button
          class="footer-btn-submit"
          type="primary"
          @click="refreshConfirm"
          >确 定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  ArrowDown as ElIconArrowDown,
  QuestionFilled as ElIconQuestion,
  Search as ElIconSearch,
  Setting as ElIconSetting,
} from '@element-plus/icons'
import {
  searchTableInfo,
  refreshCreateTable,
  getRefreshCreateTableStatus,
  getTableBuldingManageFilterInfo,
  updateImportFlag,
  getTableBuldingManageDataResource,
  getProjectNameList,
  deleteObjectStore,
  downloadObjectStoreInfoExcel,
} from '@/api/dataStandardManager/dataSetManagement'
import { getDataCenter } from '@/api/dataDefinition/dataDefinition'
import isEqual from 'lodash/isEqual'
import { downloadStandardDictionaryFieldExcel } from '@/api/dataStandardManager/elementCodeSetManage'

export default {
  data() {
    return {
      loading: false,
      searchType: 'all',
      searchText: '',
      options: [
        {
          label: '全表搜索',
          value: 'all',
        },
        {
          label: '标准数据集中文名',
          value: 'objectName',
        },
        {
          label: '标准数据集英文名',
          value: 'tableName',
        },
        {
          label: '标准数据集编码',
          value: 'tableId',
        },
        {
          label: '物理表名',
          value: 'realTableName',
        },
      ],
      tableList: [],
      storeTypeList: [],
      resNameList: [],
      projectList: [],
      creatorList: [],
      storeTypeFilter: [],
      resNameFilter: [],
      projectNameFilter: [],
      createrFilter: [],
      sortTableDict: {
        column: '',
        order: '',
      },
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      refreshStatus: false,
      isIndeterminate: false,
      colnumCheckAll: true,
      columnListValue: [
        'tableId',
        'storeTypeCh',
        'resName',
        'projectName',
        'realTableName',
        'importFlag',
        'partitionType',
        'tableCreateTime',
        'creater',
      ],
      columnList: [
        {
          label: '数据集编码',
          value: 'tableId',
        },
        {
          label: '平台类型',
          value: 'storeTypeCh',
        },
        {
          label: '存储数据源',
          value: 'resName',
        },
        {
          label: '存储位置',
          value: 'projectName',
        },
        {
          label: '入库表名/主题',
          value: 'realTableName',
        },
        {
          label: '标准化输出',
          value: 'importFlag',
        },
        {
          label: '字段差异比对',
          value: 'comparison',
        },
        {
          label: '分区类型',
          value: 'partitionType',
        },
        {
          label: '创建时间',
          value: 'tableCreateTime',
        },
        {
          label: '创建人',
          value: 'creater',
        },
      ],
      refreshVisible: false,
      refreshForm: {
        dataCenterId: '',
        dataCenter: '',
        resId: '',
        resName: '',
        projectId: '',
        projectName: '',
      },
      loadingSelect: false,
      dataCenterList: [],
      dataResourceList: [],
      projectNameList: [],
      // 首次打开页面
      loadFlag: false,
      // 页面中携带的参数信息
      queryValue: {},
      userId: '',
      userName: '',
      ElIconSearch,
      ElIconSetting,
    }
  },
  components: {
    ElIconArrowDown,
    ElIconQuestion,
  },
  name: 'tableBuildingManage',
  created() {
    this.getTableBuldingManageFilterInfo()
    this.getTableData()
    this.queryValue = Object.assign({}, this.$route.query)
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据定义'] || []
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
  mounted() {
    this.userId = sessionStorage.getItem('userId')
    this.userName = sessionStorage.getItem('userName')
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.page.currentpage = 1
      this.page.pagesize = 20
      this.getTableData()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    // 行样式
    tableRowClass({ row, rowIndex }) {
      if (!row.comparison) {
        return ''
      }

      const arr = row.comparison.split('/')

      if (arr.length !== 2) {
        return 'bgf8f9fc'
      }
      if (arr[0] === arr[1]) {
        return ''
      }
      return 'bgf8f9fc'
    },

    changeStoreTypeCh(row) {
      if (row.storeTypeCh == 'hc' || row.storeTypeCh == 'hp') {
        row.storeTypeCh = 'ads'
      }
      return row.storeTypeCh
    },
    changePartitionType(row) {
      if (row.partitionType == 0) {
        return '非时间字段分区'
      } else if (row.partitionType == 1) {
        return '按天分区'
      } else if (row.partitionType == 2) {
        return '按周分区'
      } else if (row.partitionType == 3) {
        return '按月分区'
      } else {
        return ''
      }
    },

    handleSearchRefresh() {
      this.searchType = 'all'
      this.searchText = ''
      this.storeTypeFilter = []
      this.resNameFilter = []
      this.projectNameFilter = []
      this.createrFilter = []
      this.sortTableDict = {
        column: '',
        order: '',
      }
      this.$refs.multipleTable && this.$refs.multipleTable.clearSort()
      this.$refs.multipleTable && this.$refs.multipleTable.clearFilter()
      this.page.currentpage = 1
      this.getTableData()
    },
    searchHandle(val) {
      if (this.disabledQuery) {
        return
      }
      this.page.currentpage = 1
      this.getTableData()
    },
    getTableData() {
      this.loading = true
      let params = {
        searchType: this.searchType,
        searchText: this.searchText,
        storeTypeList: this.storeTypeFilter,
        dataIdList: this.resNameFilter,
        projectNameList: this.projectNameFilter,
        creatorList: this.createrFilter,
        pageIndex: this.page.currentpage,
        pageSize: this.page.pagesize,
        sortOrder: this.sortTableDict.order,
        sort: this.sortTableDict.column,
      }
      const { currentpage, pagesize } = this.page

      return new Promise((resolve, reject) => {
        searchTableInfo(params)
          .then((response) => {
            const rows = response.data.rows || []

            const arr = rows.map((item, index) => {
              let notSame = true
              if (!item.comparison) {
                notSame = true
              }
              const arr = item.comparison ? item.comparison.split('/') : []
              if (arr.length !== 2) {
                notSame = true
              } else if (arr[0] === arr[1]) {
                notSame = false
              } else {
                notSame = true
              }

              return {
                ...item,
                sIndex: (currentpage - 1) * pagesize + index + 1,
                notSame,
              }
            })

            this.tableList = arr

            this.page.total = response.data.total
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    getTableBuldingManageFilterInfo() {
      return new Promise((resolve, reject) => {
        getTableBuldingManageFilterInfo()
          .then((response) => {
            this.projectList = response.data.projectList || []
            this.resNameList = response.data.resNameList || []
            this.creatorList = response.data.creatorList || []
            let newStoreTypeList = response.data.storeTypeList || []
            newStoreTypeList.forEach((storeType) => {
              if (storeType.text == 'hc' || storeType.text == 'hp') {
                storeType.text = 'ads'
              }
              this.storeTypeList.push(storeType)
            })

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    // 排序
    sortChange(data) {
      this.sortTableDict.column = data.prop
      if (data.order === 'ascending') {
        this.sortTableDict.order = 'asc'
      } else if (data.order == 'descending') {
        this.sortTableDict.order = 'desc'
      } else {
        this.sortTableDict.order = ''
      }
      this.getTableData()
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'storeTypeCh') {
        this.storeTypeFilter = filters.storeTypeCh
      } else if (row === 'resName') {
        this.resNameFilter = filters.resName
      } else if (row == 'projectName') {
        this.projectNameFilter = filters.projectName
      } else if (row == 'creater') {
        this.createrFilter = filters.creater
      }
      this.page.currentpage = 1
      this.getTableData()
    },
    filterMethod(value, row) {
      return true
    },

    // 建表策略只有表信息类可用
    isDisabled(row) {
      let list = [
        'ads',
        'odps',
        'Hive-HuaWei',
        'Hive-CDH',
        'HBase-HuaWei',
        'HBase-CDH',
        'clickhouse',
        'oracle',
      ].map((item) => item.toUpperCase())
      return !list.includes(row.storeTypeCh && row.storeTypeCh.toUpperCase())
    },

    // 列表显示控制
    getAllSelect(val) {
      let allList = [
        'tableId',
        'storeTypeCh',
        'resName',
        'projectName',
        'realTableName',
        'importFlag',
        'partitionType',
        'tableCreateTime',
        'creater',
        'comparison',
      ]
      this.columnListValue = val ? allList : []
      this.isIndeterminate = false
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },
    columnShowFilter(value) {
      this.colnumCheckAll = value.length === this.columnList.length
      this.isIndeterminate =
        value.length > 0 && value.length < this.columnList.length
      this.$nextTick(() => {
        this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
      })
    },

    // 更新标准输出字段状态
    changeState(row) {
      if (this.disabledEdit) {
        return
      }

      const val = row.importFlag === 0 ? 1 : 0
      const h = this.$createElement
      const html = h('p', null, [
        h('span', null, '确认 '),
        h('span', { style: 'color: #FF5959' }, `${val ? '开启' : '关闭'}`),
        h('span', null, ' 标准化输出吗？'),
      ])

      this.$confirm(html, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.updateImportFlag(row, val)
        })
        .catch(() => {})
    },
    updateImportFlag(row, val) {
      this.loading = true
      let params = {
        tableInfoId: row.tableInfoId,
        importFlag: val,
      }
      return new Promise((resolve, reject) => {
        updateImportFlag(params)
          .then((response) => {
            this.$message.success(response.message)
            this.$set(row, 'importFlag', val)
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },

    handleAdd() {
      this.$router.push({
        name: 'tableBuildingAdd',
      })
    },
    downloadObjectStoreInfoExcel() {
      let params = {}
      return new Promise((resolve, reject) => {
        downloadObjectStoreInfoExcel(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '建表信息管理管理.xlsx'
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

    // 跳转至建表页面
    toJumpPage(row) {
      this.$router.push({
        name: 'dataTableBuilding',
        query: {
          tableId: row.tableId,
          row: JSON.stringify(row),
          jumpUrl: 'tableBuildingManage',
        },
      })
    },
    // 跳转至建表页面
    jumpTableBuildingAdd(row) {
      let thisTableType = row.storeTypeCh
      if (row.storeTypeCh == 'hc' || row.storeTypeCh == 'hp') {
        thisTableType = 'ads'
      }
      let param = {
        centerId: row.centerId,
        tableType: thisTableType,
        resourceId: row.resId,
        projectName: row.projectName,
        tableId: row.tableId,
        tableNameEn: row.realTableName,
        tableNameCh: row.objectName,
        isStandard: 2,
        objectName: row.objectName,
      }
      this.$router.push({
        name: 'tableBuildingAdd',
        query: {
          tableInfo: JSON.stringify(param),
        },
      })
    },
    // 删除objectStoreInfo
    deleteObjectStore(row) {
      deleteObjectStore(row).then((response) => {
        if (response.message == 'true') {
          this.$message.info(response.data)
          this.handleSearchRefresh()
        } else {
          this.$message.warning(response.data)
        }
      })
    },

    // 刷新
    handleRefresh() {
      this.getRefreshCreateTableStatus()
    },
    // 获取当前刷新状态
    getRefreshCreateTableStatus() {
      return new Promise((resolve, reject) => {
        getRefreshCreateTableStatus()
          .then((response) => {
            if (response.data) {
              this.$message.warning('正在刷新中...')
            } else {
              this.refreshVisible = true
              Object.assign({}, this.refreshForm, {
                dataCenterId: '',
                dataCenter: '',
                resId: '',
                resName: '',
                projectId: '',
                projectName: '',
              })
              this.$nextTick(() => {
                this.$refs.refreshForm.resetFields()
              })
            }

            resolve(response)
          })
          .catch((error) => {
            this.refreshStatus = false
            reject(error)
          })
      })
    },
    // 刷新
    refreshCreateTable() {
      this.refreshStatus = true
      let params = Object.assign({}, this.refreshForm)
      params.userName = this.userName
      params.userId = this.userId
      return new Promise((resolve, reject) => {
        refreshCreateTable(params)
          .then((response) => {
            this.refreshStatus = false
            this.$message.success(response.data)

            resolve(response)
          })
          .catch((error) => {
            this.refreshStatus = false
            reject(error)
          })
      })
    },
    refreshConfirm() {
      this.$refs.refreshForm.validate((valid) => {
        if (valid) {
          this.refreshCreateTable()
          this.refreshVisible = false
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    // 数据中心下拉
    getDataCenter() {
      let params = {
        searchText: '',
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getDataCenter(params)
          .then((response) => {
            this.dataCenterList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    dataCenterChange(val) {
      this.refreshForm.dataCenter = this.dataCenterList.filter(
        (item) => item.value == val
      )[0].label
    },
    // 所属仓库数据源下拉
    getTableBuldingManageDataResource() {
      if (!this.refreshForm.dataCenterId) return
      let params = {
        dataCenterId: this.refreshForm.dataCenterId,
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getTableBuldingManageDataResource(params)
          .then((response) => {
            this.dataResourceList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    dataResourceChange(val) {
      this.refreshForm.resName = this.dataResourceList.filter(
        (item) => item.value == val
      )[0].label
    },
    // 所属项目空间下拉
    getProjectNameList() {
      if (!this.refreshForm.resId) return
      let params = {
        resId: this.refreshForm.resId,
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getProjectNameList(params)
          .then((response) => {
            this.projectNameList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    projectNameChange(val) {
      this.refreshForm.projectName = val
    },
  },
}
</script>

<style lang="scss" scoped>
.tableBuilding-Manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .tableBuilding-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .searchBar {
    display: flex;
    justify-content: space-between;
    padding-bottom: 10px;
  }
  .textSpan {
    color: #00c2de;
    cursor: pointer;
  }
}
:deep(.tableBuilding-switch.el-switch.is-disabled){
  margin-left: 10px;
  opacity: 1;
  .el-switch__core {
    cursor: pointer;
  }
}

:deep(tr.el-table__row.bgf8f9fc){
  color: red;
}

.red-text {
  color: red;
}
</style>
