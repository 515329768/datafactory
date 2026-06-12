<template>
  <div class="tab-content" v-loading="loading">
    <el-form ref="settingForm" :rules="formRules">
      <div>
        <div class="form-title">启用环节</div>
        <el-checkbox-group
          v-model="form.settingTache"
          class="have-checkbox lineheight32"
        >
          <el-checkbox label="dataAccess">数据接入</el-checkbox>
          <el-checkbox label="standardization">数据处理</el-checkbox>
          <el-checkbox label="dataStorage">数据入库</el-checkbox>
          <!-- <el-checkbox label="dataDistribution">数据分发</el-checkbox>
            <el-checkbox label="dataIssued">数据下发</el-checkbox> -->
        </el-checkbox-group>
      </div>
      <div>
        <div class="form-title">告警阈值</div>
        <div class="have-checkbox lineheight32">
          <el-checkbox v-model="form.acceptCheck"></el-checkbox
          >&nbsp;接入环节：当天比昨天输出，波动 > =
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            v-model="form.acceptErrorRate"
            :disabled="!form.acceptCheck"
            style="width: 60px"
            size="mini"
          ></el-input
          >&nbsp;%， 或 > =
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            v-model="form.acceptError"
            :disabled="!form.acceptCheck"
            style="width: 60px"
            size="mini"
          ></el-input
          >&nbsp;万条
        </div>
        <div class="no-checkbox lineheight32">
          警告级别
          <el-select
            v-model="form.acceptErrorAlarmLevel"
            style="width: 100px; margin: 0 10px"
            :disabled="!form.acceptCheck"
            size="mini"
          >
            <el-option
              v-for="item in alarmLevelList"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
        <div class="have-checkbox lineheight32">
          <el-checkbox v-model="form.standardCheck"></el-checkbox
          >&nbsp;处理环节：当前输出比上一环节输出，或当前输出比输出，波动 > =
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            :disabled="!form.standardCheck"
            v-model="form.standardErrorRate"
            style="width: 60px"
            size="mini"
          ></el-input
          >&nbsp;%， 或 > =
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            :disabled="!form.standardCheck"
            v-model="form.standardError"
            style="width: 60px"
            size="mini"
          ></el-input
          >&nbsp;万条
        </div>
        <div class="no-checkbox lineheight32">
          警告级别
          <el-select
            v-model="form.standardErrorAlarmLevel"
            style="width: 100px; margin: 0 10px"
            size="mini"
            :disabled="!form.standardCheck"
          >
            <el-option
              v-for="item in alarmLevelList"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
        <div class="have-checkbox lineheight32">
          <el-checkbox v-model="form.storageCheck"></el-checkbox
          >&nbsp;入库环节：当前输出比上一环节输出，波动 > =
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            :disabled="!form.storageCheck"
            v-model="form.storageErrorRate"
            style="width: 60px"
            size="mini"
          ></el-input
          >&nbsp;%， 或 > =
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            :disabled="!form.storageCheck"
            v-model="form.storageError"
            style="width: 60px"
            size="mini"
          ></el-input
          >&nbsp;万条
        </div>
        <div class="no-checkbox lineheight32">
          警告级别
          <el-select
            v-model="form.storageErrorAlarmLevel"
            style="width: 100px; margin: 0 10px"
            size="mini"
            :disabled="!form.storageCheck"
          >
            <el-option
              v-for="item in alarmLevelList"
              :key="item.value"
              :label="item.value"
              :value="item.value"
            ></el-option>
          </el-select>
        </div>
      </div>
      <div>
        <div class="form-title">基础设置</div>
        <div>
          <div class="form-value">
            对账单存储天数：
            <el-form-item prop="alarmExpireDay" style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.alarmExpireDay"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp;
            </el-form-item>
          </div>
          <div class="form-value">
            对账失败账单储存天数：
            <el-form-item prop="errorExpireDay" style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.errorExpireDay"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp;
            </el-form-item>
          </div>
          <div class="form-value">
            销账状态账单储存天数：
            <el-form-item prop="billExpireDay" style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.billExpireDay"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp;
            </el-form-item>
          </div>
          <div class="form-value">
            对账成功账单：
            <el-form-item prop="autoOffDay" style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.autoOffDay"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp; </el-form-item
            >天，自动进入销账状态
          </div>
          <div class="form-value">
            数据入库 每隔：
            <el-form-item
              prop="storageTimingReconValue"
              style="display: inline-block"
            >
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.storageTimingReconValue"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp; </el-form-item
            >个小时，生成定时账单进行对账
          </div>
          <div class="form-value">
            对账分析单存储周期：
            <el-form-item
              prop="cleanReconAnalysisValue"
              style="display: inline-block"
            >
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.cleanReconAnalysisValue"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp; </el-form-item
            >月
          </div>
        </div>
      </div>
    </el-form>
  </div>
</template>

<script>
import {
  getGeneralSetting,
  saveOrUpdateGeneralSetting,
} from '@/api/resourceManage/generalManage'
export default {
  name: 'dataReconciliation',
  props: {
    parentId: {
      type: null
    },
    parentName: {
      type: null
    },
    treeType: {
      type: null
    },
    isActive: {
      type: null
    }
  },
  watch: {
    form: {
      handler(val, oldVal) {
        const isEqal = this.isObjectValueEqal(val, this.firstData)
        this.isChange = !isEqal
        this.$emit('showModel', !isEqal)
      },
      deep: true,
    },
  },
  created() {
    this.getSetting()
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
      loading: false,
      isChange: false,
      form: {
        acceptError: '',
        acceptErrorAlarmLevel: '',
        acceptErrorRate: '',
        standardError: '',
        standardErrorAlarmLevel: '',
        standardErrorRate: '',
        storageError: '',
        storageErrorAlarmLevel: '',
        storageErrorRate: '',
        alarmExpireDay: '',
        errorExpireDay: '',
        billExpireDay: '',
        autoOffDay: '',
        cleanReconAnalysisValue: '',
        acceptTimingReconValue: '',
        storageTimingReconValue: '',
        settingTache: [],
        acceptCheck: false,
        standardCheck: false,
        storageCheck: false,
      },
      firstData: {
        acceptError: '',
        acceptErrorAlarmLevel: '',
        acceptErrorRate: '',
        standardError: '',
        standardErrorAlarmLevel: '',
        standardErrorRate: '',
        storageError: '',
        storageErrorAlarmLevel: '',
        storageErrorRate: '',
        alarmExpireDay: '',
        errorExpireDay: '',
        billExpireDay: '',
        autoOffDay: '',
        cleanReconAnalysisValue: '',
        acceptTimingReconValue: '',
        storageTimingReconValue: '',
        settingTache: [],
        acceptCheck: false,
        standardCheck: false,
        storageCheck: false,
      },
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
      alarmLevelList: [
        {
          value: '一般',
          key: 1,
        },
        {
          value: '警告',
          key: 2,
        },
        {
          value: '严重',
          key: 3,
        },
      ],
    }
  },
  methods: {
    getSetting() {
      let params = {
        parentId: this.parentId,
      }
      let firstData = {
        acceptError: '',
        acceptErrorAlarmLevel: '',
        acceptErrorRate: '',
        standardError: '',
        standardErrorAlarmLevel: '',
        standardErrorRate: '',
        storageError: '',
        storageErrorAlarmLevel: '',
        storageErrorRate: '',
        alarmExpireDay: '',
        errorExpireDay: '',
        billExpireDay: '',
        autoOffDay: '',
        cleanReconAnalysisValue: '',
        acceptTimingReconValue: '',
        storageTimingReconValue: '',
        settingTache: [],
        acceptCheck: false,
        standardCheck: false,
        storageCheck: false,
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            const { thresholdValue } = response.data

            const {
              acceptError,
              acceptErrorAlarmLevel,
              acceptErrorRate,
              standardError,
              standardErrorAlarmLevel,
              standardErrorRate,
              storageError,
              storageErrorAlarmLevel,
              storageErrorRate,
              alarmExpireDay,
              errorExpireDay,
              billExpireDay,
              autoOffDay,
              cleanReconAnalysisValue,
              acceptTimingReconValue,
              storageTimingReconValue,
              settingTache,
              samePeriodType,
              chainRatioType,
            } = thresholdValue
            firstData = {
              acceptError,
              acceptErrorAlarmLevel,
              acceptErrorRate,
              standardError,
              standardErrorAlarmLevel,
              standardErrorRate,
              storageError,
              storageErrorAlarmLevel,
              storageErrorRate,
              alarmExpireDay,
              errorExpireDay,
              billExpireDay,
              autoOffDay,
              cleanReconAnalysisValue,
              acceptTimingReconValue,
              storageTimingReconValue,
              settingTache: settingTache || [],
              acceptCheck:
                samePeriodType && samePeriodType.indexOf('1') != -1
                  ? true
                  : false,
              standardCheck:
                chainRatioType && chainRatioType.indexOf('2') != -1
                  ? true
                  : false,
              storageCheck:
                chainRatioType && chainRatioType.indexOf('3') != -1
                  ? true
                  : false,
            }
            this.firstData = firstData
            this.form.acceptError = acceptError
            this.form.acceptErrorAlarmLevel = acceptErrorAlarmLevel
            this.form.acceptErrorRate = acceptErrorRate
            this.form.standardError = standardError
            this.form.standardErrorAlarmLevel = standardErrorAlarmLevel
            this.form.standardErrorRate = standardErrorRate
            this.form.storageError = storageError
            this.form.storageErrorAlarmLevel = storageErrorAlarmLevel
            this.form.storageErrorRate = storageErrorRate
            this.form.alarmExpireDay = alarmExpireDay
            this.form.errorExpireDay = errorExpireDay
            this.form.billExpireDay = billExpireDay
            this.form.autoOffDay = autoOffDay
            this.form.cleanReconAnalysisValue = cleanReconAnalysisValue
            this.form.acceptTimingReconValue = acceptTimingReconValue
            this.form.storageTimingReconValue = storageTimingReconValue
            this.form.settingTache = settingTache || []
            this.form.acceptCheck =
              samePeriodType && samePeriodType.indexOf('1') != -1 ? true : false
            this.form.standardCheck =
              chainRatioType && chainRatioType.indexOf('2') != -1 ? true : false
            this.form.storageCheck =
              chainRatioType && chainRatioType.indexOf('3') != -1 ? true : false
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    initSetting() {
      this.form = { ...this.firstData }
    },

    // 保存配置
    saveSetting() {
      let billExpireDayValidate = false,
        alarmExpireDayValidate = false,
        autoOffDayValidate = false,
        len = 11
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
        let params = {
          parentId: this.parentId,
          name: this.parentName + '配置',
          treeType: this.treeType,
          isActive: this.isActive,
          thresholdValue: this.form,
        }

        this.loading = true
        return new Promise((resolve, reject) => {
          saveOrUpdateGeneralSetting(params)
            .then((response) => {
              this.loading = false
              this.isChange = false
              this.$message({
                type: 'success',
                message: this.parentName + '配置保存成功',
              })
              this.$emit('showModel', false)
              this.firstData = {
                acceptError: this.form.acceptError,
                acceptErrorAlarmLevel: this.form.acceptErrorAlarmLevel,
                acceptErrorRate: this.form.acceptErrorRate,
                standardError: this.form.standardError,
                standardErrorAlarmLevel: this.form.standardErrorAlarmLevel,
                standardErrorRate: this.form.standardErrorRate,
                storageError: this.form.storageError,
                storageErrorAlarmLevel: this.form.storageErrorAlarmLevel,
                storageErrorRate: this.form.storageErrorRate,
                alarmExpireDay: this.form.alarmExpireDay,
                errorExpireDay: this.form.errorExpireDay,
                billExpireDay: this.form.billExpireDay,
                autoOffDay: this.form.autoOffDay,
                cleanReconAnalysisValue: this.cleanReconAnalysisValue,
                acceptTimingReconValue: this.acceptTimingReconValue,
                storageTimingReconValue: this.storageTimingReconValue,
                settingTache: this.form.settingTache,
                acceptCheck: this.form.acceptCheck,
                standardCheck: this.form.standardCheck,
                storageCheck: this.form.storageCheck,
              }
              resolve(response)
            })
            .catch((error) => {
              this.loading = false
              reject(error)
            })
        })
      }
    },
    submitForm() {
      let _this = this
      _this.$refs['settingForm'].validate((valid) => {
        if (valid) {
          _this.saveSetting()
        } else {
          return false
        }
      })
    },
    isObjectValueEqal(formData, firData) {
      let aProps = Object.getOwnPropertyNames(formData)
      let bProps = Object.getOwnPropertyNames(firData)
      if (!aProps) {
        return false
      }
      if (!bProps) {
        return false
      }
      if (aProps.length !== bProps.length) {
        return false
      }

      for (let i = 0; i < aProps.length; i++) {
        let propName = aProps[i]
        let propA = formData[propName]
        let propB = firData[propName]
        // 排除null
        if (typeof (propA == 'object') && propA && propB) {
          propA = propA && (propA.length ? JSON.stringify(propA) : '')
          propB = propA && (propB.length ? JSON.stringify(propB) : '')
        }
        if (propName == '__ob__') {
          //排除__ob__的属性
          continue
        }
        // propA 为string  propB为number  不能使用 !==
        if (propA != propB) {
          return false
        }
      }
      return true
    },
    // 默认空字符串
    defaultIfEmpty(str) {
      return str ? str : ''
    },
  },
}
</script>

<style lang="scss" scoped>
.saveSetting {
  height: 32px;
  line-height: 22px;
  padding: 5px 20px;
  position: absolute;
  right: 20px;
}
.form-title {
  height: 32px;
  line-height: 32px;
  color: #141736;
  font-size: 16px;
  font-weight: bold;
  vertical-align: middle;
  margin-left: 24px;
  margin-top: 15px;
  &::before {
    content: '';
    width: 3px;
    height: 16px;
    background-color: #00c2de;
    display: inline-block;
    vertical-align: middle;
    margin-right: 8px;
  }
}
.form-label {
  font-size: 14px;
  height: 32px;
  line-height: 32px;
  color: #141736;
  font-weight: bold;
  vertical-align: middle;
}
.have-checkbox {
  margin-left: 30px;
}
.no-checkbox {
  margin-left: 50px;
}
.form-value {
  font-size: 14px;
  margin-left: 64px;
  height: 48px;
  line-height: 48px;
}
.lineheight32 {
  font-size: 14px;
  height: 36px;
  line-height: 36px;
}
.el-input__inner {
  height: 24px;
  padding: 10px;
}

:deep(.el-form-item__error){
  top: 90%;
  padding-top: 0px;
  white-space: nowrap;
}
</style>
