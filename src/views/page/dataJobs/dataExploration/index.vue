<template>
  <div class="data-exploration">
    <div class="search-div mb-m">
      <div class="input-div">
        <el-date-picker
          style="width: 356px"
          v-model="searchForm.dataTime"
          type="daterange"
          size="small"
          align="right"
          clearable
          unlink-panels
          range-separator="~"
          start-placeholder="开始时间"
          end-placeholder="结束时间"
          value-format="yyyy-MM-dd"
        ></el-date-picker>
        <el-input
          v-model="searchForm.searchName"
          placeholder="模糊检索(表名/中文/协议)"
          size="small"
          clearable
          style="width: 200px"
        ></el-input>
        <el-button
          plain
          :icon="ElIconSearch"
          size="small"
          :disabled="disabledQuery"
          @click="query()"
          >搜索</el-button
        >
      </div>
      <div class="operate-div">
        <!--                <el-button size="small" @click="newDetect">新增探查</el-button>-->
        <el-button
          plain
          size="small"
          @click="batchDelete"
          :disabled="disabledDel"
          >批量删除</el-button
        >
        <el-button plain size="small" @click="refreshList">刷新列表</el-button>
        <el-button plain size="small" @click="exportList">导出列表</el-button>
      </div>
    </div>
    <div class="content-div">
      <el-table
        class="table-lined"
        border
        ref="explorationTable"
        :data="tableList"
        tooltip-effect="light"
        :height="tableHeight"
        v-loading="loading"
        @filter-change="filterChange"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column
          prop="tableNameCn"
          column-key="tableNameCn"
          show-overflow-tooltip
          label="数据名称"
          min-width="110px"
        >
          <template #default="scope">
            <span
              :class="[{ 'click-text': !disabledEdit }]"
              @click="detect(scope.row)"
              >{{ scope.row.tableNameCn }}</span
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="tableNameEn"
          column-key="tableNameEn"
          show-overflow-tooltip
          label="数据表名"
          min-width="110px"
        ></el-table-column>
        <el-table-column
          prop="centerName"
          width="140"
          show-overflow-tooltip
          label="数据中心名称"
          column-key="centerName"
          :filters="centerNameFilterList"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
        ></el-table-column>
        <el-table-column
          width="140"
          prop="resType"
          show-overflow-tooltip
          column-key="resType"
          label="数据仓库类型"
          :filters="resTypeFilterList"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
        ></el-table-column>
        <el-table-column
          width="140"
          prop="resName"
          column-key="resName"
          show-overflow-tooltip
          label="数据仓库名称"
          :filters="resNameFilterList"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
        ></el-table-column>
        <el-table-column
          prop="projectName"
          column-key="projectName"
          show-overflow-tooltip
          label="数据位置"
          :filters="projectNameFilterList"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
          min-width="90px"
        ></el-table-column>
        <el-table-column
          prop="sourceId"
          column-key="sourceId"
          show-overflow-tooltip
          label="来源数据协议"
          min-width="110px"
        ></el-table-column>
        <el-table-column
          prop="detectTime"
          column-key="detectTime"
          show-overflow-tooltip
          label="最新探查时间"
          sortable="custom"
          min-width="130px"
        ></el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <i
              :class="[
                'el-icon-edit-outline',
                { 'icon-op': !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              title="数据探查"
              @click="detect(scope.row)"
            />
            <i
              :class="[
                'el-icon-delete',
                { 'icon-op': !disabledDel, 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              style="margin-left: 10px"
              @click="singleDelete(scope.row)"
            />
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin: 10px 0 0 0"
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        :total="totalCount"
        layout="total, sizes,prev, pager, next, jumper"
      ></el-pagination>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import SimpleButton from '@/components/df-commons/df-button'
import baseTable from '@/components/df-base-table/index'
import {
  getTableDetectManage,
  getTableDetectFilter,
  downloadDetectTableExcel,
  deleteDetectById,
  deleteDetectByIds,
} from '@/api/dataWarehouse/dataExploration'
export default {
  data() {
    return {
      tableList: [],
      searchForm: {
        dataTime: '',
        searchName: '',
      },
      currentPage: 1,
      pageSize: 20,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      multipleSelection: [],
      loading: false,
      sortName: '',
      sortOrder: '',
      resTypeFilterList: [],
      projectNameFilterList: [],
      centerNameFilterList: [],
      detectUserFilterList: [],
      resNameFilterList: [],
      resTypeFilter: [],
      projectNameFilter: [],
      centerNameFilter: [],
      detectUserFilter: [],
      resNameFilter: [],
      ElIconSearch,
    }
  },
  name: 'dataExploration',
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
  },
  mounted() {
    this.getTableDetectManage()
    this.getTableDetectFilter()
  },
  methods: {
    getImageUrl,
    // 搜索
    query() {
      if (this.disabledQuery) {
        return
      }
      this.currentPage = 1
      this.totalCount = 0
      this.tableList = []
      this.getTableDetectManage()
    },
    // 获取查询参数
    getQueryParams() {
      let _this = this,
        params = {
          startDate: _this.searchForm.dataTime
            ? this.searchForm.dataTime[0]
            : '',
          endDate: _this.searchForm.dataTime ? this.searchForm.dataTime[1] : '',
          queryInfo: _this.searchForm.searchName,
          currentPage: _this.currentPage,
          pageSize: _this.pageSize,
          sortOrder: _this.sortOrder,
          sortName: _this.sortName,
          resTypeFilter: _this.resTypeFilter,
          projectNameFilter: _this.projectNameFilter,
          centerNameFilter: _this.centerNameFilter,
          detectUserFilter: _this.detectUserFilter,
          resNameFilter: _this.resNameFilter,
        }
      return params
    },
    // 获取探查列表数据
    getTableDetectManage() {
      let params = this.getQueryParams()
      this.loading = true
      return new Promise((resolve, reject) => {
        getTableDetectManage(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.tableList = response.data.list
            this.totalCount = response.data.total
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 列表过滤项
    getTableDetectFilter() {
      return new Promise((resolve, reject) => {
        getTableDetectFilter()
          .then((response) => {
            resolve(response)
            this.resTypeFilterList = response.data.resTypeFilter
            this.projectNameFilterList = response.data.projectNameFilter
            this.centerNameFilterList = response.data.centerNameFilter
            this.detectUserFilterList = response.data.detectUserFilter
            this.resNameFilterList = response.data.resNameFilter
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 每页数量调整
    handleSizeChange(val) {
      this.pageSize = val
      this.getTableDetectManage()
    },
    // 翻页
    handleCurrentChange(val) {
      this.currentPage = val
      this.getTableDetectManage()
    },
    // 新增探查
    newDetect() {
      let routeData = this.$router.resolve({
        path: '/dataWareHouse/dataWareHouses',
      })
      window.open(routeData.href, '_blank')
    },
    // 批量删除
    batchDelete() {
      if (this.disabledDel) {
        return
      }
      if (this.multipleSelection.length == 0) {
        this.sendMessage('请选择至少一条数据进行操作', 'error')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = this.multipleSelection.map((item) => item.detectId)
          return new Promise((resolve, reject) => {
            deleteDetectByIds(params)
              .then((response) => {
                resolve(response)
                this.$alert(response.data, '提示', {
                  confirmButtonText: '完成',
                  showCancelButton: false,
                  dangerouslyUseHTMLString: true,
                  type: 'info',
                }).then(() => {
                  this.getTableDetectManage()
                })
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 单记录删除
    singleDelete(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否删除当前记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          return new Promise((resolve, reject) => {
            deleteDetectById({ id: row.detectId })
              .then((response) => {
                resolve(response)
                this.$alert(response.data, '提示', {
                  confirmButtonText: '完成',
                  showCancelButton: false,
                  dangerouslyUseHTMLString: true,
                  type: 'info',
                }).then(() => {
                  this.getTableDetectManage()
                })
              })
              .catch((error) => {
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 刷新列表
    refreshList() {
      this.getTableDetectManage()
    },
    // 导出列表
    exportList() {
      let param = {}
      if (this.multipleSelection.length == 0) {
        param = {
          pageSelectData: [],
          queryVo: this.getQueryParams(),
        }
      } else {
        param = {
          pageSelectData: this.multipleSelection,
          queryVo: this.getQueryParams(),
        }
      }
      return new Promise((resolve, reject) => {
        downloadDetectTableExcel(param)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据探查管理列表.xlsx'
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
    // 单记录导出
    singleExport() {},
    // 探查查看
    detect(row) {
      if (this.disabledEdit) {
        return
      }
      let param = {
        resourceId: row.resId,
        resourceType: row.resType,
        detectId: row.detectId,
        project: row.projectName,
        tableNameEN: row.tableNameEn,
        tableNameCN: row.tableNameCn,
      }
      let routeData = this.$router.resolve({
        path: '/dataJobs/explorationAnalysis',
        query: param,
      })
      window.open(routeData.href, '_blank')
    },
    // 获取选中内容
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = filters[i]
      }
      if (val === undefined) {
        val = ''
      }
      // 数据仓库类型
      if (row === 'resType') {
        this.resTypeFilter = val
      } else if (row === 'projectName') {
        // 数据位置
        this.projectNameFilter = val
      } else if (row === 'centerName') {
        // 数据中心名
        this.centerNameFilter = val
      } else if (row === 'detectUser') {
        // 探查人
        this.detectUserFilter = val
      } else if (row === 'resName') {
        // 数据仓库名称
        this.resNameFilter = val
      }
      this.getTableDetectManage()
    },
    //将数据转换成字符串，中间用逗号隔开
    transformArrayToStr(array) {
      let result = ''
      if (array === undefined || array.length === 0) {
        return result
      }
      array.forEach((element) => {
        result += element + ','
      })
      return result.substring(0, result.length - 1)
    },
    filterStatus(value, row) {
      return true
    },
    // 排序
    sortChange(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sortName = column
      if (order === 'ascending') {
        this.sortOrder = 'asc'
      } else if (order === 'descending') {
        this.sortOrder = 'desc'
      } else {
        this.sortName = ''
        this.sortOrder = ''
      }
      // 重新获取列表
      this.getTableDetectManage()
    },
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据仓库'] || []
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
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.data-exploration {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  position: relative;
  padding: 15px;
  background-color: #fff;
  font-size: 14px;

  .search-div {
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    .input-div {
      line-height: 32px;
      & > div {
        margin-right: 10px;
      }
    }
    .operate-div .handle-btn {
      border: 1px solid $mainColor;
      margin-right: 10px;
    }
    .operate-div .handle-btn:active {
      border: 1px solid $mainColor;
    }
  }
  .click-text {
    color: $mainColor;
    cursor: pointer;
  }
}
</style>

<style lang="scss">
.data-exploration .el-table th.gutter {
  display: table-cell !important;
}
</style>
