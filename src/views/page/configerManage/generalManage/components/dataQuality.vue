<template>
  <div class="tab-content" v-loading="loading">
    <el-form ref="form">
      <div>
        <div class="form-title">告警阈值</div>
        <div>
          <div>
            <div class="form-label no-checkbox">质量评分检测结果</div>
            <div class="form-value">
              良好：质量评分 > =
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityScore.excellentLow"
                style="width: 60px"
                size="mini"
                @change="formChange"
              ></el-input
              >&nbsp;分
            </div>

            <div class="form-value">
              一般：质量评分 > =
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityScore.normalLow"
                style="width: 60px"
                size="mini"
                @change="formChange"
              ></el-input
              >&nbsp;分
              <span>&nbsp;&lt;&nbsp;</span>
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityScore.normalUp"
                style="width: 60px"
                @change="formChange"
                size="mini"
              ></el-input
              >&nbsp;分
            </div>

            <div class="form-value">
              合格：质量评分 > =
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityScore.passScoreLow"
                style="width: 60px"
                @change="formChange"
                size="mini"
              ></el-input
              >&nbsp;分
              <span>&nbsp;&lt;&nbsp;</span>
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityScore.passScoreUp"
                @change="formChange"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;分
            </div>

            <div class="form-value">
              不合格：质量评分 &lt;
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityScore.failScore"
                @change="formChange"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;分
            </div>
          </div>
          <div>
            <div class="form-label have-checkbox">
              <el-checkbox v-model="form.integrityCheck"></el-checkbox
              >&nbsp;完整性、有效性、正确性、唯一性、业务合理性告警阈值
            </div>
            <div class="form-value">
              一般：阈值 > =
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.integrityCheck"
                v-model="form.normalLow"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;%, &nbsp;<
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.integrityCheck"
                v-model="form.normalUp"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;%
            </div>
            <div class="form-value">
              警告：阈值 >=
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.integrityCheck"
                v-model="form.alarmLow"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;%, &nbsp;<
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.integrityCheck"
                v-model="form.alarmUp"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;%
            </div>
            <div class="form-value">
              严重：阈值 &nbsp;<
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.integrityCheck"
                v-model="form.seriousLow"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;%
            </div>
          </div>
          <div>
            <div class="form-label have-checkbox">
              <el-checkbox v-model="form.realTimeCheck"></el-checkbox
              >&nbsp;及时性警告阈值
            </div>
            <div class="form-value">
              一般：阈值 >=
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.realTimeCheck"
                v-model="form.realTimeNormalLow"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;
              <el-select
                v-model="form.realTimeNormalLowUnit"
                size="mini"
                placeholder
                style="width: 80px"
                :disabled="!form.realTimeCheck"
              >
                <el-option
                  v-for="item in timeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
              <span>&nbsp;&lt;&nbsp;</span>
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.realTimeCheck"
                v-model="form.realTimeNormalUp"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;
              <el-select
                v-model="form.realTimeNormalUpUnit"
                size="mini"
                placeholder
                style="width: 80px"
                :disabled="!form.realTimeCheck"
              >
                <el-option
                  v-for="item in timeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </div>
            <div class="form-value">
              警告：阈值 >=
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.realTimeCheck"
                v-model="form.realTimeAlarmLow"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;
              <el-select
                v-model="form.realTimeAlarmLowUnit"
                size="mini"
                placeholder
                style="width: 80px"
                :disabled="!form.realTimeCheck"
              >
                <el-option
                  v-for="item in timeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>

              <span>&nbsp;&lt;&nbsp;</span>

              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.realTimeCheck"
                v-model="form.realTimeAlarmUp"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;
              <el-select
                v-model="form.realTimeAlarmUpUnit"
                :disabled="!form.realTimeCheck"
                size="mini"
                placeholder
                style="width: 80px"
              >
                <el-option
                  v-for="item in timeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </div>
            <div class="form-value">
              严重：阈值&nbsp;>=
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                :disabled="!form.realTimeCheck"
                v-model="form.realTimeSeriousLow"
                style="width: 60px"
                size="mini"
              ></el-input
              >&nbsp;
              <el-select
                v-model="form.realTimeSeriousLowUnit"
                :disabled="!form.realTimeCheck"
                size="mini"
                placeholder
                style="width: 80px"
              >
                <el-option
                  v-for="item in timeOptions"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="form-title">基础设置</div>
        <div>
          <div class="form-value-setting">
            检测保留异常数据条数：
            <el-form-item style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.abnormalDataPersistNums"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp;
            </el-form-item>
          </div>
          <div class="form-value-setting">
            异常样例数据保留天数：
            <el-form-item style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.abnormalDataPersistDays"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp;
            </el-form-item>
          </div>
          <div class="form-value-setting">
            数据质量报告保留天数：
            <el-form-item style="display: inline-block">
              <el-input
                oninput="value=value.replace(/[^\d.]/g, '')"
                v-model="form.qualityReportPersisttDays"
                style="width: 100px"
                size="mini"
              ></el-input
              >&nbsp;
            </el-form-item>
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
import isEqual from 'lodash/isEqual'
const TIME_OPTIONS = [
  {
    label: '分钟',
    value: 'MINUTE',
  },
  {
    label: '小时',
    value: 'HOUR',
  },
  {
    label: '天',
    value: 'DAY',
  },
]

export default {
  name: 'dataQuality',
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
  data() {
    return {
      loading: false,
      isChange: false, //是否修改
      form: {
        passScore: '',
        integrityCheck: false,
        normalLow: '',
        normalUp: '',
        alarmLow: '',
        alarmUp: '',
        seriousLow: '',
        realTimeCheck: false,
        realTimeNormalLow: '',
        realTimeNormalUp: '',
        realTimeAlarmLow: '',
        realTimeAlarmUp: '',
        realTimeSeriousLow: '',
        abnormalDataPersistNums: '',
        abnormalDataPersistDays: '',
        qualityReportPersisttDays: '',
        realTimeNormalLowUnit: 'MINUTE',
        realTimeNormalUpUnit: 'MINUTE',
        realTimeAlarmLowUnit: 'MINUTE',
        realTimeAlarmUpUnit: 'MINUTE',
        realTimeSeriousLowUnit: 'MINUTE',
        qualityScore: {
          excellentLow: '', //良好
          normalLow: '', //一般--">="
          normalUp: '', //一般--"<"
          passScoreLow: '', //合格--">="
          passScoreUp: '', //合格--"<"
          failScore: '', //不合格
        },
      },
      firstData: {
        passScore: '',
        integrityCheck: false,
        normalLow: '',
        normalUp: '',
        alarmLow: '',
        alarmUp: '',
        seriousLow: '',
        realTimeCheck: false,
        realTimeNormalLow: '',
        realTimeNormalUp: '',
        realTimeAlarmLow: '',
        realTimeAlarmUp: '',
        realTimeSeriousLow: '',
        abnormalDataPersistNums: '',
        abnormalDataPersistDays: '',
        qualityReportPersisttDays: '',
        realTimeNormalLowUnit: 'MINUTE',
        realTimeNormalUpUnit: 'MINUTE',
        realTimeAlarmLowUnit: 'MINUTE',
        realTimeAlarmUpUnit: 'MINUTE',
        realTimeSeriousLowUnit: 'MINUTE',
        qualityScore: {
          excellentLow: '', //良好
          normalLow: '', //一般--">="
          normalUp: '', //一般--"<"
          passScoreLow: '', //合格--">="
          passScoreUp: '', //合格--"<"
          failScore: '', //不合格
        },
      },
      timeOptions: TIME_OPTIONS,
    }
  },
  watch: {
    form: {
      handler(val) {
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
  methods: {
    formChange() {
      this.isChange = true
      this.$emit('showModel', true)
    },
    saveSetting() {
      const {
        passScore,
        abnormalDataPersistNums,
        abnormalDataPersistDays,
        qualityReportPersisttDays,
        qualityScore,
        ...resetParmas
      } = this.form

      let params = {
        parentId: this.parentId,
        name: this.parentName + '配置',
        treeType: this.treeType,
        isActive: this.isActive,

        thresholdValue: {
          passScore,
          abnormalDataPersistNums,
          abnormalDataPersistDays,
          qualityReportPersisttDays,
          threshold: { ...resetParmas },
          qualityScore,
        },
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateGeneralSetting(params)
          .then(() => {
            this.loading = false
            this.$message({
              type: 'success',
              message: '保存成功',
            })
            this.isChange = false
            this.firstData = {
              passScore,
              abnormalDataPersistNums,
              abnormalDataPersistDays,
              qualityReportPersisttDays,
              threshold: { ...resetParmas },
            }
            this.$emit('showModel', false)
            resolve()
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
    getSetting() {
      this.loading = true
      let params = {
        parentId: this.parentId,
      }
      let firstData = {
        passScore: '',
        integrityCheck: false,
        normalLow: '',
        normalUp: '',
        alarmLow: '',
        alarmUp: '',
        seriousLow: '',
        realTimeCheck: false,
        realTimeNormalLow: '',
        realTimeNormalUp: '',
        realTimeAlarmLow: '',
        realTimeAlarmUp: '',
        realTimeSeriousLow: '',
        abnormalDataPersistNums: '',
        abnormalDataPersistDays: '',
        qualityReportPersisttDays: '',
        realTimeNormalLowUnit: 'MINUTE',
        realTimeNormalUpUnit: 'MINUTE',
        realTimeAlarmLowUnit: 'MINUTE',
        realTimeAlarmUpUnit: 'MINUTE',
        realTimeSeriousLowUnit: 'MINUTE',
        qualityScore: {
          excellentLow: '', //良好
          normalLow: '', //一般--">="
          normalUp: '', //一般--"<"
          passScoreLow: '', //合格--">="
          passScoreUp: '', //合格--"<"
          failScore: '', //不合格
        },
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            this.loading = false
            const { thresholdValue } = response.data || {
              thresholdValue: {
                abnormalDataPersistNums: '',
                abnormalDataPersistDays: '',
                passScore: '',
                qualityReportPersisttDays: '',
                threshold: '',
                qualityScore: '',
              },
            }

            const {
              abnormalDataPersistNums,
              abnormalDataPersistDays,
              passScore,
              qualityReportPersisttDays,
              threshold,
              qualityScore,
            } = thresholdValue
            const {
              alarmLow,
              alarmUp,
              normalLow,
              normalUp,
              realTimeAlarmLow,
              realTimeAlarmUp,
              realTimeNormalLow,
              realTimeNormalUp,
              realTimeSeriousLow,
              seriousLow,
              integrityCheck,
              realTimeCheck,
              realTimeNormalLowUnit,
              realTimeNormalUpUnit,
              realTimeAlarmLowUnit,
              realTimeAlarmUpUnit,
              realTimeSeriousLowUnit,
            } = threshold
            //   firstData 数据格式与data.form格式一致, 便于比较
            firstData = {
              qualityScore: qualityScore || {
                excellentLow: '', //良好
                normalLow: '', //一般--">="
                normalUp: '', //一般--"<"
                passScoreLow: '', //合格--">="
                passScoreUp: '', //合格--"<"
                failScore: '', //不合格
              },
              passScore,
              normalLow,
              normalUp,
              alarmLow,
              alarmUp,
              seriousLow,
              realTimeCheck: JSON.parse(realTimeCheck),
              realTimeNormalLow,
              realTimeNormalUp,
              realTimeAlarmLow,
              realTimeAlarmUp,
              realTimeSeriousLow,
              integrityCheck: JSON.parse(integrityCheck),
              abnormalDataPersistNums,
              abnormalDataPersistDays,
              qualityReportPersisttDays,
              realTimeNormalLowUnit,
              realTimeNormalUpUnit,
              realTimeAlarmLowUnit,
              realTimeAlarmUpUnit,
              realTimeSeriousLowUnit,
            }

            this.firstData = firstData

            this.form.qualityScore = qualityScore || {
              excellentLow: '', //良好
              normalLow: '', //一般--">="
              normalUp: '', //一般--"<"
              passScoreLow: '', //合格--">="
              passScoreUp: '', //合格--"<"
              failScore: '', //不合格
            }
            this.form.passScore = passScore
            this.form.alarmLow = alarmLow
            this.form.alarmUp = alarmUp
            this.form.normalLow = normalLow
            this.form.normalUp = normalUp
            this.form.realTimeAlarmLow = realTimeAlarmLow
            this.form.realTimeAlarmUp = realTimeAlarmUp
            this.form.realTimeNormalLow = realTimeNormalLow
            this.form.realTimeNormalUp = realTimeNormalUp
            this.form.realTimeSeriousLow = realTimeSeriousLow
            this.form.seriousLow = seriousLow
            this.form.integrityCheck = JSON.parse(integrityCheck)
            this.form.realTimeCheck = JSON.parse(realTimeCheck)
            this.form.abnormalDataPersistNums = abnormalDataPersistNums
            this.form.abnormalDataPersistDays = abnormalDataPersistDays
            this.form.qualityReportPersisttDays = qualityReportPersisttDays
            this.form.realTimeNormalLowUnit = realTimeNormalLowUnit
            this.form.realTimeNormalUpUnit = realTimeNormalUpUnit
            this.form.realTimeAlarmLowUnit = realTimeAlarmLowUnit
            this.form.realTimeAlarmUpUnit = realTimeAlarmUpUnit
            this.form.realTimeSeriousLowUnit = realTimeSeriousLowUnit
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
    // 判断form中数据与 请求到的初始数据是否一致
    // 该方法 formData, firData 键值对的value 不能为 object
    // 如为 object 需优化方法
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
  // bottom: calc( 100% - 45px);
}

.tab-content {
  width: 100%;
  height: 100%;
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
  height: 40px;
  line-height: 40px;
}
.form-value-setting {
  font-size: 14px;
  margin-left: 64px;
  height: 32px;
  line-height: 32px;
}
.el-input__inner {
  height: 24px;
  padding: 10px;
}
</style>
