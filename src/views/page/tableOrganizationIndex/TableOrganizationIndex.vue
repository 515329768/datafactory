<template>
  <div class="contentWrap">
    <div class="search-menu-wrap" :style="{ width: dataResourceOrganWidthRef }">
      <searchMenu
        :data="treeData"
        :idArr="idArrList"
        :tabData="treeTabData"
        :clientFilter="true"
        v-on:organizationTreeType="organizationTreeType"
        v-on:inputValSearch="getInputValSearch"
        @treeRefreshTree="treeRefreshTree"
        v-on:nodeClickData="treeNodeClick"
        ref="tree"
      >
      </searchMenu>

      <div
        ref="divRef"
        class="move-bar drag-bar"
        @mousedown="resizeBoxWidthFn($event)"
      ></div>
    </div>

    <div
      :style="{
        'padding-left': dataResourceMainLeftRef,
        display: 'flex',
        height: '100%',
      }"
    >
      <div class="tableDiv">
        <div id="dataDirectoryClassifySelect">
          <el-button
            @click="openExportSetting()"
            plain
            size="small"
            style="float: right"
            >导出</el-button
          >
          <div class="dialog-common">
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
                    <el-row>
                      <el-radio label="1"
                        >xlsx(EXCEL2007及以上版本可正常显示)</el-radio
                      >
                      <el-radio label="2">csv</el-radio>
                      <el-radio label="3">doc</el-radio>
                    </el-row>
                  </el-radio-group>
                </el-form-item>

                <el-form-item
                  label="日增量选择:"
                  :label-width="formLabelWidth"
                  prop="fileType"
                >
                  <el-radio-group v-model="form.incrementDays">
                    <el-row>
                      <el-radio label="1">近1天</el-radio>
                      <el-radio label="7">近7天</el-radio>
                    </el-row>
                  </el-radio-group>
                </el-form-item>
              </el-form>
              <template #footer><div class="dialog-footer">
                <el-button class="footer-btn" @click="cancelDialog"
                  >取 消</el-button
                >
                <el-button
                  class="footer-btn-submit"
                  type="primary"
                  @click="exportTableOrganizationList"
                  >导 出
                </el-button>
              </div></template>
            </el-dialog>
          </div>
        </div>
        <div id="summaryTableByClassify" v-show="tab === 'summary'">
          <el-table
            class="table-lined"
            border
            ref="organizationTable"
            height="calc(100% - 58px)"
            v-loading="loading"
            tooltip-effect="light"
            :data="tableData"
            @sort-change="sortChange"
            @filter-change="filterChangeTable"
          >
            <el-table-column
              prop="primaryClassifyCh"
              align="left"
              label="一级分类"
              min-width="130"
              show-overflow-tooltip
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
              align="left"
              label="二级分类"
              min-width="150"
              :filter-multiple="false"
              :filters="filterSec"
              :column-key="'secondaryClassifyCh'"
              show-overflow-tooltip
            >
              <template #default="scope">
                <span class="my-pointer" @click="viewForm(scope.row)">{{
                  scope.row.secondaryClassifyCh == null
                    ? '未知'
                    : scope.row.secondaryClassifyCh
                }}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="tableNumberSum"
              align="right"
              label="表数量"
              sortable="custom"
              width="100"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('ADS') >= 0"
              prop="adsSumW"
              min-width="175"
              align="right"
              label="ADS数据量(万条)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('ADS') >= 0"
              prop="adsSize"
              min-width="180"
              align="right"
              label="ADS存储空间(GB)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('ODPS') >= 0"
              prop="odpsSumW"
              min-width="175"
              align="right"
              label="ODPS数据量(万条)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('ODPS') >= 0"
              prop="odpsSize"
              min-width="180"
              align="right"
              label="ODPS存储空间(GB)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('HBASE') >= 0"
              prop="hbaseSumW"
              min-width="180"
              align="right"
              label="HBASE数据量(万条)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('HBASE') >= 0"
              prop="hbaseSize"
              min-width="185"
              align="right"
              label="HBASE存储空间(GB)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('HIVE') >= 0"
              prop="hiveSumW"
              min-width="180"
              align="right"
              label="HIVE数据量(万条)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('HIVE') >= 0"
              prop="hiveSize"
              min-width="180"
              align="right"
              label="HIVE存储空间(GB)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('CLICKHOUSE') >= 0"
              prop="ckSumW"
              min-width="220"
              align="right"
              label="CLICKHOUSE数据量(万条)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              v-if="dataType.indexOf('CLICKHOUSE') >= 0"
              prop="ckSize"
              min-width="225"
              align="right"
              label="CLICKHOUSE存储空间(GB)"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              prop="yesterdayAllSumW"
              align="right"
              min-width="135"
              label="日增数据量(万条)"
            ></el-table-column>
            <el-table-column
              prop="averageAllDailySize"
              align="right"
              min-width="140"
              label="日增存储空间(GB)"
            ></el-table-column>
            <el-table-column
              prop="statisticsDay"
              width="160"
              align="center"
              label="统计日期"
            ></el-table-column>
            <el-table-column prop="" min-width="80" align="center" label="详情">
              <template #default="scope">
                <el-icon class="viewFormButton"><el-icon-view /></el-icon>
              </template>
            </el-table-column>
            <template #empty>
              <el-empty
                :image-size="300"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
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
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { View as ElIconView } from '@element-plus/icons'
import searchMenu from '../components/searchMenu/index'
import BaseUrl from '@/utils/baseUrl'
import {
  getSummaryTableByClassify,
  refreshTreeData,
  getTableOrganizationTree,
  getTableType,
  exportTableOrganizationList,
} from '@/api/tableOrganization/tableOrganizationIndex'
import { ElMessage as Message } from 'element-plus'
export default {
  components: {
    searchMenu,
    ElIconView,
  },
  data() {
    return {
      // 树形图
      idArrList: [],
      treeData: [],
      levelOneData: [],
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
      // 展示的表格id
      tab: 'summary',
      // 组织/来源/资源
      dataDirectoryValue: 'dataOrganizationClassify',
      // 一级分类名称
      primaryValue: '',
      // 二级分类名称
      secondaryValue: '',
      // 三级分类名称
      threeValue: '',
      threeValueTemp: '',
      // 表格的相关代码
      loading: false, //table loading
      currentPage: 1,
      pageSize: 20,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      tableData: [],
      dialogFormVisible: false, //dialog
      title: '',
      formLabelWidth: '100px',
      form: {
        fileType: '1',
        incrementDays: '1',
      },
      filterValSecond: '',
      dataType: [],
      jumpFlag: true,
      filterSec: [],
      boxWidthRef: 230, // 默认宽度
    }
  },
  created() {
    this.getDataType()
    this.getTreeData()
    this.setTableSummary()
  },
  computed: {
    dataResourceOrganWidthRef() {
      return `${this.boxWidthRef}px`
    },

    dataResourceMainLeftRef() {
      return `${this.boxWidthRef + 15}px`
    },
  },
  methods: {
    getImageUrl,
    resizeBoxWidthFn(e) {
      document.onselectstart = function () {
        return false
      }
      const startX = e.clientX
      const startWidth = this.boxWidthRef
      const mouseMove = (documentE) => {
        this.boxWidthRef = startWidth + documentE.clientX - startX
        if (this.boxWidthRef <= 230) this.boxWidthRef = 230

        if (this.boxWidthRef > 600) this.boxWidthRef = 600
      }
      const mouseUp = () => {
        document.removeEventListener('mousemove', mouseMove)
        document.removeEventListener('mouseup', mouseUp)
        document.onselectstart = function () {
          return true
        }
      }
      document.addEventListener('mousemove', mouseMove)
      document.addEventListener('mouseup', mouseUp)
    },
    getDataType() {
      return new Promise((resolve, reject) => {
        getTableType()
          .then((response) => {
            // 将获取到的tree数据赋值
            this.dataType = response.data
            this.$nextTick(() => {
              this.$refs.organizationTable &&
                this.$refs.organizationTable.doLayout()
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 筛选汇总
    filterChangeTable(filters) {
      if (filters.secondaryClassifyCh) {
        if (filters.secondaryClassifyCh[0]) {
          this.filterValSecond = filters.secondaryClassifyCh[0]
          this.getSummaryTableData(this.filterValSecond)
        } else {
          this.filterValSecond = ''
          this.getSummaryTableData(this.filterValSecond)
        }
      }
    },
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
      _this.form.incrementDays = '1'
      _this.title = '导出设置'
    },
    // 导出doc/xls/csv
    exportTableOrganizationList() {
      return new Promise((resolve, reject) => {
        exportTableOrganizationList(
          this.form.fileType,
          this.form.incrementDays,
          this.dataDirectoryValue,
          this.primaryValue,
          this.filterValSecond ? this.filterValSecond : this.secondaryValue,
          this.threeValue
        )
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            if (this.form.fileType == '1') {
              fileName = '数据组织资产统计信息.xlsx'
            }
            if (this.form.fileType == '2') {
              fileName = '数据组织资产统计信息.csv'
            }
            if (this.form.fileType == '3') {
              fileName = '数据组织资产统计信息.doc'
            }
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
            this.cancelDialog()
          })
          .catch((error) => {
            reject(error)
            this.cancelDialog()
          })
      })
    },
    setTableSummary() {
      this.tab = 'summary'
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
    getSummaryTableData(secondVal) {
      this.setTableSummary()
      this.loading = true
      return new Promise((resolve, reject) => {
        getSummaryTableByClassify(
          this.dataDirectoryValue,
          this.primaryValue,
          secondVal ? secondVal : this.secondaryValue,
          this.threeValue
        )
          .then((response) => {
            const { rows, filterSec } = response.data || {
              rows: [],
              filterSec: [],
            }
            this.loading = false
            this.allDataList = rows
            this.currentPage = 1
            this.tableData = this.allDataList.slice(
              (this.currentPage - 1) * this.pageSize,
              this.currentPage * this.pageSize
            )
            this.totalCount = this.allDataList.length

            console.log(filterSec, 'filterSec')
            this.filterSec = filterSec.map((item) => {
              return {
                text: item,
                value: item,
              }
            })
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
      } else if (params.prop == 'adsSumW') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.adsSumW - b.adsSumW
          } else if (params.order === 'descending') {
            return b.adsSumW - a.adsSumW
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
      } else if (params.prop == 'odpsSumW') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.odpsSumW - b.odpsSumW
          } else if (params.order === 'descending') {
            return b.odpsSumW - a.odpsSumW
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
      } else if (params.prop == 'hbaseSumW') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.hbaseSumW - b.hbaseSumW
          } else if (params.order === 'descending') {
            return b.hbaseSumW - a.hbaseSumW
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'hbaseSize') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.hbaseSize - b.hbaseSize
          } else if (params.order === 'descending') {
            return b.hbaseSize - a.hbaseSize
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'hiveSumW') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.hiveSumW - b.hiveSumW
          } else if (params.order === 'descending') {
            return b.hiveSumW - a.hiveSumW
          } else {
            return 0
          }
        })
        this.tableData = this.allDataList.slice(
          (this.currentPage - 1) * this.pageSize,
          this.currentPage * this.pageSize
        )
      } else if (params.prop == 'hiveSize') {
        this.allDataList.sort(function (a, b) {
          if (params.order === 'ascending') {
            return a.hiveSize - b.hiveSize
          } else if (params.order === 'descending') {
            return b.hiveSize - a.hiveSize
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
      let clickThreeClassifyCh = this.threeValueTemp
      let label = ''
      if (clickSecondaryClassifyCh === null) {
        clickSecondaryClassifyCh = '未知'
      } else if (clickSecondaryClassifyCh == '汇总') {
        clickSecondaryClassifyCh = this.secondaryValue
      }
      if (clickPrimaryClassifyCh === null) {
        clickPrimaryClassifyCh = '未知'
      }
      if (this.threeValueTemp === '') {
        label = clickSecondaryClassifyCh + '(' + row.tableNumberSum + ')'
      } else {
        label = clickThreeClassifyCh + '(' + row.tableNumberSum + ')'
      }
      this.threeValueTemp = ''
      this.$router.push({
        name: 'formOrganizationIndex',
        query: {
          clickMainClassify: clickMainClassify,
          clickPrimaryClassifyCh: clickPrimaryClassifyCh,
          clickSecondaryClassifyCh: clickSecondaryClassifyCh,
          clickThreeClassifyCh: clickThreeClassifyCh,
          label: label,
          jumpFlag: 'tableOrganizationIndex',
        },
      })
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
      this.getSummaryTableData(this.filterValSecond)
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
      console.log('开始刷新')
      this.inputValSearch = ''
      this.clickTreeInit()
      let type = this.organizationTreeId
      let nodeName = this.inputValSearch
      return new Promise((resolve, reject) => {
        getTableOrganizationTree(type, '', '', '', nodeName)
          .then((response) => {
            // 将获取到的tree数据赋值
            this.treeData = response.data
            this.getSummaryTableData(this.filterValSecond)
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
      let grandpar = nodeClickData.grandpar || ''
      if (level == 2) {
        // 二级
        if (parent.indexOf('(') > 0) {
          parent = parent.substring(0, parent.indexOf('('))
        }
        this.primaryValue = parent
        if (label.indexOf('(') > 0) {
          label = label.substring(0, label.indexOf('('))
        }
        this.secondaryValue = label
        this.threeValue = ''
      } else if (level == 1) {
        // 一级
        if (label.indexOf('(') > 0) {
          label = label.substring(0, label.indexOf('('))
        }
        this.primaryValue = label
        this.secondaryValue = ''
        this.threeValue = ''
      } else if (level == 3) {
        this.threeValueTemp = nodeClickData.id
        // 一级
        if (grandpar.indexOf('(') > 0) {
          grandpar = grandpar.substring(0, grandpar.indexOf('('))
        }
        this.primaryValue = grandpar
        // 二级
        if (parent.indexOf('(') > 0) {
          parent = parent.substring(0, parent.indexOf('('))
        }
        this.secondaryValue = parent
        // 三级
        if (label.indexOf('(') > 0) {
          label = label.substring(0, label.indexOf('('))
        }
        // this.threeValue = label;
      }
      this.getSummaryTableData(this.filterValSecond)
      this.threeValue = ''
    },
    // 获取左侧分级分类tree的相关数据
    getTreeData() {
      let type = this.organizationTreeId
      let nodeName = this.inputValSearch
      return new Promise((resolve, reject) => {
        getTableOrganizationTree(type, '', '', '', nodeName)
          .then((response) => {
            // 将获取到的tree数据赋值
            this.treeData = response.data
            this.levelOneData = this.treeData.filter(function (n) {
              return n.level == 1
            })
            this.$nextTick(function () {
              let _this = this
              let type = _this.$route.query.type
              if (type && _this.jumpFlag) {
                let levelOne =
                  _this.levelOneData.length > 0
                    ? _this.levelOneData.filter(function (l) {
                        return l.id.indexOf(type.split('库')[0]) != -1
                      })
                    : []
                _this.primaryValue = levelOne.length > 0 ? levelOne[0].id : ''
                _this.secondaryValue = ''
                _this.getSummaryTableData(_this.filterValSecond)
                _this.$refs['tree'].$refs['tree'][0].setCurrentKey(
                  this.primaryValue
                )
                this.jumpFlag = false
              }
            })
          })
          .catch((error) => {
            reject(error)
            this.treeData = []
            this.levelOneData = []
            this.primaryValue = ''
            this.secondaryValue = ''
            this.getSummaryTableData(this.filterValSecond)
          })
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
    // 过滤汇总
    filterHandler(value, row, column) {
      const property = column['property']
      return row[property] === value
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.search-menu-wrap {
  height: 100%;
  overflow: hidden;
  position: absolute;
  left: 0px;
  top: 0;
  bottom: 0;
}

.tree-wrap {
  background-color: white;
  border-radius: 3px;
  bottom: 10px;
  width: 230px;

  overflow: scroll;
  height: 100%;
  padding: 15px 15px 0;
}
.contentWrap {
  position: relative;
  // display: flex;
  height: 100%;
  width: 100%;
}
.my-pointer {
  cursor: pointer;
  color: $mainColor;
}
.contentWrap .tableDiv {
  background-color: white;
  border-radius: 3px;
  bottom: 10px;
  width: 100%;
  height: 100%;
  padding: 15px 15px 0 0;
  box-sizing: border-box;
}

/* 头部的css样式 */
.headerTool {
  width: 100%;
  height: 30px;
  background-color: white;
  font-size: 15px;
  font-weight: bold;
}

.headerColor {
  position: relative;
  width: 5px;
  height: 15px;
  background-color: $mainColor;
  top: 8px;
  margin-left: 15px;
}

.headerFont {
  margin-top: -8px;
  margin-left: 21px;
}

#dataDirectoryClassifySelect {
  position: relative;
  height: 40px;
}

#dataDirectoryClassifySelect .el-select {
  width: 160px;
  height: 30px;
}

/* 表格 */
#summaryTableByClassify {
  position: relative;
  height: calc(100% - 42px);
}

.viewFormButton {
  display: inline-block;
  vertical-align: middle;
  text-align: center;
  width: 100%;
  height: 100%;
  cursor: pointer;
  font-size: 16px;
  &:hover {
    color: $mainColor;
  }
}

.drag-bar {
  width: 8px;
  cursor: col-resize;
  position: absolute;
  top: 0;
  right: 0;
  z-index: 99999999;
  height: 100%;
  // background-color: red;
}
</style>
