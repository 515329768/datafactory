<template>
  <div class="output-target" v-loading="loading">
    <div style="overflow: hidden">
      <div class="tab-btn">
        <el-button plain size="small" :icon="ElIconPlus" @click="handleAdd"
          >新增目标</el-button
        >
        <el-button plain size="small" :icon="ElIconEdit" @click="handleEdit"
          >编辑名称</el-button
        >
        <el-button
          plain
          size="small"
          :icon="ElIconCopyDocument"
          @click="handleCopy"
          >复制目标</el-button
        >
      </div>
    </div>
    <el-tabs
      v-model="outputActive"
      type="card"
      style="position: relative"
      closable
      @tab-click="clickTab"
      @tab-remove="removeTab"
    >
      <el-tab-pane
        :key="item.writeId"
        v-for="item in writeConfigData"
        :label="item.writeId"
        :name="item.writeId"
      >
        <div class="target-content">
          <el-form
            :model="item"
            :ref="`writeRule_${item.writeId}`"
            :rules="targetRule"
            size="small"
            label-width="180px"
          >
            <div class="header-title">输出数据源</div>
            <el-row :gutter="20">
              <el-col :span="8">
                <el-form-item
                  label="数据中心："
                  prop="sourceParameter.dataCenter"
                >
                  <el-select
                    v-model="item.sourceParameter.dataCenter"
                    @focus.stop="getDataCenter"
                    @change="dataCenterChange"
                    :loading="loadingSelect"
                    filterable
                    size="small"
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in dataCenterList"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="仓库类型："
                  prop="sourceParameter.dataSourceType"
                >
                  <el-select
                    v-model="item.sourceParameter.dataSourceType"
                    @focus.stop="getWriteDataSourceTypes"
                    @change="dataSourceChange"
                    placeholder="请选择"
                    size="small"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in dataResourceTypeList"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                      :disabled="item.disabled"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="数据源名称："
                  prop="sourceParameter.dataSource"
                >
                  <el-select
                    v-model="item.sourceParameter.dataSource"
                    @focus.stop="getDataResource"
                    @change="dataResourceChange"
                    :loading="loadingSelect"
                    filterable
                    placeholder="请选择"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in dataResourceNameList"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <!-- FTP -->
              <el-col
                :span="8"
                v-if="isFtp(item.sourceParameter.dataSourceType)"
              >
                <el-form-item
                  label="输出路径："
                  prop="sourceParameter.projectName"
                  :rules="[
                    {
                      required: true,
                      message: '请选择输出路径',
                      trigger: 'change',
                    },
                  ]"
                >
                  <el-input
                    v-model="item.sourceParameter.projectName"
                    placeholder="请输入"
                  ></el-input>
                  <el-popover placement="right" trigger="hover" width="200">
                    <span>输出路径不存在时将自动创建</span>
                    <el-icon class="question-right"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </el-form-item>
              </el-col>

              <!-- KAFKA -->
              <template v-if="isKafka(item.sourceParameter.dataSourceType)">
                <el-col :span="8">
                  <el-form-item
                    label="主题名："
                    prop="sourceParameter.projectName"
                    :rules="[
                      { required: true, message: '请选择', trigger: 'change' },
                    ]"
                  >
                    <el-select
                      v-model="item.sourceParameter.projectName"
                      @focus.stop="queryTopicTree"
                      :loading="loadingSelect"
                      placeholder="请选择"
                      filterable
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in projectList"
                        :key="item.value"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="数据名称："
                    prop="sourceParameter.tableNameEN"
                  >
                    <el-select
                      v-model="item.sourceParameter.tableNameEN"
                      @focus.stop="getTableNames()"
                      remote
                      allow-create
                      :remote-method="getTableNames"
                      @change="taskHandleGetResource"
                      :loading="loadingSelect"
                      filterable
                      placeholder="请选择"
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in tableNameList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="数据标识：">
                    <el-input
                      disabled
                      v-model="item.sourceParameter.tableNameEN"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </template>

              <!-- ORACLE/CLICKHOUSE/HBASE/MYSQL/DATAHUB, ADS, HIVE, ODPS, REDIS -->
              <template
                v-if="
                  isProjectAndTableName(item.sourceParameter.dataSourceType)
                "
              >
                <el-col :span="8">
                  <el-form-item
                    label="项目/用户名："
                    prop="sourceParameter.projectName"
                    :rules="[
                      {
                        required: true,
                        message: '请选择项目',
                        trigger: 'change',
                      },
                    ]"
                  >
                    <el-select
                      v-model="item.sourceParameter.projectName"
                      @focus.stop="getProjects"
                      :loading="loadingSelect"
                      placeholder="请选择"
                      filterable
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in projectList"
                        :key="item.value"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="表名："
                    prop="sourceParameter.tableBakName"
                    :rules="[
                      { required: true, message: '请选择', trigger: 'change' },
                    ]"
                  >
                    <el-select
                      v-model="item.sourceParameter.tableBakName"
                      @focus.stop="getTableNames()"
                      remote
                      :remote-method="getTableNames"
                      @change="taskHandleGetResource"
                      :loading="loadingSelect"
                      filterable
                      placeholder="请选择"
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in tableNameList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
              </template>
              <!--  REDIS -->
              <template
                v-if="
                  isDataBaseAndTableName(item.sourceParameter.dataSourceType)
                "
              >
                <el-col :span="8">
                  <el-form-item
                    label="数据库名："
                    prop="sourceParameter.projectName"
                    :rules="[
                      {
                        required: true,
                        message: '请选择项目',
                        trigger: 'change',
                      },
                    ]"
                  >
                    <el-select
                      v-model="item.sourceParameter.projectName"
                      @focus.stop="getProjects"
                      :loading="loadingSelect"
                      placeholder="请选择"
                      filterable
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in projectList"
                        :key="item.value"
                        :label="item.text"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="数据名称："
                    prop="sourceParameter.tableNameEN"
                    :rules="[
                      { required: true, message: '请选择', trigger: 'change' },
                    ]"
                  >
                    <el-select
                      v-model="item.sourceParameter.tableNameEN"
                      @focus.stop="getTableNames()"
                      remote
                      :remote-method="getTableNames"
                      @change="taskHandleGetResource"
                      :loading="loadingSelect"
                      filterable
                      placeholder="请选择"
                      style="width: 100%"
                    >
                      <el-option
                        v-for="item in tableNameList"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item
                    label="数据表名："
                    prop="sourceParameter.tableNameCN"
                  >
                    <el-input
                      disabled
                      v-model="item.sourceParameter.tableNameEN"
                      placeholder="请输入"
                    ></el-input>
                  </el-form-item>
                </el-col>
              </template>
            </el-row>

            <!--mysql 前置策略  输出策略-->
            <mysql-write
              v-if="item.sourceParameter.dataSourceType === 'mysql'"
              v-model="item.ruleParameter"
            ></mysql-write>

            <!-- 输出策略 -->
            <!-- FTP -->
            <ftp-write
              v-if="isFtp(item.sourceParameter.dataSourceType)"
              :ref="`differWrite${item.writeId}`"
              :ruleParameter="item.ruleParameter"
            ></ftp-write>

            <!-- ADS -->
            <ads-write
              v-if="isAds(item.sourceParameter.dataSourceType)"
              :ref="`differWrite${item.writeId}`"
              :ruleParameter="item.ruleParameter"
              :fieldInfo="writeIdMapFieldInfo[item.writeId]"
              :readFieldInfo="item.fieldRelation.inputTable"
            ></ads-write>

            <!-- ODPS -->

            <odps-write
              v-if="isOdps(item.sourceParameter.dataSourceType)"
              :ref="`differWrite${item.writeId}`"
              :ruleParameter="item.ruleParameter"
              :readFieldInfo="item.fieldRelation.inputTable"
              :fieldInfo="writeIdMapFieldInfo[item.writeId]"
            ></odps-write>

            <!-- HIVE -->
            <hive-write
              v-if="isHive(item.sourceParameter.dataSourceType)"
              :ref="`differWrite${item.writeId}`"
              :ruleParameter="item.ruleParameter"
              :fieldInfo="writeIdMapFieldInfo[item.writeId]"
              :readFieldInfo="item.fieldRelation.inputTable"
            ></hive-write>

            <!-- KAFKA -->
            <kafka-write
              v-if="isKafka(item.sourceParameter.dataSourceType)"
              :ref="`differWrite${item.writeId}`"
              :ruleParameter="item.ruleParameter"
            ></kafka-write>

            <!-- REDIS -->
            <redis-write
              v-if="isRedis(item.sourceParameter.dataSourceType)"
              :ref="`differWrite${item.writeId}`"
              :ruleParameter="item.ruleParameter"
              :fieldInfo="writeIdMapFieldInfo[item.writeId]"
            ></redis-write>

            <el-row
              :gutter="20"
              v-if="isClickHouse(item.sourceParameter.dataSourceType)"
            >
              <div class="header-title">输出策略</div>
              <el-col :span="8" style="padding: 0 10px">
                <el-form-item
                  label="批量输出规模："
                  prop="ruleParameter.batchSize"
                  :rules="[
                    {
                      required: true,
                      message: '请选择',
                      trigger: ['change', 'blur'],
                    },
                  ]"
                >
                  <el-input-number
                    v-model="item.ruleParameter.batchSize"
                    controls-position="right"
                    :min="0"
                    :precision="0"
                    style="width: 100%"
                  ></el-input-number>
                  <span class="textSuffix">条/次</span>
                  <el-popover
                    placement="right"
                    style="margin-left: 35px; position: absolute"
                    trigger="hover"
                    width="400"
                  >
                    <span>
                      大数据量入库情况下，默认值为100万，最大允许200万
                      小数据量实时性要求高的情况下，最小设置成1000
                    </span>
                    <el-icon
                      class="question-right"
                      style="color: #999999; margin-left: 10px"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="数据写入模式："
                  prop="ruleParameter.writerMode"
                  :rules="[
                    {
                      required: true,
                      message: '请选择',
                      trigger: ['change', 'blur'],
                    },
                  ]"
                >
                  <el-radio
                    v-model="item.ruleParameter.writerMode"
                    @change="writeModeSelect"
                    label="insert"
                    style="marginright: 10px"
                    >追加写入</el-radio
                  >

                  <el-radio
                    v-model="item.ruleParameter.writerMode"
                    @change="writeModeSelect"
                    label="ABWrite"
                    style="marginright: 10px"
                    >覆盖写入(AB表)</el-radio
                  >

                  <el-popover placement="right" trigger="hover" width="400">
                    <span
                      ><b>入库模式：</b><br />
                      追加模式：数据插入数据库，不影响历史数据<br />
                      AB表模式：根据目标表建里副表(加XXX结尾)，插入副表完成后，目标表改名成备份表（加XXX结尾），副表再改成目标表名。<br />
                      <b>模式选择：</b><br />
                      全量入非分区表：推荐AB表模式，可防止数据重复，且不影响历史数据查询。<br />
                      增量入库：推荐追加模式，不影响历史数据。</span
                    >
                    <el-icon style="color: #999999; margin-left: 10px"
                      ><el-icon-question
                    /></el-icon>
                  </el-popover>
                </el-form-item>
              </el-col>
            </el-row>

            <el-row
              :gutter="20"
              v-if="isPostgreSql(item.sourceParameter.dataSourceType)"
            >
              <div class="header-title">输出策略</div>
              <el-col :span="8" style="padding: 0 10px">
                <el-form-item
                  label="批量输出规模："
                  prop="ruleParameter.batchSize"
                  :rules="[
                    {
                      required: true,
                      message: '请选择',
                      trigger: ['change', 'blur'],
                    },
                  ]"
                >
                  <el-input-number
                    v-model="item.ruleParameter.batchSize"
                    controls-position="right"
                    :min="0"
                    :precision="0"
                    style="width: 100%"
                  ></el-input-number>
                  <span class="textSuffix">条/次</span>
                </el-form-item>
              </el-col>
              <el-col :span="8" style="padding: 0 10px">
                <el-form-item label="写入模式：">
                  <el-radio-group v-model="item.ruleParameter.writerMode">
                    <span
                      class="write-mode-item"
                      :key="index"
                      v-for="(item, index) in writeModeOptions"
                    >
                      <el-radio
                        class="write-mode-item-radio"
                        :label="item.value"
                        >{{ item.label }}</el-radio
                      >
                      <el-popover
                        class="write-mode-item-popover"
                        placement="right"
                        trigger="hover"
                        width="200"
                        v-if="item.tip"
                      >
                        <span>{{ item.tip }}</span>
                        <el-icon><el-icon-question /></el-icon>
                      </el-popover>
                    </span>
                  </el-radio-group>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
          <!-- 字段映射 -->
          <field-map
            :ref="`fieldMap${item.writeId}`"
            :writeId="item.writeId"
            :taskId="taskId"
            :dataSourceType="item.sourceParameter.dataSourceType"
            :isGoProcess="writeIdMapProcessFlag[item.writeId]"
            :fieldRelation="item.fieldRelation"
            :writeFieldInfo="writeIdMapFieldInfo[item.writeId]"
          ></field-map>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 详情 -->
    <el-dialog
      :title="isNameEdit ? '编辑输出目标名称' : '新增输出目标'"
      :visible.sync="nameVisible"
      width="500px"
      @close="nameCancle"
      :close-on-click-modal="false"
    >
      <div>
        <el-form
          ref="nameForm"
          :model="nameForm"
          label-width="120px"
          @submit.native.prevent=""
        >
          <el-form-item
            label="目标名称："
            prop="name"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
          >
            <el-input
              v-model.trim="nameForm.name"
              placeholder="请输入"
              size="small"
              style="width: 280px"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="nameCancle">取 消</el-button>
        <el-button type="primary" @click="nameConfirm">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  QuestionFilled as ElIconQuestion,
  Plus as ElIconPlus,
  Edit as ElIconEdit,
  CopyDocument as ElIconCopyDocument,
} from '@element-plus/icons'
import {
  getDataCenter,
  getWriteDataSourceTypes,
  getDataResourceName,
  getProjects,
  getTableNames,
  getFileSystemTree,
  getTopicTree,
  getDataResourceInfo,
  taskHandleGetResource,
} from '@/api/dataAccess/dataAccess'
import ftpWrite from './ftpWrite'
import adsWrite from './adsWrite'
import odpsWrite from './odpsWrite'
import hiveWrite from './hiveWrite'
import kafkaWrite from './kafkaWrite'
import redisWrite from './redisWrite'
import fieldMap from './fieldMap'
import mysqlWrite from './mysqlWrite.vue'
import { getCopyName } from '@/utils/index.js'

export default {
  data() {
    var batchSizeValidate = (rule, value, callback) => {
      console.log('batchSizeValidate')
      //最大值为200w
      if (this.ruleParameter.batchSize < 1000) {
        callback(new Error('该值应该大于等于1000'))
      }
      if (this.ruleParameter.batchSize > 2000000) {
        callback(new Error('该值应该小于等于2000000'))
      }
      callback()
    }
    return {
      writeModeOptions: [
        {
          label: '直接写入',
          value: 'insert',
          tip: 'insert into语法，批量写入表',
        },
        {
          label: '替换写入',
          value: 'replace',
          tip: 'replace into语法，当主键冲突时，会执行delete+insert操作',
        },
      ],
      loading: false,
      // 存储每个tab下的fieldInfo数据
      writeIdMapFieldInfo: {},
      // 存储每个tab下的数据处理的disabled值
      writeIdMapProcessFlag: {},
      dataCenterList: [],
      dataResourceTypeList: [],
      dataResourceNameList: [],
      projectList: [],
      tableNameList: [],
      loadingSelect: false,
      outputActive: '',
      writeConfigData: [],
      policyMap: {
        // 仓库类型对应的输出策略的key
        ftp: 'FTP',
        nfs: 'FTP',
        sftp: 'FTP',
        samba: 'FTP',
        ads: 'ADS',
        'hive-huawei': 'HIVE',
        'hive-cdh': 'HIVE',
        'hive-transwarp': 'HIVE',
        odps: 'ODPS',
        postgresql: 'POSTGRESQL',
        kafka: 'KAFKA',
        'kafka-huawei': 'KAFKA',
        redis: 'REDIS',
        clickhouse: 'CLICKHOUSE',
        mysql: 'MYSQL',
        demeng: 'DAMENG',
      },
      targetRule: {
        'sourceParameter.dataCenter': [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        'sourceParameter.dataSourceType': [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        'sourceParameter.dataSource': [
          { required: true, message: '请选择', trigger: 'change' },
        ],
      },
      batchRule: batchSizeValidate,
      dataResourceTypeListAll: [
        // 输出不支持gbase、sqlserver、kafka、elasticsearch
        'ftp',
        'nfs',
        'sftp',
        'samba',
        'ads',
        'hive-huawei',
        'hive-transwarp',
        'hbase-huawei',
        'clickhouse',
        'hbase-cdh',
        'hive-cdh',
        'odps',
        'datahub',
        'oracle',
        'postgresql',
        'kafka-huawei',
        'mysql',
        'kafka',
        'redis',
        'kingbase',
        'gbase-8a',
        'gbase-8s',
      ],
      nameVisible: false,
      isNameEdit: false,
      nameForm: {
        name: '',
      },
      isShowTree: false,
      treeData: [],
      iconSelect: 'el-icon-arrow-down',
      defaultSourceParameter: {
        // 初始化的输出数据源字段值
        dataCenter: '',
        dataCenterName: '',
        dataSourceType: 'ftp',
        dataSource: '',
        dataSourceName: '',
        tableNameEN: '',
        writerMode: 'append',
        tableNameCN: '',
        projectName: '',
        dataSourceVersion: '', // 仓储版本
        tableBakName: '',
      },
      writeConfigs: {
        FTP: {
          suffix: 'txt',
          encoding: 'UTF-8',
          fieldDelimiter: '\\t',
          batchSize: 50000,

          dateFormat: '',
          outputHeader: 'false',
          fileNameInfo: '',
          fileNameTemplate: '',
          writeMode: 'streamWrite',
          fileNameConsistent: {
            sourceSysNo: '',
            sourceCode: '',
            fileTime: 'timeStamp',
            incSeq: '00001',
            sourceProtocol: '',
            dataType: '',
          },
          outputType: 'file',
          compress: {
            version: '1.00',
            dataResourceId: '',
            sendAreaCode: '',
            receiveAreaCode: '',
            sendUnitName: '',
            sendUnitCode: '',
            receiveUnitCode: '',
            businessTag: '000',
            tempName: '',
            fieldNameType: 'en',
          },
        },
        ADS: {
          tableType: '',
          partition1: '',
          partition2: 'dt',
          ope: '=',
          partition2_ptValue: '[today]-1',
          partition2_ptField: '',
        },
        ODPS: {
          tableType: '',
          partition1: 'dt',
          ope: '=',
          partition1_ptValue: '[today]-1',
          truncate: false,
        },
        HIVE: {
          tableType: '',
          partition: '',
          partition_ptValue: '',
          fileType: 'text',
          fieldDelimiter: '\\t',
          writeMode: 'append',
        },
        POSTGRESQL: {
          batchSize: 1024,
          writerMode: 'insert', // 需要默认值吗
        },
        KAFKA: {
          serialFormat: 'txt',
          lineSeparator: '\\r\\n',
          fieldDelimiter: '\\t',
          batchNum: 1000,
        },
        REDIS: {
          keyType: 'List',
          valueType: '',
          valueFieldDelimiter: '',
          keySource: '',
          key: '',
          keyFieldDelimiter: '',
          list_write_direction: 'rpush',
          batchSize: 50000,
        },
        CLICKHOUSE: {
          batchSize: 1000000,
          writerMode: 'append',
        },
        MYSQL: {
          delete: false,
          writerMode: 'insert',
        },
      },
      ElIconPlus,
      ElIconEdit,
      ElIconCopyDocument,
    }
  },
  components: {
    ftpWrite,
    adsWrite,
    odpsWrite,
    hiveWrite,
    kafkaWrite,
    redisWrite,
    fieldMap,
    mysqlWrite,
    ElIconQuestion,
  },
  name: 'outputTarget',
  props: {
    taskId: {
      // 新增时为空
      type: String,
      default: '',
    },
  },
  computed: {
    activeIndex() {
      let index = this.writeConfigData.findIndex(
        (item) => item.writeId == this.outputActive
      )
      return index
    },
    sourceType() {
      let type =
        this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType ||
        'ftp'
      return type.toUpperCase()
    },
    query() {
      return this.$route.query
    },
  },
  watch: {
    // 接入任务保存成功之后，变为编辑状态，重新更新数据处理的disabled状态
    taskId(val) {
      this.writeIdMapProcessFlag = {}
      this.getDataResourceInfo(
        this.writeConfigData[this.activeIndex].sourceParameter.dataSource
      )
    },
  },
  created() {
    this.setDefaultTab()
  },
  mounted() {
    this.$bus.$on('baseConfigChange', (res) => {
      let isAddGuid = res.recordId
      let options = res.checkOptions

      let isOutputCheck = options.length > 0
      let dataSourceType =
        this.writeConfigData[0].sourceParameter.dataSourceType

      for (var g = 0; g < this.writeConfigData.length; g++) {
        let fields = this.writeConfigData[g].fieldRelation.outputTable
        fields.forEach(function (key, index) {
          key.fieldName === 'guid' ? fields.splice(index, 1) : ''
        })

        fields.forEach(function (key, index) {
          key.fieldName === 'inceptDataId' ? fields.splice(index, 1) : ''
        })
        fields.forEach(function (key, index) {
          key.fieldName === 'inceptDataTime' ? fields.splice(index, 1) : ''
        })
        //记录唯一字段
        if (isAddGuid || isOutputCheck) {
          let maxNo = this.getFieldMaxNo(fields)
          if (isAddGuid) {
            fields.push({
              no: ++maxNo,
              fieldName: 'guid',
              type: 'STRING',
              length: 64,
              comments: '记录唯一ID',
              defaultValue: null,
              fieldFilters: null,
              iskey: null,
              isValue: null,
            })
          }

          //对账字段
          if (
            isOutputCheck &&
            (this.isFtp(dataSourceType) || this.isKafka(dataSourceType))
          ) {
            fields.push({
              no: ++maxNo,
              fieldName: 'inceptDataId',
              type: 'STRING',
              length: 256,
              comments: '文件名或数据包ID',
              defaultValue: null,
              fieldFilters: null,
              iskey: null,
              isValue: null,
            })

            fields.push({
              no: ++maxNo,
              fieldName: 'inceptDataTime',
              type: 'NUMBER',
              length: 32,
              comments: '数据批次时间/ETL时间',
              defaultValue: null,
              fieldFilters: null,
              iskey: null,
              isValue: null,
            })
          }
        }

        this.writeConfigData[g].fieldRelation.outputTable = fields
        this.$forceUpdate()
      }
    })
  },
  methods: {
    getFieldMaxNo(val) {
      let maxNo = 0
      let fields = val
      if (fields != undefined) {
        fields.forEach(function (key, index) {
          if (maxNo < key.no) {
            maxNo = key.no
          }
        })
      }
      return maxNo
    },
    writeModeSelect(val) {
      this.$bus.$emit('processDisable', val)
    },
    // 各类型仓库显示控制
    isFtp(val) {
      let list = ['ftp', 'sftp', 'nfs', 'samba'].map((item) =>
        item.toUpperCase()
      )
      return list.includes(val && val.toUpperCase())
    },
    isKafka(val) {
      return val && val.toUpperCase() == 'KAFKA'
    },
    isHive(val) {
      let list = ['hive-huawei', 'hive-cdh', 'hive-transwarp'].map((item) =>
        item.toUpperCase()
      )
      return list.includes(val && val.toUpperCase())
    },
    isAds(val) {
      return val && val.toUpperCase() == 'ADS'
    },
    isOdps(val) {
      return val && val.toUpperCase() == 'ODPS'
    },

    isPostgreSql(val) {
      return val && val.toUpperCase() == 'POSTGRESQL'
    },
    isClickHouse(val) {
      return val && val.toUpperCase() == 'CLICKHOUSE'
    },
    isRedis(val) {
      return val && val.toUpperCase() == 'REDIS'
    },
    // ORACLE/CLICKHOUSE/HBASE/MYSQL/DATAHUB  （这几类无输出策略）
    isOracleCkHbaseMsqlDatahub(val) {
      let list = [
        'oracle',
        'hbase-huawei',
        'hbase-cdh',
        'mysql',
        'datahub',
        'kingbase',
      ].map((item) => item.toUpperCase())
      return list.includes(val && val.toUpperCase())
    },
    // 输出数据源中，项目名、表名显示
    isProjectAndTableName(val) {
      let list =
        this.isOracleCkHbaseMsqlDatahub(val) ||
        this.isAds(val) ||
        this.isHive(val) ||
        this.isOdps(val) ||
        this.isPostgreSql(val) ||
        this.isClickHouse(val)
      return list
    },
    // 输出数据源中，数据库、表名显示
    isDataBaseAndTableName(val) {
      let list = this.isRedis(val)
      return list
    },
    // 默认有一个tab页(目标1)
    setDefaultTab() {
      this.writeConfigData = [
        {
          writeId: '目标1',
          sourceParameter: this.$deepcopy(this.defaultSourceParameter),
          ruleParameter: this.$deepcopy(this.writeConfigs.FTP),
          fieldRelation: {
            inputTable: [],
            outputTable: [],
            relations: [],
          },
        },
      ]

      this.outputActive = this.writeConfigData[0].writeId
      this.$set(this.writeIdMapFieldInfo, '目标1', [])
      const flag = this.query.tableId ? true : false
      this.$set(this.writeIdMapProcessFlag, '目标1', flag)
    },

    // 回显输出目标
    initWriteConfig(writeData) {
      this.writeIdMapFieldInfo = {}
      this.writeIdMapProcessFlag = {}
      this.writeConfigData = []
      if (writeData.length != 0) {
        writeData.forEach((item, index) => {
          // 表字段映射===回显输出目标字段处理
          if (item.fieldRelation) {
            let { inputTable, outputTable, relations } = item.fieldRelation
            if (relations && relations.length != 0) {
              // 有连线关系则为表字段映射
              let outputTableArr = []
              inputTable &&
                inputTable.forEach((item) => {
                  let indexRelations = relations.find(
                    (relationsItem) =>
                      relationsItem.sourcefield == item.fieldName
                  )
                  if (indexRelations) {
                    let outputObj = outputTable.find(
                      (outputItem) =>
                        outputItem.fieldName == indexRelations.targetfield
                    )
                    outputTableArr.push(outputObj)
                  } else {
                    outputTableArr.push({
                      no: '',
                      fieldName: '',
                      comments: '',
                      type: '',
                      length: '',
                      isKey: '',
                      isValue: '',
                    })
                  }
                })

              this.$set(item.fieldRelation, 'outputTable', outputTableArr)
            }
          }

          let sourceParameter = Object.assign(
            {},
            this.$deepcopy(this.defaultSourceParameter),
            item.sourceParameter
          )
          let obj = {
            writeId: item.writeId,
            sourceParameter: sourceParameter,
            ruleParameter: item.ruleParameter,
            fieldRelation: item.fieldRelation || {
              inputTable: [],
              outputTable: [],
              relations: [],
            },
          }
          this.writeConfigData.push(obj)
          this.$set(this.writeIdMapFieldInfo, item.writeId, [])
        })
        this.outputActive = this.writeConfigData[0].writeId

        // 回显数据之后获取数据源的下拉信息
        this.getDataCenter()
        this.getDataResource()
        this.getProjects()

        const tableNameEN = this.writeConfigData[0].sourceParameter.tableNameEN

        const tableBakName = tableNameEN ? tableNameEN.toLowerCase() : ''

        if (
          (tableNameEN && this.isHive) ||
          this.isDatahub ||
          this.isCkBaseSqlserver ||
          this.isOracleMysqlPost ||
          this.isOdps
        ) {
          // 这里 也加判断
          this.tableNameList = [{ label: tableNameEN, value: tableBakName }]
        } else {
          this.getTableNames(tableNameEN)
        }

        // 通过反写接口获取读取策略中的下拉数据
        let dataSourceType =
          this.writeConfigData[0].sourceParameter.dataSourceType
        if (
          !this.isFtp(dataSourceType) &&
          !this.isKafka(dataSourceType) &&
          this.writeConfigData[0].sourceParameter.tableNameEN
        ) {
          this.taskHandleGetResource(false)
        }

        // 回显初始化时获取数据处理disabled状态
        this.getDataResourceInfo(
          this.writeConfigData[0].sourceParameter.dataSource
        )
      } else {
        this.setDefaultTab()
      }
    },

    // 保存时组装输出目标参数
    getWriteConfig() {
      // 必填校验
      let validArr = []
      this.writeConfigData.forEach((item) => {
        this.$refs[`writeRule_${item.writeId}`][0].validate((valid, fail) => {
          if (valid) {
            if (
              this.isOracleCkHbaseMsqlDatahub(
                item.sourceParameter.dataSourceType
              ) ||
              this.isPostgreSql(item.sourceParameter.dataSourceType) ||
              this.isClickHouse(item.sourceParameter.dataSourceType)
            )
              return // 无输出策略
            this.$refs[`differWrite${item.writeId}`] &&
              this.$refs[`differWrite${item.writeId}`][0].$refs.policyForm &&
              this.$refs[
                `differWrite${item.writeId}`
              ][0].$refs.policyForm.validate((valid) => {
                if (valid) {
                } else {
                  validArr.push(item.writeId)
                }
              })
          } else {
            validArr.push(item.writeId)
          }
        })
      })
      if (validArr.length > 0) {
        this.outputActive = validArr[0]
        return false
      }

      // 判断读取数据源是否更改
      this.writeConfigData.forEach((item) => {
        if (
          this.$refs[`fieldMap${item.writeId}`] &&
          this.$refs[`fieldMap${item.writeId}`][0].isRefresh
        ) {
          validArr.push(item.writeId)
        }
      })
      if (validArr.length > 0) {
        this.outputActive = validArr[0]
        this.$message.warning('读取数据源已更改，请刷新后重新配置字段映射!')
        return false
      }

      // redis Key值选择取字段内容时，生成key值的目标字段必须有对应来源字段
      this.writeConfigData.forEach((item) => {
        let isRedis = this.isRedis(item.sourceParameter.dataSourceType)
        let isKey =
          item.fieldRelation &&
          item.fieldRelation.outputTable &&
          item.fieldRelation.outputTable.some((output) => output.isKey == 2)
        if (isRedis && item.ruleParameter.keySource == 1 && !isKey) {
          validArr.push(item.writeId)
        }
      })
      if (validArr.length > 0) {
        this.outputActive = validArr[0]
        this.$message.warning(
          'redis仓库类型，Key值选择取字段内容时，生成key值的目标字段必须有对应来源字段'
        )
        return false
      }

      let writeConfig = []
      let data = this.$deepcopy(this.writeConfigData)
      data.forEach((item) => {
        /** 输出目标字段处理 （表字段映射中输出目标字段无必填需求，只传有数据的行 ） */
        let outputTable = item.fieldRelation.outputTable.filter(
          (outputItem) => outputItem.fieldName
        )
        let fieldRelation = Object.assign(item.fieldRelation, {
          outputTable: outputTable,
        })

        writeConfig.push({
          ...item,
          writeId: item.writeId,
          sourceParameter: item.sourceParameter,
          ruleParameter: item.ruleParameter || {},
          fieldRelation: fieldRelation,
        })
      })
      return writeConfig
    },

    // 数据中心下拉数据
    getDataCenter() {
      this.loadingSelect = true
      return new Promise((resolve, reject) => {
        getDataCenter()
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
    // 数据中心change
    dataCenterChange(val) {
      const text = this.dataCenterList.find((item) => item.value == val).text

      // this.writeConfigData[
      //   this.activeIndex
      // ].sourceParameter.dataCenterName = text;

      this.$set(
        this.writeConfigData[this.activeIndex].sourceParameter,
        'dataCenterName',
        text
      )

      this.writeConfigData[this.activeIndex].sourceParameter.dataSource = ''
      this.writeConfigData[this.activeIndex].sourceParameter.dataSourceName = ''
      this.writeConfigData[this.activeIndex].sourceParameter.projectName = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameCN = ''
      this.treeData = []
      this.getWriteDataSourceTypes()
    },
    // 仓库类型下拉
    getWriteDataSourceTypes() {
      // 数据中心为空时获取所有仓库类型
      if (!this.writeConfigData[this.activeIndex].sourceParameter.dataCenter) {
        this.dataResourceTypeList = []

        this.dataResourceTypeListAll.forEach((item) => {
          this.dataResourceTypeList.push({
            text: item,
            value: item,
          })
        })
        return
      }

      let params = {
        dataCenterId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataCenter,
      }
      return new Promise((resolve, reject) => {
        getWriteDataSourceTypes(params)
          .then((response) => {
            let res = response.data || []
            this.dataResourceTypeList = res

            let typeArr = res
              .filter((item) => !item.disabled)
              .map((item) => item.value)

            this.dataResourceTypeList = []
            this.dataResourceTypeListAll.forEach((item) => {
              this.dataResourceTypeList.push({
                text: item,
                value: item,
                disabled: !typeArr.some(
                  (typeItem) => typeItem.toUpperCase() == item.toUpperCase()
                ),
              })
            })

            if (
              !typeArr.some(
                (typeItem) =>
                  typeItem &&
                  typeItem.toUpperCase() ==
                    this.writeConfigData[
                      this.activeIndex
                    ].sourceParameter.dataSourceType.toUpperCase()
              )
            ) {
              this.writeConfigData[
                this.activeIndex
              ].sourceParameter.dataSourceType = typeArr[0]
              this.dataSourceChange()
            }

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 仓库类型change
    dataSourceChange(val) {
      this.$set(this.writeIdMapProcessFlag, this.outputActive, false)
      this.writeConfigData[this.activeIndex].sourceParameter.dataSource = ''
      this.writeConfigData[this.activeIndex].sourceParameter.dataSourceName = ''
      this.writeConfigData[this.activeIndex].sourceParameter.projectName = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameCN = ''
      this.treeData = []

      // 仓库类型change，清空输出目标字段
      this.$bus.$emit('dataSourceTypeChange', this.outputActive)

      // 输出策略
      let dataSourceType =
        this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType
      let policyKey = this.policyMap[dataSourceType]
      let obj = this.$deepcopy(this.writeConfigs)
      let ruleParameter = obj[policyKey] || {}
      this.$set(
        this.writeConfigData[this.activeIndex],
        'ruleParameter',
        ruleParameter
      )
      // 通知输出数据源类型变化
      this.$bus.$emit('outputDataSourceBus', dataSourceType)
    },
    // 数据源下拉
    getDataResource() {
      if (
        !this.writeConfigData[this.activeIndex].sourceParameter.dataCenter ||
        !this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType
      )
        return
      this.loadingSelect = true
      let params = {
        dataCenterId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataCenter,
        dataResourceType:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType,
      }
      return new Promise((resolve, reject) => {
        getDataResourceName(params)
          .then((response) => {
            this.dataResourceNameList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    // 数据源名称change
    dataResourceChange(val) {
      const text = this.dataResourceNameList.find(
        (item) => item.value == val
      ).text
      this.$set(
        this.writeConfigData[this.activeIndex].sourceParameter,
        'dataSourceName',
        text
      )

      this.writeConfigData[this.activeIndex].sourceParameter.projectName = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameCN = ''
      // 选择数据源名称后，获取输出路径的第一级数据
      if (this.isFtp(this.sourceType)) {
        this.getFileSystemTreeFun()
      }
      // 根据数据源值，获取数据处理disabled状态
      this.getDataResourceInfo(val)

      this.$store.dispatch('dataAccess/setDataSourceName', val)
    },
    // 项目信息下拉
    getProjects() {
      if (!this.writeConfigData[this.activeIndex].sourceParameter.dataSource)
        return
      this.loadingSelect = true
      let params = {
        dataResourceId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSource,
      }
      return new Promise((resolve, reject) => {
        getProjects(params)
          .then((response) => {
            this.projectList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },

    //查询kafka的主题信息
    queryTopicTree(query) {
      if (!this.writeConfigData[this.activeIndex].sourceParameter.dataSource)
        return
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN = ''
      this.writeConfigData[this.activeIndex].sourceParameter.tableNameCN = ''
      this.loadingSelect = true
      let params = {
        dataResourceId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSource,
        text: query || '',
      }
      return new Promise((resolve, reject) => {
        getTopicTree(params)
          .then((response) => {
            this.projectList = [...response.data]
            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },

    // 表名下拉
    getTableNames(query) {
      if (!this.writeConfigData[this.activeIndex].sourceParameter.dataSource)
        return
      this.loadingSelect = true
      let params = {
        dataResourceId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSource,
        projectName:
          this.writeConfigData[this.activeIndex].sourceParameter.projectName,
        text: query || '',
      }
      return new Promise((resolve, reject) => {
        getTableNames(params)
          .then((response) => {
            const arr = response.data || []

            const brr = arr.map((item) => {
              return this.isHive ||
                this.isDatahub ||
                this.isCkBaseSqlserver ||
                this.isOracleMysqlPost ||
                this.isOdps
                ? {
                    label: item.value,
                    value: item.value.toLowerCase(),
                  }
                : {
                    label: item.text,
                    value: item.value,
                  }
            })

            this.tableNameList = brr

            this.loadingSelect = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },

    // 在编辑状态且为ftp仓库类型下，根据数据源值判断数据处理disabled状态
    getDataResourceInfo(val) {
      this.$set(this.writeIdMapProcessFlag, this.outputActive, false)
      if (
        val &&
        this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType ==
          'ftp'
      ) {
        let params = {
          dataResourceId: val,
        }
        return new Promise((resolve, reject) => {
          getDataResourceInfo(params)
            .then((response) => {
              this.$set(
                this.writeIdMapProcessFlag,
                this.outputActive,
                response.data.ftpType == 1
              )
            })
            .catch((error) => {
              if (error.response.status === 0 || error.response.status === 2) {
                this.$set(this.writeIdMapProcessFlag, this.outputActive, false)
              }
              reject(error)
            })
        })
      }
    },

    // 选择主题、数据名称、表名之后从仓库模块获取默认值进行回填
    taskHandleGetResource(val = true) {
      this.loading = true

      let projectName =
        this.writeConfigData[this.activeIndex].sourceParameter.projectName

      const notBoolean = typeof val !== 'boolean'

      const sItem = this.tableNameList.find((item) => item.value === val)

      const tableName =
        this.isHive ||
        this.isDatahub ||
        this.isCkBaseSqlserver ||
        this.isOracleMysqlPost ||
        this.isOdps
          ? sItem
            ? sItem.label
            : val
          : val
      if (notBoolean) {
        this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN =
          tableName
      }

      let params = {
        dataResourceId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSource,
        projectName: projectName,
        tableName:
          this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN ||
          '',
      }
      return new Promise((resolve, reject) => {
        taskHandleGetResource(params)
          .then((response) => {
            this.loading = false
            let { dataSourceVersion } = response.data
            this.$set(
              this.writeConfigData[this.activeIndex].sourceParameter,
              'dataSourceVersion',
              dataSourceVersion
            )

            // fieldInfo 用于输出策略，输出目标字段中的下拉数据
            let { fieldInfo } = response.data
            this.$set(
              this.writeIdMapFieldInfo,
              this.outputActive,
              fieldInfo || []
            )

            // 回显编辑数据时，只获取读取策略中的下拉数据，其余字段无需回填
            if (!val) return

            // fieldInfo变动，去重置输出目标数据
            if (fieldInfo) {
              this.$bus.$emit('getwriteFieldInfo', this.outputActive)
            }

            // hive--表类型回填
            let { tableType, fileType } = response.data
            if (this.isHive(this.sourceType) && tableType) {
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'tableType',
                tableType
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'fileType',
                fileType
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'partition',
                ''
              )
              if (tableType == '分区表') {
                let partition = fieldInfo[fieldInfo.length - 1].fieldName
                this.$set(
                  this.writeConfigData[this.activeIndex].ruleParameter,
                  'partition',
                  partition
                )
              }
            }

            if (this.isOdps(this.sourceType)) {
              let { tableType, partition1 } = response.data
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'tableType',
                tableType
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'partition1',
                partition1
              )
            }

            // kafka--数据名称回填
            if (this.isKafka(this.sourceType)) {
              let { tableNameCN } = response.data
              this.$set(
                this.writeConfigData[this.activeIndex].sourceParameter,
                'tableNameCN',
                tableNameCN
              )
            }

            // redis回填
            if (this.isRedis(this.sourceType)) {
              let {
                keyType,
                valueType,
                valueFieldDelimiter,
                keySource,
                keyFieldDelimiter,
                tableNameEN,
              } = response.data
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'key',
                tableNameEN
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'keyType',
                keyType
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'valueType',
                valueType
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'valueFieldDelimiter',
                valueFieldDelimiter
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'keySource',
                keySource
              )
              this.$set(
                this.writeConfigData[this.activeIndex].ruleParameter,
                'keyFieldDelimiter',
                keyFieldDelimiter
              )

              this.$refs[
                `differWrite${this.writeConfigData[this.activeIndex].writeId}`
              ][0].taskHandleGetResource()
            }

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 切换tab页后，获取该配置下的数据源名称,项目名，表名下拉数据
    clickTab(targetName) {
      let name = targetName.name

      // 获取当前tab数据源名称，项目名，表名下拉数据
      this.getDataResource()
      this.getProjects()
      this.getTableNames(
        this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN
      )

      // 读取策略,输出目标字段中fieldInfo未在接口中保存，回显时需要调用一遍反写接口获得
      // (1.ftp/kafka 不需要fieldInfo, 2.writeIdMapFieldInfo有值后不需要再获取，3.tableNameEN表名为空时不需要调用)
      let dataSourceType =
        this.writeConfigData[0].sourceParameter.dataSourceType
      if (
        !this.isFtp(dataSourceType) &&
        !this.isKafka(dataSourceType) &&
        this.writeIdMapFieldInfo[name] &&
        this.writeIdMapFieldInfo[name].length == 0 &&
        this.writeConfigData[this.activeIndex].sourceParameter.tableNameEN
      ) {
        this.taskHandleGetResource(false)
      }

      // 获取当前tab下数据处理disabled状态，writeIdMapProcessFlag已有值不需要再获取
      if (this.writeIdMapProcessFlag.hasOwnProperty(name)) {
        this.getDataResourceInfo(
          this.writeConfigData[this.activeIndex].sourceParameter.dataSource
        )
      }
    },
    removeTab(targetName) {
      if (this.writeConfigData.length > 1) {
        let tabs = this.writeConfigData
        if (this.outputActive === targetName) {
          tabs.forEach((tab, index) => {
            if (tab.writeId === targetName) {
              let nextTab = tabs[index + 1] || tabs[index - 1]
              if (nextTab) {
                this.outputActive = nextTab.writeId
              }
            }
          })
        }
        this.writeConfigData = tabs.filter((tab) => tab.writeId !== targetName)
        delete this.writeIdMapFieldInfo[targetName]
        delete this.writeIdMapProcessFlag[targetName]
      }
    },
    handleAdd() {
      this.nameVisible = true
      this.isNameEdit = false
    },
    handleEdit() {
      this.nameVisible = true
      this.isNameEdit = true
      this.nameForm.name = this.outputActive
    },
    handleCopy() {
      let oName = this.outputActive
      let filenames = this.writeConfigData.map((item) => item.writeId)
      let newName = getCopyName(oName, filenames)
      let obj = Object.assign({}, this.writeConfigData[this.activeIndex], {
        writeId: newName,
      })
      this.writeConfigData.push(obj)
      this.$set(
        this.writeIdMapFieldInfo,
        newName,
        this.writeIdMapFieldInfo[this.outputActive] || []
      )
      this.$set(
        this.writeIdMapProcessFlag,
        newName,
        this.writeIdMapProcessFlag[this.outputActive] || false
      )
    },
    nameConfirm() {
      this.$refs.nameForm.validate((valid) => {
        if (valid) {
          let isHas = this.writeConfigData.some(
            (item) => item.writeId == this.nameForm.name
          )
          if (isHas) {
            this.$message.warning('目标名称已存在，请重新输入')
            return
          }
          // 新增
          if (!this.isNameEdit) {
            let inputTable =
              this.writeConfigData[0].fieldRelation.inputTable || []
            let arr = []
            if (inputTable.length != 0) {
              inputTable.forEach((item) => {
                arr.push({
                  no: item.no,
                  fieldName: item.fieldName,
                  comments: item.comments,
                  type: item.type,
                  length: item.length,
                  defaultValue: null,
                  fieldFilters: null,
                })
              })
            }
            this.writeConfigData.push({
              writeId: this.nameForm.name,
              sourceParameter: this.$deepcopy(this.defaultSourceParameter),
              ruleParameter: this.$deepcopy(this.writeConfigs.FTP),
              fieldRelation: {
                inputTable: this.$deepcopy(arr),
                outputTable: [],
                relations: [],
              },
            })
            this.$set(this.writeIdMapFieldInfo, this.nameForm.name, [])
            this.$set(this.writeIdMapProcessFlag, this.nameForm.name, false)
          } else {
            this.$set(
              this.writeConfigData[this.activeIndex],
              'writeId',
              this.nameForm.name
            )
            this.outputActive = this.nameForm.name

            // writeId修改，同步修改writeIdMapFieldInfo相应值
            let keyArr = Object.keys(this.writeIdMapFieldInfo)
            let editKey = keyArr.filter(
              (keyItem) =>
                !this.writeConfigData.some((item) => item.writeId == keyItem)
            )[0]
            this.$set(
              this.writeIdMapFieldInfo,
              this.outputActive,
              this.writeIdMapFieldInfo[editKey]
            )
            this.$set(
              this.writeIdMapProcessFlag,
              this.outputActive,
              this.writeIdMapProcessFlag[editKey]
            )
            delete this.writeIdMapFieldInfo[editKey]
            delete this.writeIdMapProcessFlag[editKey]
          }
          this.nameVisible = false
          this.nameForm.name = ''
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    nameCancle() {
      this.$set(this.nameForm, 'name', '')
      this.$refs.nameForm.clearValidate()
      this.nameVisible = false
    },

    // 输出路径控件
    showPopver() {
      this.iconSelect = 'el-icon-arrow-up'
      // 获取输出路径的第一级数据
      this.getFileSystemTreeFun()
    },
    hidePopver() {
      this.iconSelect = 'el-icon-arrow-down'
    },
    // nodeDbClick(node, item) {
    //   this.$set(item.sourceParameter, 'projectName', node.data.value)
    //   let refName = `selectBoard_${item.writeId}`
    //   this.$refs[refName][0].doClose();
    // },
    loadNode(node, resolve) {
      // 树结构动态获取数据
      if (node.level != 0) {
        this.getFileSystemTreeFun(node.data.value).then((data) => {
          return resolve(data || [])
        })
      }
    },
    // 获取每一层的数据
    getFileSystemTreeFun(projectName) {
      if (
        !this.writeConfigData[this.activeIndex].sourceParameter.dataCenter ||
        !this.writeConfigData[this.activeIndex].sourceParameter.dataSource ||
        !this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType
      )
        return false
      let params = {
        dataResourceId:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSource,
        dataResourceType:
          this.writeConfigData[this.activeIndex].sourceParameter.dataSourceType,
        projectName: projectName || '',
        query: '',
      }
      return new Promise((resolve, reject) => {
        getFileSystemTree(params)
          .then((response) => {
            // 获取树结构第一级数据
            if (!projectName) {
              this.treeData = response.data || []
            }
            resolve(response.data || [])
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.output-target {
  :deep(.el-form-item){
    line-height: 32px !important;
    // height: 32px;
  }
  .el-radio {
    margin-right: 0px;
  }
}
.target-content {
  height: calc(100% - 32px);
  padding: 15px 10px;
  overflow: scroll;
  width: 100%;
  box-sizing: border-box;
  position: relative;
}
.tab-btn {
  float: right;
}

.line {
  width: calc(100% - 15px);
  height: 1px;
  background-color: #999999;
}
.arrow {
  display: inline-block;
  width: 0;
  height: 0;
  border-top: 5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left: 8px solid #999999;
}
.dot-title {
  height: 28px;
  line-height: 28px;
  padding-left: 10px;
  margin-bottom: 5px;
  font-size: 14px;
  color: #141736;
  font-weight: bold;
  &::before {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    background-color: #00c2de;
    border-radius: 50%;
    vertical-align: middle;
    margin-right: 10px;
  }
}
:deep(.el-tabs__header){
  padding: 0;
  margin-right: 350px;
}

.el-icon-question {
  color: #999999;
}

.question-right {
  color: #999999;
  position: absolute;
  top: 7px;
  right: -20px;
}

.textSuffix {
  width: 50px;
  position: absolute;
  right: -55px;
}
.select-tree {
  :deep(.el-tree-node__content){
    height: 32px;
  }
}

.write-mode-item {
  margin-right: 10px;
}
</style>
