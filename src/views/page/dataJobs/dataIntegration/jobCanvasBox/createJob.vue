<template>
  <div>
    <el-dialog
      :title="formInfo.jobId === '' ? '新增作业' : '编辑作业'"
      v-model="isShow"
      width="700px"
      top="4vh"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div class="content">
        <el-form
          :model="formInfo"
          :rules="rules"
          ref="ruleForm"
          label-width="100px"
          size="small"
        >
          <el-form-item label="作业名称：" prop="jobName">
            <el-input v-model="formInfo.jobName"></el-input>
          </el-form-item>
          <p>基本类型</p>
          <el-row>
            <el-col :span="12">
              <el-form-item label="作业类型：" prop="rootPathName">
                <el-select
                  v-model="formInfo.rootPathName"
                  filterable
                  allow-create
                  default-first-option
                  @change="changeRootpath"
                  placeholder="请选择作业类型"
                >
                  <el-option
                    v-for="item in treeData"
                    :key="item.id"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="项目标签：" prop="subPathName">
                <el-select
                  v-model="formInfo.subPathName"
                  filterable
                  allow-create
                  default-first-option
                  @change="changeSubpath"
                  placeholder="请选择项目标签"
                >
                  <el-option
                    v-for="item in subpathOptions"
                    :key="item.id"
                    :label="item.name"
                    :value="item.name"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="作业描述：">
            <el-input type="textarea" v-model="formInfo.desc"></el-input>
          </el-form-item>
          <el-row>
            <el-col :span="12">
              <el-form-item label="创建人员：">{{ userName }}</el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="创建时间：">{{
                formInfo.createDate
              }}</el-form-item>
            </el-col>
          </el-row>
          <p>调度策略</p>
          <el-row>
            <el-col :span="12">
              <el-form-item label="生效日期：" prop="startTime">
                <el-date-picker
                  v-model="formInfo.startTime"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择日期时间"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="失效日期：" prop="endTime">
                <el-date-picker
                  v-model="formInfo.endTime"
                  type="datetime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  placeholder="选择日期时间"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>
          <el-radio-group
            v-model="formInfo.controlInfoVO.controlType"
            @change="changeControlType"
          >
            <el-radio :label="0" class="radioName">一次调度</el-radio>
            <el-radio :label="1" class="radioName">实时调度</el-radio>
            <el-radio :label="2" class="radioName">
              定时周期调度,每
              <el-select
                style="width: 65px; margin-right: 2px"
                v-model="timeObj.type"
                size="mini"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in timeOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key"
                >
                </el-option>
              </el-select>
              <span v-if="timeObj.type !== 'day'">
                第
                <el-input-number
                  style="width: 105px"
                  v-model="timeObj.day"
                  size="mini"
                  controls-position="right"
                  :min="1"
                  :max="timeObj.type == 'week' ? 7 : 31"
                ></el-input-number>
                天
              </span>
              <el-select
                style="width: 65px"
                v-model="timeObj.hour"
                size="mini"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in arr24"
                  :key="item"
                  :label="item"
                  :value="item"
                >
                </el-option>
              </el-select>
              时
              <el-select
                style="width: 65px"
                v-model="timeObj.minute"
                size="mini"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in arr60"
                  :key="item"
                  :label="item"
                  :value="item"
                >
                </el-option>
              </el-select>
              分 调度一次
            </el-radio>
            <el-radio :label="3" class="radioName">
              间隔周期调度,每
              <el-input-number
                style="width: 105px"
                v-model="formInfo.controlInfoVO.interval"
                size="mini"
                controls-position="right"
                :min="1"
                :max="60"
              ></el-input-number>
              <el-select
                style="width: 65px; margin-right: 2px"
                v-model="formInfo.controlInfoVO.timeUnit"
                size="mini"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in intervalOptions"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key"
                >
                </el-option>
              </el-select>
              调度一次
            </el-radio>
          </el-radio-group>
          <p>快照策略</p>
          <el-form-item
            label="快照模式："
            prop="checkPointConfig.checkpointMode"
          >
            <el-select
              v-model="formInfo.checkPointConfig.checkpointMode"
              placeholder="请选择快照模式"
            >
              <el-option
                v-for="item in checkpointModeList"
                :key="item.id"
                :label="item.value"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="快照间隔：" prop="checkPointConfig.interval">
            <el-input-number
              v-model="formInfo.checkPointConfig.interval"
              controls-position="right"
              :min="0"
              :max="99999"
            ></el-input-number>
            <span style="margin-left: 5px">秒</span>
          </el-form-item>
          <el-form-item label="超时时间：" prop="checkPointConfig.timeout">
            <el-input-number
              v-model="formInfo.checkPointConfig.timeout"
              controls-position="right"
              :min="0"
              :max="99999"
            ></el-input-number>
            <span style="margin-left: 5px">毫秒</span>
          </el-form-item>
          <p>作业控制</p>
          <el-form-item label="并发数：" prop="parallelism">
            <el-input-number
              v-model="formInfo.parallelism"
              controls-position="right"
              :min="0"
              :max="99999"
            ></el-input-number>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button class="footer-btn" @click="closeDialog">取 消</el-button>
        <el-button class="footer-btn-submit" type="primary" @click="confirm"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  gettemplateInfoData,
  getjobTreeData,
  savejobData,
  saveJobFromTemplateData,
  getCheckpointMode,
} from '@/api/dataIntegration/jobCanvas' // 引入api接口
import { getAllInfo } from '@/utils/auth'
import { formatDate } from '@/utils/index'
import { Decrypt } from '@/plugins/crypopjs'
import cloneDeep from 'lodash/cloneDeep'

export default {
  props: {
    dialogVisible: {
      type: null
    },
    jobDetail: {
      type: null
    },
    quoteId: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      userName: Decrypt(decodeURIComponent(getAllInfo('userName'))),
      formInfo: {
        jobId: '',
        jobName: '',
        desc: '',
        creator: getAllInfo('userName'),
        createDate: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        startTime: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        endTime: '',
        rootPathId: undefined,
        rootPathName: '',
        subPathId: undefined,
        subPathName: '',
        controlInfoVO: {
          controlType: 0,
          cron: [],
          interval: undefined,
          timeUnit: 2,
        },
        graphInfoVO: {
          edges: [],
          vertexLst: [],
        },
        checkPointConfig: {
          checkpointMode: 1,
          interval: 5,
          timeout: 100,
        },
        parallelism: undefined,
      },
      rules: {
        jobName: [
          { required: true, message: '请输入作业名称', trigger: 'blur' },
        ],
        rootPathName: [
          { required: true, message: '请输入作业类型', trigger: 'blur' },
        ],
        subPathName: [
          { required: true, message: '请输入项目标签', trigger: 'blur' },
        ],
        startTime: [
          { required: true, message: '请输入生效日期', trigger: 'blur' },
        ],
        endTime: [
          { required: true, message: '请输入失效日期', trigger: 'blur' },
        ],
        'checkPointConfig.checkpointMode': [
          { required: true, message: '请选择快照模式', trigger: 'change' },
        ],
        'checkPointConfig.interval': [
          { required: true, message: '请输入快照间隔', trigger: 'blur' },
        ],
        'checkPointConfig.timeout': [
          { required: true, message: '请输入超时时间', trigger: 'blur' },
        ],
        parallelism: [
          { required: true, message: '请输入并发数', trigger: 'blur' },
        ],
      },
      timeOptions: [
        { key: 'day', value: '天' },
        { key: 'week', value: '周' },
        { key: 'month', value: '月' },
      ],
      intervalOptions: [
        { key: 2, value: '时' },
        { key: 1, value: '分' },
        { key: 0, value: '秒' },
      ],
      arr24: [...new Array(24).keys()],
      arr31: [...new Array(31).keys()],
      arr60: [...new Array(60).keys()],
      timeObj: {
        type: 'day',
        day: 1,
        hour: 1,
        minute: 0,
      },
      treeData: [],
      treeFirstpathMap: {},
      subpathOptions: [],
      checkpointModeList: [],
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
    },
    jobDetail: {
      handler(val) {
        if (!this.dialogVisible) return

        let obj = cloneDeep(val)
        if (obj.controlInfoVO && obj.controlInfoVO.controlType === 2) {
          if (
            obj.controlInfoVO.cron[3] === '*' &&
            obj.controlInfoVO.cron[4] !== '*' &&
            obj.controlInfoVO.cron[5] === '*'
          ) {
            this.timeObj.type = 'day'
          } else if (
            obj.controlInfoVO.cron[3] !== '*' &&
            obj.controlInfoVO.cron[4] !== '*' &&
            obj.controlInfoVO.cron[5] === '*'
          ) {
            this.timeObj.type = 'week'
          } else if (
            obj.controlInfoVO.cron[3] === '*' &&
            obj.controlInfoVO.cron[4] !== '*' &&
            obj.controlInfoVO.cron[5] !== '*'
          ) {
            this.timeObj.type = 'month'
          }
          this.timeObj.minute = obj.controlInfoVO.cron[1]
          this.timeObj.hour = obj.controlInfoVO.cron[2]
        }
        // 编辑任务时
        if (obj.jobId && obj.jobId !== '') {
          this.formInfo = Object.assign({}, this.formInfo, obj)
          if (!this.formInfo.checkPointConfig) {
            let checkPointConfig = {
              checkpointMode: 1,
              interval: 5,
              timeout: 100,
            }
            Object.assign(this.formInfo, { checkPointConfig: checkPointConfig })
          }
        }
        this.getTreeData()
        console.log('formInfo', this.formInfo)
      },
      deep: true,
    },
    quoteId(val) {
      // 模板引用时
      if (!!val) {
        this.getTemplateData()
      }
    },
  },
  created() {
    this.getCheckpointMode()
  },
  methods: {
    // 快照模式list
    getCheckpointMode() {
      return new Promise((resolve, reject) => {
        getCheckpointMode()
          .then((response) => {
            resolve(response)
            this.checkpointModeList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 模板引用为作业时，获取模板内容，将模板的算子配置数据同步添加到作业中
    getTemplateData() {
      return new Promise((resolve, reject) => {
        gettemplateInfoData({
          jobId: this.quoteId,
        })
          .then((response) => {
            resolve(response)
            this.formInfo.graphInfoVO = response.data.graphInfoVO
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取目录
    getTreeData() {
      return new Promise((resolve, reject) => {
        getjobTreeData({})
          .then((response) => {
            resolve(response)
            this.treeData = response.data
            this.treeData.forEach((node) => {
              this.treeFirstpathMap[node.id] = node
            })
            this.$bus.emit('myjobTree', this.treeData)
            // 获取当前作业所在的二级目录
            this.subpathOptions =
              this.treeFirstpathMap[this.formInfo.rootPathId].childNodes
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    changeRootpath(val) {
      this.treeData.forEach((node) => {
        if (val === node.name) {
          this.formInfo.rootPathId = node.id
          this.subpathOptions = node.childNodes
        }
      })
    },
    changeSubpath(val) {
      if (this.formInfo.rootPathId === undefined) {
        this.formInfo.subPathId === undefined
      } else {
        this.treeFirstpathMap[this.formInfo.rootPathId].childNodes.forEach(
          (item) => {
            if (this.formInfo.subPathName === item.name) {
              this.formInfo.subPathId = item.id
            }
          }
        )
      }
    },
    changeControlType() {
      this.formInfo.controlInfoVO.cron = []
    },
    closeDialog() {
      this.formInfo = this.$options.data.call(this).formInfo
      let checkPointConfig = {
        checkpointMode: 1,
        interval: 5,
        timeout: 100,
      }
      Object.assign(this.formInfo, { checkPointConfig: checkPointConfig })
      this.isShow = false
      this.$emit('hideDialog')
    },
    confirm() {
      console.log('confirm', this.formInfo)
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          if (this.formInfo.controlInfoVO.controlType === 2) {
            let cron = []
            switch (
              this.timeObj.type // [秒，分，时，周，天，月]
            ) {
              case 'day':
                cron.push(
                  '*',
                  this.timeObj.minute,
                  this.timeObj.hour,
                  '*',
                  1,
                  '*'
                )
                break
              case 'week':
                cron.push(
                  '*',
                  this.timeObj.minute,
                  this.timeObj.hour,
                  1,
                  this.timeObj.day,
                  '*'
                )
                break
              case 'month':
                cron.push(
                  '*',
                  this.timeObj.minute,
                  this.timeObj.hour,
                  '*',
                  this.timeObj.day,
                  1
                )
                break
              default:
                break
            }
            this.formInfo.controlInfoVO.cron = cron
          }
          // 处理一级和二级目录数据
          let pathFlag =
            (this.treeFirstpathMap &&
              Object.values(this.treeFirstpathMap)
                .map((item) => {
                  return item.name
                })
                .includes(this.formInfo.rootPathName)) ||
            false
          if (!pathFlag) this.formInfo.rootPathId = ''
          let subFlag =
            (this.subpathOptions &&
              this.subpathOptions
                .map((item) => {
                  return item.name
                })
                .includes(this.formInfo.subPathName)) ||
            false
          if (!subFlag) this.formInfo.subPathId = ''

          // 模板引用
          if (this.quoteId !== '') {
            let params = Object.assign({}, this.formInfo, {
              temId: this.quoteId,
            })
            return new Promise((resolve, reject) => {
              saveJobFromTemplateData(params)
                .then((response) => {
                  resolve(response)
                  this.$message.success('保存成功')
                  this.$emit('getCreateInfo', response.data, 0)
                  this.isShow = false
                })
                .catch((error) => {
                  reject('引用模板生成任务接口报错' + error)
                })
            })
          }
          // 作业任务新建、编辑保存
          else {
            let savejobParams = Object.assign({}, this.formInfo, {
              userName: this.getUserName(),
            })
            return new Promise((resolve, reject) => {
              savejobData(savejobParams)
                .then((response) => {
                  resolve(response)
                  this.$message.success('保存成功')
                  let newForm = Object.assign(this.formInfo, {
                    jobId: response.data.jobId,
                    jobVersion: response.data.jobVersion,
                  })
                  console.log('newForm:', newForm)
                  this.$emit('getCreateInfo', newForm, 0)
                  this.isShow = false
                })
                .catch((error) => {
                  reject('任务保存接口报错' + error)
                })
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },
  },
}
</script>

<style lang="scss" scoped>
.content {
  height: 570px;
  padding-right: 5px;
  overflow-y: auto;
  p {
    margin: 0 0 10px 10px;
    padding: 0 10px;
    height: 28px;
    line-height: 28px;
    background-color: #e0f1f5;
    color: #141736;
    font-weight: bold;
    border-radius: 5px;
  }
  .radioName {
    width: 80%;
    height: 32px;
    line-height: 32px;
    margin: 0 0 8px 28px;
    &:last-child {
      margin-bottom: 15px;
    }
  }
  :deep(.el-form-item){
    .el-form-item__label {
      color: #333333;
    }
  }
}
</style>
