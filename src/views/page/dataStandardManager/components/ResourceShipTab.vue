<template>
  <div class="ship-tab">
    <div class="handle-area mb-m">
      <div>
        <el-button
          plain
          size="small"
          @click="addSourceRelationClick"
          :disabled="isDisabled"
          >新增</el-button
        >
        <!--        <el-button plain size="small" @click="beforeDelete" :disabled="isDisabled">删除</el-button>-->
      </div>
    </div>
    <!--    <baseTable-->
    <!--      class="myBaseTable"-->
    <!--      ref="myBaseTable"-->
    <!--      :frontPagination="true"-->
    <!--      style="width: 100%"-->
    <!--      :columns="columns"-->
    <!--      :data="resourceShipData"-->
    <!--      :pager="pager"-->
    <!--      :loading="loading"-->
    <!--      :showSelection="true"-->
    <!--      @handleSizeChange="handleSizeChange"-->
    <!--      @handleCurrentChange="handleCurrentChange"-->
    <!--      @select="select"-->
    <!--    >-->
    <!--      <el-table-column slot="special_oper" align="center" label="导入" width="60">-->
    <!--        <template slot-scope="scope">-->
    <!--          <span-->
    <!--            title="导入"-->
    <!--            class="el-icon-download"-->
    <!--            :class="{ isDisabled: isDisabled }"-->
    <!--            @click="showImportModel(scope.row)"-->
    <!--          ></span>-->
    <!--        </template>-->
    <!--      </el-table-column>-->
    <!--    </baseTable>-->

    <el-table
      class="my-table myBaseTable"
      ref="myBaseTable"
      border
      :data="resourceShipData"
      tooltip-effect="light"
      style="width: 100%"
    >
      <el-table-column
        prop="centerName"
        show-overflow-tooltip
        label="数据中心"
        min-width="120px"
      ></el-table-column>
      <el-table-column
        prop="dataIdCh"
        show-overflow-tooltip
        label="数据源"
        min-width="120px"
      ></el-table-column>
      <el-table-column
        prop="dataName"
        show-overflow-tooltip
        label="数据名称"
        min-width="120px"
      ></el-table-column>
      <el-table-column
        prop="realTableName"
        show-overflow-tooltip
        label="数据表名"
        min-width="120px"
      ></el-table-column>
      <el-table-column
        prop="sourceId"
        show-overflow-tooltip
        label="数据协议"
        min-width="120px"
      ></el-table-column>
      <el-table-column label="操作" width="210" align="center">
        <template slot-scope="scope">
          <el-button type="text" size="mini" @click="toJumpExplorationAnalysis"
            >探查分析信息</el-button
          >
          <el-button
            type="text"
            size="mini"
            @click="showImportModel(scope.row)"
            :disabled="isDisabled"
            >字段导入</el-button
          >
          <el-button
            type="text"
            size="mini"
            @click="beforeDelete(scope.row)"
            :disabled="isDisabled"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!--增加来源关系-->
    <el-dialog
      title="增加来源关系"
      :visible.sync="addShipDialogVisible"
      :close-on-click-modal="false"
      width="25%"
      @close="cancelAddSourceRelation"
    >
      <el-form
        :model="addShipDialogForm"
        ref="parentAddShipDialogForm"
        size="small"
        label-width="130px"
        class="dialog-form"
      >
        <el-form
          v-if="addShipDialogForm.addType == 'organizational'"
          :model="addShipDialogForm.organizational"
          :rules="addShipDialogRules"
          key="organizational"
          ref="addShipDialogForm"
          size="small"
          label-width="130px"
        >
          <el-form-item label="一级分类：" prop="firstClassValue">
            <el-select
              v-model="addShipDialogForm.organizational.firstClassValue"
              value-key="firstClassValue"
              placeholder="请选择一级分类"
              style="width: 220px"
              @change="firstClassValueChanged"
            >
              <el-option
                v-for="(item, index) in firstClassValueOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="二级分类：" prop="secondaryClassValue">
            <el-select
              v-model="addShipDialogForm.organizational.secondaryClassValue"
              value-key="secondaryClassValue"
              placeholder="请选择二级分类"
              style="width: 220px"
            >
              <el-option
                v-for="(item, index) in secondaryClassValueOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="表名：" prop="addTableName">
            <el-select
              v-model="addShipDialogForm.organizational.addTableName"
              filterable
              clearable
              remote
              value-key="addTableName"
              :remote-method="
                (query) => {
                  remoteMethods(query)
                }
              "
              @focus.stop="
                remoteMethods(addShipDialogForm.organizational.addTableName)
              "
              :loading="addTableNameLoading"
              placeholder="请输入表名"
              style="width: 220px"
            >
              <el-option
                v-for="(item, index) in addTableNameOptions"
                :key="index"
                :label="item"
                :value="item"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="来源系统：" prop="addSourceSystem">
            <el-cascader
              v-model="addShipDialogForm.organizational.addSourceSystem"
              value-key="addSourceSystem"
              ref="addSourceSystem"
              placeholder="请选择来源系统"
              style="width: 220px"
              :options="systemList"
              @change="handleAddSourceSystemChange"
            >
            </el-cascader>
          </el-form-item>
          <el-form-item label="来源厂商：" prop="addSourceFirm">
            <el-select
              v-model="addShipDialogForm.organizational.addSourceFirm"
              value-key="addSourceFirm"
              ref="organizationalAddSourceFirm"
              placeholder="请选择来源厂商"
              style="width: 220px"
            >
              <el-option
                v-for="(item, index) in addSourceFirmOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>

        <el-form
          v-else
          :model="addShipDialogForm.database"
          :rules="addShipDialogRules"
          ref="addShipDialogForm"
          size="small"
          key="database"
          label-width="130px"
        >
          <el-form-item label="仓库名：" prop="dataCenterId">
            <el-select
              v-model="addShipDialogForm.database.dataCenterId"
              filterable
              clearable
              value-key="dataCenterId"
              placeholder="请选择仓库名称"
              ref="dataCenterId"
              style="width: 220px"
              @change="loadDataResourceName"
            >
              <el-option
                v-for="(item, index) in dataCenterIdOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="数据源类型：" prop="dataResourceType">
            <el-select
              v-model="addShipDialogForm.database.dataResourceType"
              value-key="dataResourceType"
              placeholder="请选择数据源类型"
              style="width: 220px"
              @change="loadDataResourceName"
            >
              <el-option
                v-for="(item, index) in dataResourceTypeOptions"
                :key="index"
                :label="item"
                :value="item"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="数据源名称：" prop="dataResourceName">
            <el-select
              v-model="addShipDialogForm.database.dataResourceName"
              value-key="dataResourceName"
              @change="
                loadProjectName(addShipDialogForm.database.dataResourceName)
              "
              placeholder="请选择数据源名称"
              style="width: 220px"
            >
              <el-option
                v-for="(item, index) in dataResourceNameOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="项目空间：" prop="projectName">
            <el-select
              v-model="addShipDialogForm.database.projectName"
              value-key="dataResourceName"
              :loading="projectNameLoading"
              @change="dataCenterIdChanged"
              placeholder="请选择项目空间"
              style="width: 220px"
            >
              <el-option
                v-for="(item, index) in projectNameOptions"
                :key="index"
                :label="item"
                :value="item"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item label="表英文名：" prop="tableName">
            <el-select
              v-model="addShipDialogForm.database.tableName"
              value-key="tableName"
              placeholder="请选择表英文名"
              style="width: 220px"
              :loading="tableNameLoading"
              filterable
              clearable
              remote
              @change="tableNameChanged"
            >
              <el-option
                v-for="(item, index) in tableNameOptions"
                :key="index"
                :label="item.label"
                :value="item.label"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="表中文名：" prop="tableNameCh">
            <el-input
              v-model="addShipDialogForm.database.tableNameCh"
              style="width: 220px"
            ></el-input>
          </el-form-item>
          <el-form-item label="来源数据协议：" prop="sourceProtocolMode">
            <el-input
              v-model="addShipDialogForm.database.sourceProtocolMode"
              style="width: 220px"
            ></el-input>
          </el-form-item>
          <el-form-item label="来源系统：" prop="addSourceSystem">
            <el-cascader
              v-model="addShipDialogForm.database.addSourceSystem"
              value-key="addSourceSystem"
              ref="addSourceSystem"
              placeholder="请选择来源系统"
              style="width: 220px"
              :options="systemList"
              @change="handleAddSourceSystemChange"
            >
            </el-cascader>
          </el-form-item>
          <el-form-item label="来源厂商：" prop="addSourceFirm">
            <el-select
              v-model="addShipDialogForm.database.addSourceFirm"
              value-key="addSourceFirm"
              ref="databaseAddSourceFirm"
              placeholder="请选择来源厂商"
              style="width: 220px"
            >
              <el-option
                v-for="(item, index) in addSourceFirmOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-form>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="cancelAddSourceRelation">取 消</el-button>
        <el-button
          type="primary"
          @click="addSourceRelationPage('addShipDialogForm')"
          >添 加</el-button
        >
      </span>
    </el-dialog>

    <!--导入源字段-->
    <el-dialog
      title="导入源字段"
      :visible.sync="importDialogVisible"
      :close-on-click-modal="false"
      width="76%"
    >
      <el-table
        stripe
        border
        :data="importTableData"
        tooltip-effect="light"
        size="small"
        highlight-current-row
        :height="tableHeight"
        :header-cell-style="{ height: '38px', padding: '0px 0' }"
        :cell-style="{ height: '30px', padding: '3px 0' }"
        @cell-click="selectAttributeCompletion"
      >
        <el-table-column align="center" prop="fieldUniqueness" width="50">
          <template slot="header" slot-scope="scope">
            <el-checkbox
              v-model="fieldUniquenessSelectAll"
              @change="selectAllFieldUniqueness"
            />
          </template>
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.fieldUniqueness"></el-checkbox>
          </template>
        </el-table-column>
        <el-table-column
          prop="fieldType"
          align="center"
          show-overflow-tooltip
          label="字段类型"
        ></el-table-column>
        <el-table-column
          prop="fieldName"
          align="center"
          show-overflow-tooltip
          label="字段名称"
        ></el-table-column>
        <el-table-column
          prop="fieldLength"
          align="center"
          show-overflow-tooltip
          label="字段长度"
        ></el-table-column>
        <el-table-column
          prop="isPrimarykey"
          align="center"
          show-overflow-tooltip
          label="是否是索引"
        >
          <template slot-scope="scope">
            <span v-if="scope.row.isPrimarykey == 1">是</span>
            <span v-else>否</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="isNonnull"
          align="center"
          show-overflow-tooltip
          label="是否为必填"
        >
          <template slot-scope="scope">
            <span v-if="scope.row.isNonnull == 1">是</span>
            <span v-else>否</span>
          </template>
        </el-table-column>
        <el-table-column
          prop="fieldDescription"
          align="center"
          show-overflow-tooltip
          label="字段描述信息"
        ></el-table-column>
        <el-table-column
          prop="fieldCode"
          align="center"
          show-overflow-tooltip
          label="元素编码"
        ></el-table-column>
      </el-table>
      <el-pagination
        @size-change="importHandleSizeChange"
        @current-change="importHandleCurrentChange"
        style="text-align: right; margin: 10px 0"
        :current-page="currentPage"
        :page-size="pageSize"
        :page-sizes="pageSizes"
        :total="totalCount"
        layout="total, sizes,prev, pager, next, jumper"
      ></el-pagination>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="saveSrcFieldsBut">导 入</el-button>
        <el-button @click="cancelSrcFieldsBut">取 消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import {
  getFirstClassModeByMain,
  getSecondaryClassLayui,
  createObjectTableSuggest,
  getSysToSelect,
  getAllDataBaseByUrl,
  getDataCenter,
  getDataResourceInfo,
  getDataPlatFormTypeVue,
  getTableInfoForStandard,
  sourceRelationShipDataGet,
  initSourceFieldTable,
  getOrganizationRelationByTableName,
  addTableColumnByEtl,
  getSourceFieldColumnList,
  getTableNameApprovedSearch,
  getSchemaApproved,
  getDetectedTablesName,
} from '@/api/dataStandardManager/resourceManage'
import { searchValtextInfo } from '@/api/dataStandardManager/elementCodeSetManage'
export default {
  name: 'ResourceShipTab',
  components: {
    SimpleButton,
    baseTable: baseTable,
  },
  props: {
    isEdit: {
      type: Boolean,
      default: false,
    },
    editButtonDisabled: {
      type: Boolean,
      default: false,
    },
    centerId: {
      type: String,
      default: '',
    },
    sourceRelationShipList: {
      type: Array,
      default: () => {
        return []
      },
    },
    GLOBAL: {
      type: Object,
      default: {
        dwParams: {
          standardId: '',
          sourceProtocol: '',
          tableName: '',
          sourceFirm: '',
          sourceSystem: '',
          belongSystemCode: '',
          centerId: '',
        },
        tableID: 'JZ_RESOURCE_MEE',
        tableStructJsonStr: '', //列信息
        dwTableInfo: {},
        isFlow: true, //是否是流程
        turnIndex: '', //审批流程被驳回重新编辑后跳转在办列表
      },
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
  data() {
    var checkAddSourceSystem = (rule, value, callback) => {
      console.log(value)
      if (value != 0) {
        if (value == '' || value == null) {
          return callback(new Error('来源系统代码不能为空'))
        } else {
          callback()
        }
      } else {
        callback()
      }
      // console.log("来源系统=====",this.addShipDialogForm.organizational.addSourceSystem);
      // if (!Number.isInteger(value)) {
      //   callback(new Error("来源系统代码必须是数字"));
      // } else {
      //   callback();
      // }
    }
    return {
      projectNameLoading: false,
      tableNameLoading: false,
      isDisabled: false,
      isChildEdit: this.isEdit,
      resourceShipData: [],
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
          prop: 'dataSourceName',
          label: '来源数据名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'realTableName',
          label: '真实表名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'sourceProtocol',
          label: '来源数据协议',
          align: 'left',
          minWidth: '140',
        },
        {
          show: true,
          prop: 'sourceSystem',
          label: '来源系统代码',
          align: 'left',
          minWidth: '140',
        },
        {
          show: true,
          prop: 'sourceSystemCh',
          label: '来源系统名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'sourceFirm',
          label: '来源厂商',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'storageTableStatus',
          label: '存储表状态',
          align: 'left',
          minWidth: '120',
        },
      ],
      addShipDialogVisible: false,
      addShipDialogForm: {
        addType: 'database',
        organizational: {
          firstClassValue: '',
          secondaryClassValue: '',
          addTableName: '',
          addSourceSystem: [],
          addSourceFirm: '',
        },
        database: {
          dataCenterId: '', //数据中心
          dataResourceType: '', //数据源类型
          dataResourceName: '', //数据源名称
          projectName: '', //项目空间
          tableName: '',
          tableNameCh: '',
          sourceProtocolMode: '', //来源协议
          addSourceSystem: [], //来源系统
          addSourceFirm: '', // 厂商
        },
      },
      addShipDialogRules: {
        addTableName: [
          { required: true, message: '表名不能为空', trigger: 'blur' },
        ],
        addSourceSystem: [
          { required: true, message: '来源系统不能为空', trigger: 'change' },
        ],
        tableNameCh: [
          {
            required: true,
            message: '表中文名不能为空',
            trigger: ['blur', 'change'],
          },
        ],
        sourceProtocolMode: [
          {
            required: true,
            message: '来源数据协议不能为空',
            trigger: 'change',
          },
        ],
        addSourceFirm: [
          { required: true, message: '来源厂商不能为空', trigger: 'change' },
        ],
      },
      addTypeOptions: [
        // {
        //   label: "组织资产",
        //   value: "organizational",
        // },
        {
          label: '数据仓库',
          value: 'database',
        },
      ],
      firstClassValueOptions: [],
      secondaryClassValueOptions: [],
      addTableNameOptions: [],
      addSourceSystemOptions: [],
      addSourceFirmOptions: [],
      addTableNameLoading: false,
      projectNameOptions: [], //项目空间列表
      dataResourceNameOptions: [], //数据源名称列表
      dataResourceTypeOptions: [], //数据源类型列表
      dataCenterIdOptions: [],
      tableNameOptions: [],
      importDialogVisible: false,
      importTableData: [],
      importTableDataList: [],
      importTableLoading: false,
      pageSizes: [10, 20, 30, 50, 100],
      currentPage: 1,
      pageSize: 20,
      totalCount: 0,
      multipleSelection: [],
      fieldUniquenessSelectAll: false,
      objectFieldList: [],
      systemList: [],
      addSourceSystemCh: [], // 来源系统中文名
    }
  },
  created() {
    this.searchValtextInfo()
    this.addTypeChanged()
  },
  methods: {
    clearData() {
      this.resourceShipData = []
    },
    // 跳转至来源数据对应的数据探查分析详情页面
    toJumpExplorationAnalysis() {
      let obj = this.resourceShipData[0] || {}
      let param = {
        resourceId: (obj && obj.dataId) || '',
        resourceType: (obj && obj.resType) || '',
        detectId: '',
        project: obj && obj.project,
        tableNameEN: (obj && obj.realTableName) || '',
        tableNameCN: (obj && obj.dataName) || '',
        tableType: 1,
      }
      let routeData = this.$router.resolve({
        path: '/dataJobs/explorationAnalysis',
        query: param,
      })
      window.open(routeData.href, '_blank')
    },

    // 厂商下拉框
    searchValtextInfo() {
      searchValtextInfo()
        .then((response) => {
          this.addSourceFirmOptions = response.data
        })
        .catch(() => {})
    },
    /**
     * 根据数据源名称获取项目空间名称
     */
    loadProjectName(dataId) {
      this.projectNameLoading = true
      if (!dataId) {
        return
      }
      let params = {
        dataId: this.addShipDialogForm.database.dataResourceName,
      }
      return new Promise((resolve, reject) => {
        getSchemaApproved(params)
          .then((response) => {
            resolve(response)
            this.projectNameLoading = false
            let projectList = response.data
            if (!projectList || projectList.length === 0) {
              this.addShipDialogForm.database.projectName = ''
              this.projectNameOptions = []
              this.$message.warning(
                '通过审批的项目名为空，请去数据仓库页面查看'
              )
            } else {
              this.projectNameOptions = projectList
              this.addShipDialogForm.database.projectName = ''
            }
          })
          .catch((error) => {
            this.projectNameLoading = false
            this.addShipDialogForm.database.projectName = ''
            this.projectNameOptions = []
            this.$message.error(response.message)
            reject(error)
          })
      })
    },
    //加载数据源名称
    async loadDataResourceName() {
      let dataCenterNum = 0
      let dataResourceTypeVal = this.addShipDialogForm.database.dataResourceType
      let dataCentNameVal = this.addShipDialogForm.database.dataCenterId
      if (dataCentNameVal == '') {
        return
      }
      // if (
      //   dataResourceTypeVal === "ODPS" ||
      //   dataResourceTypeVal === "ADS" ||
      //   dataResourceTypeVal.includes("HIVE") ||
      //   dataResourceTypeVal === "DATAHUB" ||
      //   dataResourceTypeVal === "CLICKHOUSE" ||
      //   dataResourceTypeVal === "HBASE"
      // ) {
      await this.getDataResourceInfo().then((result) => {
        if (
          this.dataResourceNameOptions &&
          this.dataResourceNameOptions.length > 0
        ) {
          dataCenterNum++
        } else {
          this.addShipDialogForm.database.dataResourceName = ''
        }
      })
      // }

      if (dataCenterNum === 0) {
        if (dataResourceTypeVal !== undefined) {
          this.$nextTick(() => {
            let dataCentNameLabel = this.$refs.dataCenterId.selectedLabel
            // let dataCentNameLabel = this.addShipDialogForm.database.dataCenterId;
            if (dataResourceTypeVal === '') {
              this.$message.warning(
                '在数据中心【' + dataCentNameLabel + '】请选择具体的数据源类型'
              )
            } else {
              this.$message.warning(
                '仓库名【' +
                  dataCentNameLabel +
                  '】中没有' +
                  dataResourceTypeVal +
                  '类型的数据源'
              )
            }
          })
        }
      }
    },

    /**
     * 根据数据中心id和数据源类型 获取数据源名称
     */
    getDataResourceInfo() {
      this.addShipDialogForm.database.dataResourceName = ''
      this.addShipDialogForm.database.tableName = ''
      this.dataResourceNameOptions = []
      let param = {
        centerId: this.addShipDialogForm.database.dataCenterId,
        type: this.addShipDialogForm.database.dataResourceType,
      }
      return new Promise((resolve, reject) => {
        getDataResourceInfo(param)
          .then((response) => {
            resolve(response)
            this.dataResourceNameOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    //数据源类型列表获取
    getDataPlatFormTypeVueHandle() {
      return new Promise((resolve, reject) => {
        getDataPlatFormTypeVue()
          .then((response) => {
            resolve(response)
            this.dataResourceTypeOptions = response.data
            this.addShipDialogForm.database.dataResourceType =
              response.data && response.data[0]
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    tableNameRemoteMethod(query) {
      let params = {
        searchName: query,
        dataId: this.addShipDialogForm.database.dataCenterId.split('@@')[1],
      }
      this.tableNameLoading = true
      return new Promise((resolve, reject) => {
        getTableNameApprovedSearch(params)
          .then((response) => {
            resolve(response)
            this.tableNameLoading = false
            this.tableNameOptions = response.data
          })
          .catch((error) => {
            reject(error)
            this.tableNameLoading = false
          })
      })
    },
    checkIsEdit(callBack) {
      if (!this.isChildEdit) {
        this.$confirm('是否进入编辑状态？', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning',
        })
          .then(() => {
            this.$emit('editContent')
          })
          .catch(() => {})
      } else {
        callBack()
      }
    },
    selectAllFieldUniqueness() {
      this.importTableDataList.forEach((e) => {
        this.$set(e, 'fieldUniqueness', this.fieldUniquenessSelectAll)
      })
    },
    selectAttributeCompletion(row, column, cell, event) {
      if (event.target.tagName === 'INPUT') {
        return
      }
      let element
      this.importTableDataList.forEach((e) => {
        if (e == row) {
          element = e
        }
      })
      if (column.property == 'fieldUniqueness') {
        element.fieldUniqueness = element.fieldUniqueness
          ? !element.fieldUniqueness
          : true
      }
      this.$forceUpdate()
    },
    /** 导入按钮 */
    showImportModel(row) {
      console.log('导入按钮==>' + row)
      if (this.isDisabled) {
        return
      }
      console.log('this.GLOBAL.isFlow===>', this.GLOBAL.isFlow)
      this.checkIsEdit(() => {
        this.importDialogVisible = true
        if (!this.GLOBAL.isFlow) {
          console.log('row===>', row)
          console.log(this.GLOBAL.isFlow)
          //获取参数
          this.GLOBAL.dwParams.tableName = row.realTableName
          this.GLOBAL.dwParams.sourceProtocol = row.sourceProtocol
          this.GLOBAL.dwParams.sourceFirm = row.sourceFirm
          this.GLOBAL.dwParams.sourceSystem = row.sourceSystem
          this.GLOBAL.dwTableInfo = {}
        }
        this.GLOBAL.tableID = row.sourceSystem
        let queryParams = {
          sourceProtocol: this.GLOBAL.dwParams.sourceProtocol,
          tableName: this.GLOBAL.dwParams.tableName,
          sourceFirm: this.GLOBAL.dwParams.sourceFirm,
          sourceSystem: this.GLOBAL.dwParams.sourceSystem,
          dwTableInfo: this.GLOBAL.dwTableInfo,
          tableID: this.GLOBAL.tableID,
        }
        this.initSourceFieldTable(queryParams)
      })
    },
    initSourceFieldTable(params) {
      this.importTableLoading = true
      return new Promise((resolve, reject) => {
        initSourceFieldTable(params)
          .then((response) => {
            resolve(response)
            this.importTableLoading = false
            this.importTableDataList = response.data
            this.importTableData = this.importTableDataList.slice(
              (this.currentPage - 1) * this.pageSize,
              this.currentPage * this.pageSize
            )
            this.totalCount = this.importTableDataList.length
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    cancelSrcFieldsBut() {
      this.importTableData = []
      this.importTableDataList = []
      this.totalCount = 0
      this.fieldUniquenessSelectAll = false
      this.importDialogVisible = false
    },
    saveSrcFieldsBut() {
      let _this = this
      let list = this.importTableDataList.filter((item) => {
        return item.fieldUniqueness == true
      })
      if (list.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作！')
        return
      }
      let params = {
        sourceFieldInfo: list,
        objectID: this.dataInfoForm.objectId,
        pageColumnList: this.objectFieldList,
      }
      return new Promise((resolve, reject) => {
        getSourceFieldColumnList(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            if (response.data) {
              let result = response.data
              if (result) {
                this.$bus.$emit('getTableList', result)
              }
              this.cancelSrcFieldsBut()
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    importHandleCurrentChange(val) {
      this.currentPage = val
      this.importTableData = this.importTableDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    importHandleSizeChange(val) {
      this.pageSize = val
      this.importTableData = this.importTableDataList.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    /** 获取来源关系列表 */

    sourceRelationShipDataGet(tableId) {
      let params = {
        tableId: tableId,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        sourceRelationShipDataGet(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            if (!response) {
              this.resourceShipData = []
            } else {
              this.resourceShipData = response.data
            }
            this.pager.total = this.resourceShipData.length
          })
          .catch((error) => {
            reject(error)
            this.loading = false
          })
      })
    },
    /** 获取方式改变 */
    addTypeChanged(val) {
      if (val == 'organizational') {
        this.getFirstClassModeByMain('1') /** 新增来源关系弹窗 --- 一级分类 */
      } else {
        this.getDataCenterList() /** 新增来源关系弹窗 --- 仓库 */
      }
    },
    /** 新增按钮 */
    addSourceRelationClick() {
      if (this.isDisabled) {
        return
      }
      if (this.resourceShipData.length > 0) {
        this.$message.warning('只能存在一组数据来源关系')
        return
      }
      this.checkIsEdit(() => {
        this.addShipDialogVisible = true
      })
    },

    getOrganizationRelationByTableNameHandle(addTableName) {
      let params = {
        addTableName: addTableName,
      }
      return new Promise((resolve, reject) => {
        getOrganizationRelationByTableName(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    cancelAddSourceRelation() {
      this.addShipDialogForm.addType = 'database'
      this.$refs.addShipDialogForm.resetFields()
      this.addShipDialogVisible = false
    },
    /** 数据仓库新增跳转过来的 */
    fromParentsAdd(dataObject, dataCenterId) {
      console.log(dataObject)
      this.sourceRelationShipDataGet(dataObject.sourceId).then((response) => {
        if (!response) {
          this.resourceShipData = []
        } else {
          this.resourceShipData = response
        }
        this.pager.total = this.resourceShipData.length
        this.addTypeChanged()
        this.addDataBase(dataObject, dataCenterId)
      })
    },
    addDataBase(dataObject, dataCenterId) {
      let object = new Object()
      object.dataSourceName = dataObject.dataSourceName
      object.resourceId = dataObject.dataBaseId
      object.project = dataObject.project
      object.tableNameEn = dataObject.tableNameObject
      object.realTableName = dataObject.sourceTableName.toUpperCase()
      // 来源数据协议
      object.sourceSystem = dataObject.sourceId.toUpperCase()
      object.sourceProtocol = dataObject.sourceProtocolCode
      object.sourceProtocolCh = dataObject.sourceProtocolCh
      object.sourceFirm = dataObject.sourceFirmCh
      object.storageTableStatus = '正式使用'
      object.addType = 'database'
      object.tableId = dataObject.sourceTableName
      object.insertDate = new Date()
      let ids = dataCenterId.split('@@')
      object.dataId = ids[1]
      if (!this.centerId.trim()) {
        object.centerId = ids[0]
      } else {
        object.centerId = this.centerId
      }
      let isExist = false
      this.resourceShipData.forEach(function (value) {
        if (
          object.sourceSystem.toLowerCase() ==
            value.sourceSystem.toLowerCase() &&
          object.sourceProtocol == value.sourceProtocol
        ) {
          isExist = true
        }
      })
      if (isExist) {
        this.$message.warning('该来源协议已经插入，不能重新插入')
      } else {
        console.log('push的object===>' + object)
        this.resourceShipData.push(object)
        this.pager.total = this.resourceShipData.length

        if (object.dataId && object.tableId) {
          let project = object.tableId.split('.')[0]
          let tableName = object.tableId.split('.')[1]
          console.log('3project=====' + project)
          this.$emit('childFun', object.dataId, project, tableName)
        }
      }
      this.$emit('giveResourceShipDataList', this.resourceShipData)
      if (!this.GLOBAL.isFlow) {
        let project = object.tableId.split('.')[0]
        let tableName = object.tableId.split('.')[1]
        let data = {
          sourceProtocol: dataObject.sourceId.toUpperCase(),
          sourceSystem: dataObject.sourceProtocolCode,
          sourceFirm: dataObject.sourceFirmCode,
          tableName: object.tableId,
          tableId: dataObject.sourceId.toUpperCase(),
          dataCenterId: this.addShipDialogForm.database.dataCenterId,
          resourceId: dataObject.dataBaseId,
          project: dataObject.project,
        }
        console.log('addtabelColumn===tablename' + data.tableName)
        this.addTableColumnByEtlUrlHandle(
          data.sourceProtocol,
          data.sourceSystem,
          data.sourceFirm,
          data.tableName,
          data.tableId,
          data.dataCenterId,
          data.project,
          data.resourceId
        )
      }
      this.$emit('originalTableIdChange')
    },

    handleAddSourceSystemChange() {
      this.$nextTick(() => {
        let strCh = this.$refs.addSourceSystem.getCheckedNodes()[0].pathLabels
        this.addSourceSystemCh = strCh || []
      })
    },

    addSourceRelationPage(formName) {
      let _this = this
      _this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('this.addShipDialogForm===>', this.addShipDialogForm)
          let addType = this.addShipDialogForm.addType
          //组织资产新增
          if (addType == 'organizational') {
            this.getOrganizationRelationByTableNameHandle(
              this.addShipDialogForm.organizational.addTableName
            ).then((result) => {
              if (result.status == 1) {
                let objectAll = result.data
                if (objectAll === null || !objectAll.sourceId) {
                  this.$message.error(
                    '表' +
                      this.addShipDialogForm.organizational.addTableName +
                      '不是标准表'
                  )
                  return
                }
                //  拼接来源关系的数据
                let object = new Object()
                object.dataSourceName = objectAll.dataSourceName
                object.realTableName =
                  this.addShipDialogForm.organizational.addTableName
                // 来源数据协议
                object.sourceProtocol = result.data.sourceId.toUpperCase()
                object.sourceSystem =
                  this.addShipDialogForm.organizational.addSourceSystem[1]
                let strCh = ''
                if (this.addSourceSystemCh.length == 0) {
                  object.sourceSystemCh = this.addSourceSystemCh[1]
                } else {
                  this.systemList.forEach((item) => {
                    if (
                      item.value ==
                      this.addShipDialogForm.database.addSourceSystem[0]
                    ) {
                      item.children.forEach((childrenItem) => {
                        if (
                          childrenItem.value ==
                          this.addShipDialogForm.database.addSourceSystem[1]
                        ) {
                          strCh = childrenItem.label
                        }
                      })
                    }
                  })
                  object.sourceSystemCh = strCh
                }
                object.sourceFirm =
                  this.$refs.organizationalAddSourceFirm.selectedLabel
                object.storageTableStatus = '正式使用'
                object.addType = 'organizational'
                object.insertDate = new Date()
                //  判断该数据来源是否已经存在
                let isExist = false
                this.resourceShipData.forEach(function (value) {
                  if (
                    object.sourceSystem &&
                    object.sourceSystem.toLowerCase() ==
                      value.sourceSystem.toLowerCase() &&
                    object.sourceProtocol == value.sourceProtocol
                  ) {
                    isExist = true
                  }
                })
                if (isExist) {
                  this.$message.warning('该来源协议已经插入，不能重新插入')
                } else {
                  console.log('push的object===>', object)

                  this.resourceShipData.push(object)
                  this.addShipDialogVisible = false
                  this.pager.total = this.resourceShipData.length
                }
              } else {
                this.$message.error(result.message)
              }
            })
          } else {
            //数据仓库新增
            let object = new Object()
            object.dataSourceName = this.addShipDialogForm.database.tableNameCh
            object.realTableName =
              this.addShipDialogForm.database.tableName.toUpperCase()
            object.sourceSystem =
              this.addShipDialogForm.database.addSourceSystem[1]
            // 数据中心名称
            this.dataCenterIdOptions.forEach((item) => {
              if (this.addShipDialogForm.database.dataCenterId == item.value) {
                object.centerName = item.label
              }
            })
            // 数据源名称
            this.dataResourceNameOptions.forEach((item) => {
              if (
                this.addShipDialogForm.database.dataResourceName == item.value
              ) {
                object.dataIdCh = item.label
              }
            })
            object.dataId = this.addShipDialogForm.database.dataResourceName
            object.resType = this.addShipDialogForm.database.dataResourceType
            object.project = this.addShipDialogForm.database.projectName
            object.dataName = this.addShipDialogForm.database.tableNameCh
            object.sourceId =
              this.addShipDialogForm.database.sourceProtocolMode.toUpperCase()
            let strCh = ''
            if (this.addSourceSystemCh.length == 0) {
              object.sourceSystemCh = this.addSourceSystemCh[1]
            } else {
              this.systemList.forEach((item) => {
                if (
                  item.value ==
                  this.addShipDialogForm.database.addSourceSystem[0]
                ) {
                  item.children.forEach((childrenItem) => {
                    if (
                      childrenItem.value ==
                      this.addShipDialogForm.database.addSourceSystem[1]
                    ) {
                      strCh = childrenItem.label
                    }
                  })
                }
              })
              object.sourceSystemCh = strCh
            }
            object.sourceProtocol =
              this.addShipDialogForm.database.sourceProtocolMode.toUpperCase()
            object.sourceFirm = this.$refs.databaseAddSourceFirm.selectedLabel
            object.storageTableStatus = '正式使用'
            object.addType = 'database'
            object.tableId = this.addShipDialogForm.database.tableName
            object.insertDate = new Date()
            let ids = this.addShipDialogForm.database.dataCenterId.split('@@')
            // object.dataId = ids[1];
            if (!this.centerId.trim()) {
              object.centerId = ids[0]
            } else {
              object.centerId = this.centerId
            }
            let isExist = false
            this.resourceShipData.forEach(function (value) {
              if (
                object.sourceSystem.toLowerCase() ==
                  value.sourceSystem.toLowerCase() &&
                object.sourceProtocol == value.sourceProtocol
              ) {
                isExist = true
              }
            })
            if (isExist) {
              this.$message.warning('该来源协议已经插入，不能重新插入')
            } else {
              this.resourceShipData.push(object)
              this.addShipDialogVisible = false
              this.pager.total = this.resourceShipData.length

              if (object.dataId && object.tableId) {
                let project = object.tableId.split('.')[0]
                let tableName = object.tableId.split('.')[1]
                this.$emit('childFun', object.dataId, project, tableName)
              }
            }
            if (!this.GLOBAL.isFlow) {
              let data = {
                sourceProtocol:
                  this.addShipDialogForm.database.sourceProtocolMode.toUpperCase(),
                sourceSystem:
                  this.addShipDialogForm.database.addSourceSystem[1],
                sourceFirm: this.addShipDialogForm.database.addSourceFirm,
                tableName:
                  this.addShipDialogForm.database.projectName +
                  '.' +
                  this.addShipDialogForm.database.tableName,
                tableId:
                  this.addShipDialogForm.database.sourceProtocolMode.toUpperCase(),
                dataCenterId: this.addShipDialogForm.database.dataCenterId,
                project: this.addShipDialogForm.database.projectName,
                resourceId: this.addShipDialogForm.database.dataResourceName,
              }
              //调用后台接口获取来源关系中的字段信息
              _this.addTableColumnByEtlUrlHandle(
                data.sourceProtocol,
                data.sourceSystem,
                data.sourceFirm,
                data.tableName,
                data.tableId,
                data.dataCenterId,
                data.project,
                data.resourceId
              )
            }
            //将数据加入sourceRelationShipList
            this.$emit('giveResourceShipDataList', this.resourceShipData)
            //标准协议生成
            this.$emit('originalTableIdChange')
          }
        } else {
          return false
        }
      })
    },
    addTableColumnByEtlUrlHandle(
      sourceProtocol,
      sourceSystem,
      sourceFirm,
      tableName,
      tableId,
      dataCenterId,
      project,
      resourceId
    ) {
      let params = {
        sourceProtocol: sourceProtocol,
        sourceSystem: sourceSystem,
        sourceFirm: sourceFirm,
        tableName: tableName,
        tableId: tableId,
        dataCenterId: dataCenterId,
        project: project,
        resourceId: resourceId,
      }
      return new Promise((resolve, reject) => {
        addTableColumnByEtl(params)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    beforeDelete(row) {
      if (row) this.multipleSelection[0] = row
      this.checkIsEdit(() => {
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
            console.log('确定')
            this.deleteSourceRelation()
          })
          .catch(() => {})
      })
    },
    deleteSourceRelation() {
      let deleteId = 0
      console.log('multipleSelection', this.multipleSelection)
      for (let i = 0; i < this.resourceShipData.length; i++) {
        let value = this.resourceShipData[i]
        if (
          this.multipleSelection[0].sourceSystem &&
          this.multipleSelection[0].sourceSystem.toLowerCase() ===
            value.sourceSystem.toLowerCase() &&
          this.multipleSelection[0].sourceProtocol === value.sourceProtocol
        ) {
          deleteId = i
        }
      }
      this.resourceShipData.splice(deleteId, 1)
      this.pager.total = this.resourceShipData.length
    },
    /** 一级分类改变 */
    firstClassValueChanged(val) {
      this.getSecondaryClassLayui(val)
    },

    /** 仓库名称改变 */
    dataCenterIdChanged() {
      //获取表英文名列表
      this.getDetectedTablesNameInfo()
    },

    /** 表英文名改变 */
    tableNameChanged(val) {
      console.log('val======' + val)
      let dataId = ''
      let project = ''
      let tableName = ''
      for (let j = 0; j < this.tableNameOptions.length; j++) {
        console.log(this.tableNameOptions[j])
        let element = this.tableNameOptions[j]
        if (val === element.label) {
          project = element.value
          tableName = element.label
          dataId = element.memo
          break
        }
      }
      let params = {
        resId: dataId,
        // dataId: this.addShipDialogForm.database.dataCenterId.split("@@")[1],
        project: project,
        tableName: tableName,
      }
      //根据表英文名、项目空间、数据源ID查询表结构
      return new Promise((resolve, reject) => {
        getTableInfoForStandard(params)
          .then((response) => {
            resolve(response)
            if (response == null) {
              this.$message.error('获取表【' + tableName + '】的来源信息报错')
              return
            }
            if (response.data) {
              console.log(response.data)
              if (response.data.tableNameCN) {
                this.addShipDialogForm.database.tableNameCh =
                  response.data.tableNameCN
              } else {
                this.addShipDialogForm.database.tableNameCh = ''
              }
              if (response.data.sourceCode) {
                this.addShipDialogForm.database.sourceProtocolMode =
                  response.data.sourceCode
              } else {
                this.addShipDialogForm.database.sourceProtocolMode = ''
              }

              this.addShipDialogForm.database.addSourceSystem =
                !!response.data.parentAppCode && !!response.data.appCode
                  ? [response.data.parentAppCode, response.data.appCode]
                  : []

              if (response.data.appBuildUnit) {
                this.addShipDialogForm.database.addSourceFirm =
                  response.data.appBuildUnit
              } else {
                this.addShipDialogForm.database.addSourceFirm = ''
              }
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 新增来源关系弹窗(数据仓库)  表英文名  */
    getDetectedTablesNameInfo() {
      let params = {
        resId: this.addShipDialogForm.database.dataResourceName,
        projectName: this.addShipDialogForm.database.projectName,
        type: this.addShipDialogForm.database.dataResourceType,
      }
      return new Promise((resolve, reject) => {
        getDetectedTablesName(params)
          .then((response) => {
            const arr = response.data

            this.addShipDialogForm.database.tableName = ''
            if (arr.length == 0) {
              this.$message.error('该数据源类型没有表信息')
              return
            }
            this.tableNameOptions = arr
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 获取数据中心列表  */
    getDataCenterList() {
      getDataCenter().then((response) => {
        this.dataCenterIdOptions = response.data
      })
    },

    /** 新增来源关系弹窗  仓库  */
    getAllDataBaseByUrl() {
      getAllDataBaseByUrl()
        .then((response) => {
          let arr = response.data || []

          this.dataCenterIdOptions = arr
          this.addShipDialogForm.database.dataCenterId = arr && arr[0].value

          this.getDetectedTablesNameInfo()
        })
        .catch((error) => {})
    },

    /**新增来源关系弹窗  来源系统 */
    getSysToSelect() {
      return new Promise((resolve, reject) => {
        getSysToSelect()
          .then((response) => {
            resolve(response)
            this.systemList = response.data
            this.addSourceSystemOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    /**新增来源关系弹窗  表名 */
    remoteMethods(query) {
      let params = {
        mainValue: '数据组织分类',
        firstValue: this.addShipDialogForm.organizational.firstClassValue,
        secondaryValue:
          this.addShipDialogForm.organizational.secondaryClassValue,
        condition: query,
      }
      this.addTableNameLoading = true
      return new Promise((resolve, reject) => {
        createObjectTableSuggest(params)
          .then((response) => {
            this.addTableNameOptions = response.data || []
            this.addTableNameLoading = false
            resolve(response.data)
          })
          .catch((error) => {
            this.addTableNameLoading = false
            reject(error)
          })
      })
    },

    /** 新增来源关系弹窗 --- 一级分类 */
    getFirstClassModeByMain(mainValue) {
      let params = {
        mainValue: mainValue,
      }
      getFirstClassModeByMain(params)
        .then((response) => {
          const data = response.data || []

          this.firstClassValueOptions = data
          this.addShipDialogForm.organizational.firstClassValue =
            data && data[0].value
          this.getSecondaryClassLayui(
            this.addShipDialogForm.organizational.firstClassValue
          )
        })
        .catch((error) => {})
    },

    /** 新增来源关系弹窗 --- 二级分类 */
    getSecondaryClassLayui(primaryClassifyCh) {
      let params = {
        mainClassify: '数据组织分类',
        primaryClassifyCh: primaryClassifyCh,
      }
      return new Promise((resolve, reject) => {
        getSecondaryClassLayui(params)
          .then((response) => {
            resolve(response)
            this.secondaryClassValueOptions = response.data
            this.addShipDialogForm.organizational.secondaryClassValue =
              response.data && response.data[0].value
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    select(selection, row) {
      if (selection.length > 1) {
        let del_row = selection.shift()
        this.$refs.myBaseTable.setToggleRowSelection(del_row, false)
      }
      this.multipleSelection = selection
    },
    handleSizeChange() {},
    handleCurrentChange() {},
  },
  mounted() {
    this.getDataPlatFormTypeVueHandle()
    if (this.addShipDialogForm.addType == 'organizational') {
      this.getFirstClassModeByMain('1') /** 新增来源关系弹窗 --- 一级分类 */
    } else {
      this.getDataCenterList() /** 新增来源关系弹窗 --- 仓库 */
    }
    this.getSysToSelect() /** 新增来源关系弹窗 --- 来源系统 */
    this.$bus.$on('objectFieldList', (data) => {
      this.objectFieldList = data
    })
  },
  watch: {
    isEdit(newVal, oldVal) {
      this.isChildEdit = newVal
    },
    sourceRelationShipList(newVal, oldVal) {
      this.resourceShipData = newVal
      this.pager.total = this.resourceShipData.length
    },
    resourceShipData(newVal, oldVal) {
      this.$bus.$emit('resourceShipData', newVal)
      this.$emit('giveResourceShipDataList', newVal)
    },
    editButtonDisabled(newVal, oldVal) {
      if (newVal == true) {
        this.isDisabled = true
      }
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 400 + 'px'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.ship-tab {
  padding: 10px 0;
  .handle-area {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .btn-group {
      border-radius: 2px;
      border: 1px solid $mainColor;
    }
  }
  .el-icon-download {
    width: 100%;
    height: 100%;
    display: inline-block;
    cursor: pointer;
    &:hover {
      color: $mainColor;
    }
  }
}
.isDisabled {
  cursor: not-allowed !important;
}
</style>

<style lang="scss">
.ship-tab {
  .myBaseTable {
    .el-table__header tr th .el-checkbox {
      display: none;
    }
  }
  .el-dialog {
    min-width: 560px;
  }
}
</style>
