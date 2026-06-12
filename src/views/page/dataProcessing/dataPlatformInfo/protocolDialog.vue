<template>
  <div>
    <el-dialog
      title="协议信息"
      :model-value="isShow"
      width="400px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div style="padding: 0px">
        <el-form
          :model="ruleForm"
          ref="ruleForm"
          :rules="rules"
          label-width="120px"
        >
          <div v-for="(item, index) in ruleForm.fields" :key="index">
            <el-form-item
              :label="`${item.name}`"
              :prop="`fields.${index}.value`"
              :rules="[
                {
                  required: true,
                  message: `${item.type === 0 ? '请输入' : '请选择'}`,
                  trigger: `${item.type === 0 ? ['blur', 'change'] : 'change'}`,
                },
              ]"
            >
              <div class="data-base">
                <el-input
                  v-model="item.value"
                  :placeholder="item.type === 0 ? '请输入' : '请选择'"
                  size="mini"
                  :title="item.value"
                  clearable
                  style="width: 240px"
                  v-if="item.type === 0 && item.name !== '分区数'"
                ></el-input>
                <el-input
                  v-model="item.value"
                  :placeholder="item.type === 0 ? '请输入' : '请选择'"
                  size="mini"
                  :title="item.value"
                  clearable
                  oninput="value = value.replace(/[^\d]/g,'')"
                  style="width: 240px"
                  v-else-if="item.type === 0 && item.name === '分区数'"
                ></el-input>
                <span
                  v-else-if="item.type === 2 && item.btnName === '设置'"
                  class="redisKey"
                  :title="`${item.value.join(';')}`"
                  >{{ item.value.join(';') }}</span
                >
                <el-select
                  v-model="item.value"
                  :placeholder="item.type === 0 ? '请输入' : '请选择'"
                  size="mini"
                  clearable
                  style="width: 240px"
                  filterable
                  :multiple="item.type === 1 ? false : true"
                  v-else
                >
                  <el-option
                    v-for="(option, optionIndex) in item.list"
                    :key="optionIndex"
                    :value="option.id"
                    :label="option.value"
                  ></el-option>
                </el-select>
                <el-button
                  v-if="item.btnName"
                  type="primary"
                  @click="btnClick(item)"
                  >{{ item.btnName }}</el-button
                >
              </div>
            </el-form-item>
          </div>
        </el-form>
        <div
          v-if="ruleForm.fields.length === 0"
          style="color: #303133; text-align: center; line-height: 100px"
        >
          暂无协议信息
        </div>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >保 存</el-button
        >
      </div></template>
    </el-dialog>

    <!-- 设置dialog -->
    <el-dialog
      :model-value="setVisible"
      width="500px"
      @close="setVisible = false"
      :close-on-click-modal="false"
      title="设置"
    >
      <div style="padding: 0px">
        <el-table
          :data="tableData"
          ref="singleTable"
          style="width: 100%"
          class="table-lined"
          border
          :header-cell-style="{ height: '38px', padding: '0px 0' }"
          :cell-style="{ height: '30px', padding: '3px 0' }"
          header-cell-class-name="headerRowClassName"
          @selection-change="selectionChange"
          max-height="500"
        >
          <el-table-column
            type="selection"
            align="center"
            width="35"
          ></el-table-column>
          <el-table-column
            prop="value4"
            min-width="180"
            label="字段数据元内部标识符"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="value"
            min-width="120"
            label="字段名称"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="value5"
            min-width="120"
            label="字段类型"
            align="center"
          ></el-table-column>
        </el-table>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="setVisible = false">取 消</el-button>
        <el-button type="primary" @click="saveField">保 存</el-button>
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  autoNameApi,
  saveProtocolInfoApi,
  getEnumListApi,
} from '@/api/dataProcessing/dataPlatformInfo'
export default {
  name: 'protocolDialog',
  props: {
    dialogVisible: {
      type: null
    },
    rowObj: {
      type: null
    },
    oObjGuid: {
      type: null
    },
    protocolFields: {
      type: null
    }
  },
  data() {
    return {
      isShow: this.dialogVisible,
      ruleForm: {
        fields: [],
      },
      rules: {},
      setVisible: false,
      tableData: [],
      selection: [],
      fieldId: null,
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.getFormData()
      } else {
        this.ruleForm.fields = []
      }
    },
    // 设置模态框
    setVisible(val) {
      if (!val) {
        this.tableData = []
        this.selection = []
      }
    },
  },
  computed: {},
  created() {},
  mounted() {},
  methods: {
    async getFormData() {
      let formData = this.protocolFields
      console.log(formData)
      for (let k = 0; k < formData.length; k++) {
        // 设置按钮
        if (formData[k].name == '数据库表名') {
          formData[k].btnName = '智能获取'
          formData[k].btnEvent = 'autoName'
        } else if (
          formData[k].name == 'redisKey' ||
          formData[k].name == '主键列'
        ) {
          formData[k].btnName = '设置'
          formData[k].btnEvent = 'setKey'
        } else {
          formData[k].btnName = ''
        }
        if (formData[k].dataSourceUrl !== '') {
          let params = this.getUrlParams(formData[k].dataSourceUrl)
          formData[k]['list'] = await this.getEnumList(
            formData[k].dataSourceUrl.split('?')[0],
            params
          )
        }
        if (formData[k].type == 2) {
          formData[k].value = formData[k].value.split(',')
        }
      }
      this.ruleForm.fields = formData
    },
    getEnumList(url, params) {
      let isobjectId = params.hasOwnProperty('oObjGuid')
      if (isobjectId) {
        params.oObjGuid = params.oObjGuid
      }
      // 原url不能当成参数来调用  先接口的调用方式为function
      return new Promise((resolve, reject) => {
        getEnumListApi(url, params)
          .then((res) => {
            resolve(res.data || [])
          })
          .catch((error) => {
            reject([])
          })
      })
    },
    // 获取url参数
    getUrlParams(url) {
      let obj = {}
      let urlArr = url.split('?')
      if (urlArr.length > 1) {
        let params = urlArr[1].split('&')
        if (params.length === 1) {
          obj[params[0].split('=')[0]] = params[0].split('=')[1]
        } else {
          params.map((item) => {
            obj[item.split('=')[0]] = item.split('=')[1]
          })
        }
        return obj
      }
      return ''
    },
    btnClick(item) {
      console.log(item)
      this[item.btnEvent](item)
    },
    // 智能获取
    autoName(item) {
      let params = {
        oObjGuid: this.oObjGuid,
      }
      console.log(params)
      autoNameApi(params).then((res) => {
        item.value = res.data
      })
    },
    // 设置RedisKey
    setKey(item) {
      console.log(item)
      const self = this
      this.setVisible = true
      this.tableData = item.list
      this.selection = item.value
      this.fieldId = item.id
      // toggleRowSelection
      self.selection.forEach((select) => {
        self.tableData.forEach((row) => {
          if (select === row.value4) {
            console.log(row)
            self.$nextTick(() => {
              self.$refs.singleTable.toggleRowSelection(row)
            })
          }
        })
      })
    },
    selectionChange(selection) {
      console.log(selection)
      this.selection = selection.map((item) => {
        return item.value4
      })
    },
    saveField() {
      console.log(this.selection)
      if (this.selection.length === 0) {
        return this.$message.error('未选择')
      }
      // this.setVisible = false;
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          this.ruleForm.fields.forEach((item) => {
            if (this.fieldId === item.id) {
              item.value = this.selection
            }
          })

          this.setVisible = false
        })
        .catch(() => {})
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.saveProtocolInfo()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    saveProtocolInfo() {
      let values = {}
      this.ruleForm.fields.map((item) => {
        values[item.id] = item.type === 2 ? item.value.join(',') : item.value
      })
      let params = {
        oObjGuid: this.oObjGuid,
        pfrGuid: this.rowObj.guid,
        values: values,
      }

      saveProtocolInfoApi(params).then((res) => {
        this.closeDialog()
        this.$message({
          type: 'success',
          message: '保存成功!',
        })
        this.$parent.$parent.getPlatformInfoList()
      })
    },
    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow, 'protocolVisible')
    },
  },
}
</script>

<style lang="scss" scoped>
.redisKey {
  width: 240px;
  border: 1px solid #d0d3d9;
  height: 32px;
  line-height: 32px;
  padding: 0 14px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.data-base {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  .btn-name {
    width: 80px;
    text-align: center;
    line-height: 32px;
    height: 32px;
    background-color: #e5f2ff;
    border: solid 1px #409eff;
    font-size: 12px;
    color: #409eff;
    cursor: pointer;
  }
}
</style>
