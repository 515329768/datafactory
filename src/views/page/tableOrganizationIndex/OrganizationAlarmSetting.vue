<template>
  <div class="alarm-setting-card" :style="{ height: scrollerHeight }">
    <div class="content">
      <el-form ref="settingForm" :rules="formRules">
        <div class="settingWrap clearfix">
          <div class="settingTitle">
            <el-row>
              <div style="display: inline-block">●</div>
              <div
                style="
                  margin-left: 10px;
                  font-weight: 400;
                  display: inline-block;
                "
              >
                异常告警
              </div>
            </el-row>
          </div>
          <el-col class="settingColFirst" :span="20">
            <el-checkbox v-model="form.noDataCheck"></el-checkbox>
            &nbsp;近一日数据量为0，表资产显示无数据
          </el-col>
          <el-col class="settingCol" :span="18">
            <el-checkbox v-model="form.fluctuateCheck"></el-checkbox>
            <div style="display: inline-block">&nbsp;近一日比近</div>
            <el-form-item prop="fluctuateDays" style="display: inline-block">
              <el-input
                name="fluctuateDays"
                v-model="form.fluctuateDays"
                style="width: 50%; margin: 0 10px"
                :disabled="!form.fluctuateCheck"
                onkeyup="value=value.replace(/[^\d]/g, '')"
              ></el-input>
            </el-form-item>

            <div style="display: inline-block">日均量波动超过</div>

            <el-form-item prop="fluctuateRate" style="display: inline-block">
              <el-input
                name="fluctuateRate"
                v-model="form.fluctuateRate"
                style="width: 50%; margin: 0 10px"
                :disabled="!form.fluctuateCheck"
                onkeyup="value=value.replace(/[^\d]/g, '')"
              ></el-input>
            </el-form-item>
            <div style="display: inline-block">%,表资产数据显示波动异常</div>
          </el-col>
        </div>
        <!--表组织配置-->
        <div class="settingWrap clearfix">
          <div class="settingTitle">
            <el-row>
              <div style="display: inline-block">●</div>
              <div
                style="
                  margin-left: 10px;
                  font-weight: 400;
                  display: inline-block;
                "
              >
                表组织相关配置
              </div>
            </el-row>
          </div>
          <el-col class="settingCol" :span="18">
            <div style="display: inline-block">表组织数据最大保留天数</div>
            <el-input-number
              @change="inputLimitCondition"
              :controls="false"
              size="small"
              v-model="overTimeAssetsDays"
              style="height: 32px; display: inline-block; margin-left: 10px"
            ></el-input-number>
          </el-col>
        </div>
        <div class="btnWrap dialog-footer">
          <el-button
            class="footer-btn-submit"
            type="primary"
            @click="saveSetting"
            >保 存</el-button
          >
        </div>
      </el-form>
    </div>
  </div>
</template>

<script>
import {
  getOrganizationAlarmSetting,
  saveOrUpdateOrganizationAlarmSetting,
  saveOverTimeAssetsSetting,
  getOverTimeAssetsDays,
} from '@/api/tableOrganization/tableOrganizationIndex'

export default {
  name: 'OrganizationAlarmSetting',
  data() {
    let validateFluctuateDays = (rule, value, callback) => {
        if (
          parseInt(this.form.fluctuateDays, 10) > 30 ||
          parseInt(this.form.fluctuateDays, 10) < 1
        ) {
          // this.sendMessage("可选日期为1-30天","warning");
          callback(new Error('输入范围是1~30'))
        } else {
          callback()
        }
      },
      validateFluctuateRate = (rule, value, callback) => {
        if (
          parseInt(this.form.fluctuateRate, 10) > 100 ||
          parseInt(this.form.fluctuateRate, 10) < 1
        ) {
          // this.sendMessage("可选波动率为1%-99%","warning");
          callback(new Error('输入范围是1~100'))
        } else {
          callback()
        }
      }
    return {
      form: {
        fluctuateDays: '7',
        fluctuateRate: '30',
        noDataCheck: false,
        fluctuateCheck: false,
      },
      parentId: 'dataProperty',
      formRules: {
        fluctuateDays: [
          {
            validator: validateFluctuateDays,
            required: false,
            trigger: 'blur',
          },
        ],
        fluctuateRate: [
          {
            validator: validateFluctuateRate,
            required: false,
            trigger: 'blur',
          },
        ],
      },
      overTimeAssetsDays: 90,
    }
  },
  created() {
    this.getSetting()
    this.getOverTimeAssetsDays()
  },
  methods: {
    // 获取配置
    // 默认空字符串
    defaultIfEmpty(str) {
      return str ? str : ''
    },
    getSetting() {
      return new Promise((resolve, reject) => {
        getOrganizationAlarmSetting(this.parentId)
          .then((response) => {
            this.loading = false
            if (null != response.data) {
              let result = response.data
              this.form = {
                fluctuateDays: result.fluctuateDays,
                fluctuateRate: result.fluctuateRate,
                noDataCheck: result.noDataCheck,
                fluctuateCheck: result.fluctuateCheck,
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
    saveSetting() {
      let validate1 = false,
        validate2 = false
      this.$refs['settingForm'].validateField('fluctuateDays', (valid) => {
        if (!valid) {
          validate1 = true
        }
      })
      this.$refs['settingForm'].validateField('fluctuateRate', (valid) => {
        if (!valid) {
          validate2 = true
        }
      })
      if (validate1 && validate2) {
        let settingJsonStr = ''
        let setting = {}
        setting.parentId = this.parentId
        setting.treeType = '3'
        setting.name = '数据资产配置'
        setting.thresholdValue = JSON.stringify({
          fluctuateDays: this.defaultIfEmpty(this.form.fluctuateDays),
          fluctuateRate: this.defaultIfEmpty(this.form.fluctuateRate),
          noDataCheck: this.defaultIfEmpty(this.form.noDataCheck),
          fluctuateCheck: this.defaultIfEmpty(this.form.fluctuateCheck),
        })
        setting.isActive = 1
        settingJsonStr = JSON.stringify(setting)
        return new Promise((resolve, reject) => {
          saveOrUpdateOrganizationAlarmSetting(settingJsonStr)
            .then((response) => {
              resolve(response)
              this.sendMessage(response.message, 'success')
            })
            .catch((error) => {
              this.loading = false
              this.sendMessage('保存失败', 'error')
              reject(error)
            })
        })
      } else if (!validate1) {
        this.sendMessage('可选日期为1-30天', 'warning')
      } else if (!validate2) {
        this.sendMessage('可选波动率为1%-99%', 'warning')
      }
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
    inputLimitCondition() {
      let regExp = /^[0-9]*[0-9]*$/
      let regNum = new RegExp(regExp)
      if (!regNum.test(this.overTimeAssetsDays)) {
        this.$nextTick(() => {
          this.overTimeAssetsDays = 90
          this.sendMessage('输入数字不能是小数', 'warning')
        })
      }
      if (this.overTimeAssetsDays < 0) {
        this.$nextTick(() => {
          this.overTimeAssetsDays = 90
          this.sendMessage('输入数字不能小于0', 'warning')
        })
      }
      this.saveOverTimeAssetsSetting()
    },
    //更新表组织数据保留天数
    saveOverTimeAssetsSetting() {
      let params = {
        overTimeDays: this.overTimeAssetsDays,
      }
      return new Promise((resolve, reject) => {
        saveOverTimeAssetsSetting(params)
          .then((response) => {
            resolve(response)
            this.sendMessage(response.message, 'success')
          })
          .catch((error) => {
            this.loading = false
            this.sendMessage('保存表组织配置失败', 'error')
            reject(error)
          })
      })
    },
    getOverTimeAssetsDays() {
      return new Promise((resolve, reject) => {
        getOverTimeAssetsDays()
          .then((response) => {
            console.log('表组织最大保留天数为：' + response.data)
            this.$nextTick(() => {
              this.overTimeAssetsDays = response.message
            })
          })
          .catch((error) => {
            this.loading = false
            this.sendMessage('获取表组织保留天数失败', 'error')
            reject(error)
          })
      })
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
@import 'src/styles/index.scss';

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
    font-size: 14px;
  }

  .settingCol {
    margin: 10px 0px;
    padding-left: 15px;
  }

  .settingColFirst {
    margin: 20px 0px 10px 0px;
    padding-left: 15px;
  }

  .settingColLast {
    margin: 10px 0px 20px 0px;
  }

  .ml30 {
    margin-left: 30px;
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
  border-radius: 2px;

  &:hover {
    @include transitionBg;
  }
}
</style>

<style lang="scss">
.alarm-setting-card .el-input__inner {
  height: 33px;
  text-align: center;
  width: 100px;
}
</style>
