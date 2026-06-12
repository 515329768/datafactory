<template>
  <div class="canvas-info-wrap">
    <div class="info-header">
      <span
        v-for="el in taskTypeValue === 0 ? tabs : templateTabs"
        :key="el.key"
        @click="handleSelect(el.key)"
        :class="el.key == infoIndex ? 'activeSpan' : ''"
        >{{ el.name }}</span
      >
      <el-icon :title="splitHeight <= 0.3 ? '收缩' : '展开'"
        @click="toggleclick"><component :is="splitHeight <= 0.3 ? 'el-icon-arrow-down' : 'el-icon-arrow-up'" /></el-icon>
    </div>
    <div class="wrap">
      <baseInfo v-if="infoIndex === 'baseInfo'" :jobInfo="jobInfo"></baseInfo>
      <executeRecord
        v-if="infoIndex === 'record'"
        :jobId="jobInfo.jobId"
      ></executeRecord>
      <operationLog
        v-if="infoIndex === 'log'"
        :jobId="jobInfo.jobId"
      ></operationLog>
      <dataLineage
        v-if="infoIndex === 'blood'"
        :jobId="jobInfo.jobId"
        :splitHeight="splitHeight"
        @nodeClick="nodeClick"
      ></dataLineage>
      <gatherLog
        v-if="infoIndex === 'gather'"
        :jobId="jobInfo.jobId"
      ></gatherLog>
    </div>
    <!-- 字段血缘 -->
    <fieldBlood
      v-if="fieldBloodVisible"
      :fieldBloodData="fieldBloodData"
      @nodeClick="nodeClick"
      @closeBlood="fieldBloodVisible = false"
      class="blood-content"
    ></fieldBlood>
    <!-- 仓库表信息 -->
    <warehouseTableInfo
      v-if="tableInfoVisible"
      :dialogVisible="tableInfoVisible"
      :nodeData="nodeData"
      @hideDialog="tableInfoVisible = false"
    ></warehouseTableInfo>
    <warehouseTable-kafka
      v-if="kafkaInfoVisible"
      :dialogVisible="kafkaInfoVisible"
      :nodeData="nodeData"
      @hideDialog="kafkaInfoVisible = false"
    ></warehouseTable-kafka>
    <warehouseTable-redis
      v-if="redisInfoVisible"
      :dialogVisible="redisInfoVisible"
      :nodeData="nodeData"
      @hideDialog="redisInfoVisible = false"
    ></warehouseTable-redis>
    <warehouseTable-ftp
      v-if="ftpInfoVisible"
      :dialogVisible="ftpInfoVisible"
      :nodeData="nodeData"
      @hideDialog="ftpInfoVisible = false"
    ></warehouseTable-ftp>
  </div>
</template>

<script>
import baseInfo from './baseInfo'
import executeRecord from './executeRecord'
import operationLog from './operationLog'
import dataLineage from './dataLineage'
import warehouseTableInfo from './warehouseTableInfo'
import warehouseTableKafka from './warehouseTableKafka'
import warehouseTableRedis from './warehouseTableRedis'
import warehouseTableFtp from './warehouseTableFtp'
import fieldBlood from './fieldBlood'
import gatherLog from './gatherLog.vue'

export default {
  props: {
    jobData: {
      type: null
    },
    taskType: {
      type: null
    },
    splitHeight: {
      type: null
    }
  },
  components: {
    baseInfo,
    executeRecord,
    operationLog,
    dataLineage,
    warehouseTableInfo,
    warehouseTableKafka,
    warehouseTableRedis,
    warehouseTableFtp,
    fieldBlood,
    gatherLog,
  },
  computed: {
    jobInfo() {
      return this.jobData
    },
    taskTypeValue() {
      return this.taskType
    },
    pluginName() {
      return (this.nodeData && this.nodeData.pluginName) || ''
    },
  },
  data() {
    return {
      infoIndex: '',
      tabs: [
        { key: 'baseInfo', name: '基本信息' },
        { key: 'record', name: '执行记录' },
        { key: 'blood', name: '数据血缘' },
        { key: 'log', name: '操作日志' },
        { key: 'gather', name: '运维数据采集' },
      ],
      templateTabs: [
        { key: 'baseInfo', name: '基本信息' },
        { key: 'log', name: '操作日志' },
      ],
      nodeData: {},
      fieldBloodData: {},
      fieldBloodVisible: false,
      tableInfoVisible: false,
      kafkaInfoVisible: false,
      redisInfoVisible: false,
      ftpInfoVisible: false,
    }
  },
  created() {
    if (
      this.$route.query &&
      this.$route.query.opr === 'history' &&
      this.jobInfo.jobId === this.$route.query.jobId
    ) {
      this.infoIndex = 'record'
    }
  },
  methods: {
    handleSelect(key) {
      if (this.infoIndex == '') {
        this.$parent.$parent.$parent.splitHeight = 0.3
      }
      this.$nextTick(() => {
        this.infoIndex = key
      })
    },
    toggleclick() {
      if (this.splitHeight <= 0.3) {
        this.$parent.$parent.$parent.splitHeight = 1
        this.infoIndex = ''
      } else {
        this.$parent.$parent.$parent.splitHeight = 0.3
        this.infoIndex = 'baseInfo'
      }
    },

    nodeClick(val, data) {
      if (val == 'tableInfoVisible') {
        this.nodeData = data
        // 数据信息接口类型：1、表类型；2、kakfa类型；3、redis/文本文件类型
        let type = (data.pluginName && data.pluginName.toLowerCase()) || ''
        if (type == '') return
        // resType为redis的类型
        if (type.indexOf('redis') != -1) {
          this.redisInfoVisible = true
        }
        // kafka -- kafka/rocketmq （对应仓库树中classify.indexOf('消息队列') != -1的类型）
        else if (
          ['kafka', 'rocketmq'].some((item) => type.indexOf(item) != -1)
        ) {
          this.kafkaInfoVisible = true
        }
        // ftp -- ftp/nfs/sftp/samba （对应仓库树中classify.indexOf('文本') != -1的类型）
        else if (
          ['ftp', 'nfs', 'sftp', 'samba'].some(
            (item) => type.indexOf(item) != -1
          )
        ) {
          this.ftpInfoVisible = true
        } else {
          this.tableInfoVisible = true
        }
      } else {
        // 字段血缘
        this.fieldBloodData = data
        this[val] = true
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.canvas-info-wrap {
  height: 100%;
  .info-header {
    height: 40px;
    padding: 7px 0 0 15px;
    background-color: #f0f2f8;
    color: #465274;
    border-bottom: 1px solid #b4b2c6;
    cursor: pointer;
    user-select: none;
    span {
      display: inline-block !important;
      width: 80px;
      height: 33px;
      line-height: 33px;
      text-align: center;
      font-weight: bold;
    }
    i {
      position: absolute;
      right: 35px;
      top: 14px;
      display: inline-block !important;
      width: 14px;
      height: 14px;
      border-radius: 50% 50%;
      border: 1px solid #4d597a;
    }
    .activeSpan {
      color: #00c2de;
      border-bottom: 2px solid #00c2de;
    }
  }
  .wrap {
    height: calc(100% - 41px);
    overflow-y: auto;
    padding: 10px 15px;
  }
  .blood-content {
    position: absolute;
    top: 6px;
    left: 0;
    right: 0;
    bottom: 0;
  }
}
</style>
