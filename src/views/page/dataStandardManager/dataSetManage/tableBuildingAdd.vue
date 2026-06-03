<template>
  <div class="tableBuildingAdd">
    <div
      class="topBar"
      style="position: absolute; right: 30px; top: 30px; z-index: 9"
    >
      <el-button plain size="small" @click="closeTab">取 消</el-button>
      <el-button type="primary" size="small" @click="handleSave"
        >保 存</el-button
      >
    </div>

    <div
      class="add-content"
      v-loading="loadingSelect"
      element-loading-text="拼命加载中"
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(0, 0, 0, 0.1)"
    >
      <el-row>
        <el-col :span="12">
          <div class="header-title">物理表位置</div>
          <el-form
            ref="physicalForm"
            :model="physicalForm"
            label-width="180px"
            size="small"
            style="margin-top: 15px"
          >
            <el-form-item
              label="数据中心："
              prop="dataCenterId"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="physicalForm.dataCenterId"
                @focus.stop="getDataCenter"
                @change="dataCenterChange"
                filterable
                :loading="loadingSelect"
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
              label="仓库类型："
              prop="storeType"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="physicalForm.storeType"
                @change="storeTypeChange"
                placeholder="请选择"
                style="width: 260px"
              >
                <el-option
                  v-for="item in storeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              v-if="!TRSHybase"
              label="数据源名称："
              prop="dataId"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="physicalForm.dataId"
                @focus.stop="getTableBuldingManageDataResource"
                @change="dataResourceChange"
                filterable
                :loading="loadingSelect"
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

            <!-- 添加表信息 -->
            <div v-if="isTable">
              <el-form-item
                label="项目空间："
                prop="projectName"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  v-model="physicalForm.projectName"
                  @focus.stop="getProjectNameList"
                  @change="projectNameChange"
                  filterable
                  :loading="loadingSelect"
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
              <el-form-item
                label="表名称："
                prop="tableName"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  v-model="physicalForm.tableName"
                  @focus.stop="getDetectedTableList"
                  @change="tableNameChange"
                  filterable
                  :loading="loadingSelect"
                  placeholder="请选择"
                  style="width: 260px"
                >
                  <el-option
                    v-for="item in tableNameList"
                    :key="item.tableNameEN"
                    :label="item.tableNameEN"
                    :value="item.tableNameEN"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="分区类型：">
                <el-select
                  v-model="physicalForm.partitionType"
                  placeholder="请选择"
                  style="width: 260px"
                >
                  <el-option
                    v-for="item in partitionTypeList"
                    :key="item.label"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </div>

            <div v-if="isFile">
              <el-form-item label="文件路径：" prop="projectName">
                <el-select
                  v-model="physicalForm.projectName"
                  @focus.stop="getProjectNameList"
                  @change="projectNameChange"
                  filterable
                  :loading="loadingSelect"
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
            </div>

            <div v-if="isKafka">
              <el-form-item
                label="主题名："
                prop="projectName"
                :rules="[
                  { required: true, message: '请选择', trigger: 'change' },
                ]"
              >
                <el-select
                  v-model="physicalForm.projectName"
                  @focus.stop="getProjectNameList"
                  @change="projectNameChange"
                  filterable
                  :loading="loadingSelect"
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
              <el-form-item
                label="主题分区数："
                prop="partitionCount"
                :rules="[
                  { required: true, message: '请输入', trigger: 'change' },
                ]"
              >
                <el-input-number
                  v-model="physicalForm.partitionCount"
                  :min="1"
                  controls-position="right"
                  style="width: 260px"
                ></el-input-number>
              </el-form-item>
            </div>

            <el-form-item label="可输出：">
              <el-radio v-model="physicalForm.importFlag" :label="1"
                >是</el-radio
              >
              <el-radio v-model="physicalForm.importFlag" :label="0"
                >否</el-radio
              >
              <el-popover placement="right" trigger="hover" width="300">
                <span
                  >是：入库工具可获取当前存储信息。<br />否：入库工具获取不到当前存储信息。</span
                >
                <el-icon style="color: #999999"><el-icon-question /></el-icon>
              </el-popover>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="12">
          <div class="header-title">对应标准数据集</div>
          <el-form
            ref="standardForm"
            :model="standardInfo"
            label-width="180px"
            size="small"
            style="margin-top: 15px"
          >
            <el-form-item
              label="数据集中文名："
              prop="objectName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="standardInfo.objectName"
                @focus.stop="getStandardDataSet"
                @change="standardDataSetChange"
                filterable
                :loading="loadingSelect"
                placeholder="请选择"
                style="width: 260px"
              >
                <el-option
                  v-for="item in dataSetList"
                  :key="item.objectId"
                  :label="item.objectName"
                  :value="item.objectId"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="数据集英文名："
              prop="tableName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <!--                  <el-input type="text" v-model="standardInfo.tableName" disabled style="width: 260px"></el-input>-->
              <el-select
                v-model="standardInfo.tableName"
                @focus.stop="getStandardDataSet"
                @change="standardDataSetChange"
                filterable
                :loading="loadingSelect"
                placeholder="请选择"
                style="width: 260px"
              >
                <el-option
                  v-for="item in dataSetList"
                  :key="item.objectId"
                  :label="item.tableName"
                  :value="item.objectId"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="数据集编码：" prop="tableId">
              <!--                  <el-input type="text" v-model="standardInfo.tableId" disabled style="width: 260px"></el-input>-->
              <el-select
                v-model="standardInfo.tableId"
                @focus.stop="getStandardDataSet"
                @change="standardDataSetChange"
                filterable
                :loading="loadingSelect"
                placeholder="请选择"
                style="width: 260px"
              >
                <el-option
                  v-for="item in dataSetList"
                  :key="item.objectId"
                  :label="item.tableId"
                  :value="item.objectId"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="数据组织分类：">
              <el-input
                type="text"
                v-model="standardInfo.organizationClassificationCh"
                disabled
                style="width: 260px"
              ></el-input>
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="9">
          <div class="header-title">
            {{ isTable ? '物理表字段' : '存储字段' }}
          </div>
          <simple-search
            ref="simpleSearch2"
            placehodlerContent="请输入字段名称关键字"
            @search="searchHandle2"
            style="margin: 5px 0 10px"
          ></simple-search>
          <el-table
            class="my-table"
            v-if="isTable"
            :key="1"
            :data="
              objectStoreFieldInfos.filter(
                (data) =>
                  !this.searchVal2 ||
                  (data.comments &&
                    data.comments
                      .toLowerCase()
                      .includes(this.searchVal2.toLowerCase())) ||
                  (data.fieldName &&
                    data.fieldName
                      .toLowerCase()
                      .includes(this.searchVal2.toLowerCase()))
              )
            "
            tooltip-effect="light"
            border
            style="width: 100%"
          >
            <el-table-column
              type="index"
              label="序号"
              align="center"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="comments"
              label="中文名描述"
              min-width="120"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="fieldName"
              label="建表字段名称"
              min-width="120"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="type"
              label="字段类型"
              min-width="80"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="toStandardField"
              show-overflow-tooltip
              label="对应标准字段"
              min-width="120"
            >
              <template slot-scope="scope">
                <el-select
                  v-model="scope.row.toStandardField"
                  size="mini"
                  filterable
                  clearable
                  @change="standardFieldChange($event, scope.row)"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in standardFieldList"
                    :key="item.valValue"
                    :label="item.valText"
                    :value="item.valValue"
                  >
                    <span>{{ `${item.valText}` }}</span>
                  </el-option>
                </el-select>
              </template>
            </el-table-column>
            <template slot="empty">
              <el-empty
                :image-size="200"
                :image="require(`@/assets/image/nodata.png`)"
              ></el-empty>
            </template>
          </el-table>
          <el-table
            class="my-table"
            v-else
            :key="2"
            :data="
              objectStoreFieldInfos.filter(
                (data) =>
                  !this.searchVal2 ||
                  (data.fieldChineeName &&
                    data.fieldChineeName
                      .toLowerCase()
                      .includes(this.searchVal2.toLowerCase())) ||
                  (data.columnName &&
                    data.columnName
                      .toLowerCase()
                      .includes(this.searchVal2.toLowerCase()))
              )
            "
            tooltip-effect="light"
            border
            style="width: 100%"
          >
            <el-table-column
              type="index"
              label="序号"
              align="center"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="fieldChineeName"
              label="中文名描述"
              min-width="100"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="columnName"
              label="建表字段名称"
              min-width="100"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="fieldTypeCh"
              label="字段类型"
              min-width="80"
              show-overflow-tooltip
            ></el-table-column>
            <!--                <el-table-column prop="fieldLen" label="字段长度" min-width="80" show-overflow-tooltip></el-table-column>-->
            <template slot="empty">
              <el-empty
                :image-size="200"
                :image="require(`@/assets/image/nodata.png`)"
              ></el-empty>
            </template>
          </el-table>
        </el-col>
        <el-col :span="3" style="text-align: center; padding-top: 79px">
          <el-button
            v-if="isTable"
            :class="showType == 'clear' ? 'tab-btn-active' : ''"
            plain
            size="small"
            @click="clearStandardInfo(true)"
            style="margin-left: 10px; width: 116px"
            >清除对标信息</el-button
          >
          <el-button
            v-if="isTable"
            :class="showType == 'en' ? 'tab-btn-active' : ''"
            plain
            size="small"
            @click="handleField('en')"
            style="margin-top: 5px; width: 116px"
            >英文名对标</el-button
          >
          <el-button
            v-if="isTable"
            :class="showType == 'ch' ? 'tab-btn-active' : ''"
            plain
            size="small"
            @click="handleField('ch')"
            style="margin-top: 5px; width: 116px"
            >中文名对标</el-button
          >
          <el-button
            v-if="isTable"
            :class="showType == 'recno' ? 'tab-btn-active' : ''"
            plain
            size="small"
            @click="handleField('recno')"
            style="margin-top: 5px; width: 116px"
            >字段序号对标</el-button
          >
          <el-button
            v-else
            plain
            class="el-icon-arrow-left"
            size="small"
            @click="handleCopyTable"
            :disabled="
              dataItemTable.length == 0 || objectStoreFieldInfos.length != 0
            "
          ></el-button>
        </el-col>
        <el-col :span="12">
          <div class="header-title">标准数据项</div>
          <simple-search
            ref="simpleSearch"
            placehodlerContent="请输入字段名称关键字"
            @search="searchHandle"
            style="margin: 5px 0 10px"
          ></simple-search>
          <el-table
            class="my-table"
            :data="
              dataItemTable.filter(
                (data) =>
                  !this.searchVal ||
                  (data.fieldChineeName &&
                    data.fieldChineeName
                      .toLowerCase()
                      .includes(this.searchVal.toLowerCase())) ||
                  (data.columnName &&
                    data.columnName
                      .toLowerCase()
                      .includes(this.searchVal.toLowerCase()))
              )
            "
            tooltip-effect="light"
            border
            style="width: 100%"
          >
            <el-table-column
              type="index"
              :index="indexMethod"
              label="序号"
              align="center"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="fieldChineeName"
              label="中文名描述"
              min-width="100"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="columnName"
              label="建表字段名称"
              min-width="100"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="fieldId"
              label="唯一标识符"
              min-width="80"
              show-overflow-tooltip
            ></el-table-column>
            <el-table-column
              prop="fieldTypeCh"
              label="字段类型"
              min-width="80"
              show-overflow-tooltip
            ></el-table-column>
            <template slot="empty">
              <el-empty
                :image-size="200"
                :image="require(`@/assets/image/nodata.png`)"
              ></el-empty>
            </template>
          </el-table>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  getStandardDataSet,
  getStandardDataItem,
  getTableBuldingManageDataResource,
  getStoreTypeList,
  getProjectNameList,
  getDetectedTableList,
  getDetectedFieldInfo,
  getPartitionType,
  saveCreateTableInfo,
  getCreateTableInfo,
} from '@/api/dataStandardManager/dataSetManagement'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import { getDataCenter } from '@/api/dataDefinition/dataDefinition'
import isEqual from 'lodash/isEqual'
export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconQuestion,
  },
  name: 'tableBuildingAdd',
  data() {
    return {
      loading: false,
      loadingSelect: false,
      standardInfo: {
        objectId: '',
        objectName: '', // 数据集中文名称
        tableId: '', // 数据集编码
        tableName: '', // 数据集英文名
        organizationClassificationId: '',
        organizationClassificationCh: '',
      },
      physicalForm: {
        dataCenterId: '',
        storeType: '',
        dataId: '', // 数据源
        resName: '', // 数据源名称
        projectName: '', // 项目空间
        tableName: '',
        partitionType: '', // 分区类型
        importFlag: 1, // 可输出
        partitionCount: 1, // 主题分区数
      },
      dataSetList: [], // 数据集中文名list
      storeOptions: [],
      dataCenterList: [],
      dataResourceList: [],
      projectNameList: [],
      tableNameList: [],
      partitionTypeList: [
        {
          value: '0',
          label: '其它',
        },
      ],
      dataItemTable: [], // 标准数据项
      objectStoreFieldInfos: [], // 物理表数据项
      objectStoreFieldInfosRel: [], // 保存数据项
      searchVal: '',
      searchVal2: '',
      standardFieldList: [], // 对应标准字段下拉数据
      queryValue: {}, // 跳转页面携带的参数
      queryValueAll: {}, // 跳转页面携带的参数(用于重新加载页面数据)
      loadFlag: true, // 首次打开页面
      showType: 'en',
    }
  },
  computed: {
    // 仓库类型
    sourceType() {
      let type = this.storeOptions.find(
        (item) => item.value == this.physicalForm.storeType
      )
      return (type && type.label && type.label.toUpperCase()) || ''
    },
    // 表信息添加
    isTable() {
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
      return list.includes(this.sourceType)
    },
    // 文件信息添加
    isFile() {
      let list = ['ftp', 'nfs', 'nftp', 'samba'].map((item) =>
        item.toUpperCase()
      )
      return list.includes(this.sourceType)
    },
    // kafka/rocketmq
    isKafka() {
      let list = ['Kafka', 'RocketMq'].map((item) => item.toUpperCase())
      return list.includes(this.sourceType)
    },
    isRedis() {
      let list = ['REDIS']
      return list.includes(this.sourceType)
    },
    TRSHybase() {
      let list = ['TRSHYBASE']
      return list.includes(this.sourceType)
    },
  },
  created() {
    this.getParam()
    this.getStoreTypeList()
    this.getPartitionType()
  },
  mounted() {
    this.queryValueAll = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValueAll, this.$route.query)) {
      // 先清空之前的数据 避免影响新增功能
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValueAll: this.queryValueAll,
      })
      this.queryValueAll = Object.assign({}, this.$route.query)
      this.$nextTick(() => {
        this.$refs.physicalForm && this.$refs.physicalForm.clearValidate()
        this.$refs.standardInfo && this.$refs.standardInfo.clearValidate()
        this.dataItemTable = []
        this.objectStoreFieldInfos = []
        this.objectStoreFieldInfosRel = []
      })
      // 从其他页面跳转进来时，重新加载数据
      this.getParam()
      this.getStoreTypeList()
      this.getPartitionType()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    async getParam() {
      if (this.$route.query.tableInfo != undefined) {
        this.queryValue = Object.assign(
          {},
          JSON.parse(this.$route.query.tableInfo)
        )
        console.log('queryValue:', this.queryValue)
        await this.getDataCenter()
        await this.getTableBuldingManageDataResource()
        await this.getProjectNameList()
        await this.getDetectedTableList()
        if (
          this.physicalForm.tableName != null &&
          this.physicalForm.tableName != ''
        ) {
          await this.tableNameChange(this.physicalForm.tableName)
        }
        await this.getStandardDataSet()
        if (
          (!this.checkIsNull(this.queryValue.tableId) ||
            !this.checkIsNull(this.queryValue.tableNameEn)) &&
          this.queryValue.isStandard === 1
        ) {
          let obj = this.dataSetList.find(
            (item) =>
              this.queryValue.tableId == item.tableId ||
              this.queryValue.tableNameEn.toUpperCase() ==
                item.tableName.toUpperCase()
          )
          this.queryValue.objectId = obj.objectId
          if (!this.checkIsNull(this.queryValue.objectId))
            this.standardDataSetChange(this.queryValue.objectId, false)
        }
        if (
          this.queryValue.isStandard === 2 &&
          this.physicalForm.dataCenterId
        ) {
          this.getCreateTableInfo()
          this.showType = ''
        }
      }
    },
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == undefined ||
        value == null ||
        value == 'NaN' ||
        value == '' ||
        value == []
      ) {
        return true
      }
      return false
    },
    indexMethod(index) {
      this.dataItemTable[index].recno = index + 1
      return index + 1
    },
    getStandardDataSet() {
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getStandardDataSet()
          .then((response) => {
            this.dataSetList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    standardDataSetChange(val, isStandard) {
      let obj = this.dataSetList.find((item) => item.objectId == val)
      this.standardInfo.objectName = obj.objectName
      this.standardInfo.tableName = obj.tableName
      this.standardInfo.tableId = obj.tableId
      this.standardInfo.organizationClassificationCh =
        obj.organizationClassificationCh
      // 重新选择标准数据集后，存储字段列表自动清空
      if (this.isFile || this.isKafka || this.isRedis) {
        this.objectStoreFieldInfos = []
        this.objectStoreFieldInfosRel = []
      }
      // 获取标准数据项
      let params = {
        objectId: val,
      }
      this.getStandardDataItem(params, isStandard)
    },
    getStandardDataItem(params, isStandard) {
      return new Promise((resolve, reject) => {
        getStandardDataItem(params)
          .then((response) => {
            this.dataItemTable = response.data || []
            this.standardFieldList = []
            this.dataItemTable.forEach((item) => {
              let a = {
                valValue: item.fieldId,
                valText: item.columnName,
              }
              this.standardFieldList.push(a)
            })
            if (!isStandard) {
              this.clearStandardInfo(false)
              this.handleField('en')
            }

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 仓库类型下拉
    getStoreTypeList() {
      return new Promise((resolve, reject) => {
        getStoreTypeList()
          .then((response) => {
            this.storeOptions = [...response.data]
            // 回填仓库类型
            if (this.queryValue.tableType != null) {
              this.storeOptions.forEach((item) => {
                if (
                  this.queryValue.tableType.toUpperCase() ==
                  item.label.toUpperCase()
                ) {
                  this.physicalForm.storeType = item.value
                  return
                }
              })
            }

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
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
            // 回填数据中心名称
            if (this.queryValue.centerId != null) {
              this.dataCenterList.forEach((item, index) => {
                if (this.queryValue.centerId == item.value) {
                  this.physicalForm.dataCenterId = item.value
                  return
                }
              })
            }

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 所属仓库数据源下拉
    getTableBuldingManageDataResource() {
      if (!this.physicalForm.dataCenterId) return
      let params = {
        dataCenterId: this.physicalForm.dataCenterId,
        storeType: this.physicalForm.storeType,
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getTableBuldingManageDataResource(params)
          .then((response) => {
            this.dataResourceList = [...response.data]
            // 回填数据源名称
            if (this.queryValue.resourceId != null) {
              this.dataResourceList.forEach((item, index) => {
                if (this.queryValue.resourceId == item.value) {
                  this.physicalForm.dataId = item.value
                  this.physicalForm.resName = item.label
                  return
                }
              })
            }

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 所属项目空间下拉
    getProjectNameList() {
      if (!this.physicalForm.dataId) return
      let params = {
        resId: this.physicalForm.dataId,
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getProjectNameList(params)
          .then((response) => {
            this.projectNameList = [...response.data]
            // 回填项目空间名称
            if (this.queryValue.projectName != null) {
              this.projectNameList.forEach((item, index) => {
                if (this.queryValue.projectName == item) {
                  this.physicalForm.projectName = item
                  return
                }
              })
            }

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.projectNameList = []

            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 表名下拉
    getDetectedTableList() {
      if (!this.physicalForm.dataId || !this.physicalForm.projectName) return
      let params = {
        resId: this.physicalForm.dataId,
        projectName: this.physicalForm.projectName,
      }
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getDetectedTableList(params)
          .then((response) => {
            this.tableNameList = [...response.data]
            // 回填物理表名
            if (this.queryValue.tableNameEn != null) {
              this.tableNameList.forEach((item, index) => {
                if (this.queryValue.tableNameEn == item.tableNameEN) {
                  this.physicalForm.tableName = item.tableNameEN
                  return
                }
              })
            }

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 数据中心change
    dataCenterChange(val) {
      this.physicalForm.dataId = ''
      this.physicalForm.resName = ''
      this.physicalForm.projectName = ''
      this.physicalForm.tableName = ''
    },
    // 数据源change
    dataResourceChange(val) {
      this.physicalForm.projectName = ''
      this.physicalForm.tableName = ''
      if (val) {
        let obj = this.dataResourceList.filter((item) => item.value == val)[0]
        this.physicalForm.resName = obj.label || ''
      }
    },
    projectNameChange(val) {
      this.physicalForm.tableName = ''
    },
    // 表名change
    tableNameChange(val) {
      let params = {
        resId: this.physicalForm.dataId,
        projectName: this.physicalForm.projectName,
        tableName: val,
        tableId: this.standardInfo.tableId,
      }
      return new Promise((resolve, reject) => {
        getDetectedFieldInfo(params)
          .then((response) => {
            this.objectStoreFieldInfos = response.data.fieldInfos || []
            this.clearStandardInfo(false)
            this.handleField('en')

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 分区类型下拉
    getPartitionType() {
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getPartitionType()
          .then((response) => {
            this.partitionTypeList = [...response.data]

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },

    // 仓库类型change 物理表字段/存储表字段清空
    storeTypeChange() {
      this.objectStoreFieldInfos = []
      this.objectStoreFieldInfosRel = []
      this.physicalForm.dataId = ''
      this.physicalForm.resName = ''
      this.physicalForm.projectName = ''
      this.physicalForm.tableName = ''
      this.physicalForm.partitionType = ''
      this.physicalForm.importFlag = 1
      this.physicalForm.partitionCount = 1
    },

    searchHandle(val) {
      this.searchVal = val
    },
    searchHandle2(val) {
      this.searchVal2 = val
    },
    handleCopyTable() {
      this.objectStoreFieldInfos = this.$deepcopy(this.dataItemTable)
    },
    // 清除对标信息
    clearStandardInfo(isClick) {
      this.showType = 'clear'
      // 如果是页面点击清除对标信息，则弹出提示框
      if (isClick) {
        this.$confirm('是否清除对标信息?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            this.objectStoreFieldInfos.forEach((item, index) => {
              this.$set(item, 'toStandardField', '')
              this.$set(item, 'isStandardField', 0)
            })
          })
          .catch(() => {})
      } else {
        this.objectStoreFieldInfos.forEach((item, index) => {
          this.$set(item, 'toStandardField', '')
          this.$set(item, 'isStandardField', 0)
        })
      }
    },
    // 字段对标 (物理表字段在标准数据项中存在则对标成功)（新需求三种对标模式：按英文名称、中文名称、字段序号对标）
    handleField(mode) {
      this.showType = mode
      this.objectStoreFieldInfos.forEach((item, index) => {
        // let fieldName = item.fieldName && item.fieldName.toUpperCase()
        // let flag = this.dataItemTable.some(dataItem => {
        //     let columnName = dataItem.columnName && dataItem.columnName.toUpperCase()
        //     return fieldName == columnName
        // })
        // 标准字段
        let columnName = ''
        let valPhtsical = item.fieldName && item.fieldName.toUpperCase()
        if (mode === 'ch') {
          valPhtsical = item.comments && item.comments.toUpperCase()
        } else if (mode === 'recno') {
          valPhtsical = item.no
        }
        let flag = this.dataItemTable.some((dataItem) => {
          let valStandard =
            dataItem.columnName && dataItem.columnName.toUpperCase()
          if (mode === 'ch') {
            valStandard =
              dataItem.fieldChineeName && dataItem.fieldChineeName.toUpperCase()
          } else if (mode === 'recno') {
            valStandard = dataItem.recno
          }
          if (valPhtsical == valStandard)
            columnName =
              dataItem.columnName && dataItem.columnName.toUpperCase()
          return valPhtsical == valStandard
        })
        this.$set(item, 'toStandardField', flag ? columnName : '')
        this.$set(item, 'isStandardField', flag ? 1 : 0)
      })
      if (
        this.objectStoreFieldInfos.length > 0 &&
        this.dataItemTable.length > 0
      )
        this.$message.success('字段对标比对完成!')
    },
    // 对应标准字段选择
    standardFieldChange(val, row) {
      if (val) {
        let arr = this.standardFieldList.filter(
          (item) => item.valValue == val
        )[0]
        this.$set(row, 'toStandardField', arr.valText)
        this.$set(row, 'isStandardField', 1)
      } else {
        this.$set(row, 'toStandardField', '')
        this.$set(row, 'isStandardField', 0)
      }
    },

    handleSave() {
      let flag = true
      this.$refs.standardForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      this.$refs.physicalForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return false

      // 对标数量要大于1
      if (this.isTable) {
        let isStandardFieldLen = this.objectStoreFieldInfos.filter(
          (item) => item.isStandardField == 1
        ).length
        if (isStandardFieldLen < 1) {
          this.$message.warning('已选择表与数据集不匹配')
          return
        } else {
          this.objectStoreFieldInfosRel = []
          // 如果仓库有字段信息，则根据标准和仓库构建
          this.createObjectStoreFieldInfosRel()
        }
      } else {
        if (this.objectStoreFieldInfos.length < 1) {
          this.$message.warning('存储字段个数不能为空')
          return
        } else {
          // 如果仓库没有字段信息，则直接拿标准的字段信息
          this.objectStoreFieldInfosRel = this.$deepcopy(this.dataItemTable)
        }
      }

      let params = {
        storeType: this.physicalForm.storeType,
        tableId: this.standardInfo.tableId,
        objectName: this.standardInfo.objectName,
        objectStoreFieldInfos: this.objectStoreFieldInfosRel,
      }
      Object.assign(params, this.physicalForm, {
        tableName: this.physicalForm.tableName
          ? this.physicalForm.tableName
          : this.physicalForm.projectName,
      })
      // TRSHybase类型
      if (this.physicalForm.storeType == '9') {
        Object.assign(params, this.physicalForm, {
          dataId: 'TRSHybase',
          projectName: 'TRSHybase',
          tableName: this.standardInfo.tableName,
        })
      }
      // redis类型
      if (this.physicalForm.storeType == '16') {
        Object.assign(params, this.physicalForm, {
          tableName: this.standardInfo.tableName,
        })
      }
      // 表信息类型
      if (this.isTable) {
        let obj = this.tableNameList.find(
          (item) => item.tableNameEN == this.physicalForm.tableName
        )
        let { storeCycle, isPartitioned } = obj
        Object.assign(params, {
          isPartition: isPartitioned,
          lifeCycleStr: storeCycle,
        })
      }
      this.saveCreateTableInfo(params)
    },
    // 构建要保存的字段信息
    createObjectStoreFieldInfosRel() {
      this.objectStoreFieldInfos.forEach((item, index) => {
        // let fieldName = item.fieldName && item.fieldName.toUpperCase()
        let fieldName =
          item.toStandardField && item.toStandardField.toUpperCase()
        let arr =
          this.dataItemTable.filter((dataItem) => {
            let columnName =
              dataItem.columnName && dataItem.columnName.toUpperCase()
            return fieldName == columnName
          }) || []
        this.$set(item, 'isStandardField', arr.length > 0 ? 1 : 0)
        let obj = {}
        // 从仓库获取
        obj.recno = item.no
        obj.columnName = item.fieldName
        obj.fieldTypeCh = item.type
        obj.fieldLen = item.length
        if (item.partitionLevel != null) {
          if (item.partitionLevel == '一级分区') {
            obj.partitionRecno = 1
          } else if (item.partitionLevel == '二级分区') {
            obj.partitionRecno = 2
          }
        }
        obj.isStandardField = item.isStandardField
        if (arr.length > 0) {
          // 从标准获取
          obj.fieldChineeName = arr[0].fieldChineeName
          obj.fieldId = arr[0].fieldId
          obj.defaultValue = arr[0].defaultValue
          obj.indexType = arr[0].indexType
          obj.clustRecno = arr[0].clustRecno
          obj.tableIndex = arr[0].tableIndex
          obj.needValue = arr[0].needValue
          obj.odpsPattition = arr[0].odpsPattition
        }
        // 未对标的字段也要传
        this.objectStoreFieldInfosRel.push(obj)
      })
    },

    saveCreateTableInfo(params) {
      return new Promise((resolve, reject) => {
        saveCreateTableInfo(params)
          .then((response) => {
            if (response.message.includes('当前表已注册成数据资源目录')) {
              this.$message.warning(response.message)
            } else {
              this.$message.success('保存成功！')
              // 关闭页面，返回建表信息管理
              setTimeout(() => {
                this.$bus.$emit('closeSelectedTag', this.$route)
                this.$router.push({
                  name: 'tableBuildingManage',
                  uuid: uuidv1(),
                })
              }, 100)
            }

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 获取建表信息
    getCreateTableInfo() {
      let params = {
        storeType: this.physicalForm.storeType,
        tableId: this.standardInfo.tableId,
      }
      Object.assign(params, this.physicalForm, {
        tableName: this.physicalForm.tableName
          ? this.physicalForm.tableName
          : this.physicalForm.projectName,
      })
      // TRSHybase类型
      if (this.physicalForm.storeType == '9') {
        Object.assign(params, this.physicalForm, {
          dataId: 'TRSHybase',
          projectName: 'TRSHybase',
          tableName: this.standardInfo.tableName,
        })
      }
      // redis类型
      if (this.physicalForm.storeType == '16') {
        Object.assign(params, this.physicalForm, {
          tableName: this.standardInfo.tableName,
        })
      }
      console.log('getCreateTableInfo:', params)
      return new Promise((resolve, reject) => {
        getCreateTableInfo(params)
          .then((response) => {
            let data = response.data
            this.objectStoreFieldInfos.forEach((item) => {
              data.objectStoreFieldInfos.forEach((obj) => {
                if (item.fieldName == obj.columnName) {
                  this.$set(item, 'toStandardField', obj.toStandardField)
                  this.$set(item, 'isStandardField', 1)
                }
              })
            })
            let obj = this.dataSetList.find(
              (item) => item.tableId == data.tableId
            )
            if (obj != null && !this.checkIsNull(obj.objectId)) {
              this.standardDataSetChange(obj.objectId, true)
            }
            this.physicalForm.importFlag = data.importFlag
            this.physicalForm.partitionCount = data.partitionCount
            this.partitionTypeList.forEach((item, index) => {
              if (data.partitionType == item.value) {
                this.physicalForm.partitionType = item.value
                return
              }
            })

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    // 取消（关闭此tab页）
    closeTab() {
      this.$confirm('取消会放弃已编辑内容, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          setTimeout(() => {
            this.$bus.$emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss" scoped>
.tableBuildingAdd {
  width: 100%;
  height: 100%;
  color: #606266;
  padding: 15px 20px;
  background-color: #ebeef7;
  .topBar {
    text-align: right;
    padding-right: 15px;
    margin-bottom: 15px;
  }
  .add-content {
    height: 100%;
    padding: 15px;
    border-radius: 4px;
    background-color: #ffffff;
    overflow: scroll;
  }
  .tab-btn-active {
    color: #ebeef7;
    background-color: #00c2de;
  }
}
</style>
