<template>
  <div class="read-source" v-loading="loading">
    <el-form
      :model="readConfigData"
      ref="readForm"
      :rules="readRule"
      size="small"
      label-width="180px"
    >
      <div class="header-title">读取数据源</div>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="数据中心：" prop="dataCenter">
            <el-select
              v-model="readConfigData.dataCenter"
              @focus.stop="getDataCenter"
              @change="dataCenterChange"
              :loading="loadingSelect"
              filterable
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="(item, index) in dataCenterList"
                :key="item.value + index"
                :label="item.text"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="仓库类型：" prop="dataSourceType">
            <el-select
              v-model="readConfigData.dataSourceType"
              @focus.stop="getReadDataSourceTypes"
              @change="dataSourceChange"
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="(item, index) in dataResourceTypeList"
                :key="item.value + index"
                :label="item.text"
                :value="item.value"
                :disabled="item.disabled"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="数据源名称：" prop="dataSource">
            <el-select
              v-model="readConfigData.dataSource"
              @focus.stop="getDataResource"
              @change="dataResourceChange"
              :loading="loadingSelect"
              filterable
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="(item, index) in dataResourceNameList"
                :key="item.value + index"
                :label="item.text"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <!-- 1. FTP -->
        <div v-if="isFtp">
          <el-col :span="8">
            <el-form-item
              label="数据名称："
              key="ftp"
              prop="tableNameEN"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.tableNameEN"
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
                  v-for="(item, index) in tableNameList"
                  :key="item.value + index"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="文件路径："
              key="ftp"
              prop="projectName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.projectName"
                @focus.stop="getFilePaths()"
                remote
                :remote-method="getFilePaths"
                @change="changeFilePaths"
                :loading="loadingSelect"
                filterable
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="(item, index) in projectList"
                  :key="item.value + index"
                  :label="item.text"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </div>

        <!-- 2. KAFKA -->
        <div v-if="isKafka">
          <el-col :span="8">
            <el-form-item
              label="主题名："
              prop="projectName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.projectName"
                @focus.stop="getProjects"
                :loading="loadingSelect"
                filterable
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="(item, index) in projectList"
                  :key="item.value + index"
                  :label="item.text"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="数据名称:"
              key="kafka"
              prop="tableNameEN"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.tableNameEN"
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
                  v-for="(item, index) in tableNameList"
                  :key="item.value + index"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据标识：">
              <el-input
                v-model="readConfigData.tableNameEN"
                placeholder="请输入"
                disabled
              ></el-input>
            </el-form-item>
          </el-col>
        </div>

        <!-- 3. HIVE, DataHub  4. ODPS  5. ORACLE/MYSQL/POSTGRESQL, 6. HBASE/CLICKHOUSE/SQLSERVER/GBASE -->
        <div
          v-if="
            isHive ||
            isDatahub ||
            isOraclePost ||
            isMysql ||
            isCkBaseSqlserver ||
            isOdps
          "
        >
          <el-col :span="8">
            <el-form-item
              :label="isDatahub ? '数据库名：' : '项目/用户名：'"
              prop="projectName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.projectName"
                @focus.stop="getProjects"
                :loading="loadingSelect"
                @change="projectChange"
                placeholder="请选择"
                filterable
                style="width: 100%"
              >
                <el-option
                  v-for="(item, index) in projectList"
                  :key="item.value + index"
                  :label="item.text"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="表名："
              key="hive"
              prop="tableBakName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.tableBakName"
                @focus.stop="getTableNames()"
                remote
                :remote-method="getTableNames"
                @change="taskHandleGetResource"
                :loading="loadingSelect"
                filterable
                placeholder="请选择"
                clearable
                style="width: 100%"
              >
                <el-option
                  v-for="(item, index) in tableNameList"
                  :key="item.value + index"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="isOraclePost || isMysql">
            <el-form-item label="数据名称：">
              <el-input
                disabled
                v-model="readConfigData.tableNameCN"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
        </div>

        <div v-if="isRedis">
          <el-col :span="8">
            <el-form-item
              label="数据库名："
              key="redis"
              prop="projectName"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.projectName"
                @focus.stop="getProjects"
                :loading="loadingSelect"
                filterable
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="(item, index) in projectList"
                  :key="item.value + index"
                  :label="item.text"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="数据名称："
              key="redis"
              prop="tableNameEN"
              :rules="[
                { required: true, message: '请选择', trigger: 'change' },
              ]"
            >
              <el-select
                v-model="readConfigData.tableNameEN"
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
            <el-form-item label="数据表名：" prop="tableNameCN">
              <el-input
                disabled
                v-model="readConfigData.tableNameEN"
                placeholder="请输入"
              ></el-input>
            </el-form-item>
          </el-col>
        </div>

        <el-col :span="8">
          <el-form-item label="协议号：" prop="sourceId">
            <el-input disabled v-model="readConfigData.sourceId"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- 读取策略 -->
      <!-- 1. FTP -->
      <ftp-read
        v-if="isFtp"
        ref="differRead"
        :dataSourceType="readConfigData.dataSourceType"
      ></ftp-read>

      <!-- 2. KAFKA-->
      <kafka-read v-if="isKafka" ref="differRead"></kafka-read>

      <!-- 3. ODPS -->
      <odps-read v-if="isOdps" ref="differRead"></odps-read>

      <!-- 4. HIVE -->
      <hive-read v-if="isHive" ref="differRead"></hive-read>

      <!-- 5. ORACLE/MYSQL/POSTGRESQL -->
      <oracleMysqlPostGresql-read
        v-if="isOraclePost || isMysql"
        ref="differRead"
      ></oracleMysqlPostGresql-read>

      <!-- 6. HBASE/CLICKHOUSE/SQLSERVER/GBASE -->
      <ckBaseSqlServer-read
        v-if="isCkBaseSqlserver"
        ref="differRead"
      ></ckBaseSqlServer-read>

      <!-- 6. datahubRead -->
      <datahub-read v-if="isDatahub" ref="differRead"></datahub-read>

      <!-- 7. redis -->
      <redis-read v-if="isRedis" ref="differRead"></redis-read>

      <div v-if="isOraclePost || isMysql || isCkBaseSqlserver">
        <div class="header-title">筛选过滤</div>
        <el-form-item label="筛选sql语句：" class="sqlForm">
          <monaco
            ref="monaco"
            :monacoValue="readConfigData.where"
            style="width: 100%; height: 165px; margin-top: 10px"
          ></monaco>
          <el-popover placement="right" trigger="hover" width="200">
            <span>
              请输入sql查询条件语句
              <br />例如：TelNo='130XXXXX'
            </span>
            <el-icon style="color: #999999; margin-left: 8px"
              ><el-icon-question
            /></el-icon>
          </el-popover>
        </el-form-item>
      </div>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  getFilePaths,
  getDataCenter,
  getReadDataSourceTypes,
  getDataResourceName,
  getProjects,
  getTableNames,
  taskHandleGetResource,
} from '@/api/dataAccess/dataAccess'
import ftpRead from './ftpRead'
import kafkaRead from './kafkaRead'
import odpsRead from './odpsRead'
import hiveRead from './hiveRead'
import oracleMysqlPostGresqlRead from './oracleMysqlPostGresql'
import ckBaseSqlServerRead from './ckBaseSqlServer'
import datahubRead from './datahubRead'
import redisRead from './redisRead'
import monaco from './monaco-editor.vue'
export default {
  components: {
    ftpRead,
    kafkaRead,
    odpsRead,
    hiveRead,
    oracleMysqlPostGresqlRead,
    ckBaseSqlServerRead,
    monaco,
    datahubRead,
    redisRead,
    ElIconQuestion,
  },
  name: 'readConfig',
  data() {
    return {
      loading: false,
      loadingSelect: false,
      readConfigData: {
        dataCenter: '', // 数据中心ID
        dataCenterName: '', // 数据中心名称
        dataSourceType: 'ftp', // 仓库类型
        dataSource: '', // 数据源ID
        dataSourceName: '', // 数据源名称
        projectName: '', // 项目/用户名
        tableNameEN: '', // 数据名称、表名
        tableNameCN: '', // 数据名称
        dataSourceVersion: '', // 仓储版本
        where: '', //sql语句
        sourceId: '', //协议号

        tableBakName: '',
      },
      readRule: {
        dataCenter: [{ required: true, message: '请选择', trigger: 'change' }],
        dataSourceType: [
          { required: true, message: '请选择', trigger: 'change' },
        ],
        dataSource: [{ required: true, message: '请选择', trigger: 'change' }],
      },
      dataResourceTypeListAll: [
        // 读取不支持ads、elasticsearch
        'ftp',
        'nfs',
        'sftp',
        'samba',
        'hive-huawei',
        'hbase-huawei',
        'clickhouse',
        'hbase-cdh',
        'hive-cdh',
        'odps',
        'datahub',
        'gbase-8a',
        'gbase-8s',
        'oracle',
        'postgresql',
        'sqlserver',
        'mysql',
        'kafka',
        'redis',
        'polardb',
        'dameng',
      ],
      dataResourceTypeList: [],
      dataCenterList: [],
      dataResourceNameList: [],
      projectList: [],
      tableNameList: [],
    }
  },
  computed: {
    // 仓库类型
    sourceType() {
      let type = this.readConfigData.dataSourceType || 'ftp'
      return type.toUpperCase()
    },
    isFtp() {
      let list = ['ftp', 'sftp', 'nfs', 'samba'].map((item) =>
        item.toUpperCase()
      )
      return list.includes(this.sourceType)
    },
    isKafka() {
      return this.sourceType == 'KAFKA'
    },
    isOdps() {
      return this.sourceType == 'ODPS'
    },
    isHive() {
      let list = ['hive-huawei', 'hive-cdh'].map((item) => item.toUpperCase())
      return list.includes(this.sourceType)
    },
    isOraclePost() {
      let list = ['oracle', 'postgresql', 'polardb', 'dameng', 'kingbase'].map(
        (item) => item.toUpperCase()
      )
      return list.includes(this.sourceType)
    },

    isMysql() {
      let list = ['mysql', 'sdb'].map((item) => item.toUpperCase())
      return list.includes(this.sourceType)
    },

    isCkBaseSqlserver() {
      let list = [
        'gbase-8a',
        'gbase-8s',
        'hbase-huawei',
        'hbase-cdh',
        'clickhouse',
        'sqlserver',
      ].map((item) => item.toUpperCase())
      return list.includes(this.sourceType)
    },
    isDatahub() {
      return this.sourceType == 'DATAHUB'
    },
    isRedis() {
      return this.sourceType == 'REDIS'
    },
  },
  created() {},
  activated() {
    this.$bus.$on('refreshSrouceField', (res) => {
      this.refreshSourceField()
    })
  },
  deactivated() {
    this.$bus.$off('refreshSrouceField')
  },
  methods: {
    offFn() {
      this.$bus.$off('refreshSrouceField')
    },
    // 回显读取来源
    initReadConfig(readData) {
      // 读取数据源
      Object.assign(this.readConfigData, readData.sourceParameter)

      // 读取策略
      this.$nextTick(() => {
        this.$refs.differRead &&
          this.$refs.differRead.initRuleParameter(readData.ruleParameter)
      })

      // 回显数据之后获取数据源的下拉信息
      this.getDataCenter()
      this.getDataResource()
      this.getProjects()

      const { tableNameEN } = this.readConfigData

      // this.getTableNames(tableNameEN);

      if (
        (tableNameEN && this.isHive) ||
        this.isDatahub ||
        this.isCkBaseSqlserver ||
        this.isOraclePost ||
        this.isMysql ||
        this.isOdps
      ) {
        const tableBakName = tableNameEN ? tableNameEN.toLowerCase() : ''
        this.readConfigData.tableBakName = tableBakName

        // 这里 也加判断
        this.tableNameList = [{ label: tableNameEN, value: tableBakName }]
      } else {
        this.getTableNames(tableNameEN)
      }

      // 获取读取策略中由回填接口返回的下拉数据
      this.taskHandleGetResource(false)
    },
    // 用于保存时获取读取来源数据
    getReadConfig() {
      let flag = true,
        flagPolicy = true
      this.$refs.readForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!')
          return false
        }
      })

      if (
        this.isHive ||
        !(this.$refs.differRead && this.$refs.differRead.$refs.policyForm)
      ) {
        flagPolicy = true
      } else {
        this.$refs.differRead.$refs.policyForm.validate((valid) => {
          if (valid) {
            flagPolicy = true
          } else {
            flagPolicy = false
            return false
          }
        })
      }

      if (!flag || !flagPolicy) return false

      // 读取数据源
      let sourceParameter = this.$deepcopy(this.readConfigData)
      // 筛选sql语句
      if (this.isOraclePost || this.isMysql || this.isCkBaseSqlserver) {
        let monacoValue = this.$refs.monaco.getValue() || ''
        this.$set(sourceParameter, 'where', monacoValue)
      }

      // 读取策略
      let readPolicyConfig =
        this.$refs.differRead && this.$refs.differRead.readPolicyConfig

      // 增量上限值应大于增量下限值
      if (this.isOraclePost || this.isMysql || this.isCkBaseSqlserver) {
        if (
          readPolicyConfig.incrementLowerLimit &&
          readPolicyConfig.incrementUpperLimit &&
          ((readPolicyConfig.incrementFieldType == 'int' &&
            readPolicyConfig.incrementUpperLimit <
              readPolicyConfig.incrementLowerLimit) ||
            (readPolicyConfig.incrementFieldType != 'int' &&
              new Date(readPolicyConfig.incrementUpperLimit).getTime() <
                new Date(readPolicyConfig.incrementLowerLimit).getTime()))
        ) {
          flag = false
        }
      }
      if (!flag) {
        this.$message.warning('增量上限值应大于增量下限值！')
        return false
      }

      // 数据截止时间值应大于数据起始时间值
      if (this.isDatahub) {
        flag = false
        let flagTime =
          new Date(readPolicyConfig.incrementUpperLimit).getTime() >=
          new Date(readPolicyConfig.incrementLowerLimit).getTime()
        if (
          !readPolicyConfig.incrementUpperLimit &&
          !readPolicyConfig.incrementLowerLimit
        ) {
          flag = true
        }
        if (
          readPolicyConfig.incrementUpperLimit &&
          readPolicyConfig.incrementLowerLimit &&
          flagTime
        ) {
          flag = true
        }
      }
      if (!flag) {
        // 满足校验：1.都不选 2.都选时截止大于起始
        this.$message.warning('数据截止时间值应大于数据起始时间值！')
        return false
      }

      // 只有ftp的时候才有

      const { skipHeaderNum, tableBakName, ...resetParmas } = readPolicyConfig

      const obj = {
        sourceParameter: sourceParameter,
        ruleParameter:
          readPolicyConfig.skipHeaderNum === undefined
            ? { ...resetParmas, skipHeaderNum }
            : { ...resetParmas, skipHeaderNum: skipHeaderNum || 1 },
      }

      return obj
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
    // 仓库类型下拉
    getReadDataSourceTypes() {
      if (!this.readConfigData.dataCenter) {
        // 获取所有仓库类型
        this.dataResourceTypeList = []

        return
      }
      let params = {
        dataCenterId: this.readConfigData.dataCenter,
      }
      return new Promise((resolve, reject) => {
        getReadDataSourceTypes(params)
          .then((response) => {
            let res = response.data || []
            let typeArr = res
              .filter((item) => !item.disabled)
              .map((item) => item.value)
            this.dataResourceTypeList = res

            if (
              typeArr.length &&
              !typeArr.some(
                (typeItem) =>
                  typeItem.toUpperCase() ==
                  this.readConfigData.dataSourceType.toUpperCase()
              )
            ) {
              this.$set(this.readConfigData, 'dataSourceType', typeArr[0])
            }

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取数据源名称下拉
    getDataResource() {
      if (
        !this.readConfigData.dataCenter ||
        !this.readConfigData.dataSourceType
      )
        return
      this.loadingSelect = true
      let params = {
        dataCenterId: this.readConfigData.dataCenter,
        dataResourceType: this.readConfigData.dataSourceType,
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

    // 数据中心change
    dataCenterChange(val) {
      const text = this.dataCenterList.find((item) => item.value == val).text

      let dataCenterName = text

      this.$set(this.readConfigData, 'dataCenterName', dataCenterName)
      let arr = [
        'dataSource',
        'dataSourceName',
        'projectName',
        'tableNameEN',
        'tableNameCN',
        'sourceId',
        'tableBakName',
      ]
      this.clearField(arr)
      this.getReadDataSourceTypes()
    },
    // 仓库类型change
    dataSourceChange() {
      let arr = [
        'dataSource',
        'dataSourceName',
        'projectName',
        'tableNameEN',
        'tableNameCN',
        'where',
        'sourceId',
        'tableBakName',
      ]
      this.clearField(arr)
    },
    // 数据源名称change
    dataResourceChange(val) {
      let dataSourceName = this.dataResourceNameList.find(
        (item) => item.value == val
      ).text
      this.$set(this.readConfigData, 'dataSourceName', dataSourceName)
      let arr = [
        'projectName',
        'tableNameEN',
        'tableNameCN',
        'sourceId',
        'tableBakName',
      ]
      this.clearField(arr)
    },
    // 项目/用户名change
    projectChange() {
      this.$set(this.readConfigData, 'tableNameEN', '')
      this.$set(this.readConfigData, 'tableNameCN', '')
      this.$set(this.readConfigData, 'sourceId', '')

      this.$set(this.readConfigData, 'tableBakName', '')
    },
    // 置空readConfigData中的字段值
    clearField(arr) {
      arr.forEach((item) => {
        this.$set(this.readConfigData, item, '')
      })
    },

    // 项目信息下拉
    getProjects() {
      if (!this.readConfigData.dataSource) return
      this.loadingSelect = true
      let params = {
        dataResourceId: this.readConfigData.dataSource,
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

    //获取文件服务器的完整路径信息下拉选项
    getFilePaths(query) {
      if (!this.readConfigData.dataSource) return
      this.loadingSelect = true
      let params = {
        dataResourceId: this.readConfigData.dataSource,
        text: query,
      }
      return new Promise((resolve, reject) => {
        getFilePaths(params)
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

    changeFilePaths(filePath) {
      let projectAndTable = filePath.split('→_→')

      this.$set(this.readConfigData, 'tableNameEN', filePath)
      this.$set(this.readConfigData, 'tableBakName', filePath.toLowerCase())

      this.$set(this.readConfigData, 'projectName', projectAndTable[0])
      this.taskHandleGetResource(true)
    },

    // 表名下拉
    getTableNames(query) {
      if (!this.readConfigData.dataSource) return
      this.loadingSelect = true
      let projectName
      if (!this.isFtp) {
        projectName = this.readConfigData.projectName
      }
      let params = {
        dataResourceId: this.readConfigData.dataSource,
        projectName: projectName,
        text: query,
      }
      return new Promise((resolve, reject) => {
        getTableNames(params)
          .then((response) => {
            const arr = response.data || []

            const brr = arr.map((item) => {
              return this.isHive ||
                this.isDatahub ||
                this.isCkBaseSqlserver ||
                this.isOraclePost ||
                this.isMysql ||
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

    // 选择主题、数据名称、表名之后从仓库模块获取默认值进行回填
    taskHandleGetResource(val = true) {
      let projectName = this.isFtp ? '' : this.readConfigData.projectName

      const notBoolean = typeof val !== 'boolean'

      const sItem = this.tableNameList.find((item) => item.value === val)

      const tableName =
        this.isHive ||
        this.isDatahub ||
        this.isCkBaseSqlserver ||
        this.isOraclePost ||
        this.isMysql ||
        this.isOdps
          ? sItem
            ? sItem.label
            : ''
          : val

      if (notBoolean) {
        this.readConfigData.tableNameEN = tableName
      }

      if (!this.isFtp && !projectName) return // ftp类型无projectName，其他类型projectName必传

      this.loading = true
      let params = {
        dataResourceId: this.readConfigData.dataSource,
        projectName: projectName,
        tableName: this.readConfigData.tableNameEN,
      }

      return new Promise((resolve, reject) => {
        taskHandleGetResource(params)
          .then((response) => {
            this.loading = false
            // 获取分片字段、增量字段名、读取分区下拉数据、分区下拉数据

            let { fieldInfo, partitions, dataSourceVersion, sourceId } =
              response.data
            this.readConfigData.dataSourceVersion = dataSourceVersion
            this.readConfigData.sourceId = sourceId
            if (fieldInfo) {
              this.$refs.differRead.fieldInfo = fieldInfo
            }
            if (partitions) {
              let partitionsList = []
              for (let i = 0; i < partitions; i++) {
                partitionsList.push({
                  label: `分区${i}`,
                  value: i,
                })
              }
              this.$refs.differRead.partitionsList = partitionsList
            }

            // 设置输出目标 --- 文件命名规则中的默认值
            let { fileNameConsistent = {} } = response.data
            this.$store.dispatch(
              'dataAccess/defaultFileNameConsistent',
              fileNameConsistent
            )

            // 1、回显编辑数据时，只获取读取策略中的下拉数据，其余字段无需回填或变更
            if (!val) return

            // 2、读取数据源进行修改时，以下字段需同步修改或回填

            if (fieldInfo) {
              // 获取字段映射中读取数据来源数据
              this.$bus.$emit('getReadFieldInfo', fieldInfo)
              // 清空分片字段、增量字段名、读取分区所选值
              if (this.$refs.differRead.readPolicyConfig.splitPk) {
                Object.assign(this.$refs.differRead.readPolicyConfig, {
                  splitPk: '',
                })
              }
              if (this.$refs.differRead.readPolicyConfig.incrementField) {
                Object.assign(this.$refs.differRead.readPolicyConfig, {
                  incrementField: '',
                })
              }
              if (this.$refs.differRead.readPolicyConfig.partition) {
                Object.assign(this.$refs.differRead.readPolicyConfig, {
                  partition: '',
                })
              }
              if (this.$refs.differRead.readPolicyConfig.partition1) {
                Object.assign(this.$refs.differRead.readPolicyConfig, {
                  partition1: '',
                })
              }
              if (this.$refs.differRead.readPolicyConfig.partitions) {
                Object.assign(this.$refs.differRead.readPolicyConfig, {
                  partitions: '',
                })
              }
            }

            // 1. FTP
            if (this.isFtp) {
              let { projectName, encoding, fileNamePattern, fieldDelimiter } =
                response.data
              this.$set(this.readConfigData, 'projectName', projectName)
              // Object.assign(this.$refs.differRead.readPolicyConfig, {
              //   encoding: encoding,
              //   fieldDelimiter: fieldDelimiter,
              //   fileNamePattern: fileNamePattern,
              // });

              // 读取策略
              this.$nextTick(() => {
                this.$refs.differRead &&
                  this.$refs.differRead.initRuleParameter({
                    dataFileEncode: encoding,
                    fieldDelimiter: fieldDelimiter,
                    fileNamePattern: fileNamePattern,
                  })
              })

              this.$refs.differRead.dealFieldDelimiter()
            }

            // 2. Kafka
            if (this.isKafka) {
              let {
                tableNameCN,
                serialFormat,
                lineSeparator,
                fieldDelimiter,
                encoding,
              } = response.data
              this.$set(this.readConfigData, 'tableNameCN', tableNameCN)
              Object.assign(this.$refs.differRead.readPolicyConfig, {
                serialFormat: serialFormat || 'txtSingle',
                lineSeparator: lineSeparator || '\\r\\n',
                fieldDelimiter: fieldDelimiter || '\\t',
                encoding: encoding || 'UTF-8',
              })
              this.$refs.differRead.dealFieldDelimiter()
            }

            // 3. Hive
            if (this.isHive) {
              let { fileType, tableType } = response.data
              let partition = ''
              if (tableType != '非分区表') {
                partition = fieldInfo[fieldInfo.length - 1].fieldName
              }
              Object.assign(this.$refs.differRead.readPolicyConfig, {
                tableType: tableType,
                fileType: fileType,
                partition: partition,
                partition_ptValue: '',
              })
            }

            // 4. Odps
            if (this.isOdps) {
              let { tableType, tableNameCN, partition1 } = response.data
              this.$set(this.readConfigData, 'tableNameCN', tableNameCN)
              if (tableNameCN) {
                this.$bus.$emit('getTableNameCN', tableNameCN)
              }
              Object.assign(this.$refs.differRead.readPolicyConfig, {
                tableType: tableType,
                partition1: partition1 || 'dt',
              })
            }

            // 5. ORACLE/MYSQL/POSTGRESQL
            if (this.isOraclePost || this.isMysql) {
              let { tableNameCN } = response.data
              this.$set(this.readConfigData, 'tableNameCN', tableNameCN)
              if (tableNameCN) {
                this.$bus.$emit('getTableNameCN', tableNameCN)
              }
            }

            if (this.isRedis) {
              let { keyType, valueType, valueFieldDelimiter, key } =
                response.data
              Object.assign(this.$refs.differRead.readPolicyConfig, {
                keyType: keyType,
                valueType: valueType,
                valueFieldDelimiter: valueFieldDelimiter,
                key: key,
              })
            }

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    refreshSourceField() {
      let projectName = this.isFtp ? '' : this.readConfigData.projectName
      let tableName = this.readConfigData.tableNameEN
      if (!this.isFtp && !projectName) return // ftp类型无projectName，其他类型projectName必传
      this.loading = true
      let params = {
        dataResourceId: this.readConfigData.dataSource,
        projectName: projectName,
        tableName: tableName,
      }
      return new Promise((resolve, reject) => {
        taskHandleGetResource(params)
          .then((response) => {
            this.loading = false
            // 获取分片字段、增量字段名、读取分区下拉数据、分区下拉数据

            let { fieldInfo } = response.data
            if (fieldInfo) {
              // 获取字段映射中读取数据来源数据
              this.$bus.$emit('getReadFieldInfo', fieldInfo)
            }

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.el-icon-question {
  color: #999999;
  position: absolute;
  top: 7px;
  right: -20px;
}
.textSuffix {
  position: absolute;
  right: -20px;
}
:deep(.el-form-item){
  line-height: 32px !important;
  height: 32px;
}

:deep(.sqlForm .el-form-item__content){
  border: 1px solid #aaa;
  border-radius: 4px;
}
</style>
