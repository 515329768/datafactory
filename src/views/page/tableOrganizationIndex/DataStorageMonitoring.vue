<template>
  <div id="template" :style="{ height: scrollerHeight }" class="data-storage">
    <!--数据物理状况汇总的div-->

    <div class="dataPhysicsDiv">
      <div class="headerTool">
        <div class="headerColor"></div>
        <p class="headerFont">数据库状况</p>
      </div>
      <el-carousel height="148px" :loop="false" indicator-position="none">
        <el-carousel-item v-for="(child, index) in dataArr" :key="index">
          <el-row :gutter="20" id="dataPhysicsRow">
            <el-col
              :span="6"
              v-for="item in child"
              :key="item.name"
              style="position: relative"
            >
              <div class="WaterBallBox">
                <div class="WaterBall" :id="item.id"></div>
              </div>
              <div
                class="grid-content bg-purple"
                :style="styleImgObj[item.sIndex]"
              >
                <p
                  style="
                    font-size: 20px;
                    padding-top: 14px;
                    margin-bottom: 6px;
                    margin-left: 0;
                    text-align: center;
                  "
                >
                  {{ item.nameOne }}
                </p>

                <p
                  style="
                    font-size: 14px;
                    margin-bottom: 6px;
                    margin-left: 0;
                    text-align: center;
                  "
                >
                  {{ item.nameTwo }}
                </p>

                <div class="dataPhysicsFour" v-if="item.tableCount">
                  <p style="font-size: 14px">
                    <b class="left-name">记录数： </b
                    ><span class="right-name"
                      >{{ item.tableCount }}&nbsp;亿条</span
                    >
                  </p>
                </div>
                <div
                  :class="{
                    dataPhysicsTwo: item.liveTableRote,
                    dataPhysicsOne: !item.liveTableRote,
                  }"
                >
                  <p style="font-size: 14px">
                    <b class="left-name">已使用物理存储： </b
                    ><span class="right-name"
                      >{{ item.usedCapacity }}&nbsp;{{ item.usedUnit }}</span
                    >
                  </p>
                </div>
                <div class="dataPhysicsThree">
                  <p style="font-size: 14px">
                    <b class="left-name">总物理储存： </b
                    ><span class="right-name"
                      >{{ item.bareCapacity }}&nbsp;{{ item.bareUnit }}</span
                    >
                  </p>
                </div>
              </div>
            </el-col>
          </el-row>
        </el-carousel-item>
      </el-carousel>
    </div>
    <!-- 数据总表的相关div -->
    <div class="dataQualitySummary">
      <div class="headerTool">
        <div class="headerColor"></div>
        <p class="headerFont">数据总览</p>
      </div>
      <!-- 具体的详细信息 -->
      <div class="dataQualitySummaryEl">
        <el-row type="flex" justify="space-between">
          <el-col>
            <div
              @click="visitOther(dataQualityAllTablesSum)"
              class="oneDataQualitySummary"
            >
              <p>{{ dataQualitySummary.dataQualityAllTablesSum }}</p>
              <a>质量检测任务数</a>
            </div>
            <div class="lineCss"></div>
          </el-col>
          <el-col>
            <div
              class="oneDataQualitySummary"
              @click="visitOther(dataQualityAllColumnsSum)"
            >
              <p>{{ dataQualitySummary.dataQualityAllColumnsSum }}</p>
              <a>质量检测规则数</a>
            </div>
            <div class="lineCss"></div>
          </el-col>
          <el-col>
            <div
              class="oneDataQualitySummary"
              @click="visitAbnormalBills(abnormalBillsSum)"
            >
              <p>{{ dataQualitySummary.abnormalBillsSum }}</p>
              <a>昨日数据异常监控</a>
            </div>
            <div class="lineCss"></div>
          </el-col>

          <el-col>
            <div
              class="oneDataQualitySummary"
              @click="visitOther(nationalStandardTablesSum)"
            >
              <p>{{ dataQualitySummary.nationalStandardTablesSum }}</p>
              <a>国标码表数</a>
            </div>
            <div class="lineCss"></div>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 数据组织，数据来源-->
    <div class="dataOriginSummary">
      <div class="dataOriginSummaryEl">
        <el-row :gutter="20">
          <el-col :span="8">
            <!-- 数据组织的相关div-->
            <div class="dataOrganization">
              <div class="headerTool">
                <div class="headerColor"></div>
                <p class="headerFont">数据组织</p>
              </div>
              <!-- 单位-->
              <div class="dataOrganizationEchartsUnit">
                <div id="dataOrganizationUnitColor"></div>
                <p id="dataOrganizationUnitSpace">&nbsp;</p>
                <p id="dataOrganizationRecordsUnit">
                  {{ dataOrganizationSummary.recordsUnit }}
                </p>
                <p id="dataOrganizationStorageUnit" hidden="hidden">
                  {{ dataOrganizationSummary.storageUnit }}
                </p>

                <p id="dataOrganizationTableUnit" hidden="hidden">
                  {{ dataOrganizationSummary.tableNumUnit }}
                </p>
              </div>
              <div
                id="dataOranizationOne"
                :style="{ width: '100%', height: '95%', y: '-40px' }"
              ></div>
            </div>
          </el-col>
          <el-col :span="8">
            <!-- 数据资源来源的相关div-->
            <div class="dataOrigin">
              <div class="headerTool">
                <div class="headerColor"></div>
                <p class="headerFont">数据资源来源</p>
              </div>
              <!-- 单位-->
              <div class="dataOriginEchartsUnit">
                <div id="dataOriginUnitColor"></div>
                <p id="dataOriginUnitSpace">&nbsp;</p>
                <p id="dataOriginRecordsUnit">
                  {{ dataOriginSummary.recordsUnit }}
                </p>
                <p id="dataOriginStorageUnit" hidden="hidden">
                  {{ dataOriginSummary.storageUnit }}
                </p>
                <p id="dataOriginTableUnit" hidden="hidden">
                  {{ dataOriginSummary.tableNumUnit }}
                </p>
              </div>
              <div
                id="dataOranizationTwo"
                :style="{ width: '100%', height: '95%', y: '-40px' }"
              ></div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
    <!-- 重点分类-->
    <div class="dataImportantOrganization">
      <div class="headerTool">
        <div class="headerColor"></div>
        <p class="headerFont">重点分类</p>
        <div
          :style="organizationSettingImg"
          @click="focusOrganizationSetting"
          class="organizationSetting"
        ></div>
      </div>
      <!-- swiper -->
      <swiper
        ref="importantOrganization"
        style="height: 80%; width: 100%"
        :options="swiperOption"
      >
        <SwiperSlide
          v-for="(item, key) in importantOrganization"
          v-bind:key="key"
        >
          <!-- 导航栏的一项 -->
          <div
            @click="
              slideClick(
                item.mainClassifyCode,
                item.primaryName,
                item.secondaryName
              )
            "
            @mouseenter="slideEnter($event)"
            @mouseleave="slideLeave($event)"
            class="dataSwiper"
          >
            <!-- 一项的上半部分 -->
            <div class="dataSlideTop">
              <!-- 一级分类组织名 -->
              <p>
                {{ item.primaryName.replace('分类', '') }}<br />
                <!-- 二级分类组织名-->
                {{ item.secondaryName }}
              </p>
            </div>
            <!-- 一项的下半部分-->
            <div class="dataSlideBottom">
              <!-- 总表数,今日记录数和总数 -->
              <div style="margin-top: 8px">
                <div style="vertical-align: middle">
                  <img
                    src="../../../assets/image/tableOrganizationIndex/表数.png"
                    style="margin-left: 10px; margin-top: -1px"
                    alt=""
                  />
                  <span style="margin-left: 8px; position: absolute"
                    >表数：</span
                  >
                </div>

                <!--总表数 -->
                <div
                  style="
                    text-align: right;
                    width: 95%;
                    margin-top: -19px;
                    align-items: center;
                  "
                >
                  <span
                    style="font-weight: bold; font-size: 14px; color: #303133"
                    >{{ item.tableCount }}&nbsp;</span
                  >
                  <span>张</span>
                </div>
              </div>
              <div style="vertical-align: middle">
                <img
                  src="../../../assets/image/tableOrganizationIndex/今日记录.png"
                  style="margin-left: 10px; margin-top: -1px"
                  alt=""
                />
                <span style="margin-left: 8px; position: absolute"
                  >昨日记录数：</span
                >
                <!--总表数 -->
                <div
                  style="
                    text-align: right;
                    width: 95%;
                    margin-top: -19px;
                    align-items: center;
                  "
                >
                  <span
                    style="font-weight: bold; font-size: 14px; color: #303133"
                    >{{ item.yesterdayRecordsSum }}&nbsp;</span
                  >
                  <span>{{ item.yesterdayUnit }}条</span>
                </div>
              </div>
              <div style="vertical-align: middle">
                <img
                  src="../../../assets/image/tableOrganizationIndex/总记录数.png"
                  style="margin-left: 10px; margin-top: -1px"
                  alt=""
                />
                <span style="margin-left: 8px; position: absolute"
                  >总记录数：</span
                >
                <!--总表数 -->
                <div
                  style="
                    text-align: right;
                    width: 95%;
                    margin-top: -19px;
                    align-items: center;
                  "
                >
                  <span
                    style="font-weight: bold; font-size: 14px; color: #303133"
                    >{{ item.allRecordsSum }}&nbsp;</span
                  >
                  <span>{{ item.dataUnit }}条</span>
                </div>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <template #button-prev><div
 @mouseenter="swiperButtonPrevEnter($event)"
 @mouseleave="swiperButtonPrevLeave($event)"
 class="swiper-button-prev"
></div></template>
        <template #button-next><div
 @mouseenter="swiperButtonNextEnter($event)"
 @mouseleave="swiperButtonNextLeave($event)"
 class="swiper-button-next"
></div></template>
      </swiper>
    </div>

    <!-- 全国数据排行，实时数据排行，24小时热度榜-->
    <div class="dataRanking" v-if="platFormType === '阿里'">
      <div class="dataRankingEl">
        <el-row :gutter="20">
          <el-col :span="8">
            <!-- 全量数据排行的相关div-->
            <div class="dataCountryRanking">
              <div class="headerTool">
                <div class="headerColor"></div>
                <p class="headerFont">全量数据排行</p>
              </div>
              <div
                id="dataRankingOne"
                :style="{ width: '100%', height: '100%' }"
              ></div>
            </div>
          </el-col>
          <el-col :span="8">
            <!-- 实时数据排行的相关div-->
            <div class="dataRealTimeRanking">
              <div class="headerTool">
                <div class="headerColor"></div>
                <p class="headerFont">增量数据排行</p>
              </div>
              <div
                id="dataRankingTwo"
                :style="{ width: '100%', height: '100%' }"
              ></div>
            </div>
          </el-col>
          <el-col :span="8">
            <!-- 24小时热度榜的相关div-->
            <div class="dataDayHotRanking">
              <div class="headerTool">
                <div class="headerColor"></div>
                <p class="headerFont">24小时热度榜</p>
              </div>
              <div
                class="dataRankingThree"
                :style="{ width: '100%', height: '100%' }"
              >
                <el-table
                  id="hotDataTable"
                  :data="hotData"
                  :header-cell-style="tableHeaderColor"
                  :style="{ width: '95%', height: '84%' }"
                  :cell-style="{ padding: '1.1%' }"
                  height="320"
                >
                  <el-table-column prop="sortNo" label="排名" width="80">
                  </el-table-column>
                  <el-table-column prop="tableNameCn" label="表名">
                  </el-table-column>
                </el-table>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>

    <br />
    <el-dialog
      title="添加重点分类监控"
      v-model="organizationDialogVisible"
      width="50%"
      :before-close="cleanOrganizationDialog"
      class="organizationDialogDiv"
    >
      <el-row class="organizationElRow">
        <div style="margin-left: 25px; margin-right: 10px; margin-bottom: 12px">
          <el-tag
            v-for="tag in classItemListSelect"
            :key="tag.secondaryClassifyCode"
            closable
            @close="handleClose(tag, classItemListSelect)"
            style="margin-right: 5px; margin-bottom: 5px"
          >
            {{ tag.primaryClassifyCH }}->{{
              tag.secondaryClassifyCH == null
                ? tag.primaryClassifyCH
                : tag.secondaryClassifyCH
            }}
          </el-tag>
        </div>
        <el-col :span="6">
          <el-tree
            :data="organizationTreeData"
            :props="organizationDefaultProps"
            :highlight-current="true"
            accordion
            @node-click="handleNodeClick"
            class="scroll-bar-tree"
          >
          </el-tree>
        </el-col>
        <el-col :span="18">
          <div id="classTableList">
            <span
              @click="spanClick(classItem)"
              v-bind:class="{ active: classItem.alreadyInserted }"
              v-bind:key="
                classItem.secondaryClassifyCH == null
                  ? classItem.primaryClassifyCH
                  : classItem.secondaryClassifyCH
              "
              v-for="classItem in classItemList"
            >
              {{
                classItem.secondaryClassifyCH == null
                  ? classItem.primaryClassifyCH
                  : classItem.secondaryClassifyCH
              }}
            </span>
          </div>
        </el-col>
      </el-row>
      <template #footer><span class="dialog-footer">
        <el-button
          @click="organizationDialogVisible = false; classItemList = []"
          class="organizationButton"
          >取 消</el-button
        >
        <el-button
          type="primary"
          @click="addOrganizationDialog"
          class="organizationButton"
          >确 定</el-button
        >
      </span></template>
    </el-dialog>
    <el-dialog
      title="分析型数据库实时监控"
      v-model="adsRealTableDialogVisible"
      width="50%"
      :close-on-click-modal="false"
      @close="clearAllForm"
      class="adsRealTableDialogVisibleDiv"
    >
      <div>
        <div class="adsRealTableAddContent">
          <el-tabs v-model="isAddMonitor">
            <el-tab-pane
              v-for="item in isAddMonitorList"
              :key="item.centerId"
              :label="item"
              :name="item"
              :disabled="loading1[isAddMonitor]"
            >
              <el-select
                v-if="isAddMonitor === '待控'"
                size="small"
                v-model="dataCenter"
                placeholder="数据中心"
                @change="changeDataCenter"
                clearable
              >
                <el-option
                  v-for="item in dataCenterList"
                  :key="item.centerId"
                  :label="item.centerName"
                  :value="item.centerId + '||' + item.centerName"
                >
                </el-option>
              </el-select>
              <el-select
                v-if="isAddMonitor === '待控'"
                v-model="dataSource"
                size="small"
                placeholder="数据源"
                clearable
              >
                <el-option
                  v-for="item in dataSourceList"
                  :key="item.resId"
                  :label="item.resName"
                  :value="item.resId + '||' + item.resName"
                >
                </el-option>
              </el-select>
              <el-input
                v-if="isAddMonitor === '已控'"
                placeholder="数据名/项目名/表名"
                :prefix-icon="ElIconSearch"
                size="small"
                v-model.trim="monitorTableName"
              >
              </el-input>
              <el-input
                v-if="isAddMonitor === '待控'"
                placeholder="数据名/项目名/表名"
                :prefix-icon="ElIconSearch"
                size="small"
                v-model.trim="searchTableName"
                @keyup.enter.native="searchButton(isAddMonitor, false, true)"
              >
              </el-input>
              <el-button
                type="primary"
                size="small"
                @click="searchButton(isAddMonitor, false, true)"
                >查询</el-button
              >
              <el-button
                size="small"
                type="success"
                v-show="isAddMonitor === '待控'"
                @click="addRealTable(multipleSelection, '已控')"
                >添加
              </el-button>
              <el-button
                size="small"
                type="danger"
                v-show="isAddMonitor === '已控'"
                @click="deleteAddTable"
                >删除
              </el-button>
              <div id="monitorTable" style="margin-top: 10px">
                <el-table
                  border
                  size="small"
                  ref="monitorTable"
                  tooltip-effect="light"
                  max-height="530"
                  style="width: 100%"
                  v-loading="loading"
                  :data="monitorTable"
                  @selection-change="handleSelectionChange"
                  @filter-change="
                    filterMethod($event, allFilters[isAddMonitor])
                  "
                  highlight-current-row
                  :row-class-name="tableRowClass"
                  :header-cell-style="{ height: '38px', padding: '0px 0' }"
                  :cell-style="{ height: '30px', padding: '3px 0' }"
                >
                  <el-table-column
                    type="selection"
                    align="center"
                  ></el-table-column>
                  <el-table-column
                    prop="tableNameCH"
                    align="center"
                    label="数据名"
                    column-key="nameCH"
                    width="210"
                    show-overflow-tooltip
                  >
                    <template #default="scope">
                      <el-form :model="scope.row" @submit.native.prevent>
                        <el-form-item size="mini">
                          <el-input
                            @change="updateMonitorTable($event, scope.row)"
                            v-if="scope.row.isStandard !== '1'"
                            v-model="scope.row.tableNameCH"
                          >
                          </el-input>
                          <span
                            style="font-size: 12px"
                            v-if="scope.row.isStandard === '1'"
                            >{{ scope.row.tableNameCH }}</span
                          >
                        </el-form-item>
                      </el-form>
                    </template>
                  </el-table-column>
                  <el-table-column
                    prop="dataCenterName"
                    align="center"
                    label="数据中心"
                    ref="dataCenterName"
                    column-key="dataCenterName"
                    show-overflow-tooltip
                    :filters="filters.dataCenterName"
                  ></el-table-column>
                  <el-table-column
                    prop="dataSourceName"
                    align="center"
                    label="数据源名"
                    ref="dataSourceName"
                    column-key="dataSourceName"
                    show-overflow-tooltip
                    :filters="filters.dataSourceName"
                  ></el-table-column>
                  <el-table-column
                    prop="projectName"
                    align="center"
                    label="项目名"
                    ref="projectName"
                    column-key="projectName"
                    show-overflow-tooltip
                    :filters="filters.projectName"
                  ></el-table-column>
                  <el-table-column
                    prop="tableNameEN"
                    align="center"
                    label="英文表名"
                    column-key="tableNameEN"
                    show-overflow-tooltip
                  ></el-table-column>
                  <el-table-column
                    prop="isStandard"
                    align="center"
                    label="标准"
                    column-key="isStandard"
                    width="50"
                    show-overflow-tooltip
                  >
                    <template #default="scope">
                      <span v-if="scope.row.isStandard === '1'">是</span>
                      <span v-if="scope.row.isStandard !== '1'">否</span>
                    </template>
                  </el-table-column>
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
            </el-tab-pane>
          </el-tabs>
        </div>
      </div>
      <template #footer><span class="dialog-footer">
        <!--<el-button @click="adsRealTableDialogVisible = false;"-->
        <!--class="organizationButton">取 消</el-button>-->
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import preHoverPic from '../../../assets/image/tableOrganizationIndex/形状21拷贝.png'
import prePic from '../../../assets/image/tableOrganizationIndex/形状21拷贝2.png'
import nextHoverPic from '../../../assets/image/tableOrganizationIndex/形状21.png'
import nextPic from '../../../assets/image/tableOrganizationIndex/形状21拷贝3.png'
import odpsPhysicsImg from '../../../assets/image/tableOrganizationIndex/odpsPhysics.png'
import settingImg from '../../../assets/image/tableOrganizationIndex/setting.png'
import adsPhysicsImg from '../../../assets/image/tableOrganizationIndex/adsPhysics.png'
import other1PhysicsImg from '../../../assets/image/tableOrganizationIndex/other1Physics.png'
import other2PhysicsImg from '../../../assets/image/tableOrganizationIndex/other2Physics.png'
import { formatGB } from '@/utils/index'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/css'
import {
  getDataBaseStatus,
  getDataQualitySummary,
  getDataOrganizationEcharts,
  getDayUseHeatTop8,
  getTreeOrganization,
  getDataOriginEcharts,
  getDataImportantOrganizationSwiper,
  getDataFullRankingEcharts,
  getDataRealTimeEcharts,
  getDataADSRealTimeSwiper,
  handleNodeClick,
  addOrganizationDialog,
  searchRealTable,
  delRealTableList,
  addRealTable,
  getTableInfo,
  getAllClassifyInformationTable,
} from '@/api/tableOrganization/dataStorageMonitoring'

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      AliVersion: window.AliVersion,
      monitoredFilters: {
        dataCenterName: [],
        dataSourceName: [],
        projectName: [],
      },
      unMonitoredFilters: {
        dataCenterName: [],
        dataSourceName: [],
        projectName: [],
      },
      filters: {
        dataCenterName: [],
        dataSourceName: [],
        projectName: [],
      },
      updatedMonitoredTable: 0,
      //表格数据
      monitorTable: [],
      multipleSelection: [],
      allFilters: {
        已控: [],
        待控: [],
      },
      allMonitorTableData: [],
      showMonitorTableData: [],
      unMonitoredData: [],
      monitoredData: [],
      currentPage: 1,
      pageSize: 5,
      pageSizes: [5],
      totalCount: 0,
      loading: false,
      loading1: { 已控: false, 待控: false },
      platFormType: window.platFormType,
      isAddMonitorList: ['已控', '待控'],
      isAddMonitor: '待控',
      dataResourceList: [],
      dataCenterList: [],
      dataCenter: '',
      dataSourceList: [],
      dataSource: '',
      monitorTableName: '',
      searchTableName: '',
      adsProjecSelectedValue: '',
      adsAllProjectList: [],
      adsRealTableDialogVisible: false,
      classItemList: [],
      classItemListCopy: [],
      classItemListSelect: [],
      organizationDialogVisible: false,
      organizationTreeData: [
        {
          label: '一级 1',
          children: [
            {
              label: '二级 1-1',
            },
          ],
        },
        {
          label: '一级 2',
          children: [
            {
              label: '二级 2-1',
              children: null,
            },
          ],
        },
        {
          label: '一级 3',
          children: [
            {
              label: '二级 3-1',
            },
          ],
        },
      ],
      organizationDefaultProps: {
        children: 'children',
        label: 'label',
      },
      starPic: this.starPic,
      hotData: [
        {
          sortNo: 1,
          tableNameCn: '',
          hot: '',
          star: '6',
        },
        {
          sortNo: 2,

          tableNameCn: '',
          hot: '',
          star: '5',
        },
        {
          sortNo: 3,
          tableNameCn: '',
          hot: '',
          star: '4',
        },
        {
          sortNo: 4,
          tableNameCn: '',
          hot: '',
          star: '3',
        },
        {
          sortNo: 5,
          tableNameCn: '',
          hot: '',
          star: '3',
        },
        {
          sortNo: 6,
          tableNameCn: '',
          hot: '',
          star: '2',
        },
        {
          sortNo: 7,
          tableNameCn: '',
          hot: '',
          star: '2',
        },
        {
          sortNo: 8,
          tableNameCn: '',
          hot: '',
          star: '1',
        },
      ],
      backOdpsImg: {
        backgroundImage:
          'url(' + odpsPhysicsImg + ' )',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
      },
      organizationSettingImg: {
        backgroundImage:
          'url(' + settingImg + ' )',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
      },
      backAdsImg: {
        backgroundImage:
          'url(' + adsPhysicsImg + ' )',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
      },
      backOther1Img: {
        backgroundImage:
          'url(' + other1PhysicsImg + ' )',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
      },
      backOther2Img: {
        backgroundImage:
          'url(' + other2PhysicsImg + ' )',
        backgroundRepeat: 'no-repeat',
        backgroundSize: '100% 100%',
      },
      dataPhysics: [],
      dataPhysicsTemp: [],
      dataQualitySummary: {
        dataQualityAllTablesSum: '0',
        liveTableRote: '0',
        dataQualityAllColumnsSum: '0',
        nationalStandardTablesSum: '0',
        dataAbnormalTablesSum: '0',
        delayTablesSum: '0',
        abnormalDataFlowsSum: '0',
        abnormalModelsSum: '0',
        abnormalBillsSum: '0',
        landMarkTablesSum: '0',
        abnormalBillsTime: '',
      },
      dataOrganizationSummary: {
        cateGoryName: '',
        primaryClassifyList: [],
        recordsNumber: [],
        storageSize: [],
        recordsUnit: '',
        storageUnit: '',
        tableNumUnit: '',
        tableNum: [],
      },
      dataOriginSummary: {
        cateGoryName: '',
        primaryClassifyList: [],
        recordsNumber: [],
        storageSize: [],
        recordsUnit: '',
        storageUnit: '',
        tableNumUnit: '',
        tableNum: [],
      },
      dataLabelsSummary: {
        cateGoryName: '',
        primaryClassifyList: [],
        recordsNumber: [],
        storageSize: [],
        recordsUnit: '',
        storageUnit: '',
      },
      importantOrganization: [
        {
          mainClassifyCode: '',
          primaryName: '',
          secondaryName: '',
          tableCount: '',
          yesterdayRecordsSum: '',
          allRecordsSum: '',
          dataUnit: '',
        },
      ],
      dataADSRealTime: [
        {
          tableNameCH: '',
          tableNameEN: '',
          tableTodaySum: '',
          tableAllSum: '',
        },
      ],
      dataFullRanking: {
        dataNameList: '',
        recordsNumberList: '',
      },
      dataIncrementalRanking: {
        dataNameList: '',
        recordsNumberList: '',
      },
      swiperOption: {
        slidesPerView: 6,
        spaceBetween: -20,
        slidesPerGroup: 6,
        loop: false,
        freeMode: true,
        loopFillGroupWithBlank: true,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      },
      dataQualityAllTablesSum:
        (window.dataQualitySummaryDict || {}).dataQualityAllTablesSum || '0',
      dataQualityAllColumnsSum:
        (window.dataQualitySummaryDict || {}).dataQualityAllColumnsSum || '0',
      nationalStandardTablesSum:
        (window.dataQualitySummaryDict || {}).nationalStandardTablesSum || '0',
      liveTableRote: (window.dataQualitySummaryDict || {}).liveTableRote || '0',
      abnormalModelsSum: (window.dataQualitySummaryDict || {}).abnormalModelsSum || '0',
      abnormalBillsSum: (window.dataQualitySummaryDict || {}).abnormalBillsSum || '0',
      landMarkTablesSum: (window.dataQualitySummaryDict || {}).landMarkTablesSum || '0',
      ElIconSearch,
    }
  },
  created() {
    this.getCategory()
    this.getDataQualitySummary()
    if (this.platFormType === '阿里') {
      this.getDayUseHeatTop8()
    }
    this.getTreeOrganization()
    this.getDataResourceInfo()
  },
  mounted() {
    this.getDataOrganizationEcharts()
    this.getDataOriginEcharts()
    this.getDataImportantOrganizationSwiper()
    if (this.platFormType === '阿里') {
      this.getDataADSRealTimeSwiper()
      this.getDataFullRankingEcharts()
      this.getDataRealTimeEcharts()
      this.isAddMonitor = '已控'
      this.searchButton(this.isAddMonitor)
    }
  },
  methods: {
    clearAllForm() {
      this.dataCenter = ''
      this.dataSource = ''
      this.monitorTableName = ''
      this.searchTableName = ''
      this.dataCenterList = []
      this.allFilters = {
        已控: [],
        待控: [],
      }
      if (this.platFormType === '阿里') {
        this.isAddMonitor = '已控'
        this.searchButton(this.isAddMonitor)
      }
      this.getDataResourceInfo()
    },
    decimal(num, v) {
      var vv = Math.pow(10, v)
      return Math.round(num * vv) / vv
    },
    // 分页
    handleSizeChange(val) {
      this.pageSize = val
      this.monitorTable = this.showMonitorTableData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.monitorTable = this.showMonitorTableData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    filterMethod(filter, filters) {
      let tableData = this.allMonitorTableData

      for (let key in filter) {
        filters[key] = filter[key]
      }
      tableData = this.filterHandler(filters, tableData)

      this.showMonitorTableData = tableData
      this.currentPage = 1
      this.monitorTable = tableData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
      this.totalCount = tableData.length
    },
    filterHandler(filters, tableData) {
      if (Array.isArray(filters.dataCenterName)) {
        if (filters.dataCenterName.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.dataCenterName.indexOf(item.dataCenterName) > -1
          )
        }
      }
      if (Array.isArray(filters.dataSourceName)) {
        if (filters.dataSourceName.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.dataSourceName.indexOf(item.dataSourceName) > -1
          )
        }
      }
      if (Array.isArray(filters.projectName)) {
        if (filters.projectName.length !== 0) {
          tableData = tableData.filter(
            (item) => filters.projectName.indexOf(item.projectName) > -1
          )
        }
      }
      return tableData
    },
    //备用
    sortChange(column) {
      const _this = this
      if (column.prop === 'nameCH') {
        _this.registerWorkflowShowData.sort(function (a, b) {
          if (column.order === 'ascending') {
            return a.nameCH < b.nameCH ? -1 : 1
          } else if (column.order === 'descending') {
            return a.nameCH < b.nameCH ? 1 : -1
          } else {
            return 0
          }
        })
        _this.monitorTable = _this.registerWorkflowShowData.slice(
          (_this.currentPage - 1) * _this.pageSize,
          _this.currentPage * _this.pageSize
        )
      }
    },
    // 获取当前table内容
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    getCategory: function () {
      return new Promise((resolve, reject) => {
        getDataBaseStatus(this.platFormType)
          .then((response) => {
            resolve(response)

            const arr = response.data || []
            const brr = arr.map((item, index) => {
              const nameArr = item.name ? item.name.split('_') : ['', '']
              const type = nameArr[0].toLowerCase()

              return {
                nameOne: nameArr[0],
                nameTwo: nameArr.length === 2 ? nameArr[1] : '',
                type,
                id: 'getWaterBall' + type + index,
                yIndex: index,
                ...item,
              }
            })

            this.dataPhysicsTemp = brr
            //获取数据后调用水波球对数据进行百分比展示
            this.$nextTick(() => {
              for (let i = 0; i < arr.length; i++) {
                //计算磁盘使用率
                let usageRate = parseFloat(
                  arr[i].usedCapacity / arr[i].bareCapacity
                ).toFixed(2)
                // let usageRate = 0.86;
                if (isNaN(usageRate) || usageRate <= 0) {
                  usageRate = 0
                }
                let res1 = formatGB(arr[i].usedCapacity)
                this.dataPhysicsTemp[i].usedCapacity = res1.number
                this.dataPhysicsTemp[i].usedUnit = res1.unit
                let res2 = formatGB(arr[i].bareCapacity)
                this.dataPhysicsTemp[i].bareCapacity = res2.number
                this.dataPhysicsTemp[i].bareUnit = res2.unit
                const item = this.dataPhysicsTemp[i]

                const sIndex = i % 4
                this.dataPhysicsTemp[i].sIndex = sIndex

                switch (sIndex) {
                  case 0:
                    this.getWaterBall(
                      [
                        {
                          value: usageRate,
                          itemStyle: {
                            topcolor: '#9885FB',
                            btmcolor: '#e6ccff',
                          },
                        },
                      ],
                      item.id
                    )
                    break
                  case 1:
                    this.getWaterBall(
                      [
                        {
                          value: usageRate,
                          itemStyle: {
                            topcolor: '#05B6A6',
                            btmcolor: '#76d2ba',
                          },
                        },
                      ],
                      item.id
                    )
                    break
                  case 2:
                    this.getWaterBall(
                      [
                        {
                          value: usageRate,
                          itemStyle: {
                            topcolor: '#3F8EDF',
                            btmcolor: '#8bd4ea',
                          },
                        },
                      ],
                      item.id
                    )
                    break
                  case 3:
                    this.getWaterBall(
                      [
                        {
                          value: usageRate,
                          itemStyle: {
                            topcolor: '#e0746a',
                            btmcolor: '#f8c5c5',
                          },
                        },
                      ],
                      item.id
                    )
                    break
                }
              }
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    getDataQualitySummary() {
      return new Promise((resolve, reject) => {
        getDataQualitySummary()
          .then((response) => {
            resolve(response)
            this.dataQualitySummary = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataOrganizationEcharts() {
      return new Promise((resolve, reject) => {
        getDataOrganizationEcharts()
          .then((response) => {
            resolve(response)
            let _this = this
            this.dataOrganizationSummary = response.data

            const recordsArr = response.data.recordsNumber
            const recordsData = recordsArr.map((item) => (item <= 1 ? 1 : item))

            const storageSizeArr = response.data.storageSize
            const storageSizeData = storageSizeArr.map((item) =>
              item <= 1 ? 1 : item
            )

            const tableNumArr = response.data.tableNum
            const tableNumData = tableNumArr.map((item) =>
              item <= 1 ? 1 : item
            )

            let myChart = this.$echarts.init(
              document.getElementById('dataOranizationOne'),
              null,
              { renderer: 'svg' }
            )
            let option = {
              title: {},
              tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'line',
                  lineStyle: {
                    color: '#00a7ff',
                    opacity: '0.2',
                    width: '50',
                    emphasis: {
                      barBorderRadius: [8, 8, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [8, 8, 0, 0],
                      label: {
                        show: true,
                      },
                    },
                  },
                },
                formatter: function (params) {
                  let html = params[0].name
                  const seriesName = params[0].seriesName

                  params.forEach((item) => {
                    if (seriesName === '记录数') {
                      html +=
                        `<br/><span style="width:10px;height:10px;margin-right: 5px;background:#40BEFF;display:inline-block;border-radius:50%"></span>` +
                        seriesName +
                        '：' +
                        recordsArr[params[0].dataIndex]
                    }
                    if (seriesName === '存储量') {
                      html +=
                        `<br/><span style="width:10px;height:10px;margin-right: 5px;background:#40BEFF;display:inline-block;border-radius:50%"></span>` +
                        seriesName +
                        '：' +
                        storageSizeArr[params[0].dataIndex]
                    }
                    if (seriesName === '表数量') {
                      html +=
                        `<br/><span style="width:10px;height:10px;margin-right: 5px;background:#40BEFF;display:inline-block;border-radius:50%"></span>` +
                        seriesName +
                        '：' +
                        tableNumArr[params[0].dataIndex]
                    }
                  })
                  return html
                },
              },
              toolbox: {
                show: true,
              },
              /* 标题 */
              legend: {
                selectedMode: 'single',
                data: [
                  {
                    name: '记录数',
                    icon: 'circle',
                  },
                  { name: '存储量', icon: 'circle' },
                  { name: '表数量', icon: 'circle' },
                ],
                textStyle: {
                  color: '#606266',
                  fontFamily: 'Microsoft YaHei',
                },
                x: '60%',
                top: 'top',
                paddingTop: '0',
                itemWidth: 10,
                itemGap: 10,
              },
              // x轴
              xAxis: {
                nameTextStyle: {
                  fontFamily: 'Microsoft YaHei',
                  color: '#606266',
                },
                data: response.data.primaryClassifyList,
                axisLabel: {
                  interval: '0',
                  formatter: function (v) {
                    let vStr =
                      v.substring(0, 5) === v ? v : v.substring(0, 5) + '...'
                    const reg = /^[0-9a-zA-Z]+$/
                    if (reg.test(v)) {
                      return v
                    } else if (v.length > 5) {
                      return (
                        vStr.substring(0, 3) +
                        '\n' +
                        vStr.substring(3, vStr.length)
                      )
                    } else if (v.length > 4) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 3) + '\n' + v.substring(3, v.length)
                    } else if (v.length > 3) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 2) + '\n' + v.substring(2, v.length)
                    } else {
                      return v
                    }
                  },
                },
              },
              calculable: true,
              // y轴
              yAxis: {
                type: 'log',
                // min: 0.001,
                splitLine: {
                  lineStyle: {
                    type: 'dashes',
                  },
                },

                axisLabel: {
                  interval: '0',
                  formatter: function (v) {
                    let vStr = v.toString()
                    if (v > 1 && vStr.length > 4) {
                      vStr = vStr.substring(0, vStr.length - 4) + 'w'
                    }
                    return vStr
                  },
                },
              },
              // 数据相关
              series: [
                {
                  name: '记录数',
                  type: 'bar',
                  data: recordsData.map(function (data) {
                    data = _this.decimal(data, 3)
                    return data
                  }),
                  color: '#40BEFF',
                  label: {
                    show: true,
                    position: 'top',
                    textStyle: {
                      color: 'black',
                    },
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [5, 5, 0, 0],
                    },
                    normal: {
                      position: 'top',
                      barBorderRadius: [5, 5, 0, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },
                {
                  name: '存储量',
                  type: 'bar',
                  data: storageSizeData.map(function (data) {
                    data = _this.decimal(data, 3)
                    return data
                  }),

                  color: '#40BEFF',
                  label: {
                    show: true,
                    position: 'top',
                    textStyle: {
                      color: 'black',
                    },
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [5, 5, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [5, 5, 0, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },
                {
                  name: '表数量',
                  type: 'bar',
                  data: tableNumData.map(function (data) {
                    data = _this.decimal(data, 3)
                    return data
                  }),

                  color: '#40BEFF',
                  label: {
                    show: true,
                    position: 'top',
                    textStyle: {
                      color: 'black',
                    },
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [5, 5, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [5, 5, 0, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },
              ],
              barWidth: '40%',
            }
            myChart.setOption(option)
            myChart.getZr().on('click', (params) => {
              const pointPixel = [params.offsetX, params.offsetY]
              if (myChart.containPixel('grid', pointPixel)) {
                const pointGrid = myChart.convertFromPixel(
                  { seriesIndex: 0 },
                  pointPixel
                )
                const xIndex = pointGrid[0]
                const op = myChart.getOption()
                const primaryClassifyCh = op.xAxis[0].data[xIndex]
                this.$router.push({
                  name: 'formOrganizationIndex',
                  query: {
                    clickMainClassify: response.data.cateGoryName,
                    clickPrimaryClassifyCh: primaryClassifyCh,
                  },
                })
              }
            })
            myChart.on('legendselectchanged', function (params) {
              const recordUnit = document.getElementById(
                'dataOrganizationRecordsUnit'
              )
              const storageUnit = document.getElementById(
                'dataOrganizationStorageUnit'
              )

              const tableUnit = document.getElementById(
                'dataOrganizationTableUnit'
              )
              if (params.name === '存储量') {
                recordUnit.hidden = true
                storageUnit.hidden = false
                tableUnit.hidden = true
              } else if (params.name === '记录数') {
                recordUnit.hidden = false
                storageUnit.hidden = true
                tableUnit.hidden = true
              } else {
                recordUnit.hidden = true
                storageUnit.hidden = true
                tableUnit.hidden = false
              }
            })

            window.addEventListener('resize', function () {
              myChart.resize()
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataOriginEcharts() {
      return new Promise((resolve, reject) => {
        getDataOriginEcharts()
          .then((response) => {
            resolve(response)
            let _this = this
            this.dataOriginSummary = response.data

            const recordsArr = response.data.recordsNumber
            const recordsData = recordsArr.map((item) => (item <= 1 ? 1 : item))

            const storageSizeArr = response.data.storageSize
            const storageSizeData = storageSizeArr.map((item) =>
              item <= 1 ? 1 : item
            )

            const tableNumArr = response.data.tableNum
            const tableNumData = tableNumArr.map((item) =>
              item <= 1 ? 1 : item
            )

            let myChart = this.$echarts.init(
              document.getElementById('dataOranizationTwo'),
              null,
              { renderer: 'svg' }
            )
            let option = {
              title: {},
              tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'line',
                  lineStyle: {
                    color: '#fc0000',
                    opacity: '0.2',
                    width: '50',
                    emphasis: {
                      barBorderRadius: [8, 8, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [8, 8, 0, 0],
                      label: {
                        show: true,
                      },
                    },
                  },
                },
                formatter: function (params) {
                  let html = params[0].name
                  const seriesName = params[0].seriesName

                  params.forEach((item) => {
                    if (seriesName === '记录数') {
                      html +=
                        `<br/><span style="width:10px;height:10px;margin-right: 5px;background:#F47171;display:inline-block;border-radius:50%"></span>` +
                        params[0].seriesName +
                        '：' +
                        recordsArr[params[0].dataIndex]
                    }
                    if (seriesName === '存储量') {
                      html +=
                        `<br/><span style="width:10px;height:10px;margin-right: 5px;background:#F47171;display:inline-block;border-radius:50%"></span>` +
                        params[0].seriesName +
                        '：' +
                        storageSizeArr[params[0].dataIndex]
                    }
                    if (seriesName === '表数量') {
                      html +=
                        `<br/><span style="width:10px;height:10px;margin-right: 5px;background:#F47171;display:inline-block;border-radius:50%"></span>` +
                        params[0].seriesName +
                        '：' +
                        tableNumArr[params[0].dataIndex]
                    }
                  })
                  return html
                },
              },
              toolbox: {
                show: true,
              },
              /* 标题 */
              legend: {
                selectedMode: 'single',
                data: [
                  {
                    name: '记录数',
                    icon: 'circle',
                  },
                  { name: '存储量', icon: 'circle' },
                  {
                    name: '表数量',
                    icon: 'circle',
                  },
                ],

                x: '60%',
                top: 'top',
                paddingTop: '0',
                itemWidth: 10,
                itemGap: 10,
              },
              // x轴
              xAxis: {
                data: response.data.primaryClassifyList,
                axisLabel: {
                  interval: '0',
                  formatter: function (v) {
                    let vStr =
                      v.substring(0, 5) === v ? v : v.substring(0, 5) + '...'
                    const reg = /^[0-9a-zA-Z]+$/
                    if (reg.test(v)) {
                      return v
                    } else if (v.length > 5) {
                      return (
                        vStr.substring(0, 3) +
                        '\n' +
                        vStr.substring(3, vStr.length)
                      )
                    } else if (v.length > 4) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 3) + '\n' + v.substring(3, v.length)
                    } else if (v.length > 3) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 2) + '\n' + v.substring(2, v.length)
                    } else {
                      return v
                    }
                  },
                },
              },
              calculable: true,
              // y轴
              yAxis: {
                type: 'log',
                //  min: 0.001,
                splitLine: {
                  lineStyle: {
                    type: 'dashes',
                  },
                },

                axisLabel: {
                  interval: '0',
                  formatter: function (v) {
                    let vStr = v.toString()
                    if (v > 1 && vStr.length > 4) {
                      vStr = vStr.substring(0, vStr.length - 4) + 'w'
                    }
                    return vStr
                  },
                },
              },
              // 数据相关
              series: [
                {
                  name: '记录数',
                  type: 'bar',
                  data: recordsData.map(function (data) {
                    data = _this.decimal(data, 3)
                    return data
                  }),
                  color: '#F47171',
                  label: {
                    show: true,
                    position: 'top',
                    textStyle: {
                      color: 'black',
                    },
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [5, 5, 0, 0],
                    },
                    normal: {
                      position: 'top',
                      barBorderRadius: [5, 5, 0, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },

                {
                  name: '存储量',
                  type: 'bar',
                  data: storageSizeData.map(function (data) {
                    data = _this.decimal(data, 3)
                    return data
                  }),
                  color: '#F47171',
                  label: {
                    show: true,
                    position: 'top',
                    textStyle: {
                      color: 'black',
                    },
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [5, 5, 0, 0],
                    },
                    normal: {
                      position: 'top',
                      barBorderRadius: [5, 5, 0, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },

                {
                  name: '表数量',
                  type: 'bar',

                  data: tableNumData.map(function (data) {
                    data = _this.decimal(data, 3)
                    return data
                  }),
                  color: '#F47171',
                  label: {
                    show: true,
                    position: 'top',
                    textStyle: {
                      color: 'black',
                    },
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [5, 5, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [5, 5, 0, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },
              ],
              barWidth: '40%',
            }

            myChart.setOption(option)

            myChart.getZr().on('click', (params) => {
              const pointPixel = [params.offsetX, params.offsetY]
              if (myChart.containPixel('grid', pointPixel)) {
                const pointGrid = myChart.convertFromPixel(
                  { seriesIndex: 0 },
                  pointPixel
                )
                const xIndex = pointGrid[0]
                const op = myChart.getOption()
                const primaryClassifyCh = op.xAxis[0].data[xIndex]
                this.$router.push({
                  name: 'formOrganizationIndex',
                  query: {
                    clickMainClassify: response.data.cateGoryName,
                    clickPrimaryClassifyCh: primaryClassifyCh,
                  },
                })
              }
            })
            myChart.on('legendselectchanged', function (params) {
              const recordUnit = document.getElementById(
                'dataOriginRecordsUnit'
              )
              const storageUnit = document.getElementById(
                'dataOriginStorageUnit'
              )
              const tableUnit = document.getElementById('dataOriginTableUnit')

              if (params.name === '存储量') {
                recordUnit.hidden = true
                storageUnit.hidden = false
                tableUnit.hidden = true
              } else if (params.name === '记录数') {
                recordUnit.hidden = false
                storageUnit.hidden = true
                tableUnit.hidden = true
              } else {
                recordUnit.hidden = true
                storageUnit.hidden = true
                tableUnit.hidden = false
              }
            })

            window.addEventListener('resize', function () {
              myChart.resize()
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataFullRankingEcharts() {
      return new Promise((resolve, reject) => {
        getDataFullRankingEcharts()
          .then((response) => {
            resolve(response)
            this.dataFullRanking = response.data
            let myChart4 = this.$echarts.init(
              document.getElementById('dataRankingOne'),
              null,
              { renderer: 'svg' }
            )
            this.$nextTick(() => {
              myChart4.resize()
            })
            myChart4.setOption({
              title: {
                text: '全量数据量排行',
                subtext: '(注：全量数据前五排名，单位：亿条)',
                x: 'center',
              },
              grid: {
                x: '15%',
                y: '15%',
              },
              tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'line',
                  lineStyle: {
                    color: '#00d3a4',
                    opacity: '0.2',
                    width: '35',
                    emphasis: {
                      barBorderRadius: [8, 8, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [8, 8, 0, 0],
                      label: {
                        show: true,
                      },
                    },
                  },
                },
              },
              toolbox: {
                show: true,
              },
              legend: {},
              xAxis: {
                type: 'value',
                splitLine: {
                  lineStyle: {
                    type: 'dashes',
                  },
                },
              },
              calculable: true,
              yAxis: {
                data: response.data.dataNameList,
                axisLabel: {
                  interval: '0',
                  formatter(v) {
                    // let vStr = v.replace()
                    let vStr =
                      v.substring(0, 5) === v ? v : v.substring(0, 5) + '...'
                    const reg = /^[0-9a-zA-Z]+$/
                    if (reg.test(v)) {
                      return v
                    } else if (v.length > 5) {
                      return (
                        vStr.substring(0, 3) +
                        '\n' +
                        vStr.substring(3, vStr.length)
                      )
                    } else if (v.length > 4) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 3) + '\n' + v.substring(3, v.length)
                    } else if (v.length > 3) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 2) + '\n' + v.substring(2, v.length)
                    } else {
                      return v
                    }
                  },
                },
              },
              series: [
                {
                  type: 'bar',
                  data: response.data.recordsNumberList,
                  color: '#49D3A4',
                  label: {
                    show: false,
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [0, 5, 5, 0],
                    },
                    normal: {
                      position: 'top',
                      barBorderRadius: [0, 5, 5, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },
              ],
              barWidth: '40%',
            })
            window.addEventListener('resize', function () {
              myChart4.resize()
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataRealTimeEcharts() {
      return new Promise((resolve, reject) => {
        getDataRealTimeEcharts()
          .then((response) => {
            resolve(response)
            this.dataIncrementalRanking = response.data
            let myChart4 = this.$echarts.init(
              document.getElementById('dataRankingTwo'),
              null,
              { renderer: 'svg' }
            )
            this.$nextTick(() => {
              myChart4.resize()
            })
            myChart4.setOption({
              title: {
                text: '增量数据量排行',
                subtext: '(注：增量数据量前五排名，单位：亿条)',
                x: 'center',
              },
              grid: {
                x: '15%',
                y: '15%',
              },
              tooltip: {
                trigger: 'axis',
                axisPointer: {
                  type: 'line',
                  lineStyle: {
                    color: '#00a7ff',
                    opacity: '0.2',
                    width: '35',
                    emphasis: {
                      barBorderRadius: [8, 8, 0, 0],
                    },
                    normal: {
                      barBorderRadius: [8, 8, 0, 0],
                      label: {
                        show: true,
                      },
                    },
                  },
                },
              },
              toolbox: {
                show: true,
              },
              legend: {},
              xAxis: {
                type: 'value',
                splitLine: {
                  lineStyle: {
                    type: 'dashes',
                  },
                },
              },
              calculable: true,
              yAxis: {
                data: response.data.dataNameList,
                axisLabel: {
                  interval: '0',
                  formatter(v) {
                    let vStr =
                      v.substring(0, 5) === v ? v : v.substring(0, 5) + '...'
                    const reg = /^[0-9a-zA-Z]+$/
                    if (reg.test(v)) {
                      return v
                    } else if (v.length > 5) {
                      return (
                        vStr.substring(0, 3) +
                        '\n' +
                        vStr.substring(3, vStr.length)
                      )
                    } else if (v.length > 4) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 3) + '\n' + v.substring(3, v.length)
                    } else if (v.length > 3) {
                      // return vStr.replace(/.{2}(?!$)/g, (a) => a + '\n');
                      return v.substring(0, 2) + '\n' + v.substring(2, v.length)
                    } else {
                      return v
                    }
                    // return params.replace(/.{5}(?!$)/g, (a) => a + '\n')
                    // return params;
                  },
                },
              },
              series: [
                {
                  type: 'bar',
                  data: response.data.recordsNumberList,
                  color: '#40BEFF',
                  label: {
                    show: false,
                  },
                  itemStyle: {
                    emphasis: {
                      barBorderRadius: [0, 5, 5, 0],
                    },
                    normal: {
                      position: 'top',
                      barBorderRadius: [0, 5, 5, 0],
                      label: {
                        show: false,
                      },
                    },
                  },
                },
              ],
              barWidth: '40%',
            })
            window.addEventListener('resize', function () {
              myChart4.resize()
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataImportantOrganizationSwiper() {
      return new Promise((resolve, reject) => {
        getDataImportantOrganizationSwiper()
          .then((response) => {
            resolve(response)
            this.importantOrganization = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataADSRealTimeSwiper() {
      return new Promise((resolve, reject) => {
        getDataADSRealTimeSwiper()
          .then((response) => {
            resolve(response)
            this.dataADSRealTime = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDayUseHeatTop8() {
      return new Promise((resolve, reject) => {
        getDayUseHeatTop8()
          .then((response) => {
            this.hotData = response.data

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    swiperButtonPrevEnter(obj) {
      let dom = obj.currentTarget

      dom.style.background = 'url(' + preHoverPic + ') center center no-repeat'
      dom.style.backgroundSize = '16px 16px'
      dom.style.left = '0'
    },
    swiperButtonPrevLeave(obj) {
      let dom = obj.currentTarget
      dom.style.background = 'url(' + prePic + ') center center no-repeat'
      dom.style.backgroundSize = '16px 16px'
      dom.style.left = '0'
    },
    swiperButtonNextEnter(obj) {
      let dom = obj.currentTarget

      dom.style.background = 'url(' + nextHoverPic + ') center center no-repeat'
      dom.style.backgroundSize = '16px 16px'
      dom.style.right = '0'
    },
    swiperButtonNextLeave(obj) {
      let dom = obj.currentTarget
      dom.style.background = 'url(' + nextPic + ') center center no-repeat'
      dom.style.backgroundSize = '16px 16px'
      dom.style.right = '0'
    },
    slideEnter(obj) {
      obj.currentTarget.style.boxShadow = '0 1px 25px #CBCCCD'
      obj.currentTarget.style.position = 'absolute'
      obj.currentTarget.style.top = '15%'
      // obj.currentTarget.style.borderRadius = '5px'
      // obj.currentTarget.style.backgroundColor = 'white'
      obj.currentTarget.style.cursor = 'pointer'
      let child = obj.currentTarget.children
      child[0].style.textAlign = 'center'
      // child[0].style.background = 'linear-gradient(to right,#0FB0F4,#5B88F7) center center no-repeat'
      child[0].style.backgroundSize = 'cover'
      child[0].style.borderRadius = '5px 5px 0 0'
      // child[0].style.color = 'white'
    },
    slideLeave(obj) {
      obj.currentTarget.style.height = '90%'
      obj.currentTarget.style.width = '80%'
      obj.currentTarget.style.boxShadow = '0 1px 5px #CBCCCD'
      obj.currentTarget.style.position = 'absolute'
      obj.currentTarget.style.top = '20%'
      // obj.currentTarget.style.borderRadius = '0'
      // obj.currentTarget.style.backgroundColor = '#F7F8FA'
      let child = obj.currentTarget.children
      child[0].style.textAlign = 'center'
      // child[0].style.background = 'linear-gradient(to right, #E8EFFB,#DEEAFA)'
      child[0].style.borderRadius = '0 0 0 0'
      // child[0].style.color = 'black'
    },
    tableHeaderColor({ row, column, rowIndex, columnIndex }) {
      return 'background-color:#E9ECF2'
    },
    slideClick(mainClassifyCode, primaryName, secondaryName) {
      this.$router.push({
        name: 'formOrganizationIndex',
        query: {
          clickMainClassify: mainClassifyCode,
          clickPrimaryClassifyCh: primaryName,
          clickSecondaryClassifyCh: secondaryName,
        },
      })
    },
    getTreeOrganization() {
      return new Promise((resolve, reject) => {
        getTreeOrganization()
          .then((response) => {
            resolve(response)
            this.organizationTreeData = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDataResourceInfo() {
      return new Promise((resolve, reject) => {
        getTableInfo()
          .then((response) => {
            resolve(response)
            this.dataResourceList = response.data
            for (let i = 0; i < response.data.length; i++) {
              let dataResourceTemp = response.data[i]
              if (
                this.platFormType === '阿里' &&
                dataResourceTemp.resType === 'ads'
              ) {
                if (this.dataCenterList.length === 0) {
                  this.dataCenterList.push(dataResourceTemp)
                } else {
                  for (let j = 0; j < this.dataCenterList.length; j++) {
                    if (
                      dataResourceTemp.centerId ===
                      this.dataCenterList[i].centerId
                    ) {
                      break
                    }
                    this.dataCenterList.push(dataResourceTemp)
                  }
                }
              } else if (
                this.platFormType === '华为' &&
                dataResourceTemp.resType === 'hbase'
              ) {
                this.dataCenterList.push(dataResourceTemp)
              }
            }

            this.searchButton('待控', true)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 对象去重
    unique(arr) {
      const res = new Map()
      return arr.filter(
        (arr) => !res.has(arr.centerId) && res.set(arr.centerId, 1)
      )
    },
    handleNodeClick(data, Node, treeNode) {
      // 当点击一级分类对应的节点时，获取主分类label和一级label,之后查询对应的所有二级分类中文名
      if (data.children === null) {
        let labelString = data.label
        let parentLabel = Node.parent.data.label
        return new Promise((resolve, reject) => {
          handleNodeClick(parentLabel, labelString)
            .then((response) => {
              resolve(response)
              this.classItemList = response.data
              this.classItemListCopy = this.$deepcopy(this.classItemList)
              console.log(this.classItemList)
              // 使获取到的alreadyInserted值，和classItemListSelect保持一致
              for (let i = 0; i < this.classItemList.length; i++) {
                for (let j = 0; j < this.classItemListSelect.length; j++) {
                  if (
                    this.classItemList[i].secondaryClassifyCH ==
                      this.classItemListSelect[j].secondaryClassifyCH &&
                    this.classItemList[i].primaryClassifyCH ==
                      this.classItemListSelect[j].primaryClassifyCH
                  ) {
                    this.classItemList[i].alreadyInserted = true
                    break
                  } else {
                    this.classItemList[i].alreadyInserted = false
                  }
                }
              }
            })
            .catch((error) => {
              reject(error)
            })
        })
      }
    },
    // 获取所有已选中的重点分类数据
    getAllClassifyInformationTable() {
      return new Promise((resolve, reject) => {
        getAllClassifyInformationTable()
          .then((response) => {
            resolve(response)
            this.classItemListSelect = response.data
            let index
            for (let i = 0; i < this.classItemListSelect.length; i++) {
              let secondaryClassifyCH =
                this.classItemListSelect[i].secondaryClassifyCH
              if (
                (secondaryClassifyCH == null || secondaryClassifyCH == '') &&
                (this.classItemListSelect[i].primaryClassifyCH == null ||
                  this.classItemListSelect[i].primaryClassifyCH == '')
              ) {
                index = i
                this.classItemListSelect.splice(index, 1)
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    focusOrganizationSetting() {
      this.organizationDialogVisible = true
      this.getAllClassifyInformationTable()
    },
    handleClose(tag, targetTags) {
      let index
      for (let i = 0; i < targetTags.length; i++) {
        if (
          targetTags[i].secondaryClassifyCH === tag.secondaryClassifyCH &&
          targetTags[i].primaryClassifyCH == tag.primaryClassifyCH
        ) {
          index = i
          break
        }
      }
      for (let i = 0; i < this.classItemList.length; i++) {
        if (
          this.classItemList[i].secondaryClassifyCH ===
            tag.secondaryClassifyCH &&
          this.classItemList[i].primaryClassifyCH === tag.primaryClassifyCH
        ) {
          this.$nextTick(() => {
            this.classItemList[i].alreadyInserted = false
          })
        }
      }
      this.$nextTick(() => {
        targetTags.splice(index, 1)
      })
    },
    spanClick(data) {
      data.alreadyInserted = data.alreadyInserted !== true
      if (data.alreadyInserted == true) {
        for (let i = 0; i < this.classItemListCopy.length; i++) {
          if (
            this.classItemListCopy[i].secondaryClassifyCH ==
              data.secondaryClassifyCH &&
            this.classItemListCopy[i].primaryClassifyCH ==
              data.primaryClassifyCH
          ) {
            this.classItemListSelect.push(this.classItemListCopy[i])
          }
        }
      } else {
        this.handleClose(data, this.classItemListSelect)
      }
    },
    // 添加需要监控的重点分类
    addOrganizationDialog() {
      // 将要插入的重点分类信息插入到数据库中
      return new Promise((resolve, reject) => {
        addOrganizationDialog(this.classItemListSelect)
          .then((response) => {
            resolve(response)
            this.sendMessage(response.message, 'info')
            this.getDataImportantOrganizationSwiper()
            this.organizationDialogVisible = false
          })
          .catch((error) => {
            this.classItemList = []
            reject(error)
            this.organizationDialogVisible = false
          })
      })
    },
    // 弹出对应页面
    visitOther(obj) {
      this.$router.push(obj)
    },
    // 异常工作流
    abnormalModels(obj) {
      const routeData = this.$router.resolve({
        name: 'dataworkMonitor',
        query: {
          status: '运行失败',
        },
      })
      let dataGovernaceWeb = window.apiHostSetting.VUE_APP_DATAGOVERNACEMAINWEB

      window.open(
        dataGovernaceWeb +
          '?src=' +
          encodeURIComponent(
            window.protocol + window.location.host + routeData.href
          ) +
          '&title=工作流监控',
        '_blank'
      )
    },
    // 异常链路跳转
    visitAbnormalBills(obj) {
      this.$router.push(obj)
    },
    // 遍历参数，给参数编码，返回处理过的url
    handleUrl(url, param) {
      for (let i = 0; i < param.length; i++) {
        if (i !== 0) {
          url += '&'
        }
        url += param[i].key + '=' + encodeURIComponent(param[i].value)
      }
      return url
    },
    // 获取某段url的参数（query为url，param为参数名称）
    getParameter(query, param) {
      const iLen = param.length
      let iStart = query.indexOf(param)
      if (iStart === -1) {
        return ''
      }
      iStart += iLen + 1
      const isEnd = query.indexOf('&', iStart)
      if (isEnd === -1) {
        return query.substring(iStart)
      }
      return query.substring(iStart, isEnd)
    },
    changeDataCenter(data) {
      this.dataSourceList = []
      this.dataSource = ''
      let dataBaseType
      if (this.platFormType === '阿里') {
        dataBaseType = 'ads'
      } else if (this.platFormType === '华为') {
        dataBaseType = 'hbase'
      }
      console.log(data)
      for (let i = 0; i < this.dataResourceList.length; i++) {
        if (
          this.dataResourceList[i].centerId === data.split('||')[0] &&
          this.dataResourceList[i].status === 0
        ) {
          this.dataSourceList.push(this.dataResourceList[i])
        }
      }
      // for (let i = 0; i < this.dataResourceList.length; i++) {
      //     if (this.dataResourceList[i].pId === data.split('||')[0] + dataBaseType && this.dataResourceList[i].iconSkin === 'resource') {
      //         this.dataSourceList.push(this.dataResourceList[i]);
      //     }
      // }
    },
    async searchButton(isAddMonitor, flag, showTip) {
      let _this = this
      if (_this.loading1[isAddMonitor]) {
        _this.sendMessage('正在查询中，请稍后再试', 'warning')
        return
      }
      _this.currentPage = 1
      let dataCenterId = _this.dataCenter.split('||')[0]
      let dataCenterName = _this.dataCenter.split('||')[1]
      if (!dataCenterId) {
        dataCenterId = ''
        dataCenterName = ''
      }
      let dataSourceId = _this.dataSource.split('||')[0]
      let dataSourceName = _this.dataSource.split('||')[1]
      if (!dataSourceId) {
        dataSourceId = ''
        dataSourceName = ''
      }
      let tableName
      let list = []
      if (isAddMonitor === '已控') {
        tableName = _this.monitorTableName
      } else if (isAddMonitor === '待控') {
        tableName = _this.searchTableName
        _this.unMonitoredData = []
      }
      _this.loading1[isAddMonitor] = true
      if (!dataCenterId && !dataSourceId && isAddMonitor === '待控') {
        for (let i = 0; i < _this.dataCenterList.length; i++) {
          for (let j = 0; j < _this.dataResourceList.length; j++) {
            if (
              _this.dataResourceList[j].centerId.indexOf(
                _this.dataCenterList[i].centerId
              ) !== -1 &&
              _this.dataResourceList[j].status === 1
            ) {
              list.push(
                _this.queryAllTable(
                  tableName,
                  _this.dataCenterList[i].centerId,
                  _this.dataCenterList[i].centerName,
                  _this.dataResourceList[j].resId,
                  _this.dataResourceList[j].resName,
                  isAddMonitor
                )
              )
              // if (_this.platFormType === '阿里' && _this.dataResourceList[j].pId.indexOf('ads') !== -1) {
              //     list.push(_this.queryAllTable(tableName, _this.dataCenterList[i].id, _this.dataCenterList[i].name.split('(')[0], _this.dataResourceList[j].id, _this.dataResourceList[j].name, isAddMonitor));
              // } else if (_this.platFormType === '华为' && _this.dataResourceList[j].pId.indexOf('hbase') !== -1) {
              //     list.push(_this.queryAllTable(tableName, _this.dataCenterList[i].id, _this.dataCenterList[i].name.split('(')[0], _this.dataResourceList[j].id, _this.dataResourceList[j].name, isAddMonitor));
              // }
            }
          }
        }
      } else if (dataCenterId && !dataSourceId && isAddMonitor === '待控') {
        for (let j = 0; j < _this.dataResourceList.length; j++) {
          if (
            _this.dataResourceList[j].pId.indexOf(dataCenterId) !== -1 &&
            _this.dataResourceList[j].iconSkin === 'resource'
          ) {
            list.push(
              _this.queryAllTable(
                tableName,
                dataCenterId,
                dataCenterName,
                _this.dataResourceList[j].resId,
                _this.dataResourceList[j].resName,
                isAddMonitor
              )
            )
            // if (_this.platFormType === '阿里' && _this.dataResourceList[j].pId.indexOf('ads') !== -1) {
            //     list.push(_this.queryAllTable(tableName, dataCenterId, dataCenterName.split('(')[0], _this.dataResourceList[j].id, _this.dataResourceList[j].name, isAddMonitor));
            // } else if (_this.platFormType === '华为' && _this.dataResourceList[j].pId.indexOf('hbase') !== -1) {
            //     list.push(_this.queryAllTable(tableName, dataCenterId, dataCenterName.split('(')[0], _this.dataResourceList[j].id, _this.dataResourceList[j].name, isAddMonitor));
            // }
          }
        }
      } else if (isAddMonitor === '待控') {
        list.push(
          _this.queryAllTable(
            tableName,
            dataCenterId,
            dataCenterName,
            dataSourceId,
            dataSourceName,
            isAddMonitor
          )
        )
      } else if (isAddMonitor === '已控') {
        list.push(_this.queryAllTable(tableName, '', '', '', '', isAddMonitor))
      }
      let result = await Promise.all(list)
      _this.loading1[isAddMonitor] = false
      if (isAddMonitor === '已控') {
        _this.handleFilter(_this.monitoredData, _this.monitoredFilters)
        if (_this.$refs.dataCenterName) {
          _this.$refs.dataCenterName[0].columnConfig.filteredValue = []
          _this.$refs.dataSourceName[0].columnConfig.filteredValue = []
          _this.$refs.projectName[0].columnConfig.filteredValue = []
        }
      } else if (isAddMonitor === '待控') {
        _this.handleFilter(_this.unMonitoredData, _this.unMonitoredFilters)
        if (_this.$refs.dataCenterName) {
          _this.$refs.dataCenterName[1].columnConfig.filteredValue = []
          _this.$refs.dataSourceName[1].columnConfig.filteredValue = []
          _this.$refs.projectName[1].columnConfig.filteredValue = []
        }
      }
      if (!flag) {
        if (isAddMonitor === '已控') {
          _this.allMonitorTableData = _this.monitoredData
        } else if (isAddMonitor === '待控') {
          _this.allMonitorTableData = _this.unMonitoredData
        }
        _this.showMonitorTableData = _this.allMonitorTableData
        _this.currentPage = 1
        _this.monitorTable = _this.showMonitorTableData.slice(
          (_this.currentPage - 1) * _this.pageSize,
          _this.currentPage * _this.pageSize
        )
        _this.totalCount = _this.showMonitorTableData.length
        if (showTip) {
          _this.sendMessage('查询成功', 'success')
        }
      }
    },
    queryAllTable(
      tableName,
      dataCenterId,
      dataCenterName,
      dataSourceId,
      dataSourceName,
      isAddMonitor
    ) {
      let _this = this
      let dataBaseType
      if (_this.platFormType === '阿里') {
        dataBaseType = 'ADS'
      } else if (_this.platFormType === '华为') {
        dataBaseType = 'HBASE'
      }
      return new Promise((resolve, reject) => {
        searchRealTable(
          dataBaseType,
          tableName,
          isAddMonitor,
          dataCenterId,
          dataCenterName,
          dataSourceId,
          dataSourceName
        )
          .then((response) => {
            resolve(response)
            if (isAddMonitor === '已控') {
              _this.monitoredData = response.data
            } else if (isAddMonitor === '待控') {
              _this.unMonitoredData = _this.unMonitoredData.concat(
                response.data
              )
            }
          })
          .catch((error) => {
            reject(error)
            _this.loading1[isAddMonitor] = false
          })
      })
    },
    handleFilter(data, filters) {
      let dataCenterName = []
      for (let i = 0; i < data.length; i++) {
        if (dataCenterName.indexOf(data[i].dataCenterName) < 0) {
          dataCenterName.push(data[i].dataCenterName)
        }
      }
      filters.dataCenterName = new Array()
      for (let i = 0; i < dataCenterName.length; i++) {
        let obj = new Object()
        obj.text = dataCenterName[i]
        obj.value = dataCenterName[i]
        filters.dataCenterName.push(obj)
      }
      let dataSourceName = []
      for (let i = 0; i < data.length; i++) {
        if (dataSourceName.indexOf(data[i].dataSourceName) < 0) {
          dataSourceName.push(data[i].dataSourceName)
        }
      }
      filters.dataSourceName = new Array()
      for (let i = 0; i < dataSourceName.length; i++) {
        let obj = new Object()
        obj.text = dataSourceName[i]
        obj.value = dataSourceName[i]
        filters.dataSourceName.push(obj)
      }
      let projectName = []
      for (let i = 0; i < data.length; i++) {
        if (projectName.indexOf(data[i].projectName) < 0) {
          projectName.push(data[i].projectName)
        }
      }
      filters.projectName = new Array()
      for (let i = 0; i < projectName.length; i++) {
        let obj = new Object()
        obj.text = projectName[i]
        obj.value = projectName[i]
        filters.projectName.push(obj)
      }
    },
    // 删除选定的表名，可多选
    deleteAddTable() {
      let _this = this
      if (_this.multipleSelection.length === 0) {
        this.sendMessage('请选择已控项删除', 'warning')
        return
      }
      _this
        .$confirm('此操作将删除该表的监控，是否继续？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
        .then(() => {
          return new Promise((resolve, reject) => {
            delRealTableList(_this.multipleSelection)
              .then((response) => {
                resolve(response)
                _this.multipleSelection = []
                _this.sendMessage(response.data, 'success')
                _this.searchButton(_this.isAddMonitor)
                _this.getDataADSRealTimeSwiper()
                _this.updatedMonitoredTable = 1
              })
              .catch((error) => {
                _this.getDataADSRealTimeSwiper()
                _this.searchButton(this.isAddMonitor)
                reject(error)
              })
          })
        })
        .catch(() => {
          this.sendMessage('已取消删除', 'info')
        })
    },
    updateMonitorTable(event, row) {
      let data = []
      data.push(row)
      this.addRealTable(data, '')
      //this.updatedMonitoredTable = 1;
    },
    addRealTable(data, monitorType) {
      // console.log(data);
      if (monitorType) {
        this.updatedMonitoredTable = 1
      }
      if (this.multipleSelection.length === 0 && monitorType) {
        this.sendMessage('请选择待控项添加', 'warning')
        return
      }
      for (let i = 0; i < data.length; i++) {
        if (!data[i].tableNameCH) {
          this.sendMessage('添加中文表名才可添加', 'error')
          return
        }
      }
      // 将要插入的重点分类信息插入到数据库中
      return new Promise((resolve, reject) => {
        addRealTable(data, monitorType)
          .then((response) => {
            resolve(response)
            this.getDataADSRealTimeSwiper()
            if (monitorType !== '') {
              this.multipleSelection = []
              this.searchButton(this.isAddMonitor)
              this.updatedMonitoredTable = 1
              this.sendMessage(response.data, 'success')
            }
          })
          .catch((error) => {
            if (monitorType !== '') {
              this.multipleSelection = []
              this.getDataADSRealTimeSwiper()
              this.searchButton(this.isAddMonitor)
              reject(error)
            }
          })
      })
    },
    cleanOrganizationDialog() {
      this.organizationDialogVisible = false
      this.classItemList = []
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    tableRowClass({ row, rowIndex }) {
      if (this.multipleSelection.includes(row)) {
        return 'current-row'
      }
      if (rowIndex % 2 !== 0) {
        return 'bgf8f9fc'
      } else {
        return ''
      }
    },
    // 获取水波球方法
    getWaterBall(data, id) {
      let option
      let normalval = 0.8
      let myChart = this.$echarts.init(document.getElementById(id))
      if (data[0].value > normalval) {
        option = {
          // x轴
          xAxis: {
            show: false, // 不显示
          },
          // y轴
          yAxis: {
            show: false, // 不显示
          },
          grid: {
            top: '0.5%',
            right: '40',
            bottom: '2.5%',
            left: 0,
          },
          series: [
            {
              name: '磁盘使用率',
              type: 'liquidFill',
              radius: '90%', // 半径大小
              center: ['50%', '50%'], // 布局位置
              data: [data[0].value, normalval],
              shape:
                'path://M367.855,428.202c-3.674-1.385-7.452-1.966-11.146-1.794c0.659-2.922,0.844-5.85,0.58-8.719 c-0.937-10.407-7.663-19.864-18.063-23.834c-10.697-4.043-22.298-1.168-29.902,6.403c3.015,0.026,6.074,0.594,9.035,1.728 c13.626,5.151,20.465,20.379,15.32,34.004c-1.905,5.02-5.177,9.115-9.22,12.05c-6.951,4.992-16.19,6.536-24.777,3.271 c-13.625-5.137-20.471-20.371-15.32-34.004c0.673-1.768,1.523-3.423,2.526-4.992h-0.014c0,0,0,0,0,0.014 c4.386-6.853,8.145-14.279,11.146-22.187c23.294-61.505-7.689-130.278-69.215-153.579c-61.532-23.293-130.279,7.69-153.579,69.202 c-6.371,16.785-8.679,34.097-7.426,50.901c0.026,0.554,0.079,1.121,0.132,1.688c4.973,57.107,41.767,109.148,98.945,130.793 c58.162,22.008,121.303,6.529,162.839-34.465c7.103-6.893,17.826-9.444,27.679-5.719c11.858,4.491,18.565,16.6,16.719,28.643 c4.438-3.126,8.033-7.564,10.117-13.045C389.751,449.992,382.411,433.709,367.855,428.202z',
              // shape: 'circle',
              color: [
                '#E05A50',
                {
                  type: 'linear',
                  x: 0,
                  y: 1,
                  x2: 0,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 1,
                      color: [data[0].itemStyle.topcolor],
                    },
                    {
                      offset: 0,
                      color: [data[0].itemStyle.btmcolor],
                    },
                  ],
                  global: false,
                },
              ],
              label: {
                normal: {
                  position: ['42%', '50%'],
                  color: data[0].itemStyle.topcolor,
                  insideColor: '#FFFFFF',
                  textStyle: {
                    fontSize: 14,
                    fontWeight: 'bold',
                  },
                },
              },
              outline: {
                // 轮廓设置
                show: false,
              },
              itemStyle: {
                normal: {
                  opacity: 1,
                },
                emphasis: {
                  opacity: 1,
                },
              },
              backgroundStyle: {
                color: '#FFFFFF',
                borderColor: '#FFFFFF',
                borderWidth: 2,
                shadowColor: '#FFFFFF',
                shadowBlur: 5,
              },
            },
          ],
          tooltip: {
            show: true,
          },
        }
      } else {
        option = {
          // x轴
          xAxis: {
            show: false, // 不显示
          },
          // y轴
          yAxis: {
            show: false, // 不显示
          },
          grid: {
            top: '0.5%',
            right: '40',
            bottom: '2.5%',
            left: 0,
          },
          series: [
            {
              name: '磁盘使用率',
              type: 'liquidFill',
              radius: '90%', // 半径大小
              center: ['50%', '50%'], // 布局位置
              data: [data[0].value],
              shape:
                'path://M367.855,428.202c-3.674-1.385-7.452-1.966-11.146-1.794c0.659-2.922,0.844-5.85,0.58-8.719 c-0.937-10.407-7.663-19.864-18.063-23.834c-10.697-4.043-22.298-1.168-29.902,6.403c3.015,0.026,6.074,0.594,9.035,1.728 c13.626,5.151,20.465,20.379,15.32,34.004c-1.905,5.02-5.177,9.115-9.22,12.05c-6.951,4.992-16.19,6.536-24.777,3.271 c-13.625-5.137-20.471-20.371-15.32-34.004c0.673-1.768,1.523-3.423,2.526-4.992h-0.014c0,0,0,0,0,0.014 c4.386-6.853,8.145-14.279,11.146-22.187c23.294-61.505-7.689-130.278-69.215-153.579c-61.532-23.293-130.279,7.69-153.579,69.202 c-6.371,16.785-8.679,34.097-7.426,50.901c0.026,0.554,0.079,1.121,0.132,1.688c4.973,57.107,41.767,109.148,98.945,130.793 c58.162,22.008,121.303,6.529,162.839-34.465c7.103-6.893,17.826-9.444,27.679-5.719c11.858,4.491,18.565,16.6,16.719,28.643 c4.438-3.126,8.033-7.564,10.117-13.045C389.751,449.992,382.411,433.709,367.855,428.202z',
              // shape: 'circle',
              color: [
                {
                  type: 'linear',
                  x: 0,
                  y: 1,
                  x2: 0,
                  y2: 0,
                  colorStops: [
                    {
                      offset: 1,
                      color: [data[0].itemStyle.topcolor],
                    },
                    {
                      offset: 0,
                      color: [data[0].itemStyle.btmcolor],
                    },
                  ],
                  global: false,
                },
              ],
              itemStyle: {
                normal: {
                  opacity: 1,
                },
                emphasis: {
                  opacity: 1,
                },
              },
              label: {
                normal: {
                  position: ['42%', '50%'],
                  color: data[0].itemStyle.topcolor,
                  insideColor: '#ffff',
                  textStyle: {
                    fontSize: 13,
                    fontWeight: 'bold',
                  },
                },
              },
              outline: {
                // 轮廓设置
                show: false,
              },
              backgroundStyle: {
                color: '#FFFFFF',
                borderColor: '#FFFFFF',
                borderWidth: 2,
                shadowColor: '#FFFFFF',
                shadowBlur: 5,
              },
            },
          ],
          tooltip: {
            show: true,
          },
        }
      }

      myChart.setOption(option)
      window.addEventListener('resize', function () {
        myChart.resize()
      })
    },
  },
  computed: {
    styleImgObj: function () {
      return {
        0: this.backOdpsImg,
        1: this.backAdsImg,
        2: this.backOther1Img,
        3: this.backOther2Img,
      }
    },
    scrollerHeight: function () {
      return window.innerHeight - 30 + 'px'
    },
    dataArr: function () {
      const len = this.dataPhysicsTemp.length
      const numLen = Math.ceil(len / 4) //Math.ceil(len / 4);
      const arr = []

      for (let i = 0; i < numLen; i++) {
        const crr = this.dataPhysicsTemp.slice(i * 4, Math.min(i * 4 + 4, len)) // 提取的时候不包含结束位置

        arr.push(crr)
      }

      return arr
    },
  },
  watch: {
    isAddMonitor: function (newVal) {
      let _this = this
      if (newVal === '已控') {
        _this.filters = _this.monitoredFilters
        _this.allMonitorTableData = _this.monitoredData
        _this.showMonitorTableData = _this.monitoredData
        // _this.$refs.dataCenterName[0].columnConfig.filteredValue = [];
        // _this.$refs.dataSourceName[0].columnConfig.filteredValue = [];
        // _this.$refs.projectName[0].columnConfig.filteredValue = [];
      } else if (newVal === '待控') {
        _this.filters = _this.unMonitoredFilters
        _this.allMonitorTableData = _this.unMonitoredData
        _this.showMonitorTableData = _this.unMonitoredData
        // _this.$refs.dataCenterName[1].columnConfig.filteredValue = [];
        // _this.$refs.dataSourceName[1].columnConfig.filteredValue = [];
        // _this.$refs.projectName[1].columnConfig.filteredValue = [];
      }
      _this.filterMethod(_this.allFilters[newVal], _this.allFilters[newVal])
      _this.currentPage = 1
      _this.monitorTable = _this.showMonitorTableData.slice(
        (_this.currentPage - 1) * _this.pageSize,
        _this.currentPage * _this.pageSize
      )
      _this.totalCount = _this.showMonitorTableData.length
      if (_this.updatedMonitoredTable === 1) {
        _this.searchButton(_this.isAddMonitor, false, true)
        _this.updatedMonitoredTable = 0
        if (newVal === '已控') {
          _this.filters = _this.monitoredFilters
        } else if (newVal === '待控') {
          _this.filters = _this.unMonitoredFilters
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
#template {
  width: 100%;
  height: 100%;
  font-family: 'Microsoft YaHei';
  color: #606266;
}

.dataPhysicsDiv {
  position: absolute;
  height: 185px;
  left: 15px;
  right: 15px;
  top: 20px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/* 头部的css样式 */
.headerTool {
  width: 100%;
  height: 30px;
  font-size: 16px;
  /*font-weight: bold*/
}

.headerColor {
  position: relative;
  width: 5px;
  height: 17px;
  background-color: $mainColor;
  top: 8px;
  margin-left: 15px;
}

.headerFont {
  margin-top: -9px;
  margin-left: 28px;
  color: #303133;
}

/* 数据库状况的css样式*/
#dataPhysicsRow {
  margin-top: 10px;
  margin-bottom: 20px;
  left: 15px;
  right: 15px;
  position: absolute;
}

.el-col {
  border-radius: 4px;
}

.bg-purple {
  background: #e5e9f2;
}

.grid-content {
  border-radius: 4px;
  min-height: 138px;
}

.grid-content p {
  /*position: absolute;*/
  color: white;
  margin-top: 0px;
  font-size: 17px;
  text-align: center;
  margin-bottom: 3px;
}

/*水波球样式*/
.WaterBall {
  width: 50px;
  height: 50px;
  position: absolute;
  right: 30px;
  // top: 30px;
  bottom: 20px;
  z-index: 9;
}
.WaterBallBox {
  &:hover {
    .WaterBallHint {
      display: block;
      position: absolute;
      right: 15px;
      top: 45px;
      padding: 1px 2px;
      background-color: #e3e2e6;
      border-style: solid;
      border-width: 1px;
      border-radius: 2px;
      z-index: 10;
    }
  }
}
.WaterBallHint {
  display: none;
  position: absolute;
  right: 15px;
  top: 45px;
  padding: 1px 2px;
  background-color: #dcdfe6;
  border-style: solid;
  border-width: 1px;
  border-radius: 2px;
  z-index: 10;
}

.left-name {
  font-weight: normal;
  display: inline-block;
  width: 46%;
  text-align: right;
}

.right-name {
  font-weight: bold;
  display: inline-block;
  width: 50%;
  text-align: left;
  margin-left: 2%;
  font-size: 14px;
}

#dataPhysicsRow a {
  color: white;
  font-size: 14px;
  font-family: 'Microsoft YaHei';
}

/*数据组织，数据资源来源，数据资源分类*/
.dataOriginSummary {
  position: absolute;
  height: 320px;
  left: 15px;
  right: 15px;
  top: 380px;
}

/*数据组织*/
.dataOrganization {
  height: 320px;
  top: 380px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/*单位*/
.dataOrganizationEchartsUnit {
  margin-right: 29%;
  position: absolute;
  margin-left: 27%;
  margin-top: 1%;
  margin-bottom: 3%;
  display: flex;
  align-items: center;
}

#dataOrganizationUnitColor {
  position: relative;
  width: 10px;
  height: 10px;
  background-color: #40beff;
  float: left;
  border-radius: 4px;
}

#dataOrganizationRecordsUnit,
#dataOrganizationStorageUnit,
#dataOrganizationTableUnit {
  margin-top: 15px;
  font-size: 13px;
  float: left;
  color: #606266;
}

/*单位*/
.dataOriginEchartsUnit {
  margin-right: 29%;
  position: absolute;
  margin-left: 27%;
  margin-top: 1%;
  margin-bottom: 3%;
  display: flex;
  align-items: center;
}

#dataOriginUnitColor {
  position: relative;
  width: 10px;
  height: 10px;
  background-color: #f47171;
  border-radius: 4px;
  float: left;
}

#dataOriginRecordsUnit,
#dataOriginStorageUnit,
#dataOriginStorageUnit {
  margin-top: 15px;
  font-size: 13px;
  float: left;
  color: #606266;
}

/*单位*/
.dataLabelsEchartsUnit {
  margin-right: 32%;
  position: absolute;
  margin-left: 27%;
  margin-top: 1%;
  margin-bottom: 3%;
  display: flex;
  align-items: center;
}

#dataLabelsUnitColor {
  position: relative;
  width: 10px;
  height: 10px;
  background-color: #49d3a4;
  border-radius: 4px;
  float: left;
}

#dataLabelsRecordsUnit,
#dataLabelsStorageUnit {
  margin-top: 15px;
  font-size: 13px;
  float: left;
  width: 50px;
  color: #606266;
}

/*数据资源来源*/
.dataOrigin {
  height: 320px;
  top: 380px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/*数据资源分类*/
.dataLabels {
  height: 320px;
  top: 380px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/* 数据组织，数据资源来源，数据资源分类*/
.dataQualitySummaryEl {
  position: absolute;
  margin-top: 10px;
  margin-bottom: 20px;
  left: 15px;
  right: 15px;
}

/* 重点分类的代码   */
.dataImportantOrganization {
  position: absolute;
  height: 200px;
  left: 15px;
  right: 15px;
  top: 720px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
  margin-bottom: 20px;
}

.organizationSetting {
  position: absolute;
  margin-left: 98%;
  margin-top: -2%;
  height: 20px;
  width: 20px;
  cursor: pointer;
}

.headerTip {
  position: absolute;
  top: 8px;
  left: 182px;
}

/* 实时表数据的代码   */
.dataRealTime {
  position: absolute;
  height: 200px;
  left: 15px;
  right: 15px;
  top: 940px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/*全国数据排行*/
.dataCountryRanking {
  height: 400px;
  top: 1160px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/*实时数据排行*/
.dataRealTimeRanking {
  height: 400px;
  top: 1160px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

/*24小时热度*/
.dataDayHotRanking {
  height: 400px;
  top: 1160px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

#hotDataTable {
  margin-left: 15px;
  margin-top: 20px;
}

/* 全国数据排行，实时数据排行，24小时热度的代码   */
.dataRanking {
  position: absolute;
  height: 200px;
  left: 15px;
  right: 15px;
  top: 940px;
}

/* 数据总表的代码   */
.dataQualitySummary {
  position: absolute;
  height: 135px;
  left: 15px;
  right: 15px;
  top: 225px;
  box-shadow: 0 1px 5px #cbcccd;
  background-color: white;
}

.dataQualitySummaryEl {
  color: #606266;
  margin-top: 10px;
  margin-bottom: 20px;
  left: 15px;
  right: 15px;
  position: absolute;
  /*display: flex;*/
}

.dataQualitySummaryEl a {
  margin-top: 24px;
  font-size: 14px;
  text-align: center;
  display: block;
  /*margin-left:18px*/
}

.dataQualitySummaryEl p {
  position: relative;
  top: 10px;
  text-align: center;
  font-size: 24px;
  /*font-weight: bold;*/
  margin: 0 auto;
}

.oneDataQualitySummary {
  text-align: center;
  font-family: 'Microsoft YaHei';
  margin-left: 60px;
  margin-right: 60px;
}

div.oneDataQualitySummary:hover {
  display: block;
  color: $mainColor;
  cursor: pointer;

  a {
    border-bottom: 1px solid $mainColor;
    display: inline-block;
  }
}

.lineCss {
  float: right;
  width: 1px;
  left: 10px;
  height: 30px;
  position: relative;
  top: -40px;
  background-color: #dcdfe6;
}

/*swiper的样式*/
.dataSwiper {
  height: 90%;
  width: 80%;
  /*background-color: #F7F8FA;*/
  borderradius: 5px;
  background-color: white;
  box-shadow: 0 1px 5px #cbcccd;
  position: absolute;
  margin-left: 10%;
  top: 20%;
  -webkit-transition: all 0.5s;
  -moz-transition: all 0.5s;
  -ms-transition: all 0.5s;
  -o-transition: all 0.5s;
  transition: all 0.5s;
}

.dataSlideTop {
  font-size: 14px;
  text-align: center;
  height: 34px;
  background-color: $mainColor;
  color: white;
  pointer-events: none;
  line-height: 16px;
  margin-top: -14px;
  font-family: 'Microsoft YaHei';
}

.dataSlideBottom {
  text-align: left;
  margin: auto auto;
  pointer-events: none;
  font-size: 12px;
  color: #606266;
  font-family: 'Microsoft YaHei';
}

.dataSlideBottom div + div {
  margin-top: 15px;
}

.swiper-button-prev {
  background: url('../../../assets/image/tableOrganizationIndex/形状21拷贝2.png')
    center center no-repeat;
  background-size: 16px 16px;
  left: 0;
  top: 55%;
}

.swiper-button-next {
  background: url('../../../assets/image/tableOrganizationIndex/形状21拷贝3.png')
    center center no-repeat;
  background-size: 16px 16px;
  right: 0;
  top: 55%;
}

.swiper-slide {
  height: 85%;
}

.starPic {
  content: url('../../../assets/image/tableOrganizationIndex/多边形3拷贝5.png');
}

.organizationDialogDiv {
  height: 700px;
}

.organizationElRow {
  margin-left: -10px;
  margin-top: -5px;
  margin-bottom: -30px;
}

.organizationButton {
  width: 45px;
  height: 30px;
  padding: 5px 8px;
}

.scroll-bar-tree {
  min-height: 260px;
  overflow-y: auto;
  max-height: 260px;
}

#classTableList {
  margin-right: 20px;
  margin-top: 10px;
}

#classTableList .active {
  background-color: rgba(109, 220, 125, 0.75);
}

#classTableList span {
  background-color: rgba(220, 220, 220, 0.65);
  border-radius: 2px 2px 2px 2px;
  padding-left: 2px;
  padding-right: 2px;
  float: left;
  margin-left: 5px;
  margin-top: 5px;
  height: 20px;
  cursor: pointer;
  text-align: center;
  line-height: 20px;
}

/* ads 实时表监控的css样式 */
.adsRealTableDialogVisibleDiv {
  height: 600px;
}

.adsRealTableAddContent {
  margin-left: -10px;
  margin-top: -15px;
  margin-bottom: -30px;
}

.adsRealTableAddContent .el-select {
  width: 150px;
  height: 32px;
  margin-left: 5px;
}

.adsRealTableAddContent .el-button {
  height: 32px;
  padding: 5px 5px;
  width: 70px;
  margin-left: 5px;
  vertical-align: middle;
}

.adsRealTableAddContent .el-input {
  width: 180px;
  height: 32px;
  margin-left: 5px;
}

#adsTableConfig {
  margin-top: 38px;
  margin-left: -5px;
  height: 100px;
}

.adsTableConfigPagination {
  float: right;
  margin-top: 5px;
  margin-right: -5px;
}
:deep(.el-form-item--mini.el-form-item){
  margin-bottom: 0px;
  margin-top: 3px;
}
</style>

<style>
.data-storage .el-tabs__nav-scroll {
  overflow: hidden;
}
.data-storage .el-tabs__nav-wrap {
  margin-bottom: 12px;
}

.el-table {
  font-family: 'Microsoft YaHei';
}
.dataRankingThree .el-table .cell {
  min-height: 20px;
}
.dataRankingThree .el-table__body-wrapper {
  overflow-y: auto;
}
</style>
