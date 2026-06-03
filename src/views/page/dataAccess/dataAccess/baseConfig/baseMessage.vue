<template>
  <div class="base-massage">
    <el-form
      :model="baseConfigData"
      ref="baseForm"
      :rules="baseRule"
      size="small"
      label-width="150px"
    >
      <div class="header-title">基本信息</div>
      <el-row>
        <el-col :span="8">
          <el-form-item label="任务名称：" prop="jobName">
            <el-input
              v-model="baseConfigData.jobName"
              placeholder="请输入"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="任务大类：" prop="mainClass">
            <el-select
              v-model="baseConfigData.mainClass"
              filterable
              allow-create
              default-first-option
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="item in taskmainclass"
                :key="item.value"
                :label="item.text"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="任务小类：" prop="subClass">
            <el-select
              v-model="baseConfigData.subClass"
              filterable
              allow-create
              default-first-option
              placeholder="请选择"
              style="width: 100%"
            >
              <el-option
                v-for="item in tasksubclass"
                :key="item.value"
                :label="item.text"
                :value="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="任务描述：" prop="explain">
            <el-input
              v-model="baseConfigData.explain"
              type="textarea"
              :rows="3"
              placeholder="请输入"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <div class="header-title">调度策略</div>
      <el-row>
        <el-col :span="24">
          <el-form-item label="调度周期：" prop="repeatType">
            <!-- 定时调度 -->
            <el-radio
              v-model="baseConfigData.schedule.repeatType"
              label="POINT"
            >
              每
              <el-select
                v-model="baseConfigData.schedule.pointTimeUnit"
                @change="baseConfigData.schedule.pointDay = 1"
                placeholder="请选择"
                style="width: 80px"
              >
                <el-option label="天" value="DAY"></el-option>
                <el-option label="周" value="WEEK"></el-option>
                <el-option label="月" value="MONTH"></el-option> </el-select
              >&nbsp;
              <span v-if="baseConfigData.schedule.pointTimeUnit != 'DAY'">
                第
                <el-input-number
                  v-model="baseConfigData.schedule.pointDay"
                  controls-position="right"
                  :min="1"
                  :max="
                    baseConfigData.schedule.pointTimeUnit == 'MONTH' ? 31 : 7
                  "
                  style="width: 80px"
                ></el-input-number
                >天
              </span>
              <el-input-number
                v-model="baseConfigData.schedule.pointHour"
                controls-position="right"
                :min="0"
                :max="24"
                style="width: 80px"
              ></el-input-number
              >点
              <el-input-number
                v-model="baseConfigData.schedule.pointMinute"
                controls-position="right"
                :min="0"
                :max="59"
                style="width: 80px"
              ></el-input-number
              >分，定时调度
            </el-radio>
            <!-- 定间隔周期调度 -->

            <div>
              <el-radio
                v-model="baseConfigData.schedule.repeatType"
                label="SPAN"
                style="margin-top: 10px"
              >
                创建后立即调度，每隔
                <el-input-number
                  v-model="baseConfigData.schedule.spanTimeSize"
                  :min="1"
                  controls-position="right"
                  style="width: 80px"
                ></el-input-number
                >&nbsp;
                <el-select
                  v-model="baseConfigData.schedule.spanTimeUnit"
                  placeholder="请选择"
                  style="width: 80px"
                >
                  <el-option label="小时" value="HOUR"></el-option>
                  <el-option label="分钟" value="MINUTE"></el-option>
                  <el-option label="秒" value="SECOND"></el-option>
                </el-select>
                调度一次，共执行
                <el-input-number
                  v-model="baseConfigData.schedule.spanTime"
                  :min="-1"
                  controls-position="right"
                  style="width: 80px"
                ></el-input-number>
                <el-popover placement="right" trigger="hover" width="200">
                  <span>若执行次数设置为【-1】时为无限次循环调度</span>
                  <el-icon style="color: #999999; margin-left: 8px"
                    ><el-icon-question
                  /></el-icon>
                </el-popover>
              </el-radio>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="调度节点：">
            <el-radio v-model="nodeType" label="1" @change="nodeChange"
              >智能分配调度执行节点</el-radio
            >
            <div>
              <el-radio v-model="nodeType" label="2" @change="nodeChange"
                >指定固定调度执行节点</el-radio
              >
              <el-select
                v-model="baseConfigData.nodeInfo"
                @focus.stop="selectNodeInfoList"
                :disabled="nodeType == '1'"
                placeholder="请选择"
                style="width: 190px"
              >
                <el-option
                  v-for="(item, index) in nodeList"
                  :key="item.value"
                  :label="item.text"
                  :value="item.value"
                  :style="{
                    color: index == 0 ? '#00dc00' : index == 1 ? 'orange' : '',
                  }"
                ></el-option>
              </el-select>
            </div>
          </el-form-item>
        </el-col>
      </el-row>

      <div class="header-title">公共配置</div>
      <div class="dot-title">记录操作</div>
      <el-form-item label="生成记录唯一ID：">
        <el-radio-group
          v-model="baseConfigData.recordId"
          @change="changeSelected"
        >
          <el-radio :label="true">是</el-radio>
          <el-radio :label="false">否</el-radio>
        </el-radio-group>
        <el-popover placement="right" trigger="hover" width="200">
          <span>输出数据追加记录唯一字段：GUID</span>
          <el-icon style="color: #999999; margin-left: 8px"
            ><el-icon-question
          /></el-icon>
        </el-popover>
      </el-form-item>
      <div class="dot-title">数据对账配置</div>
      <el-form-item label="输出数据对账单：">
        <el-radio-group v-model="isBaseChecked" @change="changeChecked">
          <el-radio :label="true">是</el-radio>
          <el-radio :label="false" style="margin-right: 8px">否</el-radio>
        </el-radio-group>
        <el-popover placement="right" trigger="hover" width="200">
          <span
            >输出目标生成的提供方对账单，输出数据自动增加两个对账字段：inceptDataId、inceptDataTime，用来与下一接收环节对账</span
          >
          <el-icon style="color: #999999; margin-left: 8px"
            ><el-icon-question
          /></el-icon>
        </el-popover>

        <!-- <el-checkbox
            :value="baseConfigData.checkOptions"
            label="receiveCheck"
            :disabled="true"
          >
            数据接收对账单
            <el-popover placement="right" trigger="hover" width="200">
              <span>读取的来源数据生成的接收方对账单</span>
              <i
                slot="reference"
                class="el-icon-question"
                style="color: #999999; margin-left: 8px"
              ></i>
            </el-popover>
          </el-checkbox>
          <el-checkbox
            :value="baseConfigData.checkOptions"
            label="outputCheck"
            :disabled="true"
          >
            数据提供对账单
            <el-popover placement="right" trigger="hover" width="200">
              <span
                >输出目标生成的提供方对账单，输出数据自动增加两个对账字段：inceptDataId、inceptDataTime，用来与下一接收环节对账</span
              >
              <i
                slot="reference"
                class="el-icon-question"
                style="color: #999999; margin-left: 8px"
              ></i>
            </el-popover>
          </el-checkbox> -->
      </el-form-item>
      <div class="dot-title">熔断机制</div>
      <el-form-item label="容错记录数：">
        <el-input
          v-model="baseConfigData.maxErrorRecord"
          oninput="value=value.replace(/[^\d.]/g, '')"
          placeholder="请输入数字"
          style="max-width: 215px"
        ></el-input>
        <el-popover placement="right" trigger="hover" width="200">
          <span
            >读取错误记录数超过设定值时，任务调度将被强制终止，为空时默认不限制</span
          >
          <el-icon style="color: #999999; margin-left: 8px"
            ><el-icon-question
          /></el-icon>
        </el-popover>
      </el-form-item>
      <el-row>
        <el-col :span="8">
          <el-form-item label="保留错误数据：">
            <el-radio-group
              v-model="baseConfigData.saveErrorRecord"
              @change="radioErrorChange"
            >
              <el-radio :label="true">是</el-radio>
              <el-radio :label="false">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row v-if="baseConfigData.saveErrorRecord">
        <el-col :span="8">
          <el-form-item
            label="保存路径："
            prop="saveDirtyDataFtp"
            :rules="[
              {
                required: baseConfigData.saveErrorRecord,
                message: '请输入',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="baseConfigData.saveDirtyDataFtp"
              filterable
              placeholder="请选择"
              style="width: calc(100% - 28px)"
            >
              <el-option
                v-for="item in dirtyDataOptions"
                :key="item.value"
                :label="item.text"
                :value="item.value"
              ></el-option>
            </el-select>

            <el-popover placement="right" trigger="hover">
              <span>需仓库预设置脏数据用类型的ftp，默认路径为ftp根目录</span>
              <el-icon style="color: #999; margin-left: 8px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </el-form-item>
        </el-col>
      </el-row>

      <div class="dot-title">性能设置</div>

      <el-row class="mt-10">
        <el-col :span="8">
          <el-form-item label="最大分片数：">
            <div class="cell-flex">
              <el-input-number
                v-model="baseConfigData.nodeSize"
                :min="1"
                :max="maxProcessNumLimit"
                style="width: calc(100% - 24px)"
                controls-position="right"
              ></el-input-number>
              <el-popover placement="right" trigger="hover">
                <span>
                  1、每个分片以进程方式运行；
                  <br />2、最大值限制：不大于 集群节点数；
                  <br />3、自定义设置条件：集群方式 且 不启用对账
                </span>
                <el-icon style="color: #999999; margin-left: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="分片线程池大小：">
            <div class="cell-flex">
              <el-input-number
                v-model="baseConfigData.threadSize"
                :min="1"
                :max="32"
                style="width: calc(100% - 24px)"
                controls-position="right"
              ></el-input-number>
              <el-popover placement="right" trigger="hover">
                <span>
                  1、单个分片运行时创建的读写线程池大小； 2、最大值限制：32；
                </span>
                <el-icon style="color: #999999; margin-left: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row class="mt-10">
        <el-col :span="8">
          <el-form-item label="分片运行内存：">
            <div class="cell-flex">
              <el-input
                v-model="baseConfigData.memorySize"
                oninput="value=value.replace(/[^\d.]/g, '')"
                placeholder="MB"
                class="width-85"
              ></el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="分片流量限速：">
            <div class="cell-flex">
              <el-input
                v-model="baseConfigData.byteSize"
                oninput="value=value.replace(/[^\d.]/g, '')"
                placeholder="兆/秒，默认不限速"
                class="width-85"
              ></el-input>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="分片记录数限速：">
            <div class="cell-flex">
              <el-input
                v-model="baseConfigData.recordSize"
                oninput="value=value.replace(/[^\d.]/g, '')"
                placeholder="条/秒，默认不限速"
                class="width-85"
              ></el-input>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  getAllOption,
  selectNodeInfoList,
  getTaskCreateDefaultConfig,
  getSaveDirtyDataFtp,
} from '@/api/dataAccess/dataAccess'
export default {
  components: {
    ElIconQuestion,
  },
  name: 'baseMassage',
  data() {
    return {
      baseConfigData: {
        jobName: '', // 任务名称
        mainClass: '数据接入', // 任务大类名
        subClass: '', // 任务小类名
        explain: '', // 任务说明
        schedule: {
          // 调度周期
          repeatType: 'POINT',
          spanTimeSize: 1,
          spanTimeUnit: 'MINUTE',
          spanTime: 1,
          pointTimeUnit: 'DAY',
          pointDay: 0,
          pointHour: 0,
          pointMinute: 0,
        },
        nodeInfo: '', // 调度节点
        recordId: false, // 是否生成记录ID
        checkOptions: [], // 对账账单
        accountConfig: {
          checkType: 'none', // "none",
          checkInfo: {
            accFieldName: '', //对账标识字段
            ifReSend: false, // true/false   //数据重发标识
            tagArea: '', //账单的推送去向
            lastFailBillNo: '', // 上次失败账单编号
          },
        },
        maxErrorRecord: '', // 容错记录数
        lastFailBillNo: '', //上次失败账单编号
        saveErrorRecord: false, // 是否保存错误数据
        saveErrorRecordPath: '', // 保存路径
        nodeSize: '', // 多节点并发数
        threadSize: '1', // 单节点并发
        memorySize: '', // 单个节点JVM大小
        byteSize: '', // 单节点字节限速
        recordSize: '', // 单节点记录数限速
        saveDirtyDataFtp: '', // 保存路径
      },
      isBaseChecked: false,

      oldNodeSize: '',
      nodeType: '1', // 调度节点
      showLastFailBillNo: false,
      baseRule: {
        jobName: [{ required: true, message: '请输入', trigger: 'blur' }],
        mainClass: [{ required: true, message: '请选择', trigger: 'change' }],
        subClass: [{ required: true, message: '请选择', trigger: 'change' }],
      },
      taskmainclass: [],
      tasksubclass: [],
      nodeList: [],
      processDisabled: false,
      outputDataSourceType: '',
      outputTable: [],
      inputTableArr: [],
      outTableArr: [],
      dirtyDataOptions: [],
      writerMode: '',
    }
  },
  created() {
    this.getSaveDirtyDataFtpFn()

    this.getAllOption()
    this.selectNodeInfoList()

    // 获取新增任务时的默认配置项
    if (!this.$route.query.taskId) {
      this.getTaskCreateDefaultConfig()
    }

    this.$bus.$on('processDisable', (val) => {
      this.processDisable(val)
    })

    // 读取数据源是oracle、odps、mysql时，增加”数据名称”只读显示。数据名称非空时，基本信息中的任务名称默认为来源数据名称
    this.$bus.$on('getTableNameCN', (val) => {
      if (val && !this.baseConfigData.jobName) {
        this.$set(this.baseConfigData, 'jobName', val)
      }
    })

    this.$bus.$on('processDisable', (val) => {
      console.log(val, 'processDisableprocessDisable')
      this.processDisable(val)
    })
    // 对账标识字段：
    this.$bus.$on('fieldRelationChange', (val) => {
      this.getReadFieldInfo(val.inputTable)
    })
  },
  computed: {
    maxProcessNumLimit() {
      let maxProcess =
        this.baseConfigData.checkOptions.length > 0 ||
        this.outputDataSourceType === 'clickhouse' ||
        this.nodeType == '2'
          ? 1
          : this.nodeList.length

      return this.writerMode === 'ABWrite' &&
        this.outputDataSourceType === 'clickhouse'
        ? 1
        : maxProcess
    },
    /**
     * 1.智能分配 最大值 node.lenght
     * 2.指定固定节点：最大值固定为1
     * 3.自定义设置条件：集群方式 且 不启用对账 且 非输出clickhouse
     */

    updateProcessNumObj() {
      return {
        len: this.baseConfigData.checkOptions.length,
        outputDataSourceType: this.outputDataSourceType,
        nodeType: this.nodeType,
        oldNodeSize: this.oldNodeSize,
        writerMode: this.writerMode,
      }
    },
    disabledMax() {
      return (
        this.writerMode === 'ABWrite' &&
        this.outputDataSourceType === 'clickhouse'
      )
    },
  },
  watch: {
    updateProcessNumObj: {
      handler(newVal) {
        const { len, outputDataSourceType, nodeType } = newVal
        if (len > 0 || outputDataSourceType === 'clickhouse' || nodeType == 2) {
          this.$set(this.baseConfigData, 'nodeSize', '1')
        } else {
          let num = this.oldNodeSize
          this.baseConfigData.nodeSize = num
        }
      },
      immediate: false,
      deep: true,
    },
  },
  methods: {
    // 从读取来源tab中获取来源数据
    getReadFieldInfo(val) {
      this.inputTableArr = val.map((item) => ({
        accFieldIndex: item.no,
        label: item.fieldName,
        value: item.fieldName,
        accFieldNameCh: item.comments,
      }))
    },
    // 从读取来源tab中获取来源数据
    getOutPutInfo(val) {
      this.outputTable = val.map((item) => ({
        accFieldIndex: item.no,
        label: item.fieldName,
        value: item.fieldName,
        accFieldNameCh: item.comments,
      }))
    },
    updateOutputDataSource(val) {
      this.outputDataSourceType = val
    },

    changeSelectedCheckType() {
      var outputCheckFlag = false
      var type = this.baseConfigData.accountConfig.checkType
      if (type === 'receiveAndOutput') {
        console.info('启用输出对账单，发送增加字段信号')
        outputCheckFlag = true
        this.$bus.$emit('baseConfigChange', this.baseConfigData)
      }

      this.showLastFailBillNo = outputCheckFlag
      if (!outputCheckFlag) {
        this.baseConfigData.lastFailBillNo = ''
      }
    },

    changeChecked(val) {
      const arr = val ? ['receiveCheck', 'outputCheck'] : []

      this.$set(this.baseConfigData, 'checkOptions', arr)

      var outputCheckFlag = false
      var type = this.baseConfigData.accountConfig.checkType
      if (type === 'receiveAndOutput') {
        outputCheckFlag = true
        this.$bus.$emit('baseConfigChange', this.baseConfigData)
      }

      this.showLastFailBillNo = outputCheckFlag
      if (!outputCheckFlag) {
        this.baseConfigData.lastFailBillNo = ''
      }
    },

    // 是否保存路径发生改变的时候
    radioErrorChange(value) {
      if (!value) {
        this.baseConfigData.saveDirtyDataFtp = ''
      }
    },
    getSaveDirtyDataFtpFn() {
      getSaveDirtyDataFtp({ dataCenterId: '', dataResourceType: 'ftp' }).then(
        (res) => {
          this.dirtyDataOptions = res.data || []
        }
      )
    },
    processDisable(val) {
      this.writerMode = val

      if (val == 'append') {
        this.processDisabled = false
      } else {
        this.$set(this.baseConfigData, 'nodeSize', '1')

        this.processDisabled = true
      }
    },
    initBaseConfig(baseData) {
      const { checkOptions, nodeSize, ...resetParmas } = baseData
      const isChecked = checkOptions.length > 0
      this.isBaseChecked = isChecked

      Object.assign(this.baseConfigData, resetParmas)

      this.nodeType = !baseData.nodeInfo ? '1' : '2'
      this.oldNodeSize = ''

      this.$set(this.baseConfigData, 'checkOptions', baseData.checkOptions)

      setTimeout(() => {
        this.oldNodeSize = baseData.nodeSize
        this.$forceUpdate()
      }, 0)
    },
    getBaseConfig() {
      let flag = true
      this.$refs.baseForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (flag) {
        return this.baseConfigData
      } else {
        return false
      }
    },
    getAllOption() {
      return new Promise((resolve, reject) => {
        getAllOption()
          .then((response) => {
            this.taskmainclass = response.data.taskmainclass || []
            this.tasksubclass = response.data.tasksubclass || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    selectNodeInfoList() {
      let params = {
        repeatType: this.baseConfigData.schedule.repeatType,
        spanTime: this.baseConfigData.schedule.spanTime,
        spanTimeSize: this.baseConfigData.schedule.spanTimeSize,
        spanTimeUnit: this.baseConfigData.schedule.spanTimeUnit,
        pointDay: this.baseConfigData.schedule.pointDay,
        pointHour: this.baseConfigData.schedule.pointHour,
        pointMinute: this.baseConfigData.schedule.pointMinute,
        pointTimeUnit: this.baseConfigData.schedule.pointTimeUnit,
      }
      return new Promise((resolve, reject) => {
        selectNodeInfoList(params)
          .then((response) => {
            this.nodeList = response.data || []
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    nodeChange(val) {
      if (val == 1) {
        this.baseConfigData.nodeInfo = ''
      }
    },
    getTaskCreateDefaultConfig() {
      return new Promise((resolve, reject) => {
        getTaskCreateDefaultConfig()
          .then((response) => {
            let obj = response.data || {
              nodeSize: '',
              channelSize: '',
              jvmRamMax: '',
              byteSize: '',
              recordSize: '',
              saveDirtyDataFtp: '',
            }
            this.baseConfigData.nodeSize = obj.nodeSize
            this.oldNodeSize = obj.nodeSize
            this.baseConfigData.threadSize = obj.channelSize
            this.baseConfigData.memorySize = obj.jvmRamMax
            this.baseConfigData.byteSize = obj.byteSize
            this.baseConfigData.recordSize = obj.recordSize
            this.baseConfigData.saveDirtyDataFtp = obj.saveDirtyDataFtp
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    changeSelected() {
      this.$bus.$emit('baseConfigChange', this.baseConfigData)
    },
  },
}
</script>

<style lang="scss" scoped>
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
</style>
