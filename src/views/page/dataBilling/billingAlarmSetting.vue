<template>
  <div
    class="alarm-setting-card"
    :style="{ height: scrollerHeight }"
    :isPrivate="isPrivate"
    :resourceId="resourceId"
  >
    <div class="content">
      <el-form ref="settingForm" :rules="formRules">
        <div class="settingWrap clearfix" v-if="!isPrivate">
          <div class="settingTitle">
            <el-row
              ><div style="display: inline-block">●</div>
              <div style="margin-left: 8px; display: inline-block">
                对账汇总启用环节
              </div></el-row
            >
          </div>
          <el-col class="settingColFirst" :span="20">
            <el-checkbox-group v-model="form.settingTacheList">
              <el-checkbox label="dataAccess">数据接入</el-checkbox>
              <el-checkbox label="standardization">数据处理</el-checkbox>
              <el-checkbox label="dataStorage">数据入库</el-checkbox>
              <el-checkbox label="dataDistribution">数据分发</el-checkbox>
              <el-checkbox label="dataIssued">数据下发</el-checkbox>
            </el-checkbox-group>
          </el-col>
        </div>
        <div class="settingWrap clearfix">
          <div class="settingTitle">
            <el-row
              ><div style="display: inline-block">●</div>
              <div style="margin-left: 8px; display: inline-block">
                链路对账告警
              </div></el-row
            >
          </div>
          <el-col class="settingCol" :span="20">
            <el-checkbox v-model="form.acceptCheck"></el-checkbox>
            接入环节&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;当天输出比昨天输出，波动>=
            <el-input
              name="acceptErrorRate"
              v-model="form.acceptErrorRate"
              style="width: 10%"
              :disabled="!form.acceptCheck"
              onkeyup="value=value.replace(/[^\d]/g, '')"
            ></el-input>
            %，或>=
            <el-input
              name="acceptError"
              v-model="form.acceptError"
              style="width: 10%"
              :disabled="!form.acceptCheck"
              onkeyup="value=value.replace(/[^\d]/g, '')"
            ></el-input>
            万条
          </el-col>
          <el-col class="settingCol" :span="20">
            <el-checkbox v-model="form.standardCheck"></el-checkbox>
            数据处理环节&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;当前输出比上一个环节输出，或当前输入比输出，波动>=
            <el-input
              name="standardErrorRate"
              v-model="form.standardErrorRate"
              style="width: 10%"
              :disabled="!form.standardCheck"
              onkeyup="value=value.replace(/[^\d]/g, '')"
            ></el-input>
            %，或>=
            <el-input
              name="standardError"
              v-model="form.standardError"
              style="width: 10%"
              :disabled="!form.standardCheck"
              onkeyup="value=value.replace(/[^\d]/g, '')"
            ></el-input>
            万条
          </el-col>
          <el-col class="settingColLast" :span="20">
            <el-checkbox v-model="form.storageCheck"></el-checkbox>
            入库环节&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;当前输出比上一个环节输出，波动>=
            <el-input
              name="storageErrorRate"
              v-model="form.storageErrorRate"
              style="width: 10%"
              :disabled="!form.storageCheck"
              onkeyup="value=value.replace(/[^\d]/g, '')"
            ></el-input>
            %，或>=
            <el-input
              name="storageError"
              v-model="form.storageError"
              style="width: 10%"
              :disabled="!form.storageCheck"
              onkeyup="value=value.replace(/[^\d]/g, '')"
            ></el-input>
            万条
          </el-col>
        </div>
        <div class="settingWrap clearfix" v-if="!isPrivate">
          <div class="settingTitle">
            <el-row
              ><div style="display: inline-block">●</div>
              <div style="margin-left: 8px; display: inline-block">
                汇总对账
              </div></el-row
            >
          </div>
          <el-row>
            <el-col class="settingColTab" :span="20" style="padding: 0">
              <label
                >存储周期
                <el-popover placement="right" width="200" trigger="hover">
                  <div class="popover-text">按小时、日期汇总账单</div>
                  <el-icon><el-icon-question /></el-icon>
                </el-popover>
              </label>
            </el-col>
          </el-row>
          <el-row>
            <el-col class="settingColTab mb5" :span="20">
              <el-form-item
                label="对账单存储周期"
                label-width="110px"
                prop="alarmExpireDay"
              >
                <el-input
                  name="alarmExpireDay"
                  v-model="form.alarmExpireDay"
                  style="width: 10%"
                  onkeyup="value=value.replace(/[^\d]/g, '')"
                  :validate-event="false"
                ></el-input>
                天
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <div class="settingWrap clearfix" v-if="!isPrivate">
          <div class="settingTitle">
            <el-row
              ><div style="display: inline-block">●</div>
              <div style="margin-left: 8px; display: inline-block">
                详细对账
              </div></el-row
            >
          </div>
          <el-row>
            <el-col class="settingColTab" :span="20" style="padding: 0">
              <label>销账状态设置</label>
            </el-col>
          </el-row>
          <el-row>
            <el-col class="settingColTab" :span="20">
              <el-form-item
                label="成功状态账单"
                label-width="110px"
                prop="autoOffDay"
              >
                <el-input
                  name="autoOffDay"
                  v-model="form.autoOffDay"
                  style="width: 10%"
                  onkeyup="value=value.replace(/[^\d]/g, '')"
                  :validate-event="false"
                ></el-input>
                天后，自动进入销账状态
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col class="settingColTab" :span="20" style="padding: 0">
              <label
                >存储周期
                <el-popover placement="right" width="250" trigger="hover">
                  <div class="popover-text">
                    数据文件、数据包、数据库类型账单
                  </div>
                  <el-icon><el-icon-question /></el-icon>
                </el-popover>
              </label>
            </el-col>
          </el-row>
          <el-row>
            <el-col class="settingColTab mb5" :span="20">
              <el-form-item
                label="销账状态账单存储周期"
                label-width="150px"
                prop="billExpireDay"
              >
                <el-input
                  name="billExpireDay"
                  v-model="form.billExpireDay"
                  style="width: 10%"
                  onkeyup="value=value.replace(/[^\d]/g, '')"
                  :validate-event="false"
                ></el-input>
                天
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col class="settingColTabLst" :span="20">
              <el-form-item
                label="对账失败账单存储周期"
                label-width="150px"
                prop="errorExpireDay"
              >
                <el-input
                  name="errorExpireDay"
                  v-model="form.errorExpireDay"
                  style="width: 10%"
                  onkeyup="value=value.replace(/[^\d]/g, '')"
                  :validate-event="false"
                ></el-input>
                天
              </el-form-item>
            </el-col>
          </el-row>
        </div>
        <!--        <div class="settingWrap clearfix">-->
        <!--          <div class="settingTitle">告警方式设置</div>-->
        <!--          <el-col class="settingCol" :span="20">-->
        <!--            <el-checkbox label="" v-model="form.webAlarm"></el-checkbox>-->
        <!--            平台告警信息提醒-->
        <!--          </el-col>-->
        <!--          <el-col class="settingCol" :span="20">-->
        <!--            <el-checkbox label="" v-model="form.msgAlarm"></el-checkbox>-->
        <!--            短信推送提醒-->
        <!--            <el-button @click="receiveNumberSetting" class="handlerButton ml30">接收号码设置</el-button>-->
        <!--          </el-col>-->
        <!--        </div>-->
        <div class="btnWrap dialog-footer">
          <el-button
            class="footer-btn-submit"
            type="primary"
            @click="saveSetting"
            >保存</el-button
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import {
  saveOrUpdateBillingAlarmSetting,
  getReconciliationAlarmSetting,
} from '@/api/billingAlarm'
import { ElMessage as Message } from 'element-plus'
export default {
  components: {
    ElIconQuestion,
  },
  name: 'billAlarmSetting',
  props: {
    isPrivate: Boolean,
    resourceId: String,
  },
  data() {
    let validateAlarmExpireDay = (rule, value, callback) => {
        if (
          parseInt(this.form.alarmExpireDay, 10) < 30 ||
          parseInt(this.form.alarmExpireDay, 10) > 90
        ) {
          callback(new Error('输入范围是30~90'))
        } else {
          callback()
        }
      },
      validateBillExpireDay = (rule, value, callback) => {
        if (
          parseInt(this.form.billExpireDay, 10) < 1 ||
          parseInt(this.form.billExpireDay, 10) >
            parseInt(this.billExpireMaxDay, 10)
        ) {
          callback(new Error('输入范围是1~' + this.billExpireMaxDay))
        } else {
          callback()
        }
      },
      validateErrorExpireDay = (rule, value, callback) => {
        if (
          parseInt(this.form.errorExpireDay, 10) < 1 ||
          parseInt(this.form.errorExpireDay, 10) >
            parseInt(this.billExpireMaxDay, 10)
        ) {
          callback(new Error('输入范围是1~' + this.billExpireMaxDay))
        } else {
          callback()
        }
      },
      validateAutoOffDay = (rule, value, callback) => {
        if (!this.form.autoOffDay || parseInt(this.form.autoOffDay, 10) < 1) {
          callback(new Error('至少1天后销账'))
        } else {
          callback()
        }
      }
    return {
      form: {
        acceptError: '',
        acceptErrorRate: '',
        standardError: '',
        standardErrorRate: '',
        storageError: '',
        storageErrorRate: '',
        siblingError: '',
        siblingErrorRate: '',
        billExpireDay: '',
        errorExpireDay: '',
        alarmExpireDay: '',
        autoOffDay: '',
        cleanReconAnalysisValue: '',
        acceptCheck: false,
        standardCheck: false,
        storageCheck: false,
        webAlarm: false,
        msgAlarm: false,
        settingTacheList: [],
      },
      inceptTimingReconValue: 0,
      storageTimingReconValue: 0,
      parentId: '',
      loading: false,
      dialogFormVisible: false,
      title: '接收号码设置',
      billExpireMaxDay: '',
      formRules: {
        alarmExpireDay: [
          {
            validator: validateAlarmExpireDay,
            required: false,
            trigger: 'blur',
          },
        ],
        billExpireDay: [
          {
            validator: validateBillExpireDay,
            required: false,
            trigger: 'blur',
          },
        ],
        errorExpireDay: [
          {
            validator: validateErrorExpireDay,
            required: false,
            trigger: 'blur',
          },
        ],
        autoOffDay: [
          { validator: validateAutoOffDay, required: false, trigger: 'blur' },
        ],
      },
    }
  },
  created() {
    this.getSetting()
  },
  methods: {
    // 默认空字符串
    defaultIfEmpty(str) {
      return str ? str : ''
    },
    // 接收号码设置弹框
    receiveNumberSetting() {
      this.dialogFormVisible = true
    },
    // 获取配置
    getSetting() {
      this.parentId = this.$route.query.parentId
      if (this.resourceId) {
        this.parentId = this.resourceId
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getReconciliationAlarmSetting(this.parentId)
          .then((response) => {
            this.loading = false
            if (null != response.data) {
              if (null != response.data) {
                let result = response.data
                this.form = {
                  acceptCheck:
                    result.samePeriodType &&
                    result.samePeriodType.indexOf('1') != -1
                      ? true
                      : false,
                  standardCheck:
                    result.chainRatioType &&
                    result.chainRatioType.indexOf('2') != -1
                      ? true
                      : false,
                  storageCheck:
                    result.chainRatioType &&
                    result.chainRatioType.indexOf('3') != -1
                      ? true
                      : false,
                  webAlarm:
                    result.alarmType && result.alarmType.indexOf('1') != -1
                      ? true
                      : false,
                  msgAlarm:
                    result.alarmType && result.alarmType.indexOf('2') != -1
                      ? true
                      : false,
                  acceptError: result.acceptError,
                  acceptErrorRate: result.acceptErrorRate,
                  standardError: result.standardError,
                  standardErrorRate: result.standardErrorRate,
                  storageError: result.storageError,
                  storageErrorRate: result.storageErrorRate,
                  billExpireDay: result.billExpireDay,
                  alarmExpireDay: result.alarmExpireDay,
                  errorExpireDay: result.errorExpireDay,
                  autoOffDay: result.autoOffDay,
                  cleanReconAnalysisValue: result.cleanReconAnalysisValue,
                  settingTacheList: result.settingTache
                    ? result.settingTache.split(',')
                    : [],
                }
                this.billExpireMaxDay = result.billExpireMaxDay
                if (result.inceptTimingReconValue) {
                  this.inceptTimingReconValue = parseInt(
                    result.inceptTimingReconValue
                  )
                }
                if (result.storageTimingReconValue) {
                  this.storageTimingReconValue = parseInt(
                    result.storageTimingReconValue
                  )
                }
              }
            }
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 保存配置
    saveSetting() {
      let billExpireDayValidate = false,
        alarmExpireDayValidate = false,
        autoOffDayValidate = false,
        len = 8
      if (this.resourceId) {
        billExpireDayValidate = true
        alarmExpireDayValidate = true
        autoOffDayValidate = true
        len = 3
      } else {
        this.$refs['settingForm'].validateField('billExpireDay', (valid) => {
          if (!valid) {
            billExpireDayValidate = true
          }
        })
        this.$refs['settingForm'].validateField('alarmExpireDay', (valid) => {
          if (!valid) {
            alarmExpireDayValidate = true
          }
        })
        this.$refs['settingForm'].validateField('autoOffDay', (valid) => {
          if (!valid) {
            autoOffDayValidate = true
          }
        })
      }
      if (
        billExpireDayValidate &&
        alarmExpireDayValidate &&
        autoOffDayValidate
      ) {
        let settingJsonStr = '',
          settingList = []
        for (let i = 0; i < len; i++) {
          let setting = {}
          setting.parentId = this.parentId
          setting.treeType = '3'
          setting.logicalJudgment = '大于等于'
          if (i == 0) {
            setting.name = '对账汇总启用环节'
            setting.thresholdValue = this.form.settingTacheList.join(',')
            setting.isActive = '1'
          }
          if (i == 1) {
            setting.name = '同比接入设置'
            setting.thresholdValue = JSON.stringify({
              acceptError: this.defaultIfEmpty(this.form.acceptError),
              acceptErrorRate: this.defaultIfEmpty(this.form.acceptErrorRate),
            })
            setting.isActive = this.form.acceptCheck ? '1' : '0'
          } else if (i == 2) {
            setting.name = '环比数据处理设置'
            setting.thresholdValue = JSON.stringify({
              standardError: this.defaultIfEmpty(this.form.standardError),
              standardErrorRate: this.defaultIfEmpty(
                this.form.standardErrorRate
              ),
            })
            setting.isActive = this.form.standardCheck ? '1' : '0'
          } else if (i == 3) {
            setting.name = '环比入库设置'
            setting.thresholdValue = JSON.stringify({
              storageError: this.defaultIfEmpty(this.form.storageError),
              storageErrorRate: this.defaultIfEmpty(this.form.storageErrorRate),
            })
            setting.isActive = this.form.storageCheck ? '1' : '0'
          } else if (i == 4) {
            setting.name = '告警数据保留周期设置'
            setting.thresholdValue = this.defaultIfEmpty(
              this.form.alarmExpireDay
            )
            setting.isActive = '1'
          } else if (i == 5) {
            setting.name = '自动进入销账时间'
            setting.thresholdValue = this.defaultIfEmpty(this.form.autoOffDay)
            setting.isActive = '1'
          } else if (i == 6) {
            setting.name = '账单保留周期设置'
            setting.thresholdValue = this.defaultIfEmpty(
              this.form.billExpireDay
            )
            setting.isActive = '1'
          } else if (i == 7) {
            setting.name = '对账失败账单保留周期设置'
            setting.thresholdValue = this.defaultIfEmpty(
              this.form.errorExpireDay
            )
            setting.isActive = '1'
          } else if (i == 8) {
            setting.name = '数据接入定时对账周期'
            setting.thresholdValue = this.inceptTimingReconValue
            setting.logicalJudgment = '等于'
            setting.isActive = '1'
          } else if (i == 9) {
            setting.name = '数据入库定时对账周期'
            setting.thresholdValue = this.storageTimingReconValue
            setting.logicalJudgment = '等于'
            setting.isActive = '1'
          } else if (i == 10) {
            setting.name = '对账分析保留周期设置'
            setting.thresholdValue = this.form.cleanReconAnalysisValue
            setting.isActive = '1'
          }
          settingList.push(setting)
        }
        settingJsonStr = JSON.stringify(settingList)
        this.loading = true
        return new Promise((resolve, reject) => {
          saveOrUpdateBillingAlarmSetting(settingJsonStr)
            .then((response) => {
              this.loading = false
              this.sendMessage('配置设置成功', 'success')
              this.getSetting()
              if (this.resourceId) {
                this.$emit('closeSettingDialog')
              }
              resolve(response)
            })
            .catch((error) => {
              this.loading = false
              this.sendMessage('保存失败', 'error')
              reject(error)
            })
        })
      }
    },
    // 提示信息
    sendMessage(messageText, type) {
      if (type === 'error') {
        return Message({
          message: messageText,
          type: 'error',
          duration: 2 * 1000,
        })
      } else {
        return Message({
          message: messageText,
          type: 'success',
          duration: 2 * 1000,
        })
      }
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 30
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/sass-variables.scss';

.alarm-setting-card {
}

.content {
  height: 100%;
  margin: 0px auto;
  font-size: 12px;
  color: #606266;
}

.settingWrap {
  margin: 25px 10px 15px 10px;
  border-bottom: 1px solid #dcdfe6;
  .settingTitle {
    line-height: 0;
    margin-bottom: 6px;
    font-size: 12px;
  }
  .settingCol {
    margin: 10px 0px;
    padding-left: 15px;
  }
  .settingColFirst {
    margin: 15px 0px 20px 0px;
    padding-left: 15px;
  }
  .settingColLast {
    margin: 10px 0px 20px 0px;
    padding-left: 15px;
  }
  .settingColTab {
    margin: 15px 0px 0px 70px;
    padding-left: 15px;
  }
  .settingColTab.mb5 {
    margin-bottom: 5px;
  }
  .settingColTabLst {
    margin: 0px 0px 0px 70px;
    padding-left: 15px;
  }
  .ml30 {
    margin-left: 30px;
  }
  .el-form-item {
    margin-bottom: 12px;
  }
}

.btnWrap {
  text-align: right;
  margin: 30px 10px 0px;
}

.handlerButton {
  height: 30px;
  padding: 5px 5px;
  width: 100px;
  @include transitionBorder;
  border-radius: 2px;
  &:hover {
    @include transitionBg;
  }
}
</style>

<style lang="scss">
.alarm-setting-card .el-input__inner {
  height: 33px;
}
.alarmPhoneNumberManageDialog .el-dialog {
  height: 450px;
}
</style>
