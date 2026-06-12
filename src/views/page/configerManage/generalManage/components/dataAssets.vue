<template>
  <div class="tab-content" v-loading="loading">
    <el-form>
      <div class="form-title">告警阈值</div>
      <div class="have-checkbox lineheight48">
        <el-checkbox v-model="form.noDataCheck"></el-checkbox
        >&nbsp;近一日数据量为0时，表示数据异常。
      </div>
      <div class="no-checkbox lineheight32">
        警告级别
        <el-select
          :disabled="!form.noDataCheck"
          v-model="form.noDataAlarmLevel"
          style="width: 100px; margin: 0 10px"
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
      <div class="have-checkbox lineheight48">
        <el-checkbox v-model="form.fluctuateCheck"></el-checkbox
        >&nbsp;近一日比近七日均量波动超过
        <el-form-item style="display: inline-block">
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            v-model="form.fluctuateRate"
            style="width: 60px"
            size="mini"
            :disabled="!form.fluctuateCheck"
          ></el-input> </el-form-item
        >&nbsp;%，表示数据异常。
      </div>
      <div class="no-checkbox lineheight32">
        警告级别
        <el-select
          v-model="form.fluctuateAlarmLevel"
          style="width: 100px; margin: 0 10px"
          size="mini"
          :disabled="!form.fluctuateCheck"
        >
          <el-option
            v-for="item in alarmLevelList"
            :key="item.value"
            :label="item.value"
            :value="item.value"
          ></el-option>
        </el-select>
      </div>
      <div class="form-title">基础设置</div>
      <div class="form-value">
        数据资产保留天数：
        <el-form-item style="display: inline-block">
          <el-input
            oninput="value=value.replace(/[^\d.]/g, '')"
            v-model="form.assetsStoreDays"
            style="width: 60px"
            size="mini"
          ></el-input> </el-form-item
        >&nbsp;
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
  name: 'dataAssets',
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
  created() {
    this.getSetting()
  },
  data() {
    return {
      loading: false,
      isChange: false,
      firstData: {
        assetsStoreDays: '',
        fluctuateAlarmLevel: '',
        fluctuateCheck: '',
        fluctuateRate: '',
        noDataAlarmLevel: '',
        noDataCheck: '',
      },
      form: {
        assetsStoreDays: '',
        fluctuateAlarmLevel: '',
        fluctuateCheck: '',
        fluctuateRate: '',
        noDataAlarmLevel: '',
        noDataCheck: '',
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
  methods: {
    getSetting() {
      this.loading = true
      let params = {
        parentId: this.parentId,
      }
      let firstData = {
        assetsStoreDays: '',
        fluctuateAlarmLevel: '',
        fluctuateCheck: '',
        fluctuateRate: '',
        noDataAlarmLevel: '',
        noDataCheck: '',
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            this.loading = false
            const { thresholdValue } = response.data || {
              thresholdValue: {
                assetsStoreDays: '',
                fluctuateAlarmLevel: '',
                fluctuateCheck: '',
                fluctuateRate: '',
                noDataAlarmLevel: '',
                noDataCheck: '',
              },
            }
            const {
              assetsStoreDays,
              fluctuateAlarmLevel,
              fluctuateCheck,
              fluctuateRate,
              noDataAlarmLevel,
              noDataCheck,
            } = thresholdValue
            firstData = {
              assetsStoreDays,
              fluctuateAlarmLevel,
              fluctuateCheck: JSON.parse(fluctuateCheck),
              fluctuateRate,
              noDataAlarmLevel,
              noDataCheck: JSON.parse(noDataCheck),
            }

            this.firstData = firstData
            this.form.assetsStoreDays = assetsStoreDays
            this.form.fluctuateAlarmLevel = fluctuateAlarmLevel
            this.form.fluctuateCheck = JSON.parse(fluctuateCheck)
            this.form.fluctuateRate = fluctuateRate
            this.form.noDataAlarmLevel = noDataAlarmLevel
            this.form.noDataCheck = JSON.parse(noDataCheck)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    saveSetting() {
      let thresholdValueProperty = {
        noDataCheck: this.form.noDataCheck,
        noDataAlarmLevel: this.form.noDataAlarmLevel,
        fluctuateCheck: this.form.fluctuateCheck,
        fluctuateAlarmLevel: this.form.fluctuateAlarmLevel,
        fluctuateRate: this.form.fluctuateRate,
        assetsStoreDays: this.form.assetsStoreDays,
      }

      let params = {
        parentId: this.parentId,
        name: this.parentName + '配置',
        treeType: this.treeType,
        isActive: this.isActive,
        thresholdValue: thresholdValueProperty,
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateGeneralSetting(params)
          .then(() => {
            this.$message({
              type: 'success',
              message: this.parentName + '配置保存成功',
            })
            this.isChange = false
            this.firstData = {
              ...thresholdValueProperty,
              passScore: this.form.passScore,
              abnormalDataPersistNums: this.form.abnormalDataPersistNums,
              abnormalDataPersistDays: this.form.abnormalDataPersistDays,
              qualityReportPersisttDays: this.form.qualityReportPersisttDays,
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
    initSetting() {
      this.form = { ...this.firstData }
    },
    isObjectValueEqal(formData, firData) {
      let aProps = Object.getOwnPropertyNames(formData)
      let bProps = Object.getOwnPropertyNames(firData)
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
.lineheight32 {
  font-size: 14px;
  height: 32px;
  line-height: 32px;
}

.lineheight48 {
  font-size: 14px;
  height: 48px;
  line-height: 48px;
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
