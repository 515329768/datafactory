<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>数据处理</div>

      <el-button
        size="small"
        type="primary"
        @click="handleRefresh"
        style="position: absolute; right: 124px; top: 6px"
      >
        刷新配置</el-button
      >
      <!-- 重启标准化服务 -->
      <el-button
        size="small"
        type="primary"
        @click="restart"
        style="position: absolute; right: 24px; top: 6px"
        :disabled="disabledEdit"
        >启用配置</el-button
      >
    </div>
    <div class="page-content">
      <div class="tabs-wrapper">
        <div style="font-size: 14px; color: #111c33; margin-bottom: 10px">
          {{ tabWhich }}
        </div>

        <div class="map-content" v-show="tabWhich == '数据映射关系'">
          <div>
            <el-form
              :inline="true"
              ref="tabPaneForm"
              :model="tabPaneForm"
              label-width="140px"
              size="small"
              style="padding: 10px 0 0 0"
            >
              <el-form-item label="源协议中文名称：">
                <el-input
                  v-model="relateParams.iobjName"
                  @keyup.enter.native="getQueryData"
                  clearable
                  placeholder="请输入源协议中文名/英文名"
                >
                  <el-icon class="el-input__icon"><el-icon-search /></el-icon>
                </el-input>
              </el-form-item>
              <el-form-item label="目标协议中文名称：">
                <el-input
                  v-model="relateParams.oobjName"
                  @keyup.enter.native="getQueryData"
                  clearable
                  placeholder="请输入目标协议中文名/英文名"
                >
                  <el-icon class="el-input__icon"><el-icon-search /></el-icon>
                </el-input>
              </el-form-item>
              <el-button
                size="small"
                @click="getQueryData"
                :disabled="disabledQuery"
                >搜索</el-button
              >
              <div class="creat-map-btn">
                <el-button
                  size="small"
                  type="primary"
                  @click="importVisible = true"
                  :disabled="disabledAdd"
                  >导入引用配置</el-button
                >

                <el-button
                  size="small"
                  type="primary"
                  :disabled="disabledAdd"
                  @click="creatMapBtn"
                  >创建映射</el-button
                >
                <el-popover placement="top" width="250" trigger="hover">
                  <div>创建一条源协议到目标协议的映射。</div>
                  <el-icon style="margin: 0 15px 0 5px"
                    ><el-icon-question
                  /></el-icon>
                </el-popover>
                <el-button
                  size="small"
                  type="primary"
                  :disabled="disabledEdit"
                  @click="goToPublic"
                  >公共字段</el-button
                >
              </div>
            </el-form>
          </div>
          <el-table
            class="my-table"
            border
            :data="tableData"
            tooltip-effect="light"
            ref="singleTable"
            style="width: 100%; margin-top: 10px"
            max-height="300"
            highlight-current-row
            @current-change="tableCurrentChange"
            v-loading="loading"
            @filter-change="filterChange"
            @sort-change="sortChange"
          >
            <el-table-column
              prop="iobjSysChi"
              label="源协议系统"
              column-key="iobjSysChi"
              :filters="filterList"
              :filter-method="filterMethod"
              min-width="150px"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              min-width="150px"
              show-overflow-tooltip
              prop="iobjChiName"
              label="源协议中文名"
            >
            </el-table-column>
            <el-table-column
              min-width="150px"
              show-overflow-tooltip
              prop="iobjName"
              label="源协议英文名"
              sortable="custom"
            >
            </el-table-column>
            <!-- <el-table-column prop="iobjSource" label="源协议厂商来源"></el-table-column> -->
            <el-table-column
              prop="oobjSysChi"
              label="目标协议系统"
              column-key="oobjSysChi"
              :filters="filterList"
              :filter-method="filterMethod"
              min-width="150px"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              min-width="150px"
              show-overflow-tooltip
              prop="oobjChiName"
              label="目标协议中文名"
            >
            </el-table-column>
            <el-table-column
              min-width="150px"
              show-overflow-tooltip
              prop="oobjName"
              label="目标协议英文名"
              sortable="custom"
            ></el-table-column>
            <el-table-column
              width="120px"
              align="center"
              label="支持操作"
              fixed="right"
            >
              <template slot-scope="scope">
                <i
                  :class="[
                    'el-icon-view',
                    {
                      'my-icon': !disabledQuery,
                      'cursor-not-allow': disabledQuery,
                    },
                  ]"
                  title="查看"
                  @click="viewDetail(scope.row)"
                ></i>
                <i
                  :class="[
                    'el-icon-delete',
                    {
                      'my-icon': !disabledDel,
                      'cursor-not-allow': disabledDel,
                    },
                  ]"
                  title="删除"
                  @click="deleteRow(scope.row)"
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
          <mixin-page
            :total="total"
            :currentPage="currentPage"
            :pageSize="pageSize"
            :pageSizes="[10, 20, 50]"
            eventName="getMapLists"
            @handleSizeChange="handleSizeChange"
            @handleCurrentChange="handleCurrentChange"
          >
          </mixin-page>
        </div>
        <div class="echarts-content" v-show="tabWhich == '提取规则'">
          <echart-index
            :tabWhich="tabWhich"
            :sourceId="sourceId"
            :resourceId="resourceId"
          ></echart-index>
        </div>
      </div>
      <el-row
        :gutter="24"
        style="padding: 10px 25px"
        v-show="tabWhich == '数据映射关系' && tableData.length > 0"
      >
        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>数据清洗</span>
              <el-popover placement="top" trigger="click" width="240">
                <div slot>
                  去除不符合规范的数据，包括垃圾过滤、数据去重、格式清洗。
                </div>
                <span slot="reference" class="sjcl-tooltip"></span>
              </el-popover>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                过滤规则：
                <span :class="rulesInfoObj.hasFilterInfo ? 'active' : ''">{{
                  rulesInfoObj.hasFilterInfo ? '已配置' : '未配置'
                }}</span>
              </div>
              <div style="margin-bottom: 4px">
                格转规则：
                <span :class="rulesInfoObj.hasUnifyInfo ? 'active' : ''">{{
                  rulesInfoObj.hasUnifyInfo ? '已配置' : '未配置'
                }}</span>
              </div>
              <div style="margin-bottom: 4px">
                校验规则：
                <span
                  :class="rulesInfoObj.hasDataVerification ? 'active' : ''"
                  >{{
                    rulesInfoObj.hasDataVerification ? '已配置' : '未配置'
                  }}</span
                >
              </div>
              <div style="margin-bottom: 4px">
                去重规则：
                <span :class="rulesInfoObj.hasMidInfo ? 'active' : ''">{{
                  rulesInfoObj.hasMidInfo ? '已配置' : '未配置'
                }}</span>
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goEditView('cleanRule')"
                >进入编辑
              </el-button>
            </div>
          </el-card>
        </el-col>
        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>数据关联</span>
              <el-popover placement="top" trigger="click" width="240">
                <div slot>
                  将数据和其它知识数据、业务数据等进行关联。例如：机卡号回填、身份证回填等。
                </div>
                <span slot="reference" class="sjcl-tooltip"></span>
              </el-popover>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                关联规则：
                <span :class="rulesInfoObj.hasRelateInfo ? 'active' : ''">{{
                  rulesInfoObj.hasRelateInfo ? '已配置' : '未配置'
                }}</span>
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goEditView('associaRule')"
                >进入编辑
              </el-button>
            </div>
          </el-card>
        </el-col>
        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>数据比对</span>
              <el-popover placement="top" trigger="click" width="240">
                <div slot>
                  按照规则对结构化数据进行相同比较或相似度计算，对于命中规则的数据，支持按照输出描述进行输出。
                </div>
                <span slot="reference" class="sjcl-tooltip"></span>
              </el-popover>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                比对规则：
                <span :class="rulesInfoObj.hasMatchInfo ? 'active' : ''">{{
                  rulesInfoObj.hasMatchInfo ? '已配置' : '未配置'
                }}</span>
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goEditView('matchRule')"
                >进入编辑
              </el-button>
            </div>
          </el-card>
        </el-col>
        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>数据标识</span>
              <el-popover placement="top" trigger="click" width="240">
                <div slot>
                  按照规则对数据属性进行扩展标识，并将标签的信息记录输出。包括行为标签、内容标签、语种标签、使用标签等。
                </div>
                <span slot="reference" class="sjcl-tooltip"></span>
              </el-popover>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                标识规则：
                <span
                  :class="rulesInfoObj.hasLanguageMarkInfo ? 'active' : ''"
                  >{{
                    rulesInfoObj.hasLanguageMarkInfo ? '已配置' : '未配置'
                  }}</span
                >
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goEditView('markRule')"
                >进入编辑
              </el-button>
            </div>
          </el-card>
        </el-col>

        <!-- <el-col :sm="12" :lg="6" :md="6">
            <el-card shadow="hover" class="card-style">
              <div slot="header" class="clearfix">
                <span>数据分发</span>
                <el-popover placement="top" trigger="click" width="240">
                  <div slot>将结果数据对应分发到原始库、资源库、主题库、知识库、业务库。</div>
                  <span slot="reference" class="sjcl-tooltip"></span>
                </el-popover>
              </div>
              <div class="text">
                <div style="margin-bottom:4px;">
                  分发规则：
                  <span
                    :class="rulesInfoObj.hasClassifyInfo ? 'active' : ''">{{ rulesInfoObj.hasClassifyInfo ? '已配置' : '未配置' }}</span>
                </div>
              </div>

              <div class="btn">
                <el-button type="primary" size="small" :disabled="disabledEdit" @click="goEditView('distributeData')">
                  进入编辑</el-button>
              </div>
            </el-card>
          </el-col> -->

        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>其他规则</span>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                时间字段规则：
                <span :class="rulesInfoObj.hasTimeFieldRule ? 'active' : ''">{{
                  rulesInfoObj.hasTimeFieldRule ? '已配置' : '未配置'
                }}</span>
              </div>
              <div style="margin-bottom: 4px">
                数据对账字段规则：
                <span :class="rulesInfoObj.hasStatementField ? 'active' : ''">{{
                  rulesInfoObj.hasStatementField ? '已配置' : '未配置'
                }}</span>
              </div>

              <div style="margin-bottom: 4px">
                问题数据采集规则：
                <span :class="rulesInfoObj.hasErrDataCapRule ? 'active' : ''">{{
                  rulesInfoObj.hasErrDataCapRule ? '已配置' : '未配置'
                }}</span>
              </div>

              <div style="margin-bottom: 4px">
                实体文件编码转换规则：
                <span :class="rulesInfoObj.hasEntityTrans ? 'active' : ''">{{
                  rulesInfoObj.hasEntityTrans ? '已配置' : '未配置'
                }}</span>
              </div>

              <div style="margin-bottom: 4px">
                实体文件上传规则：
                <span :class="rulesInfoObj.hasEntityUpload ? 'active' : ''">{{
                  rulesInfoObj.hasEntityUpload ? '已配置' : '未配置'
                }}</span>
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goEditView('otherRules')"
                >进入编辑
              </el-button>
            </div>
          </el-card>
        </el-col>
        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>数据分发</span>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                数据分发：
                <span :class="rulesInfoObj.hasPlatform ? 'active' : ''">{{
                  rulesInfoObj.hasPlatform ? '已配置' : '未配置'
                }}</span>
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                :disabled="disabledEdit"
                @click="goEditView('warehouseManage')"
              >
                进入编辑</el-button
              >
            </div>
          </el-card>
        </el-col>
        <el-col :sm="12" :lg="6" :md="6">
          <el-card shadow="hover" class="card-style">
            <div slot="header" class="clearfix">
              <span>存储配置</span>
            </div>
            <div class="text">
              <div style="margin-bottom: 4px">
                FTP,OSS,高密存储配置：
                <span :class="rulesInfoObj.hasOther ? 'active' : ''">{{
                  rulesInfoObj.hasOther ? '已配置' : '未配置'
                }}</span>
              </div>
            </div>
            <div class="btn">
              <el-button
                type="primary"
                size="small"
                @click="goEditView('otherSettingManage')"
                :disabled="disabledEdit"
                >进入编辑</el-button
              >
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <enable-dialog
      :visible="enableVisble"
      @close="closeEnableDialog"
      @sure="sureEnableDialog"
    ></enable-dialog>

    <el-dialog
      :model-value="importVisible"
      title="引用配置导入"
      width="500px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div style="padding: 10px 0">
        <simple-button
          class="excel-upload"
          buttonValue="打开"
          buttonType="httpImportBut"
          @httpUpload="httpUpload"
        >
          <el-input
            slot="trigger"
            v-model="fileName"
            size="small"
            :readonly="true"
            placeholder="支持固定格式Excel文件导入"
            style="width: 280px; margin-right: 5px"
          ></el-input>
        </simple-button>
        <el-button
          size="small"
          plain
          style="margin-left: 10px"
          @click="downloadExcelTemplate"
          >模板下载</el-button
        >
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <el-button
          type="primary"
          :loading="importLoading"
          @click="importConfirm"
          >确 定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  QuestionFilled as ElIconQuestion,
} from '@element-plus/icons'
import enableDialog from './enableDialog.vue'
import echartIndex from './echartIndex.vue'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
// restartApi,

import {
  getInputObjectList,
  getOutputObjectList,
  getRulesInfoApi,
  deleteInputObjectRelate,
  getSysEnum,
  refurbish,
  queryObjectRelateList,
  exportDictionaryAdapter,
  importDictionaryAdapter,
} from '@/api/dataProcessing/dataProcessing'
import isEqual from 'lodash/isEqual'
import SimpleButton from '@/components/commons/simplebutton'

export default {
  components: {
    echartIndex,
    mixinPage,
    'simple-button': SimpleButton,
    'enable-dialog': enableDialog,
    ElIconSearch,
    ElIconQuestion,
  },
  name: 'extractRules',
  mixins: [mixin],
  data() {
    return {
      loading: false,
      tabWhich: '数据映射关系', //提取规则   数据映射关系
      activeName: '1',
      tabPaneForm: {},
      value: '',
      tableData: [],
      pageSize: 10,
      sourceNameList: [],
      resourceNameList: [],
      sourceId: '', //源协议id（下拉框）
      resourceId: '', //目标协议id（下拉框）
      tableRowObj: {},
      rowSourceName: '', //目标协议名称（table row）
      rowSourceId: '', //目标协议id（table row）
      rowResourceName: '', //目标协议名称（table row）
      rowResourceId: '', //目标协议id（table row）
      rulesInfoObj: {
        hasFilterInfo: false, //是否配置过滤规则
        hasUnifyInfo: false, //是否配置格转规则
        hasDataVerification: false, //是否配置校验规则
        hasMidInfo: false, //是否配置去重规则
        hasMatchInfo: false, //是否配置比对规则信息
        hasClassifyInfo: false, //是否配置分发信息
        hasRelateInfo: false, //是否配置关联规则信息
        hasLanguageMarkInfo: false, //是否配置语种标注信息
        hasTimeFieldRule: false, //受否配置时间字段规则
      },

      srcSysIds: '',
      dstSysIds: '',
      filterList: [],

      loadFlag: true, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息
      relateParams: {
        iobjName: '', // 源协议中文名称
        oobjName: '', // 目标协议中文名称
        sortColName: '', // 排序列名称
        sortOrder: -1, // 排序类型: -1:不排序，0：升序，1：降序
      },
      importVisible: false,
      importLoading: false,
      fileName: '',
      fileValue: null,

      enableVisble: false, // 启用配置 dialog
    }
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据处理'] || []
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
  created() {
    this.getInitPage()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getInitPage()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {},
  methods: {
    closeEnableDialog() {
      this.enableVisble = false
    },
    sureEnableDialog() {
      this.enableVisble = false
    },
    handleRefresh() {
      this.$confirm('是否刷新配置?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'warning',
      })
        .then(() => {
          return new Promise((resolve, reject) => {
            this.loading = true
            refurbish()
              .then(() => {
                this.loading = false
                this.$message({
                  type: 'success',
                  message: '刷新成功!',
                })
                this.currentPage = 1
                this.getMapLists()
              })
              .catch((err) => {
                this.loading = false
                reject(err)
              })
          })
        })
        .catch(() => {})
    },
    // 公共字段
    goToPublic() {
      this.$router.push({
        name: 'publicFieldManage',
      })
    },

    // 初始化页面
    getInitPage() {
      // 空规则展示页面创建映射跳转首页查询指定映射关系
      if (this.$route.query.sourceId || this.$route.query.resourceId) {
        this.sourceId = this.$route.query.sourceId || ''
        this.resourceId = this.$route.query.resourceId || ''
      } else {
        let sourceIdAndResourceId = sessionStorage.getItem(
          'sourceIdAndResourceId'
        )
        if (sourceIdAndResourceId) {
          this.sourceId = JSON.parse(sourceIdAndResourceId).sourceId || ''
          this.resourceId = JSON.parse(sourceIdAndResourceId).resourceId || ''
        }
        sessionStorage.removeItem('sourceIdAndResourceId')
      }
      // 2023-12-25 兼容查询接口，把sourceId => IObjName，resourceId => OObjName
      if (this.sourceId || this.resourceId) {
        this.relateParams.iobjName = this.sourceId || ''
        this.relateParams.oobjName = this.resourceId || ''
      }
      this.getSysEnum()
      this.getMapLists()
    },
    // 源协议模糊查
    getSourceLists() {
      getInputObjectList()
        .then((res) => {
          this.sourceNameList = res.data || []
        })
        .catch(() => {})
    },
    // 目标协议模糊查
    getResourceLists() {
      getOutputObjectList()
        .then((res) => {
          this.resourceNameList = res.data || []
        })
        .catch(() => {})
    },
    /**
     * @description 输入框回车查询，搜索按钮点击查询
     * @param {Object} data 过滤对象
     */
    getQueryData() {
      if (this.disabledQuery) {
        return
      }
      this.currentPage = 1
      this.getMapLists()
    },
    /**
     * @description 表格单选过滤
     * @param {Object} data 过滤对象
     */
    sortChange(data) {
      const { order, prop } = data
      const orderObj = {
        ascending: 0,
        descending: 1,
      }
      // 排序类型: -1:不排序，0：升序，1：降序
      this.relateParams.sortOrder = order ? orderObj[order] : -1
      this.relateParams.sortColName = order ? prop : ''
      this.currentPage = 1
      this.getMapLists()
    },
    /**
     * @description 获取映射关系列表数据
     */
    getMapLists() {
      const { currentPage, pageSize, srcSysIds, dstSysIds } = this
      const { iobjName, oobjName, sortColName, sortOrder } = this.relateParams
      const params = {
        iobjName,
        oobjName,
        sortColName,
        srcSysIds,
        dstSysIds,
        sortOrder: !sortColName ? -1 : sortOrder,
        pageNo: currentPage || 1,
        pageSize: pageSize || 10,
      }
      this.loading = true
      queryObjectRelateList(params)
        .then((res) => {
          const { relateList, total } = res.data || {}
          this.tableData = relateList || []
          this.total = total
          this.tableData.length && this.setRourceInfo()
        })
        .catch(() => {})
        .finally(() => {
          this.loading = false
        })
    },
    getSysEnum() {
      return new Promise((resolve, reject) => {
        getSysEnum()
          .then((res) => {
            if (res.data) {
              this.filterList = []
              res.data.forEach((item) => {
                this.filterList.push({
                  value: item.sysId,
                  text: item.sysChiName,
                })
              })
            } else {
              this.filterList = []
            }
          })
          .catch((err) => {
            this.filterList = []
            reject(err)
          })
      })
    },
    filterChange(filters) {
      let row = null
      for (const i in filters) {
        row = i
      }
      if (row === 'iobjSysChi') {
        this.srcSysIds = filters.iobjSysChi.join(',')
      } else if (row === 'oobjSysChi') {
        this.dstSysIds = filters.oobjSysChi.join(',')
      }
      this.currentPage = 1
      this.getMapLists()
    },
    filterMethod() {
      return true
    },
    // 获取规则相关信息请求
    getRulesInfo() {
      let params = {
        oObjGuid: this.rowResourceId,
      }
      getRulesInfoApi(params)
        .then((res) => {
          this.rulesInfoObj = res.data
        })
        .catch(() => {})
    },
    // 选择table当前行后，获取目标协议相关规则信息
    setRourceInfo() {
      // 默认选中表格第一行
      this.$refs.singleTable.setCurrentRow(this.tableData[0])
    },
    // 下拉选择源协议和目标协议
    sourceChange() {
      sessionStorage.removeItem('sourceIdAndResourceId')
      this.currentPage = 1
      this.getMapLists()
    },
    // 表格点击当前行事件
    tableCurrentChange(row) {
      console.log(row)
      if (!row) return
      this.tableRowObj = row
      this.rowSourceId = row.iobjGuid
      this.rowSourceName = row.iobjName
      this.rowResourceId = row.oobjGuid
      this.rowResourceName = row.oobjName
      this.mapId = row.iobjGuid
      this.getRulesInfo()
    },
    // 表格查看按钮
    viewDetail(row) {
      /**暂时注释*/
      if (this.disabledQuery) {
        return
      }
      let obj = {
        sourceId: this.sourceId,
        resourceId: this.resourceId,
      }
      sessionStorage.setItem('sourceIdAndResourceId', JSON.stringify(obj))
      this.$router.push({
        name: 'extractRulesGro',
        query: {
          mapId: row.iorGuid,
          sourceName: row.iobjName,
          resourceName: row.oobjName,
          sourceChiName: row.iobjChiName,
          resourceChiName: row.oobjChiName,
        },
      })
      // console.log(data)
    },
    // 表格删除按钮
    deleteRow(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.mapId = row.iorGuid
          this.deleteSingleMap()
        })
        .catch(() => {})
    },
    // 删除单条映射接口操作
    deleteSingleMap() {
      let params = {
        iorGuid: this.mapId,
      }
      deleteInputObjectRelate(params)
        .then(() => {
          this.$message({
            type: 'success',
            message: '删除成功!',
          })
          this.sourceChange()
        })
        .catch(() => {})
    },
    // 点击创建映射按钮
    creatMapBtn() {
      this.$router.push({
        name: 'emptyRule',
        query: {
          form: 1,
        },
      })
    },
    // 点击进入编辑按钮事件
    goEditView(name) {
      let obj = {
        sourceId: this.sourceId,
        resourceId: this.resourceId,
      }
      sessionStorage.setItem('sourceIdAndResourceId', JSON.stringify(obj))
      this.$router.push({
        name: name,
        query: {
          mapId: this.mapId,
          resourceId: this.rowResourceId,
          resourceName: this.rowResourceName,
          sourceName: this.rowSourceName,
          sourceChiName: this.tableRowObj.iobjChiName,
          resourceChiName: this.tableRowObj.oobjChiName,
          oObjGuid: this.rowResourceId,
        },
      })
    },
    // 启用配置  是否启用最新配置   启用
    restart() {
      this.enableVisble = true
    },

    httpUpload(file) {
      this.fileName = file.file.name
      this.fileValue = file.file
    },
    downloadExcelTemplate() {
      exportDictionaryAdapter()
        .then((response) => {
          const blob = new Blob([response], {
            type: 'application/binary;charset=utf-8',
          })
          let fileName
          fileName = '适配规则引用配置批量导入模板.xlsx'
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
    closeDialog() {
      this.importVisible = false
      this.fileName = ''
      this.fileValue = null
    },
    importConfirm() {
      if (!this.fileName || !this.fileValue)
        return this.$message.error('请导入Excel文件')
      if (this.importLoading) return
      this.importLoading = true

      const formData = new FormData()
      formData.append('filePath', this.fileValue)
      importDictionaryAdapter(formData)
        .then((response) => {
          this.$message.success('引用配置导入成功!')
          const blob = new Blob([response], {
            type: 'application/binary;charset=utf-8',
          })
          let fileName
          fileName = `${
            (this.fileName &&
              this.fileName.substring(0, this.fileName.lastIndexOf('.'))) ||
            ''
          }结果.xlsx`
          const elink = document.createElement('a')
          elink.download = fileName
          elink.style.display = 'none'
          elink.href = URL.createObjectURL(blob)
          document.body.appendChild(elink)
          elink.click()
          URL.revokeObjectURL(elink.href)
          document.body.removeChild(elink)
          this.closeDialog()
        })
        .finally(() => {
          this.importLoading = false
        })
    },
  },
}
</script>

<style lang="scss" scoped>
.clearfix {
  position: relative;
}

.sjcl-tooltip {
  display: inline-block;
  width: 18px;
  height: 18px;
  background: url('~@/assets/image/dataProcessing/help.png') no-repeat;
  background-size: cover;
  position: absolute;
  top: 2px;
  right: 6px;
  cursor: pointer;
}

.page-content {
  .tabs-wrapper {
    padding: 10px 25px;
  }

  .page-btn {
    padding: 10px 20px;
    border-bottom: 1px solid #e4e7ed;
  }
}

.echarts-content {
  border: 1px solid #e4e7ed;
  margin-top: 20px;
}

:deep(.el-card__header){
  padding: 4px 0;
  text-align: center;
  background-color: #f0f1f2;
  font-size: 16px;
  color: #111c33;
  border-bottom: 1px solid #d2d4d9;
}

.text {
  height: 100px !important;
}

.creat-map-btn {
  float: right;
  margin-top: 5px;
}

.card-style {
  margin-bottom: 20px;

  &:hover {
    .card-btn {
      background-color: #5eacfb;
    }
  }

  &:active {
    .card-btn {
      background-color: #2284e9;
    }
  }

  border-radius: 0;
  border: 1px solid #d2d4d9;

  .card-btn {
    display: inline-block;
    background-color: #409eff;
    width: 80px;
    height: 30px;
    line-height: 32px;
    border-radius: 2px;
    margin: 0 auto;
    cursor: pointer;
    color: #fff;
    font-size: 12px;
  }

  .text {
    height: 80px;

    .active {
      color: #00c2de;
    }
  }

  .btn {
    text-align: center;
  }
}

.card-style :deep(.el-card__body){
  padding: 10px;
}
</style>
