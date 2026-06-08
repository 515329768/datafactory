<template>
  <div class="contentWrap">
    <searchMenu
      :data="treeData"
      :idArr="idArrList"
      :tabData="treeTabData"
      v-on:organizationTreeType="organizationTreeType"
      v-on:inputValSearch="getInputValSearch"
      @treeRefreshTree="treeRefreshTree"
      v-on:nodeClickData="treeNodeClick"
    >
    </searchMenu>
    <div class="tableDiv">
      <!-- <div class="modelTitle" style="margin-bottom: 24px;">数据有值率报表</div> -->
      <el-button
        class="handlerButton"
        style="float: left"
        @click="exportDataValueRateReport()"
        size="small"
        >导出</el-button
      >
      <div id="queryWrap" class="mb-m">
        <el-form
          :inline="true"
          style="float: right"
          ref="queryForm"
          :model="queryForm"
          size="small"
        >
          <el-form-item style="margin: 0 5px 0 0">
            <el-date-picker
              class="datePicker"
              type="date"
              placeholder="请选择统计日期"
              v-model="queryForm.createTime"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item style="margin: 0" class="my-search">
            <el-input
              v-model="queryForm.tableName"
              :prefix-icon="ElIconSearch"
              placeholder="请输入资源名称关键字"
            ></el-input>
          </el-form-item>
          <el-button
            class="handlerButton"
            @click="getDataValueRateReport"
            size="small"
            >搜索</el-button
          >

          <el-dialog
            :title="title"
            v-model="dialogFormVisible"
            :close-on-click-modal="false"
            style="width: 700px; margin: 0px auto"
          >
            <el-form :model="form" ref="exportSettingForm" size="small">
              <el-form-item
                label="文件格式:"
                :label-width="formLabelWidth"
                prop="fileType"
              >
                <el-radio-group v-model="form.fileType">
                  <el-row
                    ><el-radio label="1">xls</el-radio
                    ><el-radio label="2">csv</el-radio
                    ><el-radio label="3">doc</el-radio></el-row
                  >
                </el-radio-group>
              </el-form-item>
            </el-form>
            <template #footer><div class="dialog-footer">
              <el-button
                class="footer-btn-submit"
                type="primary"
                @click="exportTableOrganizationList"
                >导 出</el-button
              >
              <el-button class="footer-btn" @click="cancelDialog"
                >取 消</el-button
              >
            </div></template>
          </el-dialog>
        </el-form>
      </div>
      <div style="height: 100%">
        <el-table
          border
          size="small"
          ref="valueRateTable"
          class="valueRateTable"
          style="width: 100%"
          :height="tableHeight - 120"
          v-loading="loading"
          :data="tableData"
          @sort-change="sortChange"
          stripe
          :header-cell-style="{ height: '38px', padding: '0px 0' }"
          :cell-style="{ height: '30px', padding: '3px 0' }"
        >
          <el-table-column
            prop="primaryClassifyCh"
            align="center"
            label="一级分类"
          >
            <template #default="scope">
              <span>{{
                scope.row.primaryClassifyCh == null
                  ? '未知'
                  : scope.row.primaryClassifyCh
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="secondaryClassifyCh"
            align="center"
            label="二级分类"
          >
            <template #default="scope">
              <span @click="viewForm(scope.row)">{{
                scope.row.secondaryClassifyCh == null
                  ? '未知'
                  : scope.row.secondaryClassifyCh
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="tableName"
            align="center"
            label="资源名称"
          ></el-table-column>
          <el-table-column
            prop="totalRecord"
            align="center"
            label="总记录数"
            sortable="custom"
          ></el-table-column>
          <el-table-column
            prop="valueRecord"
            width="150px"
            align="center"
            label="有值记录数"
            sortable="custom"
          ></el-table-column>
          <el-table-column
            prop="nullRecord"
            width="150px"
            align="center"
            label="空值记录数"
            sortable="custom"
          ></el-table-column>
          <el-table-column
            prop="valueRate"
            width="160px"
            align="center"
            label="有值率"
            sortable="custom"
          ></el-table-column>
          <el-table-column
            prop="createTime"
            align="center"
            label="统计日期"
          ></el-table-column>
        </el-table>
        <div style="text-align: right; padding: 10px 0">
          <el-pagination
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
            :current-page="currentPage"
            :page-sizes="pageSizes"
            :page-size="pageSize"
            layout="total, sizes, prev, pager, next, jumper"
            :total="totalCount"
          >
          </el-pagination>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import searchMenu from '../components/searchMenu/index'
import BaseUrl from '@/utils/baseUrl'
import {
  refreshTreeData,
  getTableOrganizationTree,
} from '@/api/tableOrganization/tableOrganizationIndex'
import { getDataValueRateReport } from '@/api/tableOrganization/dataValueRateReport'
import { ElMessage as Message } from 'element-plus'
export default {
  data() {
    return {
      // 树形图
      idArrList: [],
      treeData: [],
      inputValSearch: '',
      organizationTreeId: 1,
      treeTabData: [{ name: '组织' }, { name: '来源' }],
      threeDataDict: {
        组织: 1,
        来源: 2,
      },
      classifyDict: {
        组织: 'dataOrganizationClassify',
        来源: 'dataSourceClassify',
      },
      // 组织/来源/资源
      dataDirectoryValue: 'dataOrganizationClassify',
      // 一级分类名称
      primaryValue: '',
      // 二级分类名称
      secondaryValue: '',
      // 表格的相关代码
      //table loading
      loading: false,
      currentPage: 1,
      pageSize: 10,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      tableData: [],
      //dialog
      dialogFormVisible: false,
      title: '',
      formLabelWidth: '100px',
      form: {
        fileType: '1',
      },
      searchTableName: '',
      searchCreateTime: '',
      queryForm: {
        tableName: '',
        createTime: '',
      },
      ElIconSearch,
    }
  },
  components: {
    searchMenu,
  },
  created() {
    this.getTreeData()
    this.getDataValueRateReport()
  },
  methods: {
    // 取消导出设置弹框
    cancelDialog() {
      let _this = this
      _this.dialogFormVisible = false
    },
    // 导出设置弹框
    openExportSetting() {
      let _this = this
      _this.dialogFormVisible = true
      _this.form.fileType = '1'
      _this.title = '导出设置'
    },
    // 导出doc/xls/csv
    exportDataValueRateReport() {
      window.location.href =
        BaseUrl.exportDataValueRateReportUrl +
        '?type=' +
        this.form.fileType +
        '&mainClassify=' +
        this.dataDirectoryValue +
        '&primaryClassifyCh=' +
        encodeURIComponent(this.primaryValue) +
        '&secondaryClassifyCh=' +
        encodeURIComponent(this.secondaryValue) +
        '&tableName=' +
        encodeURIComponent(this.searchTableName) +
        '&createTime=' +
        this.searchCreateTime
      this.cancelDialog()
    },
    // 清除排序效果
    clearSort() {
      let sortThs = document.getElementsByClassName('is-sortable')
      if (sortThs && sortThs.length > 0) {
        for (let i = 0; i < sortThs.length; i++) {
          if (sortThs[i].classList.contains('ascending')) {
            sortThs[i].classList.remove('ascending')
          }
          if (sortThs[i].classList.contains('descending')) {
            sortThs[i].classList.remove('descending')
          }
        }
      }
    },
    getDataValueRateReport(secondVal) {
      this.loading = true
      this.searchTableName = this.queryForm.tableName
      this.searchCreateTime = this.queryForm.createTime
      return new Promise((resolve, reject) => {
        getDataValueRateReport(
          this.dataDirectoryValue,
          this.primaryValue,
          secondVal ? secondVal : this.secondaryValue,
          this.queryForm.tableName,
          this.queryForm.createTime
        )
          .then((response) => {
            this.loading = false
            this.allDataList = response.data
            this.tableData = this.allDataList.slice(
              (this.currentPage - 1) * this.pageSize,
              this.currentPage * this.pageSize
            )
            this.totalCount = this.allDataList.length
            this.clearSort()

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            this.initPagination()
            reject(error)
          })
      })
    },
    sortChange(params) {
      if (params.prop == 'tableNumberSum') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.tableNumberSum - b.tableNumberSum
          } else if (params.order === 'descending') {
            return b.tableNumberSum - a.tableNumberSum
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'adsSum') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.adsSum - b.adsSum
          } else if (params.order === 'descending') {
            return b.adsSum - a.adsSum
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'adsSize') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.adsSize - b.adsSize
          } else if (params.order === 'descending') {
            return b.adsSize - a.adsSize
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'odpsSum') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.odpsSum - b.odpsSum
          } else if (params.order === 'descending') {
            return b.odpsSum - a.odpsSum
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'odpsSize') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.odpsSize - b.odpsSize
          } else if (params.order === 'descending') {
            return b.odpsSize - a.odpsSize
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      }
    },
    // 查看操作
    viewForm(row) {
      // 获取到那一行的主分类名称 一级分类名称 和二级分类名称
      let clickMainClassify = this.dataDirectoryValue
      let clickPrimaryClassifyCh = row.primaryClassifyCh
      let clickSecondaryClassifyCh = row.secondaryClassifyCh
      if (clickSecondaryClassifyCh === null) {
        clickSecondaryClassifyCh = '未知'
      } else if (clickSecondaryClassifyCh == '汇总') {
        clickSecondaryClassifyCh = ''
      }
      if (clickPrimaryClassifyCh === null) {
        clickPrimaryClassifyCh = '未知'
      }
      let hostVisit = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB
      const routeData = this.$router.resolve({
        name: 'formOrganizationIndex',
        query: {
          clickMainClassify: clickMainClassify,
          clickPrimaryClassifyCh: clickPrimaryClassifyCh,
          clickSecondaryClassifyCh: clickSecondaryClassifyCh,
        },
      })
      window.open(
        hostVisit +
          '?src=' +
          encodeURIComponent(
            window.protocol + window.location.host + routeData.href
          ) +
          '&title=表组织资产'
      )
    },
    initPagination() {
      //  当报错后将表格初始化
      this.currentPage = 1
      this.pageSize = 10
      this.totalCount = 0
      this.tableData = []
      this.allDataList = []
    },
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
    // 获取子组件中点击的三个标签名称
    organizationTreeType(organizationTreeType) {
      this.organizationTreeId = this.threeDataDict[organizationTreeType]
      this.dataDirectoryValue = this.classifyDict[organizationTreeType]
      this.primaryValue = ''
      this.secondaryValue = ''
      this.getTreeData()
      this.getDataValueRateReport()
    },
    // 子组件点击搜索之后，父组件获取对应的值
    getInputValSearch(inputValSearch) {
      this.idArrList = []
      this.inputValSearch = inputValSearch
      this.getTreeData()
      if (inputValSearch !== '') {
        this.treeData.forEach((m) => {
          this.idArrList.push(m.id)
          m.children.forEach((n) => {
            this.idArrList.push(n.id)
          })
        })
      }
      if (this.idArrList.length > 0) {
        this.clickTreeInit()
      }
    },
    // 刷新tree树
    treeRefreshTree() {
      this.inputValSearch = ''
      this.clickTreeInit()
      let type = this.organizationTreeId
      let nodeName = this.inputValSearch
      return new Promise((resolve, reject) => {
        refreshTreeData(type, '', '', '', nodeName)
          .then((response) => {
            // 将获取到的tree数据赋值
            this.treeData = response.data || []
            this.getDataValueRateReport()
            resolve(response.data || [])
          })
          .catch((error) => {
            reject(error)
            this.treeData = []
          })
      })
    },
    treeNodeClick(nodeClickData) {
      console.log(nodeClickData)
      // 点击的tree节点名称
      let label = nodeClickData.label
      let level = nodeClickData.level
      let parent = nodeClickData.parent
      // 二级
      if (level == 1) {
        this.primaryValue = parent
        this.secondaryValue = label
      } else if (level == 0) {
        // 一级
        this.primaryValue = label
        this.secondaryValue = ''
      }
      this.getDataValueRateReport()
    },
    // 获取左侧分级分类tree的相关数据
    getTreeData() {
      let type = this.organizationTreeId
      let nodeName = this.inputValSearch
      getTableOrganizationTree(type, '', '', '', nodeName)
        .then((response) => {
          // 将获取到的tree数据赋值
          this.treeData = response.data
        })
        .catch((error) => {
          reject(error)
          this.treeData = []
        })
    },
    // 将选择的值初始化成空
    clickTreeInit() {
      this.primaryValue = ''
      this.secondaryValue = ''
    },
    // 每页展示条数选择
    handleSizeChange(val) {
      this.pageSize = val
      this.tableData = this.allDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    // 分页
    handleCurrentChange(val) {
      this.currentPage = val
      this.tableData = this.allDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 30 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.contentWrap {
  display: flex;
  flex: 1;
  height: 100%;
}

.contentWrap .tableDiv {
  width: calc(100% - 260px);
  background-color: #fff;
  padding: 15px 15px 15px 0px;
  height: 100%;
}

#queryWrap {
  margin-right: 15px;
  float: right;
}

.handlerButton {
  height: 30px;
  padding: 5px 5px;
  width: 70px;
  border-radius: 2px;
  color: $mainColor;
  border: 1px solid $mainColor;
  margin-top: 2px;
  &:hover {
    @include transitionBg;
  }
}

.bge7effe {
  background-color: #e7effe !important;
}
</style>

<style lang="scss">
#queryWrap {
  .my-search {
    input {
      border-radius: 4px 0 0 4px;
    }
  }
}
.el-input--small .el-input__inner {
  height: 30px;
}
</style>
