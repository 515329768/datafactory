<template>
  <div class="content">
    <el-form :model="dynamicValidateForm" ref="dynamicValidateForm">
      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row
            ><div style="display: inline-block">●</div>
            <div style="margin-left: 10px; display: inline-block">
              通用异常设置
            </div></el-row
          >
        </div>
        <el-form-item
          v-for="(config, index) in dynamicValidateForm.configs"
          :key="index"
          :prop="'configs.' + index"
          :rules="[{ validator: checkAlarmConfig, trigger: 'blur' }]"
          style="padding-left: 15px"
        >
          <el-checkbox
            v-model="config.checked"
            @change="alarmCheckChange('configs.' + index)"
          ></el-checkbox>
          {{ config.text }}
          <el-input
            size="small"
            v-model="config.lower"
            :disabled="!config.checked"
            style="width: 10%"
          />
          <span
            v-if="
              config.exceptionAlarmType == 'Incept_update_time' ||
              config.exceptionAlarmType == 'Incept_real_time'
            "
            >分钟</span
          >
          <span v-else>条</span>

          <span
            v-if="
              config.exceptionAlarmType != 'Incept_update_time' &&
              config.exceptionAlarmType != 'Incept_real_time'
            "
          >
            或合格比例 <=
            <el-input
              size="small"
              v-model="config.upper"
              style="width: 10%"
              :disabled="!config.checked"
            />%
          </span>
        </el-form-item>
      </div>
      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row
            ><div style="display: inline-block">●</div>
            <div style="margin-left: 10px; display: inline-block">
              数据项检测异常设置
            </div></el-row
          >
        </div>
        <el-form-item
          v-for="(config, index) in dynamicValidateForm.exceptionConfigs"
          :key="index"
          :prop="'exceptionConfigs.' + index"
          :rules="[{ validator: checkAlarmConfig, trigger: 'blur' }]"
          style="padding-left: 15px"
        >
          <el-checkbox
            v-model="config.checked"
            @change="alarmCheckChange('exceptionConfigs.' + index)"
          ></el-checkbox>
          {{ config.text }}
          <el-input
            size="small"
            name="acceptError"
            v-model="config.lower"
            style="width: 10%"
            :disabled="!config.checked"
          ></el-input>
          或合格比例<=
          <el-input
            size="mini"
            name="acceptErrorRate"
            v-model="config.upper"
            style="width: 10%"
            :disabled="!config.checked"
          >
          </el-input
          >%
        </el-form-item>
      </div>
      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row
            ><div style="display: inline-block">●</div>
            <div style="margin-left: 10px; display: inline-block">
              数据质量评估参数设置
            </div></el-row
          >
        </div>
        <el-form-item
          v-for="(config, index) in dynamicValidateForm.assessConfigs"
          :key="index"
          :prop="'assessConfigs.' + index"
          :rules="[{ validator: checkAlarmConfig, trigger: 'blur' }]"
          style="padding-left: 15px"
        >
          {{ config.text }}
          <span v-if="config.exceptionAlarmType == 'score_D'">
            <el-input
              size="small"
              v-model="config.upper"
              style="width: 10%"
            ></el-input
            >%
          </span>
          <span v-else>
            <el-input
              size="small"
              v-model="config.lower"
              style="width: 10%"
            ></el-input
            >%
          </span>
          <span
            v-if="
              config.exceptionAlarmType == 'score_B' ||
              config.exceptionAlarmType == 'score_C'
            "
          >
            <
            <el-input size="small" v-model="config.upper" style="width: 10%">
            </el-input
            >%
          </span>
        </el-form-item>
      </div>
      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row
            ><div style="display: inline-block">●</div>
            <div style="margin-left: 10px; display: inline-block">
              表清理设置（以下数据量均以300条任务的生成量为例）
            </div></el-row
          >
        </div>
        <el-form-item style="padding-left: 15px">
          <span>
            OFFLINE_REPORT_RESULT表保留
            <el-select
              size="small"
              v-model="offlineReportResultCleanCycle.upper"
              style="width: 10%"
            >
              <el-option
                v-for="index in 12"
                :key="index"
                :label="index"
                :value="index"
              /> </el-select
            >个月的数据
            <simple-tooltip
              message="离线报告存储表，用于报告内容的存储，在报告的合并也是通过此表，合并完后，数据就没用了，
                            表数据量:1个月70W条数据（100M左右）."
            ></simple-tooltip>

            DETECTION_DETAIL_REPORT表
            <el-select
              size="small"
              v-model="detectionDetailReportExpireTime.upper"
              style="width: 10%"
            >
              <el-option key="1" label="1" value="1" />
              <el-option key="3" label="3" value="3" />
              <el-option key="6" label="6" value="6" />
              <el-option key="12" label="12" value="12" /> </el-select
            >个月备份一次
            <simple-tooltip
              message="检测字段详情表，用于报告页面的字段检测结果展示,数据量大约1月200w条."
            ></simple-tooltip>

            DQC_HISTORYEXCEPTION表
            <el-select
              size="small"
              v-model="dqcHistoryExceptionExpireTime.upper"
              style="width: 10%"
            >
              <el-option key="1" label="1" value="1" />
              <el-option key="3" label="3" value="3" />
              <el-option key="6" label="6" value="6" />
              <el-option key="12" label="12" value="12" />
            </el-select>
            个月备份一次
            <simple-tooltip
              message="历史检测字段详情表，用于报告页面的历史数据对比,数据量大约1月200w条."
            ></simple-tooltip>
          </span>
        </el-form-item>
      </div>

      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row
            ><div style="display: inline-block">●</div>
            <div style="margin-left: 10px; display: inline-block">
              错误数据相关设置
            </div></el-row
          >
        </div>
        <el-form-item
          v-for="(config, index) in dynamicValidateForm.dirtyDataSet"
          :key="index"
          :prop="'dirtyDataSet.' + index"
          :rules="[{ validator: checkAlarmConfig, trigger: 'blur' }]"
          style="padding-left: 15px"
        >
          {{ config.text }}
          <el-input size="small" v-model="config.upper" style="width: 10%" />
        </el-form-item>
      </div>
    </el-form>
    <div class="btnWrap dialog-footer">
      <el-button class="footer-btn-submit" type="primary" @click="saveSetting"
        >保存</el-button
      >
    </div>
  </div>
</template>

<script>
import {
  saveOrUpdateDataAlarmSetting,
  getDataAlarmSetting,
} from '@/api/detectionException'
import { ElMessage as Message } from 'element-plus'
import { checkInt, check02n } from '@/utils/validate'
import simpleToolTip from '@/components/commons/tooltip'
import detectionExceptionSetting from '@/views/page/detectionException/detectionExceptionSetting'
export default {
  name: '',
  data() {
    return {
      offlineReportResultCleanCycle: {
        id: 0,
        text: '',
        lower: '',
        upper: '3',
        checked: true,
        type: 'normal',
        configType: 'commons',
        exceptionAlarmType: 'offlineReportResultCleanCycle',
      },

      detectionDetailReportExpireTime: {
        id: 0,
        text: '',
        lower: '',
        upper: '12',
        checked: true,
        type: 'normal',
        configType: 'commons',
        exceptionAlarmType: 'detectionDetailReportExpireTime',
      },

      dqcHistoryExceptionExpireTime: {
        id: 0,
        text: '',
        lower: '',
        upper: '12',
        checked: true,
        type: 'normal',
        configType: 'commons',
        exceptionAlarmType: 'dqcHistoryExceptionExpireTime',
      },

      dynamicValidateForm: {
        dirtyDataSet: [
          {
            id: 16,
            text: '每次检测保留异常数据条数：',
            lower: '',
            upper: '1000',
            checked: true,
            type: 'dirtyDataSet',
            configType: 'commons',
            exceptionAlarmType: 'dirtyDataExceptionSaveNum',
          },
          {
            id: 17,
            text: '异常样例数据保留天数：',
            lower: '',
            upper: '7',
            checked: true,
            type: 'dirtyDataSet',
            configType: 'commons',
            exceptionAlarmType: 'dirtyDataExceptionExpireTime',
          },
        ],
        configs: [
          {
            id: 1,
            text: '主键唯一性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            configType: 'commons',
            exceptionAlarmType: 'primaykey_uniqueness',
          },
          {
            id: 2,
            text: '数据唯一性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            configType: 'commons',
            exceptionAlarmType: 'field_uniqueness',
          },
          {
            id: 3,
            text: '属性完整性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            configType: 'commons',
            exceptionAlarmType: 'attribute_completeness',
          },
          {
            id: 6,
            text: '记录完整性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            configType: 'commons',
            exceptionAlarmType: 'Record_completion',
          },
          {
            id: 7,
            text: '接入及时性检测异常告警，延时超过',
            lower: '',
            upper: '',
            checked: false,
            type: 'realtime',
            configType: 'commons',
            exceptionAlarmType: 'Incept_real_time',
          },
        ],
        exceptionConfigs: [
          {
            id: 9,
            text: '数据项值域有效性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'exception',
            configType: 'commons',
            exceptionAlarmType: 'range_validity',
          },
          {
            id: 10,
            text: '数据项格式有效性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'exception',
            configType: 'commons',
            exceptionAlarmType: 'format_validity',
          },
          {
            id: 11,
            text: '数据项逻辑有效性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'exception',
            configType: 'commons',
            exceptionAlarmType: 'logic_validity',
          },
        ],
        assessConfigs: [
          {
            id: 12,
            text: '优：所有检测指标合法率平均值>=',
            lower: '',
            upper: '',
            checked: true,
            type: 'qualityScore',
            configType: 'commons',
            exceptionAlarmType: 'score_A',
          },
          {
            id: 13,
            text: '良：所有检测指标合法率平均值>=',
            lower: '',
            upper: '',
            checked: true,
            type: 'qualityScore',
            configType: 'commons',
            exceptionAlarmType: 'score_B',
          },
          {
            id: 14,
            text: '合：所有检测指标合法率平均值>=',
            lower: '',
            upper: '',
            checked: true,
            type: 'qualityScore',
            configType: 'commons',
            exceptionAlarmType: 'score_C',
          },
          {
            id: 15,
            text: '差：所有检测指标合法率平均值<',
            lower: '',
            upper: '',
            checked: true,
            type: 'qualityScore',
            configType: 'commons',
            exceptionAlarmType: 'score_D',
          },
        ],
      },
      //页面上数据的顺序，如果要改页面上的顺序，需同时改以下的顺序
      exceptionAlarmName: [
        '主键唯一性',
        '数据唯一性',
        '业务合理性',
        '属性完整性',
        //'关系完整性',
        '记录完整性',
        '接入及时性',
        //'更新及时性',
        '值域有效性',
        '格式有效性',
        '逻辑合理性',
      ],
      exceptionAlarmStatus: [],
      exceptionAlarmNum: [],
      exceptionAlarmPercent: [],
      exceptionAlarmDelay: [],
      showCard: false,
      loading: false,
      title: '接收号码设置',
      pageDetail: {
        pageNo: 1,
        limit: 10,
        total: 0,
        sizes: [10, 20],
      },
    }
  },
  created() {
    this.getSetting()
  },
  watch: {
    exceptionAlarmNum: {
      handler(newP, oldP) {
        console.log(newP)
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    uuid() {
      var s = []
      var hexDigits = '0123456789abcdef'
      for (var i = 0; i < 36; i++) {
        s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1)
      }
      s[14] = '4' // bits 12-15 of the time_hi_and_version field to 0010
      s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1) // bits 6-7 of the clock_seq_hi_and_reserved to 01
      s[8] = s[13] = s[18] = s[23] = ''
      var uuid = s.join('')
      return uuid
    },
    alarmCheckChange(item) {
      this.$refs.dynamicValidateForm.clearValidate(item)
    },
    checkAlarmConfig(rule, value, callback) {
      if (!value.checked) callback()
      switch (value.type) {
        case 'normal': //通用异常设置
        case 'exception': //数据项检测异常设置
          if (!value.lower && !value.upper) {
            //如果两个都空，是不允许的
            callback(new Error('违规记录数和合格比例不能都为空!'))
          }

          if (value.lower) {
            if (!checkInt(value.lower)) {
              //验证是否为数字
              callback(new Error('记录数应该是数值，请输入合法的记录数'))
            } else {
              if (value.lower > 999999999999) {
                callback(new Error('记录数不能大于999999999999'))
              }
            }
          }
          if (value.upper) {
            if (!checkInt(value.upper)) {
              callback(new Error('合格比例为数值，请输入合格的数值！'))
            }
            if (value.upper - 0 < 0 || value.upper - 100 > 0) {
              //验证0-100的数字
              callback(new Error('比例的数值应该在0-100之内，请输入合法的比例'))
            }
          }

          break
        case 'qualityScore': //质量报告成绩验证
          if (value.lower) {
            if (!checkInt(value.lower)) {
              callback(new Error('合法率平均值为数值，请输入合格的数值！'))
            }
            if (value.upper - 0 < 0 || value.upper - 100 > 0) {
              //验证0-100的数字
              callback(
                new Error(
                  '合法率平均值的数值应该在0-100之内，请输入合法的合法率平均值'
                )
              )
            }
          } else if (value.exceptionAlarmType != 'score_D') {
            callback(new Error('请设置合法率平均值'))
          }
          if (value.upper) {
            if (!checkInt(value.upper)) {
              callback(new Error('合法率平均值为数值，请输入合格的数值！'))
            }
            if (value.upper - 0 < 0 || value.upper - 100 > 0) {
              //验证0-100的数字
              callback(
                new Error(
                  '合法率平均值的数值应该在0-100之内，请输入合法的合法率平均值'
                )
              )
            }
            if (value.lower && value.lower >= value.upper) {
              callback(new Error('合法率平均值的最大值应大于最小值'))
            }
          } else if (value.exceptionAlarmType != 'score_A') {
            callback(new Error('请设置合法率平均值'))
          }

          break
        case 'dirtyDataSet': //异常数据的验证
          if (value.exceptionAlarmType == 'dirtyDataExceptionExpireTime') {
            if (value.upper < 3 || value.upper > 30) {
              callback(new Error('异常数据保留时间为3~30天'))
            }
          }
          if (value.exceptionAlarmType == 'dirtyDataExceptionSaveNum') {
            if (value.upper < 10 || value.upper > 20000) {
              callback(new Error('请输入10~20000之间的整数'))
            }
          }
          break
      }
      callback()
    },
    // 获取配置
    getSetting() {
      this.loading = true
      //获取通用设置，不需要id
      let parmas = {
          alarmId: '',
          type: 'commons',
        },
        _this = this

      getDataAlarmSetting(parmas)
        .then((response) => {
          let resultDataList = response.data.data
          if (resultDataList.length != 0) {
            _this.initAlarmConfig(
              _this.dynamicValidateForm.assessConfigs,
              resultDataList
            )
            _this.initAlarmConfig(
              _this.dynamicValidateForm.exceptionConfigs,
              resultDataList
            )
            _this.initAlarmConfig(
              _this.dynamicValidateForm.dirtyDataSet,
              resultDataList
            )
            _this.initAlarmConfig(
              _this.dynamicValidateForm.configs,
              resultDataList
            )
            _this.alarmId = response.data.alarmId
          }
          if (
            _this.alarmId == '' ||
            _this.alarmId == null ||
            _this.alarmId == undefined
          ) {
            _this.alarmId = _this.uuid()
          }
        })
        .catch(() => {
          this.loading = false
        })
    },
    initAlarmConfig(srcList, dataList) {
      srcList.forEach((e) => {
        dataList.forEach((element) => {
          if (e.exceptionAlarmType == element.exceptionAlarmType) {
            e.lower = element.lower
            e.upper = element.upper
            e.checked = element.checked
          }
        })
      })
    },
    // 保存配置
    saveSetting() {
      let validateResult = false
      this.$refs.dynamicValidateForm.validate((vali) => {
        if (!vali) {
          //验证成功
          this.$message.error('勾选的内容请正确填写!')
          return false
        } else {
          validateResult = true
          return true
        }
      })
      if (!validateResult) {
        //验证失败
        return
      }
      var formList = this.dynamicValidateForm.configs
        .concat(this.dynamicValidateForm.exceptionConfigs)
        .concat(this.dynamicValidateForm.assessConfigs)
        .concat(this.dynamicValidateForm.dirtyDataSet)
      formList.push(this.offlineReportResultCleanCycle)
      formList.push(this.detectionDetailReportExpireTime)
      formList.push(this.dqcHistoryExceptionExpireTime)

      formList.forEach((element) => {
        element.id = this.alarmId
      })
      let parmas = {
          alarmId: this.alarmId, //传回ID，如果已经有的就修改
          dataAlarmSettingList: formList,
          type: 'commons',
        },
        _this = this
      saveOrUpdateDataAlarmSetting(parmas).then((response) => {
        _this.alarmDialogVisible = false
        _this.$message.success('告警设置成功!')
        _this.alarmId = response.data //返回id
      })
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
          type: 'info',
          duration: 2 * 1000,
        })
      }
    },
  },
  components: {
    detectionExceptionSetting: detectionExceptionSetting,
    'simple-tooltip': simpleToolTip,
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 70 + 'px'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.alarm-setting-card {
  margin: 15px 15px 0px 15px;
  width: 98%;
}

.content {
  height: 95%;
  margin: 0px auto;
  font-size: 12px;
  color: #606266;
}

.settingWrap {
  margin: 25px 10px 15px 10px;
  border-bottom: 1px solid #dcdfe6;
  .settingTitle {
    line-height: 0;
    margin-bottom: 15px;
    font-size: 14px;
  }
  .settingCol {
    margin: 10px 0px;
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
  @include transitionBorder;
  border-radius: 2px;
  &:hover {
    @include transitionBg;
  }
}
</style>

<style lang="scss">
.alarm-setting-card .el-card__body {
  padding: 20px 20px 0px 20px;
}

.alarm-setting-card .el-input__inner {
  height: 33px;
}
.alarmPhoneNumberManageDialog .el-dialog {
  height: 450px;
}
.settingWrap {
  .el-form-item__content {
    font-size: 12px;
  }
}
</style>
