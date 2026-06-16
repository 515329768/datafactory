<template>
  <df-base-dialog
    :title="dialogConfig.title"
    :width="dialogConfig.width"
    :visible="visible"
    @close="handleClose"
    @submit="handleSubmit"
  >
    <div class="push-setting-wrap">
      <el-form
        ref="form"
        size="small"
        label-position="right"
        label-suffix="："
        label-width="120px"
        :model="form"
        :rules="rules"
      >
        <df-sub-title class="sub-title" title="数据对账结果推送"></df-sub-title>
        <el-row>
          <el-col :span="24">
            <el-form-item label="推送" prop="pushable">
              <el-radio-group v-model="form.pushable">
                <el-radio :label="typeConfig.ENABLE">启用</el-radio>
                <el-radio :label="typeConfig.DISABLE">禁用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="推送条件" prop="billDelay">
              对账结果为"对账成功"或者"对账失败"，并且对账时间大于
              <el-input
                v-model="form.billDelay"
                type="number"
                :min="1"
                class="bill-delay w-100"
                placeholder="小时"
              ></el-input
              >小时的接入方对账单
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="推送位置类型" prop="pushDsType">
              <el-select
                class="full-width"
                v-model="form.pushDsType"
                placeholder="请选择"
              >
                <el-option label="kafka" value="kafka"></el-option>
                <el-option label="ftp" value="ftp"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-col :span="24">
          <el-form-item
            class="data-resource-item"
            label="推送去向"
            prop="pushType"
          >
            <el-radio-group
              v-model="form.pushType"
              @change="pushTypeChange"
              class="custom-radio-group"
            >
              <el-row>
                <el-col :span="24">
                  <el-radio :label="typeConfig.OTHER">
                    <div
                      style="
                        margin-bottom: 12px;
                        height: 32px;
                        line-height: 32px;
                        margin-right: 10px;
                      "
                    >
                      指定推送位置
                    </div>

                    <el-form-item
                      prop="pushLacName"
                      v-show="form.pushType === typeConfig.OTHER"
                    >
                      <el-select
                        filterable
                        remote
                        class="full-width"
                        placeholder="请选择"
                        v-model="form.pushLacName"
                      >
                        <el-option
                          :label="item"
                          :value="item"
                          :key="item"
                          v-for="item in tagArr"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-radio>
                </el-col>

                <el-col :span="24">
                  <el-radio :label="typeConfig.JZ">
                    <div
                      style="
                        margin-bottom: 12px;
                        height: 32px;
                        line-height: 32px;
                        margin-right: 10px;
                      "
                    >
                      技侦数据上报场景
                      <el-tooltip
                        class="tooltip-max-width"
                        width="300"
                        content="技侦数据上报场景，对账单编号格式规范为“区划编码_数据资源标识_5位流水号”，如果启用数据对账结果推送，则推送去向为该区划编码对应的topic名称。"
                        placement="top"
                      >
                        <el-icon class="data-org-type-icon"
                          ><el-icon-question
                        /></el-icon>
                      </el-tooltip>
                    </div>

                    <el-form-item
                      label="推送数据库"
                      prop="resId"
                      v-show="form.pushType === typeConfig.JZ"
                    >
                      <el-select
                        filterable
                        remote
                        class="full-width"
                        placeholder="请选择"
                        v-model="form.resId"
                        :remote-method="resIdRemoteMethod"
                        :loading="resIdLoading"
                        @change="changeRes"
                      >
                        <el-option
                          :label="item.resName"
                          :value="item.resId"
                          :key="index"
                          v-for="(item, index) in resOptions"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </el-radio>
                </el-col>
              </el-row>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-form>
    </div>
  </df-base-dialog>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import { DfSubTitle } from '@/components/df-sub-title'
import {
  saveOrUpdatePolicy,
  saveOrUpdatePolicyList,
  getRes,
  getPolicyById,
  getSenderTagArea,
} from '@/api/dataJob/dataReconciliation'
import { TYPE_CONFIG } from '../config'
import { DfBaseDialog } from '@/components/df-base-dialog'
import commonMessage from '@/mixins/common-message'

const DefaultFormValue = {
  pushable: TYPE_CONFIG.DISABLE, // 状态
  billDelay: 6, // 数据资源名称
  pushDsType: TYPE_CONFIG.KAFKA, // 推送位置类型(kafka/ftp)
  resId: '', // 推送数据库ID
  pushLacName: '', // 推送数据库Name
  pushType: TYPE_CONFIG.JZ, // 推送去向
}

export default {
  components: {
    DfSubTitle,
    DfBaseDialog,
    ElIconQuestion,
  },
  name: 'PushSetting',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    dialogConfig: {
      type: Object,
      default: () => ({}),
    },
    selectionData: {
      type: Array,
      default: () => [],
    },
  },
  mixins: [commonMessage],
  computed: {
    typeConfig() {
      return TYPE_CONFIG
    },
    isMultiple() {
      return this.selectionData && this.selectionData.length > 1
    },
  },
  watch: {
    visible(val) {
      if (val) this.initData()
    },
  },
  data() {
    const validatepushLacName = (rule, value, callback) => {
      if (this.form.pushType === TYPE_CONFIG.OTHER && !value) {
        callback(new Error('请选择'))
      }
      callback()
    }
    return {
      dialogVisible: false,
      form: {
        pushable: 'disable', // 状态
        billDelay: 6, // 数据资源名称
        pushDsType: 'kafka', // 推送位置类型(kafka/ftp)
        resId: '', //推送数据库ID
        pushLacName: '', //推送数据库Name
        pushType: TYPE_CONFIG.JZ, // 推送去向
        pushLacName: '',
      },
      catchParams: {}, // 接口返回的数据
      taskTrigger: {
        //
        cronDay: '',
        cronHour: '', // 定时的小时的值
        cronMinute: '', // 定时的分钟的值
        cronMonth: '',
        cronSecond: '',
        cronWeek: '',
        intervalInput: '', // 周期的值：多久执行一次
        intervalType: '', // 周期的单位：hour(小时)/minute(分钟)/second(秒)
        scheduleType: '', // 定时配置
        unit: 'day',
      },
      resIdLoading: false,
      resOptions: [], // 推送数据库options
      rules: {
        pushable: [
          { required: true, message: '请选择推送状态', trigger: 'change' },
        ],
        billDelay: [
          { required: true, message: '请输入推送条件', trigger: 'blur' },
        ],
        pushDsType: [
          { required: true, message: '请选择推送位置类型', trigger: 'change' },
        ],
        resId: [
          { required: true, message: '请选择推送数据库', trigger: 'change' },
        ],
        pushType: [
          { required: true, message: '请选择推送去向', trigger: 'change' },
        ],
        pushLacName: [{ validator: validatepushLacName, trigger: 'change' }],
      },
      tagArr: [],
    }
  },
  methods: {
    pushTypeChange() {
      this.form.pushLacName = ''
    },
    getSenderTagAreaFn() {
      getSenderTagArea({ searchVal: '' }).then((res) => {
        this.tagArr = res.data || []
      })
    },
    initData() {
      this.getSenderTagAreaFn()

      this.initFormData()
      this._getRes()
      const { selectionData } = this
      if (selectionData && selectionData.length === 1) {
        this._getPolicyById(selectionData[0].policyId)
      }
    },
    initFormData(obj) {
      const data = obj || DefaultFormValue
      Object.keys(this.form).forEach((key) => {
        this.form[key] = data[key]
      })
    },
    /**
     * 推送位置类型
     */
    changeRes(val) {
      const data = this.resOptions.find((item) => val === item.resId)
      this.form.pushLacName = data.pushLacName
    },
    /**
     * 当数据来源为JZ，清空dataOrgVal的值
     */
    changeDataOrgType(val) {
      if (val === this.typeConfig.JZ) this.form.dataOrgVal = ''
    },
    /**
     * 当数据来源为JZ，清空dataOrgVal的值
     */
    changeData(val) {
      console.log(val)
    },
    resIdRemoteMethod(query) {
      this._getRes(query)
    },
    /**
     * 获取参数，校验参数
     */
    getParams() {
      if (this.checkedParams(this.form)) return false
      const params = {
        ...this.catchParams,
        ...this.form,
      }
      return params
    },
    getMultipleParams() {
      if (this.checkedParams(this.form)) return false
      const list = []
      this.selectionData.forEach((item) => {
        list.push({
          ...item,
          ...this.form,
        })
      })
      return list
    },
    /**
     * 校验参数
     */
    checkedParams(params) {
      return false
    },
    /**
     * 获取配置数据
     */
    _getPolicyById(policyId) {
      const params = {
        policyId,
      }
      getPolicyById(params)
        .then((res) => {
          if (res.data) {
            this.catchParams = res.data
            this.initFormData(res.data)
          }
        })
        .catch((err) => {
          console.log(err, 'getPolicyById')
        })
    },
    /**
     * @de 获取推送数据库
     */
    _getRes(searchVal = '') {
      const params = {
        searchVal,
      }
      getRes(params)
        .then((res) => {
          if (res && res.data) {
            this.resOptions = res.data
          } else {
            this.resOptions = []
          }
        })
        .catch((err) => {
          const message = err && err.message ? err.message : '获取失败！'
          this._showEorrMessage(message)
        })
    },
    /**
     * 保存
     */
    _saveOrUpdatePolicy(params) {
      saveOrUpdatePolicy(params)
        .then((res) => {
          this.handleClose()
          this._showMessage('配置成功！')
        })
        .catch((err) => {
          this._showEorrMessage('配置失败！')
          console.log(err, 'saveOrUpdatePolicy')
        })
    },
    resetForm(formName) {
      this.$refs[formName].resetFields()
    },
    handleClose() {
      this.$emit('close')
    },
    handleSubmit() {
      const params = this.getParams()
      this.$refs.form.validate((valid) => {
        if (valid) {
          if (this.isMultiple) {
            const params = this.getMultipleParams()
            this._saveOrUpdatePolicyList(params)
          } else {
            const params = this.getParams()
            this._saveOrUpdatePolicy(params)
          }
        }
      })
      //this.$emit('submit');
    },
  },
}
</script>

<style lang="scss" scoped>
.push-setting-wrap {
  .sub-title {
    margin: 0 0 10px 5px;
  }
  .bill-delay {
    width: 70px;
  }
  .trigger-span,
  .ml-7 {
    margin-left: 7px;
  }
  .w-70 {
    width: 70px;
  }
  .w-100 {
    width: 100px;
  }
  :deep(.data-resource-item .el-input){
    width: 90%;
  }
  .ml-5 {
    margin-left: 5px;
  }

  .custom-radio-group {
    display: block;
    width: 100%;
    :deep(.el-radio){
      display: flex;
      align-items: center;
      flex-direction: row;
      justify-content: flex-start;
    }
    :deep(.el-radio__label){
      display: flex;
      align-items: center;
      flex-direction: row;
      justify-content: flex-start;
    }

    :deep(.el-radio__input){
      margin-bottom: 12px;
    }
  }
}
</style>
