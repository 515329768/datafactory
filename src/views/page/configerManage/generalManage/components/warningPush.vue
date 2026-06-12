<template>
  <div class="tab-content">
    <div class="main-content">
      <div class="form-title">推送设置</div>
      <div class="pushSet">
        <div class="btn-group">
          <simple-button
            buttonValue="删除"
            buttonType="deleteBut"
            @beforeDelete="beforeDelete"
            @handleDelete="del"
            style="margin-left: 10px"
          ></simple-button>
          <el-button
            :disabled="multipleSelection.length !== 1"
            plain
            size="small"
            @click="edit"
            >编辑</el-button
          >
          <simple-button
            buttonValue="新增"
            buttonType="defaultBut"
            @handleClick="add"
          ></simple-button>
        </div>
        <el-table
          :data="dataSource"
          class="table-lined"
          border
          tooltip-effect="light"
          style="width: 100%"
          :class="'dirtyDataTanle'"
          @selection-change="handleSelectionChange"
          v-loading="loading"
        >
          <el-table-column type="selection" width="40"></el-table-column>
          <el-table-column
            label="序号"
            type="index"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            label="推送方式"
            prop="pushMode"
            align="center"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            label="告警级别"
            prop="alarmLevel"
            align="center"
            min-width="150px"
          ></el-table-column>
          <el-table-column
            label="启用状态"
            prop="isEnable"
            :formatter="
              (row) => {
                return row.isEnable == 'true' ? '是' : '否'
              }
            "
            align="center"
            min-width="150px"
          ></el-table-column>
          <el-table-column
            label="备注"
            prop="remark"
            align="center"
            min-width="150px"
          ></el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
      </div>
    </div>
    <el-dialog
      class="addDialog"
      :title="isEdit ? '编辑' : '新增'"
      v-model="dialogFormVisible"
    >
      <el-form :rules="rules" ref="form" :model="form" label-width="120px">
        <el-form-item label="推送模式 ：" prop="pushMode">
          <el-select
            @change="selectChange"
            v-model="form.pushMode"
            placeholder="请选择推送模式"
            size="small"
          >
            <!-- <el-option label="运维kafka" value="运维kafka"></el-option> -->
            <el-option label="http" value="http"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="告警级别 ："
          prop="alarmLevel"
          :label-width="formLabelWidth"
        >
          <el-checkbox-group v-model="form.alarmLevel">
            <el-checkbox
              v-for="level in levelOptions"
              :label="level"
              :key="level"
              >{{ level }}</el-checkbox
            >
          </el-checkbox-group>
        </el-form-item>
        <el-form-item label="启用状态 ：" prop="isEnable">
          <el-radio v-model="form.isEnable" :label="true">是</el-radio>
          <el-radio v-model="form.isEnable" :label="false">否</el-radio>
        </el-form-item>
        <el-form-item
          v-if="form.pushMode === '运维kafka'"
          label="zookeeperIP ："
          prop="zookeeperIP"
        >
          <el-input
            v-model="form.zookeeperIP"
            size="small"
            autocomplete="off"
            style="width: 200px"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-if="form.pushMode === '运维kafka'"
          label="clusterAddr ："
          prop="clusterAddr"
        >
          <el-input
            v-model="form.clusterAddr"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-if="form.pushMode === '运维kafka'"
          label="topic ："
          prop="topic"
        >
          <el-input
            v-model="form.topic"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-if="form.pushMode === 'http'"
          label="接口地址 ："
          prop="pushAlarmInfoUrl"
        >
          <el-input
            v-model="form.pushAlarmInfoUrl"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>
        <el-form-item label="备注 ：">
          <el-input
            v-model="form.remark"
            type="textarea"
            rows="3"
            size="small"
            autocomplete="off"
          ></el-input>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleOk">确 定</el-button>
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import SimpleButton from '@/components/commons/simplebutton'
import {
  getGeneralSetting,
  saveOrUpdateGeneralSetting,
} from '@/api/resourceManage/generalManage'
export default {
  name: 'dataAssets',
  components: {
    'simple-button': SimpleButton,
  },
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
    let pushModeValidator = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请选择推送模式！'))
      }
      let flag =
        this.dataSource &&
        this.dataSource.find((item) => {
          return value == item.pushMode
        })
      if (!this.isEdit && flag) {
        callback(new Error('同一种推送方式只能添加一次！请选择其他推送模式！'))
      } else {
        callback()
      }
    }
    return {
      loading: false,
      loadingOK: false,
      dataSource: [],
      dialogFormVisible: false,
      multipleSelection: [], // 选中的数据
      isEdit: false,
      pushModeList: ['运维kafka', 'http'],
      form: {
        alarmLevel: ['一般'],
        pushMode: '',
        clusterAddr: '',
        zookeeperIP: '',
        isEnable: true,
        topic: '',
        remark: '',
        pushAlarmInfoUrl: '',
      },
      formLabelWidth: '120px',
      levelOptions: ['一般', '告警', '严重'],
      rules: {
        pushMode: {
          required: true,
          // message: "请选择推送模式！",
          trigger: 'blur',
          validator: pushModeValidator,
        },
        alarmLevel: {
          required: true,
          message: '请选择告警级别！',
          trigger: 'blur',
        },
        isEnable: {
          required: true,
          message: '启用状态必选！',
          trigger: 'blur',
        },
        zookeeperIP: {
          required: true,
          message: 'zookeeperIP必填！',
          trigger: 'blur',
        },
        clusterAddr: {
          required: true,
          message: 'clusterAddr必填！',
          trigger: 'blur',
        },
        topic: {
          required: true,
          message: 'topic必填！',
          trigger: 'blur',
        },
        pushAlarmInfoUrl: {
          required: true,
          message: '接口地址必填！',
          trigger: 'blur',
        },
      },
    }
  },
  methods: {
    getImageUrl,
    initSetting() {},
    getSetting() {
      this.loading = true
      let params = {
        parentId: this.parentId,
      }
      return new Promise((resolve, reject) => {
        getGeneralSetting(params)
          .then((response) => {
            this.loading = false
            const { data } = response
            const { thresholdValue } = data || { thresholdValue: [] }

            const { warnPush } = thresholdValue
            this.dataSource = warnPush || []
          })
          .catch((error) => {
            this.loading = false
            reject(error)
            this.$message({
              type: 'faile',
            })
          })
      })
    },
    initForm() {
      this.$refs.form && this.$refs.form.clearValidate()
      this.form = {
        alarmLevel: ['一般'],
        pushMode: '',
        clusterAddr: '',
        zookeeperIP: '',
        pushAlarmInfoUrl: '',
        isEnable: true,
        topic: '',
        remark: '',
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    add() {
      this.initForm()
      this.dialogFormVisible = true
    },
    edit() {
      this.initForm()
      if (this.multipleSelection.length !== 1) {
        this.$message.warning('请选择且只选择一条数据进行操作')
      } else {
        this.dialogFormVisible = true
        this.isEdit = true
        let row = this.multipleSelection[0]
        let alarmLevelList = row.alarmLevel.split(',')
        let isEnable = JSON.parse(row.isEnable)

        this.form = {
          ...this.multipleSelection[0],
          alarmLevel: alarmLevelList,
          isEnable: isEnable,
        }
      }
    },
    beforeDelete(callBack) {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },
    del() {
      let ids = this.multipleSelection.map((item) => item.id)
      ids.forEach((id) => {
        const sIndex = this.dataSource.findIndex((item) => item.id === id)
        this.dataSource.splice(sIndex, 1)
      })
    },
    handleOk(boolean, obj) {
      this.$refs.form.validate((valid) => {
        console.log(valid)
        if (valid) {
          this.handleSubmit()
        } else {
          return false
        }
      })
    },
    // form 运维方式下拉框变化时清空一下表单的校验结果
    selectChange() {
      this.$refs.form && this.$refs.form.clearValidate()
    },
    handleSubmit() {
      const alarmLevel = this.form.alarmLevel.map((item) => item).join(',')
      this.loadingOK = true
      if (this.isEdit) {
        let params = {
          id: this.multipleSelection[0].id,
          ...this.form,
          alarmLevel,
        }
        const sIndex = this.dataSource.findIndex(
          (item) => item.id === this.multipleSelection[0].id
        )
        this.dataSource.splice(sIndex, 1, params)
      } else {
        if (this.form.pushMode === this.pushModeList[0]) {
          let thresholdValueAlarmPush = {
            pushMode: this.form.pushMode,
            alarmLevel,
            isEnable: JSON.parse(this.form.isEnable),
            zookeeperIP: this.form.zookeeperIP,
            clusterAddr: this.form.clusterAddr,
            topic: this.form.topic,
            remark: this.form.remark,
          }
          this.dataSource.push(thresholdValueAlarmPush)
        } else if (this.form.pushMode === this.pushModeList[1]) {
          let thresholdValueAlarmPush = {
            pushMode: this.form.pushMode,
            alarmLevel,
            isEnable: JSON.parse(this.form.isEnable),
            pushAlarmInfoUrl: this.form.pushAlarmInfoUrl,
            remark: this.form.remark,
          }
          this.dataSource.push(thresholdValueAlarmPush)
        }

        this.loadingOK = false
        this.dialogFormVisible = false
      }
    },

    saveSetting() {
      let params = {
        parentId: this.parentId,
        name: this.parentName + '配置',
        treeType: this.treeType,
        isActive: this.isActive,
        thresholdValue: {
          warnPush: this.dataSource,
        },
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateGeneralSetting(params)
          .then(() => {
            this.loading = false
            this.$message({
              type: 'success',
              message: this.parentName + '配置保存成功',
            })
            resolve()
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.tab-content {
  .main-content {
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
    .pushSet {
      padding: 0 30px;
      .btn-group {
        width: 100%;
        display: flex;
        flex-direction: row-reverse;
        margin-bottom: 8px;
      }
    }
  }
}
</style>

<style>
.addDialog .el-dialog {
  width: 600px;
  height: 560px;
  min-width: 560px;
  min-width: 600px;
  display: flex;
  flex-direction: column;
  position: absolute;
  margin: 0 !important;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  max-height: calc(100% - 60px);
  max-width: calc(100% - 60px);
}

.addDialog .el-dialog__body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 40px 20px 20px;
}
</style>
