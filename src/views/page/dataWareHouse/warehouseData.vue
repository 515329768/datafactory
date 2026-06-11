<template>
  <div class="warehouse-data">
    <div class="search-div">
      <div class="input-div">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="数据搜索(表名、中文名)"
          @search="querySearch"
          :disabled="disabledQuery"
        ></simple-search>
      </div>
      <div class="operate-div">
        <el-button
          v-if="isLocal == 2 && !isDataExchange"
          size="small"
          plain
          @click="batcnRegister"
          :disabled="disabledAdd"
          >批量注册</el-button
        >
        <el-button
          size="small"
          plain
          @click="refresh"
          :title="'最近同步时间:' + lastestUpdateTime"
          ><el-icon><Refresh /></el-icon>同步</el-button
        >
      </div>
    </div>
    <div class="content-div">
      <el-table
        class="table-lined"
        border
        ref="warehouseDataTable"
        :data="tableList"
        tooltip-effect="light"
        :height="tableHeight"
        :highlight-current-row="isHightLight"
        v-loading="loading"
        @row-click="rowClick"
        @filter-change="filterChange"
        @selection-change="handleSelectionChange"
        :class="{ isControlStyle: isControlStyle }"
      >
        <el-table-column type="selection" align="center"></el-table-column>
        <el-table-column type="index" align="center" label="序号" width="70">
          <template #default="scope">
            <span>{{ (currentPage - 1) * pageSize + scope.$index + 1 }}</span>
          </template>
        </el-table-column>
        <el-table-column
          min-width="140"
          prop="tableNameEN"
          align="left"
          show-overflow-tooltip
          column-key="tableNameEN"
          label="数据表名"
        >
          <template #default="scope">
            <span
              class="handler-btn"
              @click="detailViewHandle(scope.row)"
              :style="{ color: '#00c2de', cursor: 'pointer' }"
              >{{ scope.row.tableNameEN }}</span
            >
          </template>
        </el-table-column>
        <el-table-column
          min-width="140"
          prop="tableNameCN"
          column-key="tableNameCN"
          align="left"
          show-overflow-tooltip
          label="数据名称"
        >
          <template #default="scope">
            <span
              class="handler-btn"
              @click="detailViewHandle(scope.row)"
              :style="{ color: '#00c2de', cursor: 'pointer' }"
              >{{ scope.row.tableNameCN }}</span
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="projectName"
          min-width="100"
          align="left"
          show-overflow-tooltip
          label="项目空间"
          column-key="projectName"
          :filters="projectNameFilters"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
        ></el-table-column>
        <el-table-column
          v-if="!isDataExchange"
          width="120"
          prop="isDetected"
          label="数据探查"
          show-overflow-tooltip
          :filters="[
            { text: '未探查', value: 1 },
            { text: '已探查', value: 2 },
          ]"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
          align="left"
          column-key="isDetected"
        >
          <template #default="scope">
            <span v-if="scope.row.isDetected == 1">未探查</span>
            <span
              v-else-if="scope.row.isDetected == 2"
              :style="{ color: '#00de7d' }"
              >已探查</span
            >
          </template>
        </el-table-column>
        <el-table-column
          v-if="isLocal == 2 && !isDataExchange"
          width="120"
          prop="isStandard"
          label="数据对标"
          show-overflow-tooltip
          :filters="[
            { text: '未对标', value: 1 },
            { text: '已对标', value: 2 },
          ]"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
          align="left"
          column-key="isStandard"
        >
          <template #default="scope">
            <span v-if="scope.row.isStandard == 1">未对标</span>
            <span
              v-else-if="scope.row.isStandard == 2"
              :style="{ color: '#00de7d' }"
              >已对标</span
            >
            <i
              :class="[
                'el-icon-sort',
                { 'icon-op': !disabledAdd, 'cursor-not-allow': disabledAdd },
              ]"
              title="表映射"
              style="margin-left: 10px; transform: rotate(90deg)"
              @click="sureToMapping(scope.row)"
            />
          </template>
        </el-table-column>
        <el-table-column
          v-if="isLocal == 2 && !isDataExchange"
          width="120"
          prop="isRegistered"
          label="资源注册"
          show-overflow-tooltip
          :filters="[
            { text: '未注册', value: 1 },
            { text: '已注册', value: 2 },
          ]"
          :filter-method="filterStatus"
          :filter-multiple="true"
          filter-placement="bottom-end"
          align="left"
          column-key="isRegistered"
        >
          <template #default="scope">
            <span v-if="scope.row.isRegistered == 1">未注册</span>
            <span
              v-else-if="scope.row.isRegistered == 2"
              :style="{ color: '#00de7d' }"
              >已注册</span
            >
          </template>
        </el-table-column>
        <el-table-column label="操作" width="110" align="center">
          <template #default="scope">
            <el-icon-view
              v-if="!isDataExchange"
              :class="['my-middle', { 'icon-op': !disabledAdd, 'cursor-not-allow': disabledAdd }]"
              title="数据探查"
              @click="detect(scope.row)"
            />

            <el-icon-edit-outline
              v-if="isLocal == 2 && !isDataExchange"
              :class="['my-middle', { 'icon-op': !disabledAdd, 'cursor-not-allow': disabledAdd }]"
              title="资源注册"
              style="margin-left: 10px"
              @click="openRegister(scope.row)"
            />

            <!--            <i
                :class="['el-icon-refresh-right', { 'icon-op': !disabledQuery, 'cursor-not-allow': disabledQuery }]"
                title="数据刷新"
                style="margin-left:10px;"
                @click="refreshTableInfo(scope.row)"
              />
              -->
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
        style="justify-content: flex-end; margin: 5px 0"
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        :total="totalCount"
        layout="total, sizes,prev, pager, next, jumper"
      ></el-pagination>

      <el-dialog
        title="数据信息"
        v-model="detailDialogVisible"
        class="detail-dialog"
        :close-on-click-modal="false"
        style="width: 900px"
        @close="closeDetailDialog"
      >
          <div class="tabs-header">
            <el-tabs v-model="tabShow">
              <el-tab-pane label="基本信息" name="info"></el-tab-pane>
              <el-tab-pane label="数据结构" name="structure"></el-tab-pane>
              <el-tab-pane label="数据预览" name="sample"></el-tab-pane>
              <el-tab-pane label="分区信息" name="partition"></el-tab-pane>
            </el-tabs>
          </div>
          <div class="tab-content" v-loading="detailLoading">
            <div class="tab-info" v-show="tabShow == 'info'">
              <div class="info-row">
                <span class="info-label">数据表名</span>
                <span class="info-value">{{ detailInfo.tableNameEN }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">数据名称</span>
                <span class="info-value">{{ detailInfo.tableNameCN }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">项目空间</span>
                <span class="info-value">{{ detailInfo.projectName }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">生命周期</span>
                <span class="info-value" v-if="detailInfo.storeCycle == -2"
                  >-</span
                >
                <span class="info-value" v-else-if="detailInfo.storeCycle == -1"
                  >永久</span
                >
                <span class="info-value" v-else
                  >{{ detailInfo.storeCycle }}天</span
                >
              </div>
              <div class="info-row">
                <span class="info-label">是否分区表</span>
                <span class="info-value">{{
                  detailInfo.isPartitioned === 2 ? '是' : '否'
                }}</span>
                <template v-if="detailInfo.isPartitioned === 2">
                  <span class="info-label">分区字段</span>
                  <span class="info-value">{{ detailInfo.partitionFields }}</span>
                  <span class="info-label">最新分区</span>
                  <span class="info-value">{{ detailInfo.lastPartition }}</span>
                </template>
              </div>
              <div class="info-row">
                <span class="info-label">物理存储大小</span>
                <span class="info-value" v-if="detailInfo.storeCycle <= 0"
                  >-</span
                >
                <span class="info-value" v-else>{{
                  detailInfo.physicalSize || 0 + 'KB'
                }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">表创建时间</span>
                <span class="info-value">{{ detailInfo.createTime }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">DDL最后更新时间</span>
                <span class="info-value">{{ detailInfo.lastDDLTime }}</span>
              </div>
              <div class="info-row">
                <span class="info-label">数据最后更新时间</span>
                <span class="info-value">{{ detailInfo.lastDMLTime }}</span>
              </div>
            </div>
            <div class="tab-panel" v-show="tabShow == 'structure'">
              <div class="panel-search">
                <el-input
                  size="small"
                  placeholder="模糊搜索(字段名称)"
                  style="width: 200px"
                  clearable
                  @keyup.enter.native="queryStructure"
                  v-model="queryName"
                >
                  <template #prefix><el-icon><Search /></el-icon></template>
                </el-input>
                <el-button
                  class="search-btn"
                  plain
                  size="small"
                  @click="queryStructure"
                ><el-icon><Search /></el-icon></el-button>
              </div>
              <baseTable
                :frontPagination="true"
                :isIndex="true"
                :columns="
                  resourceType.indexOf('hive') != -1 ||
                  resourceType == 'clickhouse'
                    ? structureColumnsNoLength
                    : structureColumns
                "
                :data="structureDataFiltered"
                :pager="structurePager"
                :height="360"
                :headerStyle="{ height: '20px', padding: '6px 0 !important' }"
              ></baseTable>
            </div>
            <div class="tab-panel" v-show="tabShow == 'sample'">
              <baseTable
                :frontPagination="true"
                :columns="sampleColumns"
                :data="sampleData"
                :pager="samplePager"
                :height="detailTableHeight"
                :headerStyle="{ height: '20px', padding: '6px 0 !important' }"
              ></baseTable>
              <div class="panel-footer" v-if="sampleData.length > 0">
                <el-button size="small" @click="exportSampleData">导出</el-button>
              </div>
            </div>
            <div class="tab-panel" v-show="tabShow == 'partition'">
              <baseTable
                :frontPagination="true"
                :isIndex="true"
                :columns="partitionColumns"
                :data="partitionData"
                :pager="partitionPager"
                :height="detailTableHeight"
              ></baseTable>
            </div>
          </div>
      </el-dialog>

      <el-dialog
        title="数据资源注册"
        v-model="registerDialogVisible"
        class="detail-dialog"
        :close-on-click-modal="false"
        style="width: 700px"
        @close="closeRegisterDialog"
      >
        <el-radio-group v-model="registerRadio">
          <el-col>
            <el-radio label="1">
              <span>注册新数据资源</span>
            </el-radio>
          </el-col>
          <el-col style="margin-top: 10px">
            <el-radio label="2">
              <span>更新已注册资源</span>
              <el-select
                v-model="registerValue"
                size="small"
                placeholder="请选择"
                style="width: 260px; margin-left: 10px"
              >
                <el-option
                  v-for="item in registerOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                </el-option>
              </el-select>
            </el-radio>
          </el-col>
        </el-radio-group>
        <template #footer><span class="dialog-footer">
          <el-button size="small" @click="closeRegisterDialog">取 消</el-button>
          <el-button size="small" type="primary" @click="confirmRegisterDialog"
            >确 定</el-button
          >
        </span></template>
      </el-dialog>

      <div class="dialog-common">
        <el-dialog
          title="同步设置"
          @close="closeRefreshSettingDialog"
          v-model="refreshSettingDialogVisible"
          :close-on-click-modal="false"
          class="detail-dialog"
          style="width: 520px"
        >
          <el-form
            ref="refreshSetting"
            :model="refreshSetting"
            :rules="refreshSettingRules"
            label-width="auto"
            style="padding-top: 10px"
          >
            <el-form-item label="同步项目空间：" prop="projects">
                  <el-select
                    v-model="refreshSetting.projects"
                    multiple
                    filterable
                    clearable
                    placeholder="请选择项目空间"
                    :loading="asyncOptionsLoad"
                    remote
                    :remote-method="getAsyncProjectListFn"
                  >
                    <el-option
                      v-for="item in refreshSettingProjectList"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
          </el-form>
          <template #footer><span class="dialog-footer">
            <el-button size="small" @click="closeRefreshSettingDialog()">取 消</el-button>
            <el-button
              size="small"
              type="primary"
              @click="submitRefreshSetting(refreshSetting.projects)"
              >确 定</el-button
            >
          </span></template>
        </el-dialog>
      </div>
      <div class="dialog-common sure-dialog">
        <el-dialog
          title="提示"
          @close="closeConfirmDialog"
          v-model="confirmDialogVisible"
          :close-on-click-modal="false"
          style="width: 700px; margin: 0px auto"
        >
          <div style="text-align: center">
            <p>请先完成当前表"数据对标"操作，再进行注册操作！</p>
          </div>
          <template #footer><span class="dialog-footer">
            <el-button type="primary" size="small" @click="sureToStandard()"
              >确 定</el-button
            >
          </span></template>
        </el-dialog>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { formatDate } from '@/utils/index'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import {
  getTablesByResId,
  refreshProject,
  refreshTableInfo,
  getTableDetailInfo,
  getRefreshInfo,
  exportTableExampleData,
  getAsyncProjectList,
} from '@/api/dataWarehouse/dataWarehouse'

import {
  getTableNameCh,
  getRegisteredList,
} from '@/api/dataWarehouse/resourceRegister'
import { setLocalStorageData } from '@/utils'
export default {
  data() {
    return {
      asyncOptionsLoad: false,
      searchName: '',
      tableList: [],
      currentPage: 1,
      pageSize: 20,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      multipleSelection: [],
      projectName: '',
      tableType: 0,
      isDetected: 0,
      isRegistered: 0,
      isStandard: 0,
      loading: false,
      detailLoading: false,
      isControlStyle: false,
      isHightLight: false,
      detailDialogVisible: false,
      tabShow: 'info',
      detailInfo: {},
      structureData: [],
      structureDataFiltered: [],
      structureColumns: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'length',
          label: '长度',
          formatter: function (row) {
            if (row.length == 0) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
      ],
      structureColumnsNoLength: [
        {
          show: true,
          prop: 'fieldName',
          label: '字段名称',
        },
        {
          show: true,
          prop: 'type',
          label: '类型',
        },
        {
          show: true,
          prop: 'comments',
          label: '字段描述',
        },
      ],
      fieldObjs: {},
      structurePager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      sampleData: [],
      sampleColumns: [],
      samplePager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      partitionData: [],
      partitionColumns: [
        {
          show: true,
          prop: 'partitionValue',
          label: '分区名称',
        },
        {
          show: true,
          prop: 'numRows',
          label: '记录数',
          formatter: function (row) {
            if (row.numRows == -1) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'physicalSize',
          label: '分区大小(KB)',
          minWidth: '105px',
          formatter: function (row) {
            if (row.physicalSize == -1) {
              return '-'
            }
          },
        },
        {
          show: true,
          prop: 'createTime',
          label: '分区创建时间',
          minWidth: '100px',
        },
        {
          show: true,
          prop: 'lastUpdateTime',
          label: '数据更新时间',
          minWidth: '100px',
        },
      ],
      partitionPager: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
        pagerCount: 5,
      },
      projectNameFilters: [],
      lastestUpdateTime: '',
      tableNameCh: '',
      refreshSettingDialogVisible: false,
      refreshSetting: {
        projects: [],
      },
      refreshSettingRules: {
        projects: [
          { required: true, message: '请选择同步项目空间', trigger: 'change' },
        ],
      },
      refreshSettingProjectList: [],
      queryName: '',
      confirmDialogVisible: false,
      toStandardObject: {},
      registerDialogVisible: false,
      curRow: null,
      //1  注册新数据资源  2 更新已注册资源
      registerRadio: '',
      options: [
        {
          label: '注册新数据资源',
          value: 1,
        },
        {
          label: '更新已注册资源',
          value: 1,
        },
      ],
      registerOptions: [],
      registerValue: '',
    }
  },
  name: 'warehouseData',
  props: {
    centerId: String,
    resourceId: String,
    resourceType: String,
    version: String,
    isLocal: Number,
    projects: Array,
    isDataExchange: Boolean,
  },
  components: {
    'simple-search': SimpleSearch,
    baseTable: baseTable,
  },
  created() {
    this.getTablesByResId()
    this.getRefreshInfo()
  },
  methods: {
    getImageUrl,
    // 导出
    exportSampleData() {
      const params = {
        project: this.toStandardObject.project,
        resourceId: this.toStandardObject.resourceId,
        tableNameEn: this.toStandardObject.tableNameEn,
      }

      exportTableExampleData(params)
        .then((response) => {
          if (response.status === 0 || response.status === 1) {
            message(response.message || '出错了!')
            return
          }
          const blob = new Blob([response], {
            type: 'application/vnd.ms-excel;charset=utf-8',
          })
          let fileName = `数据预览` + new Date().getTime() + '.xlsx'
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
        })
        .catch((error) => {})
    },
    // 确认弹框关闭
    closeConfirmDialog() {
      this.confirmDialogVisible = false
      this.toStandardObject = {}
    },
    // 确认跳转至数据对标
    sureToStandard() {
      let param = {
        tableNameEn: this.toStandardObject.tableNameEN,
        tableNameCh: this.tableNameCh,
        objectName: this.toStandardObject.objectName,
        tableId: this.toStandardObject.tableId,
        projectName: this.toStandardObject.projectName,
        tableType: this.resourceType,
        detectId: this.toStandardObject.detectId,
        resourceId: this.toStandardObject.resId,
        isRegistered: this.toStandardObject.isRegistered,
        isStandard: this.toStandardObject.isStandard,
        centerId: this.centerId,
      }
      this.$router.push({
        name: 'tableBuildingAdd',
        query: {
          tableInfo: JSON.stringify(param),
        },
      })
      this.closeConfirmDialog()
    },
    // 跳转至新建映射页面
    async sureToMapping(row) {
      if (this.disabledAdd) {
        return
      }
      if (row.tableNameCN != '' && row.tableNameCN != null) {
        this.tableNameCh = row.tableNameCN
      } else {
        await this.getTableNameCh(row)
      }
      let param = {
        tableNameEn: row.tableNameEN,
        tableNameCh: this.tableNameCh,
        objectName: row.objectName,
        tableId: row.tableId,
        projectName: row.projectName,
        tableType: this.resourceType,
        detectId: row.detectId,
        resourceId: row.resId,
        isRegistered: row.isRegistered,
        isStandard: row.isStandard,
        centerId: this.centerId,
      }
      this.$router.push({
        name: 'tableBuildingAdd',
        query: {
          tableInfo: JSON.stringify(param),
        },
      })
    },
    // 搜索数据结构
    queryStructure() {
      if (this.queryName) {
        let temp = this.structureData.filter(
          (i) =>
            i.fieldName &&
            i.fieldName.toUpperCase().indexOf(this.queryName.toUpperCase()) !=
              -1
        )
        this.structureDataFiltered = temp
      } else {
        this.structureDataFiltered = JSON.parse(
          JSON.stringify(this.structureData)
        )
      }
      this.structurePager.pageNo = 1
      this.structurePager.total = this.structureDataFiltered.length
    },
    // 同步项目空间集合获取
    getProjects(projectNameList) {
      if (this.projects && this.projects.length > 0) {
        this.refreshSettingProjectList = this.projects
      } else if (projectNameList && projectNameList.length > 0) {
        this.refreshSettingProjectList = projectNameList
      }
    },
    // 关闭同步设置弹框
    closeRefreshSettingDialog() {
      this.refreshSettingDialogVisible = false
      this.refreshSetting.projects = []
      this.$refs['refreshSetting'].resetFields()
    },
    // 提交同步设置
    submitRefreshSetting(projectList) {
      if (this.refreshSettingDialogVisible) {
        this.$refs['refreshSetting'].validate((valid) => {
          if (valid) {
            this.doRefreshSetting(projectList)
          } else {
            return false
          }
        })
      } else {
        // 同步连接信息中的项目空间
        if (this.projects && this.projects.length > 0) {
          this.doRefreshSetting(projectList)
        } else {
          // 未指定项目空间的同步全部
          this.doRefreshSetting()
        }
      }
    },
    // 同步
    doRefreshSetting(projectList) {
      let _this = this,
        projects = ''
      if (projectList && projectList.length > 0) {
        projects = projectList.join(',')
      }
      let params = {
        resourceId: _this.resourceId,
        projects: projects,
      }
      if (_this.refreshSettingDialogVisible) {
        _this.closeRefreshSettingDialog()
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        refreshProject(params)
          .then((response) => {
            resolve(response)
            _this.getTablesByResId()
            _this.getRefreshInfo()
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
    // 搜索
    querySearch(val) {
      this.searchName = val

      this.currentPage = 1
      this.totalCount = 0
      this.tableList = []
      this.getTablesByResId()
    },
    // 搜索项不为空
    initSearch() {
      this.currentPage = 1
      this.totalCount = 0
      this.tableList = []
      this.getTablesByResId()
    },
    // 获取列表数据
    getTablesByResId() {
      this.closeDetailDialog()
      let _this = this,
        params = {
          resId: _this.resourceId,
          resType: _this.resourceType,
          projectName: _this.projectName,
          tableNameCN: _this.searchName,
          tableType: _this.tableType,
          isDetected: _this.isDetected,
          isRegistered: _this.isRegistered,
          isStandard: _this.isStandard,
          pageNum: _this.currentPage,
          pageSize: _this.pageSize,
        }

      _this.loading = true
      return new Promise((resolve, reject) => {
        getTablesByResId(params)
          .then((response) => {
            _this.loading = false
            resolve(response)
            _this.tableList = response.data.pageData
            _this.totalCount = response.data.total
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
    // 获取最近同步时间
    getRefreshInfo() {
      let _this = this,
        params = {
          resId: _this.resourceId,
        }
      return new Promise((resolve, reject) => {
        getRefreshInfo(params)
          .then((response) => {
            resolve(response)
            _this.lastestUpdateTime = response.data.lastestUpdateTime
              ? formatDate(
                  new Date(response.data.lastestUpdateTime),
                  'yyyy-MM-dd HH:mm:ss'
                )
              : ''
            _this.projectNameFilters = []
            let projectNameList = response.data.projects
              ? response.data.projects
              : []
            projectNameList.forEach((v) => {
              let item = {
                text: v,
                value: v,
              }
              _this.projectNameFilters.push(item)
            })
            _this.getProjects(projectNameList)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 关闭弹框
    closeDetailDialog() {
      this.isHightLight = false
      this.detailDialogVisible = false
      this.tabShow = 'info'
      this.detailInfo = {}
      this.structureData = []
      this.structureDataFiltered = []
      this.sampleData = []
      this.partitionData = []
      this.sampleColumns = []
    },
    // 刷新表信息
    refreshTableInfo(row) {
      let _this = this,
        params = {
          resId: row.resId,
          project: row.projectName,
          tableNameEn: row.tableNameEN,
        }
      return new Promise((resolve, reject) => {
        refreshTableInfo(params)
          .then((response) => {
            resolve(response)
            _this.sendMessage('刷新成功', 'success')
            this.query(this.$refs.simpleSearch.inputVal)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 探查
    detect(row) {
      if (this.disabledAdd) {
        return
      }
      this.closeDetailDialog()
      let param = {
        resourceId: row.resId,
        resourceType: this.resourceType,
        detectId: row.detectId,
        project: row.projectName,
        tableNameEN: row.tableNameEN,
        tableNameCN: row.tableNameCN,
        tableType: row.tableType,
      }
      let routeData = this.$router.resolve({
        path: '/dataJobs/explorationAnalysis',
        query: param,
      })
      window.open(routeData.href, '_blank')
    },
    // 注册
    async register(row) {
      if (this.disabledAdd) {
        return
      }
      if (row.isStandard != 2) {
        if (row.inObject != 2) {
          // object不存在同名标准
          this.sendMessage('非标准表不允许注册，请先做数据标准！', 'warning')
        } else {
          // object存在同名标准
          this.toStandardObject = row
          this.confirmDialogVisible = true
        }
        return
      }
      if (row.tableNameCN != '' && row.tableNameCN != null) {
        this.tableNameCh = row.tableNameCN
      } else {
        await this.getTableNameCh(row)
      }
      let param = {
        tableNameEn: row.tableNameEN,
        tableNameCh: this.tableNameCh,
        tableId: row.tableId,
        projectName: row.projectName,
        tableType: this.resourceType,
        detectId: row.detectId,
        resourceId: row.resId,
        isRegistered: row.isRegistered,
        centerId: this.centerId,
        registerSource: 'sjck',
      }
      const sjzybsf = this.registerValue
      this.closeRegisterDialog()
      const obj = {
        sjzybsf: sjzybsf,
        tableId: row.tableId,
        tableinfoId: row.tableinfoId,
      }

      this.goResourceRegisterPage([param], false, obj)
    },
    // 批量注册
    async batcnRegister() {
      if (this.multipleSelection.length < 1) {
        this.sendMessage('请至少选择一条数据', 'warning')
        return
      }
      let paramList = []
      for (let i = 0; i < this.multipleSelection.length; i++) {
        let row = this.multipleSelection[i]
        if (row.isStandard != 2) {
          this.sendMessage('请先进行数据定义操作', 'warning')
          return
        }
        if (row.tableNameCN != '' && row.tableNameCN != null) {
          this.tableNameCh = row.tableNameCN
        } else {
          await this.getTableNameCh(row)
        }
        let param = {
          tableNameEn: row.tableNameEN,
          tableNameCh: this.tableNameCh,
          tableId: row.tableId,
          projectName: row.projectName,
          tableType: this.resourceType,
          detectId: row.detectId,
          resourceId: row.resId,
          centerId: this.centerId,
          registerSource: 'sjck',
        }
        paramList.push(param)
      }

      const obj = {
        sjzybsf: '',
        tableId: '',
        tableinfoId: '',
      }

      this.goResourceRegisterPage(paramList, true, obj)
    },
    /**
     * @description: 跳转编辑页面
     * @param {Array} list 选中的数据
     * @param {Boolean} isBlank 是否新标签页
     */

    goResourceRegisterPage(list, isBlank, parmas) {
      const resourceRegisterKey = `resourceRegister_${new Date().getTime()}`
      setLocalStorageData(resourceRegisterKey, list, true)
      const path = '/dataWareHouse/ResourceRegister'
      const query = { resourceRegisterKey, ...parmas }

      if (isBlank) {
        const routeData = this.$router.resolve({ path, query })
        window.open(routeData.href, '_blank')
      } else {
        this.$router.push({
          name: 'resourceRegister',
          query,
        })
      }
    },
    getTableNameCh(row) {
      let tableNameEn = row.tableNameEN
      let tableId = row.tableId
      let params = {
        tableNameEn: tableNameEn,
        tableId: tableId,
      }
      return new Promise((resolve, reject) => {
        getTableNameCh(params)
          .then((response) => {
            resolve(response)
            this.tableNameCh = response.data.tableNameCh
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取选中内容
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 刷新
    refresh() {
      let _this = this
      _this.closeDetailDialog()

      this.refreshSettingDialogVisible = true

      this.getAsyncProjectListFn()
    },
    getAsyncProjectListFn() {
      const _this = this
      this.asyncOptionsLoad = true
      getAsyncProjectList({
        resourceId: _this.resourceId,
      })
        .then((res) => {
          const arr = Array.isArray(res.data)
            ? res.data.map((item) => item.projectName)
            : []
          const brr = arr.map((item) => {
            return {
              label: item,
              value: item,
            }
          })
          _this.refreshSettingProjectList = brr
        })
        .catch(() => {
          _this.refreshSettingProjectList = []
        })
        .finally(() => {
          _this.asyncOptionsLoad = false
        })
    },
    // 每页数量调整
    handleSizeChange(val) {
      this.pageSize = val
      this.getTablesByResId()
    },
    // 翻页
    handleCurrentChange(val) {
      this.currentPage = val
      this.getTablesByResId()
    },
    // 行点击
    rowClick(row) {
      if (this.detailDialogVisible) {
        this.detailView(row)
      }
    },
    // 数据名称点击
    detailViewHandle(row) {
      this.toStandardObject.project = row.projectName
      this.toStandardObject.resourceId = row.resId
      this.toStandardObject.tableNameEn = row.tableNameEN

      this.detailDialogVisible = true
    },
    // 数据详情查看
    detailView(row) {
      this.isHightLight = true
      this.detailDialogVisible = true
      this.detailInfo = {}
      this.structureData = []
      this.structureDataFiltered = []
      this.structurePager.total = 0
      this.sampleData = []
      this.samplePager.total = 0
      this.partitionData = []
      this.partitionPager.total = 0
      this.sampleColumns = []
      let _this = this
      const params = {
        resourceId: row.resId,
        project: row.projectName,
        tableNameEn: row.tableNameEN,
      }
      _this.detailLoading = true
      return new Promise((resolve, reject) => {
        getTableDetailInfo(params)
          .then((response) => {
            resolve(response)

            _this.detailLoading = false

            const { fieldInfos } = response.data || {
              fieldInfos: [],
            }
            let obj = {}
            fieldInfos.forEach((item) => {
              obj[item.fieldName] = item.comments
            })

            this.fieldObjs = obj

            _this.detailInfo = response.data
            if (
              response.data.partitionFields &&
              response.data.partitionFields.length > 0
            ) {
              // 分区字段
              let partitionFields = response.data.partitionFields.map(
                (item) => {
                  return item.fieldName
                }
              )
              _this.detailInfo.partitionFields = partitionFields.join(',')
            }
            _this.structureData = response.data.fieldInfos
              ? response.data.fieldInfos
              : []
            _this.structureDataFiltered = _this.structureData
            _this.structurePager.total = response.data.fieldInfos
              ? response.data.fieldInfos.length
              : 0
            _this.structurePager.pageNo = 1

            const fieldNames = response.data.fieldInfos || []

            if (fieldNames.length > 0) {
              for (let i = 0; i < fieldNames.length; i++) {
                let column = {
                  show: true,
                  prop: fieldNames[i].fieldName,
                  label: fieldNames[i].fieldName,
                  chLabel: fieldNames[i].comments,
                }
                _this.sampleColumns.push(column)
              }
            }
            _this.sampleData = response.data.exampleData
              ? response.data.exampleData
              : []
            _this.samplePager.total = response.data.exampleData
              ? response.data.exampleData.length
              : 0
            _this.samplePager.pageNo = 1
            if (
              response.data.partitionInfos &&
              response.data.partitionInfos.length > 0
            ) {
              // 最新分区
              _this.detailInfo.lastPartition =
                response.data.partitionInfos[
                  response.data.partitionInfos.length - 1
                ].partitionValue
            }
            _this.partitionData = response.data.partitionInfos
              ? response.data.partitionInfos
              : []
            _this.partitionPager.total = response.data.partitionInfos
              ? response.data.partitionInfos.length
              : 0
            _this.partitionPager.pageNo = 1
          })
          .catch((error) => {
            _this.detailLoading = false
            reject(error)
          })
      })
    },
    // 过滤
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      //  选择的值  如果值为 undefined 表示查询所有
      let val = null
      for (const i in filters) {
        row = i
        val = this.transformArrayToStr(filters[i])
      }
      if (val === undefined) {
        val = ''
      }
      // 项目空间
      if (row === 'projectName') {
        this.projectName = val
      } else if (row === 'tableType') {
        // 数据类型
        this.tableType = val.split(',').length == 2 ? 0 : val
      } else if (row === 'isDetected') {
        // 数据探查
        this.isDetected = val.split(',').length == 2 ? 0 : val
      } else if (row === 'isRegistered') {
        // 资源注册
        this.isRegistered = val.split(',').length == 2 ? 0 : val
      } else if (row === 'isStandard') {
        // 数据对标
        this.isStandard = val.split(',').length == 2 ? 0 : val
      }
      this.initSearch()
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
    // 提示语
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
        showClose: true,
      })
    },
    async openRegister(row) {
      this.curRow = row
      await this.getRegisteredListFn(row)
      this.registerDialogVisible = true
    },
    closeRegisterDialog() {
      this.registerDialogVisible = false
      this.curRow = null
      this.registerValue = ''
      this.registerRadio = ''
    },
    getRegisteredListFn(row) {
      const tableinfoId = row.tableinfoId
      return new Promise((resolve) => {
        getRegisteredList({ tableInfoId: tableinfoId })
          .then((res) => {
            // tableName   sjxjzwmc   sjzybsf

            const arr = res.data || []
            const brr = arr.map((item) => {
              return {
                label: item.sjxjzwmc + '(' + item.sjzybsf + ')',
                value: item.sjzybsf,
              }
            })

            this.registerOptions = brr
          })
          .catch(() => {
            this.registerOptions = []
          })
          .finally(() => {
            resolve()
          })
      })
    },

    confirmRegisterDialog() {
      if (!this.registerRadio) {
        this.$message.info('请先选择')
        return
      }
      const obj = JSON.parse(JSON.stringify(this.curRow))

      if (this.registerRadio === '1') {
        this.closeRegisterDialog()
        this.register(obj)
        return
      }

      if (!this.registerValue) {
        this.$message.info('请选择已注册资源')
        return
      }

      this.register(obj)
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 259
    },
    detailTableHeight: function () {
      return '400px'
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
.warehouse-data {
  width: 100%;
  height: 100%;
  padding: 0px 18px;
  .search-div {
    height: 42px;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .input-div {
      margin-left: 10px;
    }

    .el-icon-search {
      width: 40px;
      height: 32px;
      font-size: 20px;
      line-height: 32px;
      padding: 0px;
      background-color: $mainColor;
      color: #fff;
      border-top-right-radius: 4px;
      border-bottom-right-radius: 4px;
    }

    .operate-div {
      padding-right: 10px;
    }
  }
  .content-div {
    position: relative;
    height: 100%;
    .el-table--border {
      border-bottom: 1px solid #dcdfe6;
    }
    .detail-wrapper {
      height: 100%;
    }
  }
  .detail-dialog {
    .tabs-header {
      padding: 4px 12px 0;
      :deep(.el-tabs__nav-wrap) {
        justify-content: center;
      }
    }
    .tab-content {
      padding: 0 12px 12px;
      height: 460px;
      overflow-y: auto;
    }
    .tab-info {
      max-width: 500px;
      margin: 20px auto 0;
      .info-row {
        display: flex;
        align-items: baseline;
        margin-bottom: 16px;
        min-height: 24px;
      }
      .info-label {
        flex-shrink: 0;
        width: 130px;
        color: #909399;
        font-size: 13px;
        &::after { content: '：'; }
      }
      .info-value {
        flex: 1;
        min-width: 0;
        color: #303133;
        font-size: 13px;
        word-break: break-word;
      }
    }
    .tab-panel {
      height: 100%;
      display: flex;
      flex-direction: column;
      .el-table,
      .base-table :deep(.el-table) {
        border: 1px solid #E6EAEE;
        border-radius: 4px;
      }
    }
    .panel-search {
      display: flex;
      align-items: center;
      gap: 0;
      margin-bottom: 10px;
      .el-input {
        width: 220px;
        .el-input__wrapper {
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
        }
      }
      .search-btn {
        height: 32px;
        border-top-left-radius: 0;
        border-bottom-left-radius: 0;
      }
    }
    .panel-footer {
      display: flex;
      justify-content: flex-end;
      padding-top: 8px;
    }
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.warehouse-data .detail-div.isControlStyle .el-dialog__wrapper {
  width: 700px;
  left: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  height: calc(100% - 90px);
  overflow: hidden;
}
.warehouse-data .content-div .sure-dialog .el-dialog .el-dialog__footer {
  text-align: center;
}
.detail-dialog {
  padding: 0;
}

.warehouse-data .dialog-common .detail-dialog {
  width: 520px;
  min-width: 520px;
  height: auto;
}

.warehouse-data .dialog-fade-enter-active .el-dialog.detail-dialog {
  animation: anim-open 0.3s;
}
.warehouse-data .dialog-fade-leave-active .el-dialog.detail-dialog {
  animation: anim-close 0.3s;
}
.el-icon-operate-refresh {
  background: url(@/assets/image/icon-operate-refresh.png) center center
    no-repeat;
  width: 15px;
  height: 15px;
}
.el-icon-operate-detect {
  background: url(@/assets/image/icon-operate-detect.png) center center
    no-repeat;
  width: 15px;
  height: 15px;
}
.el-icon-operate-delete {
  background: url(@/assets/image/icon-operate-delete.png) center center
    no-repeat;
  width: 15px;
  height: 15px;
}
.el-icon-resource-register {
  background: url(@/assets/image/icon-resource-register.png) bottom center
    no-repeat;
  width: 13px;
  height: 15px;
}
.el-icon-operate-edit {
  background: url(@/assets/image/icon-operate-edit.png) center center no-repeat;
  width: 12px;
  height: 12px;
}
.el-icon-operate-view {
  background: url(@/assets/image/icon-operate-view.png) center center no-repeat;
  width: 16px;
  height: 12px;
}


.pt-btn {
  position: absolute;
  left: 20px;
  bottom: 20px;
}

</style>
