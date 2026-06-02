<template>
  <div class="content content-dialog-box">
    <el-form :model="dynamicValidateForm" ref="dynamicValidateForm">
      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row>
            <span>●</span>
            <div style="margin-left: 10px; display: inline-block">
              通用异常设置
            </div>
          </el-row>
        </div>
        <el-form-item
          v-for="(config, index) in dynamicValidateForm.configs"
          :key="config.exceptionAlarmType"
          :prop="'configs.' + index"
          :rules="[{ validator: checkAlarmConfig, trigger: 'blur' }]"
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
          >
            分钟</span
          >
          <span v-else> 条</span>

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
            />
            %
          </span>
        </el-form-item>
      </div>
      <div class="settingWrap clearfix">
        <div class="settingTitle">
          <el-row>
            <span>●</span>
            <div
              style="margin-left: 10px; display: inline-block; margin-top: 10px"
            >
              数据项检测异常设置
            </div>
          </el-row>
        </div>
        <el-form-item
          v-for="(config, index) in dynamicValidateForm.exceptionConfigs"
          :key="config.exceptionAlarmType"
          :prop="'exceptionConfigs.' + index"
          :rules="[{ validator: checkAlarmConfig, trigger: 'blur' }]"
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
          ></el-input>
          %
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
export default {
  name: 'StandTableRuleAlarm',
  data() {
    return {
      dynamicValidateForm: {
        configs: [
          {
            id: 1,
            text: '主键唯一性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            exceptionAlarmType: 'primaykey_uniqueness',
          },
          {
            id: 2,
            text: '数据唯一性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            exceptionAlarmType: 'field_uniqueness',
          },
          {
            id: 3,
            text: '属性完整性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            exceptionAlarmType: 'attribute_completeness',
          },
          {
            id: 6,
            text: '记录完整性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'normal',
            exceptionAlarmType: 'Record_completion',
          },
          {
            id: 7,
            text: '接入及时性检测异常告警，延时超过',
            lower: '',
            upper: '',
            checked: false,
            type: 'realtime',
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
            exceptionAlarmType: 'range_validity',
          },
          {
            id: 10,
            text: '数据项格式有效性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'exception',
            exceptionAlarmType: 'format_validity',
          },
          {
            id: 11,
            text: '数据项逻辑有效性检测结果异常告警，告警阈值：违规记录数>=',
            lower: '',
            upper: '',
            checked: false,
            type: 'exception',
            exceptionAlarmType: 'logic_validity',
          },
        ],
      },
      //页面上数据的顺序，如果要改页面上的顺序，需同时改以下的顺序
      exceptionAlarmName: [
        '主键唯一性',
        '数据唯一性',
        '业务合理性',
        '属性完整性',
        '记录完整性',
        '接入及时性',
        '值域有效性',
        '格式有效性',
        '逻辑合理性',
      ],
      exceptionAlarmStatus: [],
      exceptionAlarmPercent: [],
      exceptionAlarmDelay: [],
      showCard: false,
      loading: false,
      alarmId: '',
      childrenVisable: false,
    }
  },
  created() {},
  methods: {
    acceptFromTop() {
      this.$bus.$on('alarmId', (dataId) => {
        this.alarmId = dataId
        this.getSetting()
      })
    },
    alarmCheckChange(item) {
      this.$refs.dynamicValidateForm.clearValidate(item)
    },
    checkAlarmConfig(rule, value, callback) {
      if (!value.checked) callback()
      if (value.type == 'normal' || value.type == 'exception') {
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
      }
      callback()
    },
    // 获取配置
    getSetting() {
      this.loading = true
      //获取通用设置，不需要id
      let parmas = {
          alarmId: this.alarmId,
          type: 'private',
        },
        _this = this
      getDataAlarmSetting(parmas)
        .then((response) => {
          let resultDataList = response.data.data
          if (resultDataList.length != 0) {
            _this.initAlarmConfig(
              _this.dynamicValidateForm.exceptionConfigs,
              resultDataList
            )
            _this.initAlarmConfig(
              _this.dynamicValidateForm.configs,
              resultDataList
            )
            _this.alarmId = response.data.alarmId
          }
        })
        .catch((error) => {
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
      var formList = this.dynamicValidateForm.configs.concat(
        this.dynamicValidateForm.exceptionConfigs
      )
      formList.forEach((element) => {
        element.id = this.alarmId
      })
      let parmas = {
          alarmId: this.alarmId, //传回ID，如果已经有的就修改
          dataAlarmSettingList: formList,
          type: 'private',
        },
        _this = this
      return new Promise((resolve, reject) => {
        saveOrUpdateDataAlarmSetting(parmas).then((response) => {
          _this.$message.success('告警设置成功!')
          this.$emit('childrenVisable', this.childrenVisable)
          _this.alarmID = response.data //返回id
          this.$emit('alarmID', _this.alarmID)
        })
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
  mounted() {
    this.acceptFromTop()
  },
  beforeDestroy() {
    this.$bus.$off('alarmId')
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
  font-size: 14px;
}
.settingWrap {
  margin: 0;
  border-bottom: 1px solid #edeff3;
  .settingTitle {
    font-weight: 400;
    line-height: 20px;
    margin-bottom: 6px;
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
  margin: 14px 15px 0;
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
.content-dialog-box {
  .el-form-item__content {
    line-height: 30px;
    padding-left: 15px;
    font-size: 12px;
  }
}

.alarm-setting-card .el-input__inner {
  height: 33px;
}
.alarmPhoneNumberManageDialog .el-dialog {
  height: 450px;
}
</style>
