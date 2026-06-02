<template>
  <div class="access-config" v-loading="loading">
    <el-tabs v-model="activeName">
      <el-tab-pane label="读取来源" name="0"></el-tab-pane>
      <el-tab-pane label="输出目标" name="1"></el-tab-pane>
      <el-tab-pane label="基本信息" name="2"></el-tab-pane>
    </el-tabs>

    <div class="btnBox">
      <el-button plain size="small" @click="goBack">返 回</el-button>
      <el-button type="primary" size="small" @click="saveConfig"
        >保 存</el-button
      >

      <el-button
        type="primary"
        size="small"
        :disabled="goProcessDisabled || !goProcessFn"
        @click="goProcess"
        >数据处理</el-button
      >
    </div>

    <template v-if="isActivated">
      <!-- 读取来源 -->
      <div class="config-content" v-show="activeName == 0">
        <read-config ref="readConfig"></read-config>
      </div>
      <!-- 输出目标 -->
      <div class="config-content" v-show="activeName == 1">
        <write-config ref="writeConfig" :taskId="taskId"></write-config>
      </div>
      <!-- 基本信息 -->
      <div class="config-content" v-show="activeName == 2">
        <base-message ref="baseMessage"></base-message>
      </div>
    </template>
  </div>
</template>

<script>
import {
  taskHandleSaveTask,
  taskHandleQuery,
} from '@/api/dataAccess/dataAccess'
import readConfig from './readConfig/readConfig'
import writeConfig from './writeConfig/writeConfig'
import baseMessage from './baseConfig/baseMessage'
import isEqual from 'lodash/isEqual'

export default {
  name: 'accessTaskConfig',
  components: {
    readConfig,
    writeConfig,
    baseMessage,
  },
  data() {
    return {
      loading: false,
      activeName: '0',
      taskId: '',
      version: 0, // 新增为0
      loadFlag: false, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息
      isActivated: true, // 用于重绘dom
      isOpen: '',
    }
  },
  computed: {
    goProcessDisabled() {
      const { goProcessBtnDisabled } = this.$store.state.dataAccess
      return goProcessBtnDisabled
    },
    goProcessFn() {
      return this.$store.state.dataAccess.goProcessFn
    },
  },
  created() {
    this.initConfig()
    this.queryValue = Object.assign({}, this.$route.query)
  },
  mounted() {
    this.bindTaskHandleQuery()
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 从不同任务进入配置，配置dom重绘
      this.isActivated = false
      this.$nextTick(() => {
        this.isActivated = true
        this.activeName = '0'
        this.initConfig()
      })
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  beforeDestory() {
    this.$bus.$off('pushStandardizeMetaInfo')
  },
  methods: {
    // 数据处理
    goProcess() {
      const { goProcessFn } = this
      if (typeof goProcessFn === 'function') {
        goProcessFn()
      }
    },
    initConfig() {
      const taskId = this.$route.query.taskId || ''

      this.taskId = taskId

      // 编辑时，回显数据
      if (taskId) {
        const isOpen = this.$route.query.isOpen || ''

        if (isOpen && isOpen !== 'false') {
          this.$message.warning(
            '已启动任务不能编辑保存，如需编辑保存，请先停止任务。'
          )
          this.isOpen = isOpen
        }

        this.loading = true
        let params = {
          taskId,
        }
        return new Promise((resolve, reject) => {
          taskHandleQuery(params)
            .then((response) => {
              this.version = response.data.version
              this.$nextTick(() => {
                this.$refs.readConfig.initReadConfig(
                  response.data.readerPlug || {}
                )

                this.$refs.writeConfig.initWriteConfig(
                  response.data.writerPlugs || []
                )
                this.$refs.baseMessage.initBaseConfig(
                  response.data.commonConfig || {}
                )
              })

              this.loading = false
              resolve(response)
            })
            .catch((error) => {
              this.loading = false
              reject(error)
            })
        })
      }

      //别的界面传递参数过来直接填写上去
      if (!taskId && this.$route.query) {
        let params = {
          sourceParameter: this.$route.query,
          ruleParameter: {},
        }

        if (
          ['ftp', 'sftp', 'nfs', 'samba'].includes(
            params.sourceParameter.dataSourceType
          )
        ) {
          params.sourceParameter.tableNameEN =
            params.sourceParameter.projectName +
            '→_→' +
            params.sourceParameter.tableNameEN
        }

        this.$nextTick(() => {
          this.$refs.readConfig.initReadConfig(params || {})

          this.$refs.readConfig.taskHandleGetResource()
          this.$refs.writeConfig.$refs[`fieldMap目标1`][0].refreshSrouceField()
        })
      }
    },

    bindTaskHandleQuery() {
      this.$bus.$on('emitTaskHandleQuery', () => {
        this.emitTaskHandleQuery()
      })
    },
    async emitTaskHandleQuery() {
      const data = this.getParam()
      if (!data) return
      const res = await this.taskHandleSaveTask(data)
      if (res.data.taskId) {
        this.$bus.$emit('pushStandardizeMetaInfo', res.data.taskId)
      }
    },
    // 保存
    saveConfig() {
      if (this.isOpen) {
        this.$message.warning(
          '已启动任务不能编辑保存，如需编辑保存，请先停止任务。'
        )
        return
      }

      this.$nextTick(() => {
        const data = this.getParam()
        if (!data) return
        this.taskHandleSaveTask(data)
      })
    },
    getParam() {
      // 1.读取来源
      let readData = this.$refs.readConfig.getReadConfig()
      if (!readData) {
        this.activeName = '0'
        return
      }
      console.log('save==读取', readData)

      // 2.输出目标
      let writeData = this.$refs.writeConfig.getWriteConfig()
      if (!writeData) {
        this.activeName = '1'
        return
      }
      console.log('save==输出', writeData)
      const newWriteData = writeData.map((item) => {
        const { ruleParameter, sourceParameter } = item

        const {
          tableType,
          ope,
          partition,
          partition_ptField,
          partition_ptValue,
        } = ruleParameter || { tableType: '' }

        const newObj =
          tableType === '分区表'
            ? {
                ope,
                partition,
                partition_ptField,
                partition_ptValue,
              }
            : {
                ope: '',
                partition: '',
                partition_ptField: '',
                partition_ptValue: '',
              }

        const newRuleParameter = {
          ...ruleParameter,
          ...newObj,
        }
        const { tableBakName, ...resetParmas } = sourceParameter

        return {
          ...item,
          ruleParameter: newRuleParameter,
          sourceParameter: { ...resetParmas, tableNameEN: tableBakName },
        }
      })
      // 3.基本信息
      let baseData = this.$refs.baseMessage.getBaseConfig()
      if (!baseData) {
        this.activeName = '2'
        return
      }
      console.log('save==基本信息', baseData)
      return {
        readData,
        writeData: newWriteData,
        baseData,
      }
    },
    taskHandleSaveTask(data) {
      const { readData, writeData, baseData } = data
      const { dataSourceType, partition_ptValue, partition } = readData
      const hiveList = ['hive-huawei', 'hive-cdh']

      if (dataSourceType && hiveList.includes(dataSourceType)) {
        if (!partition_ptValue || !partition) {
          this.$message.info('读取分区必填')
        }
        return
      }

      this.loading = true
      const params = {
        id: this.taskId || '',
        version: this.version,
        readerPlug: readData,
        writerPlugs: writeData,
        commonConfig: baseData,
      }
      return new Promise((resolve, reject) => {
        taskHandleSaveTask(params)
          .then((response) => {
            this.$message.success('保存成功！')
            // 更新version
            this.version = response.data.version
            this.taskId = response.data.taskId

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 返回
    goBack() {
      this.$router.push({
        name: 'dataAccess',
      })
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index.scss';
</style>

<style lang="scss" scoped>
.access-config {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;

  .config-content {
    width: 100%;
    height: calc(100% - 47px);
    padding: 15px 30px 15px 15px;
    margin-top: 15px;
    background-color: #ffffff;
    border-radius: 4px;
    overflow: scroll;
  }
  .btnBox {
    position: absolute;
    top: 8px;
    right: 30px;
  }
  /deep/ .el-tabs__nav-wrap::after {
    background-color: #e0e0e9;
  }
}
</style>
