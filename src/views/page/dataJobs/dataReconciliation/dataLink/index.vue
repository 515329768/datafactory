<template>
  <div class="cont-wrap">
    <search-menu
      :data="data"
      :idArr="idArrList"
      :tabData="treeTabData"
      :clientFilter="clientFilter"
      v-on:organizationTreeType="organizationTreeType"
      @treeRefreshTree="treeRefreshTree"
      v-on:nodeExpand="treeNodeClick"
      v-on:nodeClickData="treeNodeClick"
      v-on:inputValSearch="getInputValSearch"
    >
    </search-menu>
    <div class="data-link-box">
      <div class="clearfix cont-table">
        <div class="handle-btns">
          <el-tabs
            v-model="accessType"
            @tab-click="accessTypeChange(accessType)"
            style="float: left; max-width: 500px"
          >
            <el-tab-pane
              v-if="settingTache.indexOf('dataAccess') != -1"
              label="数据接入"
              name="dataAccess"
            >
            </el-tab-pane>
            <el-tab-pane
              v-if="settingTache.indexOf('standardization') != -1"
              label="数据处理"
              name="standardization"
            ></el-tab-pane>
            <el-tab-pane
              v-if="settingTache.indexOf('dataStorage') != -1"
              label="数据入库"
              name="dataStorage"
            ></el-tab-pane>
            <el-tab-pane
              v-if="settingTache.indexOf('dataDistribution') != -1"
              label="数据分发"
              name="dataDistribution"
            ></el-tab-pane>
            <el-tab-pane
              v-if="settingTache.indexOf('dataIssued') != -1"
              label="数据下发"
              name="dataIssued"
            ></el-tab-pane>
          </el-tabs>

          <el-form :inline="true" ref="form" size="small" style="float: right">
            <el-form-item label="数据时间：" style="margin-bottom: 10px">
              <el-date-picker
                :shortcuts="pickerOptions && pickerOptions.shortcuts"
                :disabled-date="pickerOptions && pickerOptions.disabledDate"
                :cell-class-name="pickerOptions && pickerOptions.cellClassName"
                class="datePicker updateTimeClass"
                size="small"
                v-model="dateUpdate"
                type="date"
                value-format="yyyy-MM-dd"
                @pick="dateChanged"
                :clearable="false"
              >
              </el-date-picker>
            </el-form-item>
            <el-form-item
              style="float: right; margin-bottom: 10px; margin-right: 0"
            >
              <el-input
                v-model="dataName"
                :prefix-icon="ElIconSearch"
                placeholder="请输入数据名"
                class="searchInput"
                @keyup.enter.native="dateChanged"
                clearable
              ></el-input>
              <el-button
                plain
                :icon="ElIconSearch"
                size="small"
                @click="dateChanged()"
                style="float: right; outline: 0"
              >
                搜索</el-button
              >
            </el-form-item>
          </el-form>
        </div>
        <div v-show="accessType === 'dataAccess'">
          <el-table
            class="my-table"
            border
            ref="accessTable"
            :data="linkData"
            tooltip-effect="light"
            size="small"
            :height="scrollerHeight - 220"
            style="width: 100%; overflow-y: auto"
            @filter-change="accessFilterChange"
            @sort-change="sortChangeTable"
            highlight-current-row
            v-loading="loadingAccess"
          >
            <el-table-column
              prop="dataName"
              align="center"
              label="数据名"
              min-width="190px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="resourceId"
              align="center"
              label="协议编码"
              min-width="150px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="thirdpartyProvide"
              align="center"
              label="提供(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessProvide"
              align="center"
              label="接入(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessAccept"
              align="center"
              label="输出(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="dataDirection"
              align="center"
              label="去向"
              column-key="dataDirectionHeader"
              :filters="accessFilterHeader.dataDirectionShowList"
              :filter-method="filterStatus"
              :filter-multiple="false"
              filter-placement="bottom-end"
              :formatter="accessDataDirectionFormatter"
            >
            </el-table-column>
            <el-table-column
              prop="beginTime"
              align="center"
              label="开始时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              prop="updateTime"
              align="center"
              label="统计时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column align="center" label="数据对账">
              <template slot-scope="scope">
                <i
                  @click="dateReconcileationClick(scope.row)"
                  class="check-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" label="更新">
              <template slot-scope="scope">
                <el-icon style="font-size: 18px"><el-icon-loading /></el-icon>
                <i
                  v-else
                  @click="accessRefreshRow(scope.row)"
                  class="refresh-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column min-width="130" align="center" label="服务器状况">
              <template slot-scope="scope">
                <i
                  @click="accessFullMessageClick(scope.row)"
                  class="join-up"
                ></i>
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
            style="text-align: right; margin: 10px 0"
            :current-page="pagination.pageNo"
            :page-size="pagination.limit"
            :page-sizes="pagination.sizes"
            :total="pagination.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
        <div v-show="accessType === 'standardization'">
          <el-table
            class="my-table"
            border
            ref="standardizationTable"
            :data="standardizationLinkData"
            tooltip-effect="light"
            size="small"
            :height="scrollerHeight - 220"
            style="width: 100%; overflow-y: auto"
            @filter-change="accessFilterChange"
            @sort-change="sortChangeTable"
            highlight-current-row
            v-loading="loadingStandardization"
          >
            <el-table-column
              prop="dataName"
              align="center"
              label="数据名"
              min-width="150px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="resourceId"
              align="center"
              label="协议编码"
              min-width="190px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="accessProvide"
              align="center"
              width="101px"
              label="提供(条)"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessAccept"
              align="center"
              label="接入(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="dataDirection"
              align="center"
              label="去向"
              column-key="dataDirectionHeader"
              :filters="standardFilterHeader.dataDirectionShowList"
              :filter-method="filterStatus"
              :filter-multiple="false"
              filter-placement="bottom-end"
              :formatter="dataDirectionFormatter"
            >
            </el-table-column>
            <el-table-column
              prop="beginTime"
              align="center"
              label="开始时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              prop="updateTime"
              align="center"
              label="统计时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column align="center" label="数据对账">
              <template slot-scope="scope">
                <i
                  @click="dateReconcileationClick(scope.row)"
                  class="check-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" label="更新">
              <template slot-scope="scope">
                <el-icon><el-icon-loading /></el-icon>
                <i
                  v-else
                  @click="standardizationRefreshRow(scope.row)"
                  class="refresh-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column min-width="130" align="center" label="服务器状况">
              <template slot-scope="scope">
                <i
                  @click="standardizationFullMessageClick(scope.row)"
                  class="join-up"
                ></i>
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
            @size-change="standardizationHandleSizeChange"
            @current-change="standardizationHandleCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="standardizationPagination.pageNo"
            :page-size="standardizationPagination.limit"
            :page-sizes="standardizationPagination.sizes"
            :total="standardizationPagination.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
        <div v-show="accessType === 'dataStorage'">
          <el-table
            class="my-table"
            border
            ref="storageTable"
            :data="storageLinkData"
            tooltip-effect="light"
            size="small"
            :height="scrollerHeight - 220"
            style="width: 100%; overflow-y: auto"
            @filter-change="accessFilterChange"
            @sort-change="sortChangeTable"
            highlight-current-row
            v-loading="loadingStorage"
          >
            <el-table-column
              prop="dataName"
              align="center"
              label="数据名"
              min-width="150px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="resourceId"
              align="center"
              label="协议编码"
              min-width="190px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="thirdpartyProvide"
              align="center"
              label="提供(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessProvide"
              align="center"
              label="接入(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessAccept"
              align="center"
              label="输出(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="dataDirection"
              align="center"
              label="去向"
              column-key="dataDirectionHeader"
              :filters="storageFilterHeader.dataDirectionShowList"
              :filter-method="filterStatus"
              :filter-multiple="false"
              filter-placement="bottom-end"
              :formatter="accessDataDirectionFormatter"
            >
            </el-table-column>
            <el-table-column
              prop="beginTime"
              align="center"
              label="开始时间"
              min-width="100px"
            >
            </el-table-column>
            <el-table-column
              prop="updateTime"
              align="center"
              label="统计时间"
              min-width="100px"
            >
            </el-table-column>
            <el-table-column align="center" label="数据对账">
              <template slot-scope="scope">
                <i
                  @click="dateReconcileationClick(scope.row)"
                  class="check-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" label="更新">
              <template slot-scope="scope">
                <el-icon style="font-size: 18px"><el-icon-loading /></el-icon>
                <i
                  v-else
                  @click="storageRefreshRow(scope.row)"
                  class="refresh-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" min-width="130" label="服务器状况">
              <template slot-scope="scope">
                <i
                  @click="storageFullMessageClick(scope.row)"
                  class="join-up"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" label="异常数据">
              <template slot-scope="scope">
                <img
                  v-if="
                    scope.row.tableNameEn != null && scope.row.tableNameEn != ''
                  "
                  src="~@/assets/image/icon-view.png"
                  style="
                    vertical-align: middle;
                    margin-bottom: 2px;
                    cursor: pointer;
                  "
                  @click="viewError(scope.row)"
                />
                <img
                  v-else
                  src="~@/assets/image/icon-view-gray.png"
                  style="vertical-align: middle; margin-bottom: 2px"
                />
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
            @size-change="storageHandleSizeChange"
            @current-change="storageHandleCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="storagePagination.pageNo"
            :page-size="storagePagination.limit"
            :page-sizes="storagePagination.sizes"
            :total="storagePagination.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
        <div v-show="accessType === 'dataDistribution'">
          <el-table
            class="my-table"
            border
            ref="distributionTable"
            :data="distributionLinkData"
            tooltip-effect="light"
            size="small"
            :height="scrollerHeight - 220"
            style="width: 100%; overflow-y: auto"
            @filter-change="accessFilterChange"
            @sort-change="sortChangeTable"
            highlight-current-row
            v-loading="loadingDistribution"
          >
            <el-table-column
              prop="dataName"
              align="center"
              label="数据名"
              min-width="150px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="resourceId"
              align="center"
              label="协议编码"
              min-width="190px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="accessProvide"
              align="center"
              label="提供(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessAccept"
              align="center"
              label="接入(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="accessAccept"
              align="center"
              label="输出(条)"
              width="101px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="dataDirection"
              align="center"
              label="去向"
              column-key="dataDirectionHeader"
              :filters="storageFilterHeader.dataDirectionShowList"
              :filter-method="filterStatus"
              :filter-multiple="false"
              filter-placement="bottom-end"
              :formatter="accessDataDirectionFormatter"
            >
            </el-table-column>
            <el-table-column
              prop="beginTime"
              align="center"
              label="开始时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              prop="updateTime"
              align="center"
              label="统计时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column align="center" label="数据对账">
              <template slot-scope="scope">
                <i
                  @click="dateReconcileationClick(scope.row)"
                  class="check-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" label="更新">
              <template slot-scope="scope">
                <el-icon style="font-size: 18px"><el-icon-loading /></el-icon>
                <i
                  v-else
                  @click="standardizationRefreshRow(scope.row)"
                  class="refresh-bill"
                ></i>
              </template>
            </el-table-column>
            <el-table-column align="center" min-width="130" label="服务器状况">
              <template slot-scope="scope">
                <i
                  @click="standardizationFullMessageClick(scope.row)"
                  class="join-up"
                ></i>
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
            @size-change="distributionHandleSizeChange"
            @current-change="distributionHandleCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="distributionPagination.pageNo"
            :page-size="distributionPagination.limit"
            :page-sizes="distributionPagination.sizes"
            :total="distributionPagination.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
        <div v-show="accessType === 'dataIssued'">
          <el-table
            class="my-table"
            border
            ref="issuedTable"
            :data="issuedLinkData"
            tooltip-effect="light"
            size="small"
            :height="scrollerHeight - 220"
            style="width: 100%; overflow-y: auto"
            @filter-change="accessFilterChange"
            @sort-change="sortChangeTable"
            highlight-current-row
            v-loading="loadingIssued"
          >
            <el-table-column
              prop="dataName"
              align="center"
              label="数据名"
              min-width="190px"
              show-overflow-tooltip
            >
            </el-table-column>
            <el-table-column
              prop="thirdpartyProvide"
              align="center"
              label="数据量(条)"
              min-width="150px"
              sortable="custom"
            >
            </el-table-column>
            <el-table-column
              prop="updateTime"
              align="center"
              label="统计时间"
              :formatter="dateFormat"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              prop="dataTime"
              align="center"
              label="分区时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              prop="dataTime"
              align="center"
              label="数据时间"
              min-width="140px"
            >
            </el-table-column>
            <el-table-column
              prop="dataDirection"
              align="center"
              label="分发去向"
            >
            </el-table-column>
            <template slot="empty">
              <el-empty
                :image-size="300"
                :image="require(`@/assets/image/nodata.png`)"
              ></el-empty>
            </template>
          </el-table>
          <el-pagination
            @size-change="issuedHandleSizeChange"
            @current-change="issuedHandleCurrentChange"
            style="text-align: right; margin: 10px 0"
            :current-page="issuedPagination.pageNo"
            :page-size="issuedPagination.limit"
            :page-sizes="issuedPagination.sizes"
            :total="issuedPagination.total"
            layout="total, sizes,prev, pager, next, jumper"
          >
          </el-pagination>
        </div>
      </div>
    </div>
    <!-- 服务器状况-->
    <el-dialog :title="title" :visible.sync="dialogFormVisible" width="80%">
      <joinupSystem ref="joinupSystem"></joinupSystem>
    </el-dialog>
  </div>
</template>

<script>
import {
  Loading as ElIconLoading,
  Search as ElIconSearch,
} from '@element-plus/icons'
import searchMenu from '@/views/page/components/searchMenu/index'
import joinupSystem from '../dataLink/joinupSys'
import {
  getAccessList,
  getStorageList,
  getTableOrganizationTree,
  getstandardizationList,
  updateAccess,
  updateStandard,
  getDataCount,
  refreshTreeData,
  getAccessDirection,
  getStorageDirection,
  getStandardDirection,
  getIssuedList,
  getDistributionList,
  getDistributionDirection,
} from '@/api/dataLink'
import { getReconciliationAlarmSetting } from '@/api/billingAlarm'
import { ElMessage as Message } from 'element-plus'
import { parseTime } from '@/utils/index'
import BaseUrl from '@/utils/baseUrl'

export default {
  data() {
    return {
      loadingAccess: false,
      loadingStorage: false,
      loadingStandardization: false,
      loadingDistribution: false,
      loadingIssued: false,
      settingTache: '',
      markDate: [],
      accessMarkDate: [],
      storageMarkDate: [],
      standardMarkDate: [],
      distributionMarkDate: [],
      issuedMarkDate: [],
      clientFilter: true,
      idArrList: [],
      treeTabData: [{ name: '组织' }, { name: '来源' }],
      // 数据链路图中数据总数
      dataAllMap: {
        // 数据接入入库数量
        accessStorageCount: 0,
        // 数据接入接入数量
        accessAccessCount: 0,
        // 数据处理数据量
        standardCount: 0,
      },
      // 接入表中的排序
      accessSortTableDict: {
        column: '',
        order: '',
      },
      storageSortTableDict: {
        column: '',
        order: '',
      },
      standardSortTableDict: {
        column: '',
        order: '',
      },
      distributionSortTableDict: {
        column: '',
        order: '',
      },
      issuedSortTableDict: {
        column: '',
        order: '',
      },
      accessFilterHeader: {
        // 状态 0全部 1异常 2正常
        abnormalHeader: '',
        // 环节 0全部 1.接入2.入库
        tacheHeader: '',
        //数据去向  20190923修改，直接返回具体的数据
        dataDirectionHeader: '',
        dataDirectionShowList: [],
      },
      storageFilterHeader: {
        // 状态 0全部 1异常 2正常
        abnormalHeader: '',
        // 环节 0全部 1.接入2.入库
        tacheHeader: '',
        //数据去向
        dataDirectionHeader: '',
        dataDirectionShowList: [],
      },
      standardFilterHeader: {
        // 状态 0全部 1异常 2正常
        abnormalHeader: '',
        // 环节 0全部 1.接入2.入库
        tacheHeader: '',
        //数据去向
        dataDirectionHeader: '',
        dataDirectionShowList: [],
      },
      distributionFilterHeader: {
        // 状态 0全部 1异常 2正常
        abnormalHeader: '',
        // 环节 0全部 1.接入2.入库
        tacheHeader: '',
        //数据去向
        dataDirectionHeader: '',
        dataDirectionShowList: [],
      },
      accessStatus: 1,
      standardizationStatus: 1,
      //数据处理链路的数据
      standardizationPagination: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 1,
      },
      standardizationLinkData: [],
      //有按钮事件，默认第一次获取的是接入的数据 dataAccess:数据接入 standardization :数据处理
      accessType: 'dataAccess',
      accessTypeMap: {
        dataAccess: '数据接入',
        dataStorage: '数据入库',
        standardization: '数据处理',
        dataDistribution: '数据分发',
        dataIssued: '数据下发',
      },
      dateUpdate: '',
      pagination: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      inputValSearch: '',
      organizationTreeId: 1,
      //左侧tree点击的一级分类名称和二级分类名称
      organizationTreeDict: {
        primaryDataSource: '',
        secondaryDataSource: '',
        primaryOrganization: '',
        firstOrganization: '',
        secondaryOrganization: '',
        factorOne: '',
        factorTwo: '',
        resourceId: '',
      },
      dialogFormVisible: false,
      title: '服务器状况',
      date1: '',
      threeDataDict: {
        组织: 1,
        来源: 2,
        资源: 3,
      },
      data: [],
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      linkData: [],
      storageLinkData: [],
      storagePagination: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 1,
      },
      distributionLinkData: [],
      distributionPagination: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 1,
      },
      issuedLinkData: [],
      issuedPagination: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 1,
      },
      isActiveJionUp: false,
      isActiveNormal: false,
      isActiveWarehousing: false,
      isActivePretreat: false,
      dataName: '',
      ElIconSearch,
    }
  },
  components: {
    'search-menu': searchMenu,
    joinupSystem: joinupSystem,
    ElIconLoading,
  },
  name: '',
  mounted() {
    // 初始化tab
    this.initTabShow()
  },
  watch: {
    dateUpdate: 'dateChanged',
  },
  methods: {
    // 日期格式调整为yyyy-MM-dd
    dateFormat(row, column) {
      var date = row[column.property]
      if (!date) {
        return ''
      }
      return date.substring(0, 10)
    },
    // tab切换
    accessTypeChange(accessType) {
      console.log('accessType', accessType)
      this.accessType = accessType
      if (this.accessType == 'dataAccess') {
        this.markDate = this.accessMarkDate
      } else if (this.accessType == 'standardization') {
        this.markDate = this.standardMarkDate
      } else if (this.accessType == 'dataStorage') {
        this.markDate = this.storageMarkDate
      } else if (this.accessType == 'dataDistribution') {
        this.markDate = this.distributionMarkDate
      } else {
        this.markDate = this.issuedMarkDate
      }
      this.getTreeData()
    },
    // 获取数据接入列表去向过滤项数据
    getDirectionList() {
      if (this.settingTache.indexOf('dataAccess') == -1) {
        return
      }
      return new Promise((resolve, reject) => {
        getAccessDirection()
          .then((response) => {
            resolve(response)
            let data = []
            response.data.forEach((m) => {
              let oneDataMap = {}
              oneDataMap['text'] = m
              oneDataMap['value'] = m
              data.push(oneDataMap)
            })
            this.accessFilterHeader.dataDirectionShowList = data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据入库列表去向过滤项数据
    getStorageDirectionList() {
      if (this.settingTache.indexOf('dataStorage') == -1) {
        return
      }
      return new Promise((resolve, reject) => {
        getStorageDirection()
          .then((response) => {
            resolve(response)
            let data = []
            response.data.forEach((m) => {
              let oneDataMap = {}
              oneDataMap['text'] = m
              oneDataMap['value'] = m
              data.push(oneDataMap)
            })
            this.storageFilterHeader.dataDirectionShowList = data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据处理列表去向过滤项数据
    getStandardDirectionList() {
      if (this.settingTache.indexOf('standardization') == -1) {
        return
      }
      return new Promise((resolve, reject) => {
        getStandardDirection()
          .then((response) => {
            resolve(response)
            let data = []
            response.data.forEach((m) => {
              let oneDataMap = {}
              oneDataMap['text'] = m
              oneDataMap['value'] = m
              data.push(oneDataMap)
            })
            this.standardFilterHeader.dataDirectionShowList = data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据分发去向过滤项获取
    getDistributionDirection() {
      if (this.settingTache.indexOf('dataDistribution') == -1) {
        return
      }
      return new Promise((resolve, reject) => {
        getDistributionDirection()
          .then((response) => {
            resolve(response)
            let data = []
            response.data.forEach((m) => {
              let oneDataMap = {}
              oneDataMap['text'] = m
              oneDataMap['value'] = m
              data.push(oneDataMap)
            })
            this.distributionFilterHeader.dataDirectionShowList = data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取最上面的数据总量(原数据链路图)
    getDataAll(startTime, endTime, dataName) {
      return new Promise((resolve, reject) => {
        getDataCount(startTime, endTime, dataName)
          .then((response) => {
            resolve(response)
            this.dataAllMap = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 数据时间选择
    dateChanged() {
      if (!this.dateUpdate) {
        this.sendMessage('数据时间不能为空', 'warning')
        return
      }
      this.sendMessage(
        '开始获取【' + this.dateUpdate + '】这天的所有数据',
        'info'
      )
      // 监听 dateUpdate 这个变量  时间发生改变后这个页面所有的都改变
      this.initAccessTable()
      this.initStorageTable()
      this.initStandardizationTable()
      this.clickTreeInit()
      this.getAccessList()
      this.getStorageList()
      this.getstandardizationList()
      this.getDistributionList()
      this.getIssuedList()
      // this.getDataAll(this.dateUpdate+" 00:00:00" , this.dateUpdate+" 23:59:59", this.dataName);
      this.getTreeData()
    },
    // 数据时间初始化为今天
    initDatePicker() {
      let timeToday = parseTime(new Date(), '{y}-{m}-{d}')
      this.dateUpdate = timeToday
    },
    // 数据处理表格中的更新按钮
    standardizationRefreshRow(rowData) {
      rowData.isUpdating = 1
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let resourceId = rowData.resourceId
      let tache = rowData.tache
      let dataName = rowData.dataName
      let direction = rowData.dataDirection
      let userId = rowData.userId
      return new Promise((resolve, reject) => {
        updateStandard(startTime, endTime, resourceId, tache, direction, userId)
          .then((response) => {
            resolve(response)
            if (this.accessType == 'dataStorage') {
              this.getStorageList(
                'true',
                dataName ? dataName : '',
                response.message
              )
            } else if (this.accessType == 'dataDistribution') {
              this.getDistributionList(
                'true',
                dataName ? dataName : '',
                response.message
              )
            } else {
              this.getstandardizationList(
                'true',
                dataName ? dataName : '',
                response.message
              )
            }
          })
          .catch((error) => {
            reject(error)
            if (this.accessType == 'dataStorage') {
              this.getStorageList(
                'false',
                dataName ? dataName : '',
                response.message
              )
            } else if (this.accessType == 'dataDistribution') {
              this.getDistributionList(
                'false',
                dataName ? dataName : '',
                response.message
              )
            } else {
              this.getstandardizationList(
                'false',
                dataName ? dataName : '',
                response.message
              )
            }
          })
      })
    },
    //  接入表格中的更新按钮
    accessRefreshRow(rowData) {
      rowData.isUpdating = 1
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let resourceId = rowData.resourceId
      let tache = rowData.tache
      let dataName = rowData.dataName
      let direction = rowData.dataDirection
      let isIssued = rowData.isIssued
      let userId = rowData.userId
      return new Promise((resolve, reject) => {
        updateAccess(
          startTime,
          endTime,
          resourceId,
          tache,
          direction,
          isIssued,
          userId
        )
          .then((response) => {
            resolve(response)
            if (this.accessType == 'dataStorage') {
              this.getStorageList(
                'true',
                dataName ? dataName : '',
                response.message
              )
            } else {
              this.getAccessList(
                'true',
                dataName ? dataName : '',
                response.message
              )
            }
          })
          .catch((error) => {
            reject(error)
            if (this.accessType == 'dataStorage') {
              this.getStorageList(
                'false',
                dataName ? dataName : '',
                response.message
              )
            } else {
              this.getAccessList(
                'false',
                dataName ? dataName : '',
                response.message
              )
            }
          })
      })
    },
    // 数据入库列表的更新操作
    storageRefreshRow(rowData) {
      if (rowData.isLocal == '1') {
        this.accessRefreshRow(rowData)
      } else {
        this.standardizationRefreshRow(rowData)
      }
    },
    //  数据环节的翻译 1: 接入  2：入库
    tacheFormatter(row, column) {
      if (row[column.property] === 1) {
        return '接入'
      } else if (row[column.property] === 2) {
        return '入库'
      } else {
        return row[column.property]
      }
    },
    // 接入数据去向的翻译 当环节是接入时:1.入库2.数据处理,当环节是入库时：1.odps,2ads
    accessDataDirectionFormatter(row, column) {
      if (row.tache === 1) {
        if (row[column.property] === 1) {
          return '入库'
        } else if (row[column.property] === 2) {
          return '数据处理'
        } else {
          return row[column.property]
        }
      } else if (row.tache === 2) {
        if (row[column.property] === 1) {
          return 'ODPS'
        } else if (row[column.property] === 2) {
          return 'ADS'
        } else {
          return row[column.property]
        }
      } else {
        return row[column.property]
      }
    },
    //  数据处理数据去向的翻译 当环节是接入时:1.入库,当环节是入库时：1.odps,2ads
    dataDirectionFormatter(row, column) {
      if (row.tache === 1) {
        if (row[column.property] === 1) {
          return '入库'
        } else {
          return row[column.property]
        }
      } else if (row.tache === 2) {
        if (row[column.property] === 1) {
          return 'ODPS'
        } else if (row[column.property] === 2) {
          return 'ADS'
        } else {
          return row[column.property]
        }
      } else {
        return row[column.property]
      }
    },
    // 数据处理列表分页事件
    standardizationHandleSizeChange(value) {
      this.standardizationPagination.limit = value
      this.getstandardizationList()
    },
    // 数据处理列表翻页事件
    standardizationHandleCurrentChange(value) {
      this.standardizationPagination.pageNo = value
      this.getstandardizationList()
    },
    // 数据处理列表数据获取
    getstandardizationList(refreshSuccess, refreshDataName, message) {
      if (this.settingTache.indexOf('standardization') == -1) {
        return
      }
      // this.accessType = 'standardization';
      let pageNum = this.standardizationPagination.pageNo
      let pageSize = this.standardizationPagination.limit
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let dataName = this.dataName
      let primaryDataSource = this.organizationTreeDict.primaryDataSource
      let secondaryDataSource = this.organizationTreeDict.secondaryDataSource
      let primaryOrganization = this.organizationTreeDict.primaryOrganization
      let firstOrganization = this.organizationTreeDict.firstOrganization
      let secondaryOrganization =
        this.organizationTreeDict.secondaryOrganization
      let factorOne = this.organizationTreeDict.factorOne
      let factorTwo = this.organizationTreeDict.factorTwo
      let abnormal = this.standardFilterHeader.abnormalHeader
      let tache = this.standardFilterHeader.tacheHeader
      let direction = this.standardFilterHeader.dataDirectionHeader
      let sortName = this.standardSortTableDict.column
      let sortOrder = this.standardSortTableDict.order
      let resourceId = this.organizationTreeDict.resourceId
      this.loadingStandardization = true
      return new Promise((resolve, reject) => {
        getstandardizationList(
          pageNum,
          pageSize,
          startTime,
          endTime,
          primaryDataSource,
          secondaryDataSource,
          primaryOrganization,
          firstOrganization,
          secondaryOrganization,
          factorOne,
          factorTwo,
          resourceId,
          abnormal,
          tache,
          direction,
          sortName,
          sortOrder,
          dataName
        )
          .then((response) => {
            this.loadingStandardization = false
            resolve(response)
            this.standardizationLinkData = response.data.rows
            this.standardizationPagination.total = response.data.total
            this.standardMarkDate = response.data.dataTimeList

            // 是更新操作后的列表刷新
            if (refreshSuccess) {
              let pageName = this.accessTypeMap[this.accessType]
              if (refreshSuccess == 'true') {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】已更新',
                  'info'
                )
              } else {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】更新报错' +
                    message,
                  'error'
                )
              }
            }
          })
          .catch((error) => {
            reject(error)
            this.initStandardizationTable()
            this.loadingStandardization = false
          })
      })
    },
    // 数据接入列表分页事件
    handleSizeChange(value) {
      this.pagination.limit = value
      this.getAccessList()
    },
    // 数据接入列表翻页事件
    handleCurrentChange(value) {
      this.pagination.pageNo = value
      this.getAccessList()
    },
    // 分级分类树节点点击
    treeNodeClick(nodeClickData, flage) {
      // 点击的tree节点名称为
      let label = nodeClickData.label
      let level = nodeClickData.level
      let parent = nodeClickData.parent
      let grandPar = nodeClickData.grandPar
      let isLeaf = nodeClickData.isLeaf
      let message = ''
      if (level == 3) {
        // 三级
        this.clickTreeInit()
        if (this.organizationTreeId === 1) {
          this.organizationTreeDict.primaryOrganization = grandPar
          this.organizationTreeDict.firstOrganization = parent
          this.organizationTreeDict.secondaryOrganization = label.split('(')[0]
        } else if (this.organizationTreeId === 2) {
        } else {
          this.sendMessage('点击节点是第几层报错', 'error')
        }
        message =
          '开始获取三级数据名为【' + label.split('(')[0] + '】的相关数据'
      } else if (level == 2) {
        // 二级
        this.clickTreeInit()
        if (this.organizationTreeId === 1) {
          this.organizationTreeDict.primaryOrganization = parent
          if (isLeaf) {
            this.organizationTreeDict.secondaryOrganization =
              label.split('(')[0]
          } else {
            this.organizationTreeDict.firstOrganization = label.split('(')[0]
          }
        } else if (this.organizationTreeId === 2) {
          this.organizationTreeDict.primaryDataSource = parent
          this.organizationTreeDict.secondaryDataSource = label.split('(')[0]
        } else if (this.organizationTreeId === 3) {
          this.organizationTreeDict.factorOne = parent
          this.organizationTreeDict.factorTwo = label.split('(')[0]
        } else {
          this.sendMessage('点击节点是第几层报错', 'error')
        }
        //通过获取到的节点名称刷新接入链路图对应的表
        message =
          '开始获取二级数据名为【' + label.split('(')[0] + '】的相关数据'
      } else if (level == 1) {
        // 一级
        this.clickTreeInit()
        if (this.organizationTreeId === 1) {
          this.organizationTreeDict.primaryOrganization = label.split('(')[0]
        } else if (this.organizationTreeId === 2) {
          this.organizationTreeDict.primaryDataSource = label.split('(')[0]
        } else if (this.organizationTreeId === 3) {
          this.organizationTreeDict.factorOne = label.split('(')[0]
        } else {
          this.sendMessage('点击节点是第几层报错', 'error')
        }
        message =
          '开始获取一级数据名为【' + label.split('(')[0] + '】的相关数据'
      }
      //通过获取到的节点名称刷新接入链路图对应的表
      if (flage === 1) {
        if (message) {
          this.sendMessage(message, 'info')
        }
        this.pagination.pageNo = 1
        this.pagination.limit = 20
        this.getAccessList()
        this.getStorageList()
        this.getstandardizationList()
        this.getDistributionList()
        this.getIssuedList()
      }
    },
    // 将选择的值初始化成空
    clickTreeInit() {
      this.organizationTreeDict.primaryDataSource = ''
      this.organizationTreeDict.secondaryDataSource = ''
      this.organizationTreeDict.primaryOrganization = ''
      this.organizationTreeDict.firstOrganization = ''
      this.organizationTreeDict.secondaryOrganization = ''
      this.organizationTreeDict.factorOne = ''
      this.organizationTreeDict.factorTwo = ''
      this.organizationTreeDict.resourceId = ''
    },
    // 左侧树的刷新按钮
    treeRefreshTree() {
      this.sendMessage('开始刷新分级分类信息', 'info')
      this.inputValSearch = ''
      this.clickTreeInit()
      this.getTreeData(true)
      this.getAccessList()
      this.getStorageList()
      this.getstandardizationList()
      this.getDistributionList()
      this.getIssuedList()
    },
    // 自组件点击搜索之后，父组件获取对应的值
    getInputValSearch(inputValSearch) {
      this.inputValSearch = inputValSearch
    },
    // 获取子组件中点击的三个标签名称
    organizationTreeType(organizationTreeType) {
      this.organizationTreeId = this.threeDataDict[organizationTreeType]
      this.clickTreeInit()
      this.getTreeData()
      this.getAccessList()
      this.getStorageList()
      this.getstandardizationList()
      this.getDistributionList()
      this.getIssuedList()
    },
    // 获取左侧分级分类tree的相关数据
    getTreeData(isRefresh) {
      let type = this.organizationTreeId
      let nodeName = this.inputValSearch
      let accessType = this.accessType
      if (!accessType) {
        return
      }
      let abnormal =
        this.accessType === 'dataAccess'
          ? this.accessFilterHeader.abnormalHeader
          : this.accessType === 'dataStorage'
          ? this.storageFilterHeader.abnormalHeader
          : this.accessType === 'standardization'
          ? this.standardFilterHeader.abnormalHeader
          : this.distributionFilterHeader.abnormalHeader
      let tache =
        this.accessType === 'dataAccess'
          ? this.accessFilterHeader.tacheHeader
          : this.accessType === 'dataStorage'
          ? this.storageFilterHeader.tacheHeader
          : this.accessType === 'standardization'
          ? this.standardFilterHeader.tacheHeader
          : this.distributionFilterHeader.tacheHeader
      let direction =
        this.accessType === 'dataAccess'
          ? this.accessFilterHeader.dataDirectionHeader
          : this.accessType === 'dataStorage'
          ? this.storageFilterHeader.dataDirectionHeader
          : this.accessType === 'standardization'
          ? this.standardFilterHeader.dataDirectionHeader
          : this.distributionFilterHeader.dataDirectionHeader
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let dataName = this.dataName
      return new Promise((resolve, reject) => {
        getTableOrganizationTree(
          type,
          isRefresh ? '' : tache,
          startTime,
          endTime,
          nodeName,
          accessType,
          isRefresh ? '' : abnormal,
          isRefresh ? '' : direction,
          dataName
        )
          .then((response) => {
            // 将获取到的tree数据赋值
            this.data = response.data
          })
          .catch((error) => {
            reject(error)
            this.data = []
          })
      })
    },
    // 数据接入列表数据获取
    getAccessList(refreshSuccess, refreshDataName, message) {
      if (this.settingTache.indexOf('dataAccess') == -1) {
        return
      }
      let pageNum = this.pagination.pageNo
      let pageSize = this.pagination.limit
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let dataName = this.dataName
      let primaryDataSource = this.organizationTreeDict.primaryDataSource
      let secondaryDataSource = this.organizationTreeDict.secondaryDataSource
      let primaryOrganization = this.organizationTreeDict.primaryOrganization
      let firstOrganization = this.organizationTreeDict.firstOrganization
      let secondaryOrganization =
        this.organizationTreeDict.secondaryOrganization
      let factorOne = this.organizationTreeDict.factorOne
      let factorTwo = this.organizationTreeDict.factorTwo
      let abnormal = this.accessFilterHeader.abnormalHeader
      let tache = this.accessFilterHeader.tacheHeader
      let direction = this.accessFilterHeader.dataDirectionHeader
      let sortName = this.accessSortTableDict.column
      let sortOrder = this.accessSortTableDict.order
      let resourceId = this.organizationTreeDict.resourceId
      this.loadingAccess = true
      return new Promise((resolve, reject) => {
        getAccessList(
          pageNum,
          pageSize,
          startTime,
          endTime,
          primaryDataSource,
          secondaryDataSource,
          primaryOrganization,
          firstOrganization,
          secondaryOrganization,
          factorOne,
          factorTwo,
          abnormal,
          tache,
          direction,
          sortName,
          sortOrder,
          resourceId,
          dataName
        )
          .then((response) => {
            this.loadingAccess = false
            resolve(response)
            this.linkData = response.data.rows
            this.pagination.total = response.data.total
            this.accessMarkDate = response.data.dataTimeList
            if (this.accessType == 'dataAccess') {
              this.markDate = this.accessMarkDate
            }

            // 是更新操作后的列表刷新
            if (refreshSuccess) {
              let pageName = this.accessTypeMap[this.accessType]
              if (refreshSuccess == 'true') {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】已更新',
                  'info'
                )
              } else {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】更新报错' +
                    message,
                  'error'
                )
              }
            }
          })
          .catch((error) => {
            reject(error)
            this.initAccessTable()
            this.loadingAccess = false
          })
      })
    },
    // 数据入库列表数据获取
    getStorageList(refreshSuccess, refreshDataName, message) {
      if (this.settingTache.indexOf('dataStorage') == -1) {
        return
      }
      let pageNum = this.storagePagination.pageNo
      let pageSize = this.storagePagination.limit
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let dataName = this.dataName
      let primaryDataSource = this.organizationTreeDict.primaryDataSource
      let secondaryDataSource = this.organizationTreeDict.secondaryDataSource
      let primaryOrganization = this.organizationTreeDict.primaryOrganization
      let firstOrganization = this.organizationTreeDict.firstOrganization
      let secondaryOrganization =
        this.organizationTreeDict.secondaryOrganization
      let factorOne = this.organizationTreeDict.factorOne
      let factorTwo = this.organizationTreeDict.factorTwo
      let abnormal = this.storageFilterHeader.abnormalHeader
      let tache = this.storageFilterHeader.tacheHeader
      let direction = this.storageFilterHeader.dataDirectionHeader
      let sortName = this.storageSortTableDict.column
      let sortOrder = this.storageSortTableDict.order
      let resourceId = this.organizationTreeDict.resourceId
      this.loadingStorage = true
      return new Promise((resolve, reject) => {
        getStorageList(
          pageNum,
          pageSize,
          startTime,
          endTime,
          primaryDataSource,
          secondaryDataSource,
          primaryOrganization,
          firstOrganization,
          secondaryOrganization,
          factorOne,
          factorTwo,
          abnormal,
          tache,
          direction,
          sortName,
          sortOrder,
          resourceId,
          dataName
        )
          .then((response) => {
            this.loadingStorage = false
            resolve(response)
            this.storageLinkData = response.data.rows
            this.storagePagination.total = response.data.total
            this.storageMarkDate = response.data.dataTimeList

            // 是更新操作后的列表刷新
            if (refreshSuccess) {
              let pageName = this.accessTypeMap[this.accessType]
              if (refreshSuccess == 'true') {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】已更新',
                  'info'
                )
              } else {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】更新报错' +
                    message,
                  'error'
                )
              }
            }
          })
          .catch((error) => {
            reject(error)
            this.initStorageTable()
            this.loadingStorage = false
          })
      })
    },
    // 数据分发列表数据获取
    getDistributionList(refreshSuccess, refreshDataName, message) {
      if (this.settingTache.indexOf('dataDistribution') == -1) {
        return
      }
      let pageNum = this.distributionPagination.pageNo
      let pageSize = this.distributionPagination.limit
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let dataName = this.dataName
      let primaryDataSource = this.organizationTreeDict.primaryDataSource
      let secondaryDataSource = this.organizationTreeDict.secondaryDataSource
      let primaryOrganization = this.organizationTreeDict.primaryOrganization
      let firstOrganization = this.organizationTreeDict.firstOrganization
      let secondaryOrganization =
        this.organizationTreeDict.secondaryOrganization
      let factorOne = this.organizationTreeDict.factorOne
      let factorTwo = this.organizationTreeDict.factorTwo
      let abnormal = this.distributionFilterHeader.abnormalHeader
      let tache = this.distributionFilterHeader.tacheHeader
      let direction = this.distributionFilterHeader.dataDirectionHeader
      let sortName = this.distributionSortTableDict.column
      let sortOrder = this.distributionSortTableDict.order
      let resourceId = this.organizationTreeDict.resourceId
      this.loadingDistribution = true
      return new Promise((resolve, reject) => {
        getDistributionList(
          pageNum,
          pageSize,
          startTime,
          endTime,
          primaryDataSource,
          secondaryDataSource,
          primaryOrganization,
          firstOrganization,
          secondaryOrganization,
          factorOne,
          factorTwo,
          resourceId,
          abnormal,
          tache,
          direction,
          sortName,
          sortOrder,
          dataName
        )
          .then((response) => {
            this.loadingDistribution = false
            resolve(response)
            this.distributionLinkData = response.data.rows
            this.distributionPagination.total = response.data.total
            this.distributionMarkDate = response.data.dataTimeList

            // 是更新操作后的列表刷新
            if (refreshSuccess) {
              let pageName = this.accessTypeMap[this.accessType]
              if (refreshSuccess == 'true') {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】已更新',
                  'info'
                )
              } else {
                this.sendMessage(
                  '对账汇总' +
                    pageName +
                    '列表页中数据【' +
                    refreshDataName +
                    '】更新报错' +
                    message,
                  'error'
                )
              }
            }
          })
          .catch((error) => {
            reject(error)
            this.initDistributionTable()
            this.loadingDistribution = false
          })
      })
    },
    // 数据下发列表数据获取
    getIssuedList() {
      if (this.settingTache.indexOf('dataIssued') == -1) {
        return
      }
      let pageNum = this.issuedPagination.pageNo
      let pageSize = this.issuedPagination.limit
      let startTime = this.dateUpdate + ' 00:00:00'
      let endTime = this.dateUpdate + ' 23:59:59'
      let dataName = this.dataName
      let primaryDataSource = this.organizationTreeDict.primaryDataSource
      let secondaryDataSource = this.organizationTreeDict.secondaryDataSource
      let primaryOrganization = this.organizationTreeDict.primaryOrganization
      let firstOrganization = this.organizationTreeDict.firstOrganization
      let secondaryOrganization =
        this.organizationTreeDict.secondaryOrganization
      let factorOne = this.organizationTreeDict.factorOne
      let factorTwo = this.organizationTreeDict.factorTwo
      let sortName = this.issuedSortTableDict.column
      let sortOrder = this.issuedSortTableDict.order
      let resourceId = this.organizationTreeDict.resourceId
      this.loadingIssued = true
      return new Promise((resolve, reject) => {
        getIssuedList(
          pageNum,
          pageSize,
          startTime,
          endTime,
          primaryDataSource,
          secondaryDataSource,
          primaryOrganization,
          firstOrganization,
          secondaryOrganization,
          factorOne,
          factorTwo,
          sortName,
          sortOrder,
          resourceId,
          dataName
        )
          .then((response) => {
            this.loadingIssued = false
            resolve(response)
            this.issuedLinkData = response.data.rows
            this.issuedPagination.total = response.data.total
            this.issuedMarkDate = response.data.dataTimeList
            if (this.accessType == 'dataIssued') {
              this.markDate = this.issuedMarkDate
            }
          })
          .catch((error) => {
            reject(error)
            this.initIssuedTable()
            this.loadingIssued = false
          })
      })
    },
    // 数据入库列表分页事件
    storageHandleSizeChange(value) {
      this.storagePagination.limit = value
      this.getStorageList()
    },
    // 数据入库列表翻页事件
    storageHandleCurrentChange(value) {
      this.storagePagination.pageNo = value
      this.getStorageList()
    },
    // 数据分发列表分页事件
    distributionHandleSizeChange(value) {
      this.distributionPagination.limit = value
      this.getDistributionList()
    },
    // 数据分发列表翻页事件
    distributionHandleCurrentChange(value) {
      this.distributionPagination.pageNo = value
      this.getDistributionList()
    },
    // 数据下发列表分页事件
    issuedHandleSizeChange(value) {
      this.issuedPagination.limit = value
      this.getIssuedList()
    },
    // 数据下发列表翻页事件
    issuedHandleCurrentChange(value) {
      this.issuedPagination.pageNo = value
      this.getIssuedList()
    },
    // 初始化tab
    initTabShow() {
      return new Promise((resolve, reject) => {
        getReconciliationAlarmSetting('dataReconciliation')
          .then((response) => {
            resolve(response)
            if (null != response.data) {
              let result = response.data
              this.settingTache = result.settingTache ? result.settingTache : ''
            }
            // 监听时间，在时间改变的时候会重新查询列表
            if (this.settingTache.indexOf('dataAccess') != -1) {
              this.accessType = 'dataAccess'
            } else if (this.settingTache.indexOf('standardization') != -1) {
              this.accessType = 'standardization'
            } else if (this.settingTache.indexOf('dataStorage') != -1) {
              this.accessType = 'dataStorage'
            } else if (this.settingTache.indexOf('dataDistribution') != -1) {
              this.accessType = 'dataDistribution'
            } else if (this.settingTache.indexOf('dataDistribution') != -1) {
              this.accessType = 'dataIssued'
            } else {
              this.accessType = ''
            }
            this.initDatePicker()
            // 获取列表数据去向
            this.getDirectionList()
            this.getStorageDirectionList()
            this.getStandardDirectionList()
            this.getDistributionDirection()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    jionUp() {
      let _this = this
      _this.isActiveJionUp = true
      _this.isActiveNormal = false
      _this.isActiveWarehousing = false
      _this.isActivePretreat = false
    },
    normalizing() {
      let _this = this
      _this.isActiveJionUp = false
      _this.isActiveNormal = true
      _this.isActiveWarehousing = false
      _this.isActivePretreat = false
    },
    warehousing() {
      let _this = this
      _this.isActiveJionUp = false
      _this.isActiveNormal = false
      _this.isActiveWarehousing = true
      _this.isActivePretreat = false
    },
    pretreatment() {
      let _this = this
      _this.isActiveJionUp = false
      _this.isActiveNormal = false
      _this.isActiveWarehousing = false
      _this.isActivePretreat = true
    },
    handleNodeClick(data) {
      console.log(data)
    },
    // 查看异常数据
    viewError(rowData) {
      this.$router.push({
        name: 'errorDataList',
        query: {
          dataName: rowData.dataName,
          tableNameEn: rowData.tableNameEn,
          resourceId: rowData.resourceId,
        },
      })
    },
    // 服务器状况点击事件
    accessFullMessageClick(row) {
      let _this = this
      _this.dialogFormVisible = true
      _this.title = '服务器状况'
      let parameterDict = {
        startTime: this.dateUpdate + ' 00:00:00',
        endTime: this.dateUpdate + ' 23:59:59',
        resourceId: row.resourceId,
        dataName: row.dataName,
        billTache: row.tache,
        direction: row.dataDirection,
        isLocal: row.isLocal ? row.isLocal : '0',
      }
      setTimeout(() => {
        _this.$refs.joinupSystem.getJoinUpSys(parameterDict)
      }, 0)
    },
    storageFullMessageClick(row) {
      if (row.isLocal == '1') {
        this.accessFullMessageClick(row)
      } else {
        this.standardizationFullMessageClick(row)
      }
    },
    standardizationFullMessageClick(row) {
      this.dialogFormVisible = true
      this.title = '服务器状况'
      let parameterDict = {
        startTime: this.dateUpdate + ' 00:00:00',
        endTime: this.dateUpdate + ' 23:59:59',
        resourceId: row.resourceId,
        dataName: row.dataName,
        billTache: row.tache,
      }
      setTimeout(() => {
        this.$refs.joinupSystem.getStandardizationJoinUpSys(parameterDict)
      }, 0)
    },
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else if (type === 'warning') {
        return Message({
          message: messageText,
          type: 'warning',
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
    initAccessTable() {
      this.linkData = []
      this.pagination.total = 0
      this.pagination.pageNo = 1
      this.pagination.limit = 20
      this.accessStatus = 1
    },
    initStorageTable() {
      this.storageLinkData = []
      this.storagePagination.total = 0
      this.storagePagination.pageNo = 1
      this.storagePagination.limit = 20
    },
    initStandardizationTable() {
      this.standardizationLinkData = []
      this.standardizationPagination.total = 0
      this.standardizationPagination.pageNo = 1
      this.standardizationPagination.limit = 20
    },
    initDistributionTable() {
      this.distributionLinkData = []
      this.distributionPagination.total = 0
      this.distributionPagination.pageNo = 1
      this.distributionPagination.limit = 20
    },
    initIssuedTable() {
      this.issuedLinkData = []
      this.issuedPagination.total = 0
      this.issuedPagination.pageNo = 1
      this.issuedPagination.limit = 20
    },
    // 数据对账点击按钮的事件
    dateReconcileationClick(row) {
      // 存储相关参数
      let tache = row.tache
      let billTache = 0,
        billType = 1
      if (this.accessType === 'dataAccess') {
        billTache = 1
        billType = 2
      } else if (this.accessType === 'standardization') {
        billTache = 2
      } else {
        billTache = 3
        billType = row.isLocal == '1' ? 2 : 1
      }
      this.$router.push({
        name: 'dataBilling',
        query: {
          billTache: billTache,
          dateUpdate: this.dateUpdate,
          billType: billType,
          resourceId: row.resourceId,
          accessSystem: '',
          billState: 4,
        },
      })
    },
    // 表头中状态有一个选择框 全部/异常
    standardizationStatusHeader(h) {
      let filters = [
        { text: '全部', value: 0 },
        { text: '异常', value: 1 },
      ]
      return h(
        'div',
        {
          style: {},
        },
        [
          h(
            'span',
            {
              style: {
                position: 'relative',
                left: '-30px',
              },
              class: '',
            },
            '状态'
          ),
          h(
            'el-select',
            {
              class: '',
              style: {
                width: '100px',
                'padding-left': '0px',
                'padding-right': '0px',
                left: '-20px',
                height: '30px',
                display: 'block',
              },
              on: {
                input: (value) => {
                  this.standardizationStatus = value
                  console.log(this.standardizationStatus)
                  this.getstandardizationList()
                },
              },
              props: {
                value: this.accessStatus,
              },
            },
            [
              filters.map((item) => {
                return h('el-option', {
                  props: {
                    value: item.value,
                    label: item.text,
                  },
                })
              }),
            ]
          ),
        ]
      )
    },
    filterStatus(value, row) {
      return true
    },
    // 监听表格的排序方法
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      // ascending descending null
      let order = data.order
      if (this.accessType === 'dataAccess') {
        this.accessSortTableDict.column = column
        if (order === 'ascending') {
          this.accessSortTableDict.order = 'asc'
        } else if (order === 'descending') {
          this.accessSortTableDict.order = 'desc'
        } else {
          this.accessSortTableDict.column = ''
          this.accessSortTableDict.order = ''
        }
        // 重新获取数据接入表格中的数据
        this.getAccessList()
      } else if (this.accessType === 'dataStorage') {
        this.storageSortTableDict.column = column
        if (order === 'ascending') {
          this.storageSortTableDict.order = 'asc'
        } else if (order === 'descending') {
          this.storageSortTableDict.order = 'desc'
        } else {
          this.storageSortTableDict.column = ''
          this.storageSortTableDict.order = ''
        }
        // 重新获取数据入库表格中的数据
        this.getStorageList()
      } else if (this.accessType === 'standardization') {
        this.standardSortTableDict.column = column
        if (order === 'ascending') {
          this.standardSortTableDict.order = 'asc'
        } else if (order === 'descending') {
          this.standardSortTableDict.order = 'desc'
        } else {
          this.standardSortTableDict.column = ''
          this.standardSortTableDict.order = ''
        }
        // 重新获取数据处理表格中的数据
        this.getstandardizationList()
      } else if (this.accessType === 'dataDistribution') {
        this.distributionSortTableDict.column = column
        if (order === 'ascending') {
          this.distributionSortTableDict.order = 'asc'
        } else if (order === 'descending') {
          this.distributionSortTableDict.order = 'desc'
        } else {
          this.distributionSortTableDict.column = ''
          this.distributionSortTableDict.order = ''
        }
        // 重新获取数据分发表格中的数据
        this.getDistributionList()
      } else {
        this.issuedSortTableDict.column = column
        if (order === 'ascending') {
          this.issuedSortTableDict.order = 'asc'
        } else if (order === 'descending') {
          this.issuedSortTableDict.order = 'desc'
        } else {
          this.issuedSortTableDict.column = ''
          this.issuedSortTableDict.order = ''
        }
        // 重新获取数据下发表格中的数据
        this.getIssuedList()
      }
    },
    // 表格的选择框条件改变后的触发事件
    accessFilterChange(filters) {
      //  字段的 column-index
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = filters[i][0]
      }
      if (val === undefined) {
        val = ''
      }
      if (this.accessType === 'dataAccess') {
        // 环节(全部、接入、入库)
        if (row === 'tacheHeader') {
          //这个选择之后 修改 去向 的filter值 并修改全局变量
          this.accessFilterHeader.tacheHeader = val
        } else if (row === 'abnormalHeader') {
          // 状态
          this.accessFilterHeader.abnormalHeader = val
        } else if (row === 'dataDirectionHeader') {
          // 数据去向 当环节是接入时:1.入库2.数据处理,当环节是入库时：3.odps,4.ads
          this.accessFilterHeader.dataDirectionHeader = val
        } else {
          this.sendMessage(
            '表头筛选的column-key【' + row + '】没有编写对应的处理方法'
          )
        }
        this.clickTreeInit()
        this.getAccessList()
        this.getTreeData()
      } else if (this.accessType === 'dataStorage') {
        // 环节(全部、接入、入库)
        if (row === 'tacheHeader') {
          //这个选择之后 修改 去向 的filter值 并修改全局变量
          this.storageFilterHeader.tacheHeader = val
        } else if (row === 'abnormalHeader') {
          // 状态
          this.storageFilterHeader.abnormalHeader = val
        } else if (row === 'dataDirectionHeader') {
          // 数据去向
          this.storageFilterHeader.dataDirectionHeader = val
        } else {
          this.sendMessage(
            '表头筛选的column-key【' + row + '】没有编写对应的处理方法'
          )
        }
        this.clickTreeInit()
        this.getStorageList()
        this.getTreeData()
      } else if (this.accessType === 'standardization') {
        if (row === 'tacheHeader') {
          //这个选择之后 修改 去向 的filter值 并修改全局变量
          this.standardFilterHeader.tacheHeader = val
        } else if (row === 'abnormalHeader') {
          // 状态
          this.standardFilterHeader.abnormalHeader = val
        } else if (row === 'dataDirectionHeader') {
          // 数据去向s
          this.standardFilterHeader.dataDirectionHeader = val
        } else {
          this.sendMessage(
            '表头筛选的column-key【' + row + '】没有编写对应的处理方法'
          )
        }
        this.clickTreeInit()
        this.getstandardizationList()
        this.getTreeData()
      } else if (this.accessType === 'dataDistribution') {
        if (row === 'tacheHeader') {
          //这个选择之后 修改 去向 的filter值 并修改全局变量
          this.distributionFilterHeader.tacheHeader = val
        } else if (row === 'abnormalHeader') {
          // 状态
          this.distributionFilterHeader.abnormalHeader = val
        } else if (row === 'dataDirectionHeader') {
          // 数据去向
          this.distributionFilterHeader.dataDirectionHeader = val
        } else {
          this.sendMessage(
            '表头筛选的column-key【' + row + '】没有编写对应的处理方法'
          )
        }
        this.clickTreeInit()
        this.getDistributionList()
        this.getTreeData()
      } else {
        this.sendMessage('页面中的接入方式是' + this.accessType + '不符合要求')
      }
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
    pickerOptions: function () {
      let _this = this
      return {
        cellClassName: (time) => {
          if (_this.markDate.indexOf(parseTime(time, '{y}-{m}-{d}')) != -1) {
            return 'marked'
          }
        },
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.table-select-column {
  width: 110px;
  padding-left: 0px;
  padding-right: 0px;
  left: -20px;
  height: 30px;
  display: block;
}
.updateTimeClass {
  width: 150px !important;
  position: relative;
  float: right;
}
.cont-wrap {
  height: 100%;
  display: flex;
  .data-link-box {
    width: calc(100% - 230px);
    height: 100%;
    padding: 15px;
    .link-diagram {
      height: 277px;
      border: 1px solid #d8d8d8;
      background: #fff;
      p {
        font-size: 20px;
        color: #333;
        text-align: center;
        margin: 15px 0 0;
      }
      .diagram-detail {
        position: relative;
        width: 860px;
        height: 240px;
        margin: -30px auto 0;
        span {
          position: absolute;
          i {
            padding: 3px 4px;
            background: #fe4d4d;
            font-size: 12px;
            color: #fff;
            border-radius: 15px;
            position: relative;
          }
          &.external-data {
            width: 80px;
            height: 80px;
            top: 85px;
            left: 0;
            background: url(~@/assets/image/link/wbsjl.png) no-repeat;
            &.active {
              background: url(~@/assets/image/link/wbsjl-a.png) no-repeat;
            }
          }
          &.jion-up {
            width: 80px;
            height: 80px;
            top: 85px;
            left: 140px;
            background: url(~@/assets/image/link/jieru.png) no-repeat;
            cursor: pointer;
            i {
              top: -20px;
              left: 55px;
            }
            &:before {
              content: url(~@/assets/image/link/rightarrow.png);
              position: relative;
              left: -65px;
              top: 26px;
            }
            &:after {
              content: url(~@/assets/image/link/rightarrow.png);
              position: relative;
              left: 70px;
              top: -10px;
            }
            &.active {
              background: url(~@/assets/image/link/jieru-a.png) no-repeat;
              &:before {
                content: url(~@/assets/image/link/rightarrow-a.png);
              }
              &:after {
                content: url(~@/assets/image/link/rightarrow-a.png);
              }
            }
          }
          &.jionup-file {
            width: 80px;
            height: 80px;
            top: 85px;
            left: 275px;
            background: url(~@/assets/image/link/wenjia.png) no-repeat;
            &.active {
              background: url(~@/assets/image/link/wenjia-a.png) no-repeat;
            }
          }
          &.net-border {
            width: 56px;
            height: 118px;
            top: 65px;
            left: 395px;
            background: url(~@/assets/image/link/wlbj.png) no-repeat;
            &:before {
              content: url(~@/assets/image/link/rightarrow1.png);
              position: relative;
              left: -45px;
              top: 47px;
            }
            &:after {
              content: url(~@/assets/image/link/rightarrow1.png);
              position: relative;
              left: 45px;
              top: 29px;
            }
          }
          &.norm-file {
            width: 80px;
            height: 80px;
            top: 85px;
            left: 490px;
            background: url(~@/assets/image/link/wenjia.png) no-repeat;
            &.active {
              background: url(~@/assets/image/link/wenjia-a.png) no-repeat;
            }
          }
          &.normalizing {
            width: 80px;
            height: 80px;
            top: 85px;
            left: 645px;
            background: url(~@/assets/image/link/bzh.png) no-repeat;
            cursor: pointer;
            i {
              top: -17px;
              left: 50px;
            }
            &:before {
              content: url(~@/assets/image/link/rightarrow.png);
              position: relative;
              left: -70px;
              top: 26px;
            }
            &:after {
              content: url(~@/assets/image/link/rightarrow1.png);
              position: relative;
              left: 60px;
              top: 9px;
            }
            &.active {
              background: url(~@/assets/image/link/bzh-a.png) no-repeat;
              &:before {
                content: url(~@/assets/image/link/rightarrow-a.png);
              }
              &:after {
                content: url(~@/assets/image/link/rightarrow1-a.png);
              }
            }
          }
          &.data-center {
            width: 80px;
            height: 80px;
            top: 85px;
            right: 0;
            background: url(~@/assets/image/link/sjzx.png) no-repeat;
            &.active {
              background: url(~@/assets/image/link/sjzx-a.png) no-repeat;
            }
          }
          &.warehousing {
            width: 80px;
            height: 80px;
            top: 0px;
            left: 645px;
            background: url(~@/assets/image/link/ruku.png) no-repeat;
            cursor: pointer;
            i {
              top: -45px;
              left: 55px;
            }
            &:before {
              content: url(~@/assets/image/link/turnarrow.png);
              position: relative;
              left: -120px;
              top: 26px;
            }
            &:after {
              content: url(~@/assets/image/link/turnarrow1.png);
              position: relative;
              left: 75px;
              top: -36px;
            }
            &.active {
              background: url(~@/assets/image/link/ruku-a.png) no-repeat;
              &:before {
                content: url(~@/assets/image/link/turnarrow-a.png);
              }
              &:after {
                content: url(~@/assets/image/link/turnarrow1-a.png);
              }
            }
          }
          &.external-data1 {
            width: 80px;
            height: 80px;
            top: 180px;
            left: 645px;
            background: url(~@/assets/image/link/wbsjl.png) no-repeat;
            cursor: pointer;
            i {
              top: -25px;
              left: 55px;
            }

            &:after {
              content: url(~@/assets/image/link/toparrow.png);
              position: relative;
              left: 37px;
              top: -20px;
            }
            &.active {
              background: url(~@/assets/image/link/wbsjl-a.png) no-repeat;

              &:after {
                content: url(~@/assets/image/link/toparrow-a.png);
              }
            }
          }
        }
      }
    }
    .handle-btns {
      padding: 10px 0 5px 0;
    }
    .cont-table {
      height: 100%;
      padding: 0px 10px 1px 10px;
      background-color: #ffffff;
      box-shadow: 0px 0px 2px 0px rgba(0, 0, 0, 0.2);
      .modelTitle {
        float: left;
      }
      .date-range {
        float: right;
      }
      .check-bill {
        display: inline-block;
        width: 18px;
        height: 18px;
        background: url(~@/assets/image/sjdz.png) no-repeat center;
        cursor: pointer;
      }
      .refresh-bill {
        display: inline-block;
        width: 18px;
        height: 18px;
        background: url(~@/assets/image/sx.png) no-repeat center;
        cursor: pointer;
      }
      .join-up {
        display: inline-block;
        width: 18px;
        height: 18px;
        background: url(~@/assets/image/jrxtzk.png) no-repeat center;
        cursor: pointer;
      }
    }
  }
}
</style>

<style lang="scss">
.cont-wrap .el-dialog {
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}
.data-link-box {
  .searchInput {
    width: 200px;
    float: left;
    margin-right: 10px;
  }
}
.marked {
  background: url(~@/assets/image/tableOrganizationIndex/多边形3拷贝5.png)
    no-repeat right top;
  background-size: 30%;
}
</style>
