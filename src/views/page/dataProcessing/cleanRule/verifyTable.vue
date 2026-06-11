<template>
  <div>
    <div class="gro-wrapper">
      <div style class="title-grop">
        <div style="display: flex">
          <span>校验规则</span>
          <!-- <el-popover placement="top" trigger="click" width="240">
              <div slot>对该字段进行归一化,保证某类字段的统一格式。</div>
              <span slot="reference" class="sjcl-tooltip-1"></span>
            </el-popover> -->
        </div>
        <div>
          <el-button-group>
            <el-button
              size="small"
              plain
              :icon="ElIconPlus"
              title="新增"
              @click="addRow"
            ></el-button>
            <el-button
              size="small"
              plain
              :icon="ElIconDelete"
              title="删除"
              @click="deleteRow"
            ></el-button>
          </el-button-group>
        </div>
      </div>
      <div>
        <el-table
          class="table-lined"
          :data="verifyTableData"
          border
          max-height="300"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="vfTypeName"
            label="校验类型"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="describe"
            label="校验规则"
            min-width="200px"
          ></el-table-column>
        </el-table>
      </div>
    </div>

    <el-dialog
      title="校验规则"
      v-model="dialogFormVisible"
      width="500px"
      @close="closeDialog"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-form
        :model="verifyForm"
        :rules="rules"
        ref="verifyForm"
        label-width="135px"
      >
        <el-form-item label="校验类型：" prop="vfType">
          <el-select
            v-model="verifyForm.vfType"
            placeholder="请选择"
            filterable
            clearable
            size="small"
            style="width: 260px"
          >
            <el-option
              v-for="item in verifyList"
              :key="item.id"
              :label="item.value"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="校验字段："
          prop="oofGuid"
          v-if="!(verifyForm.vfType == 4 || verifyForm.vfType == 5)"
        >
          <el-select
            v-model="verifyForm.oofGuid"
            placeholder="请选择"
            size="small"
            filterable
            clearable
            style="width: 260px"
          >
            <el-option
              v-for="item in fieldList"
              :key="item.guid"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>

        <!-- 取值范围校验 -->
        <div v-if="verifyForm.vfType === '0'">
          <el-form-item
            label="规则1："
            :prop="verifyForm.regex[0].op ? `regex[0].value` : `regex[0].op`"
            :rules="[
              {
                required: true,
                message: verifyForm.regex[0].op ? '请填写规则' : '请选择规则',
                tigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="verifyForm.regex[0].op"
              @change="verifyForm.regex[0].value = ''"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 100px"
            >
              <el-option
                v-for="item in operatorList"
                :key="item.id"
                :label="item.value"
                :value="item.id"
              ></el-option>
            </el-select>
            <el-input
              v-model="verifyForm.regex[0].value"
              size="small"
              clearable
              oninput="value=value.replace(/[^0-9.]/g,'')"
              style="width: 150px"
            ></el-input>
            <el-button
              v-if="!showRule"
              size="mini"
              :icon="ElIconPlus"
              @click="showRule = true"
              style="width: 40px"
            ></el-button>
          </el-form-item>
          <el-form-item label="规则2：" prop="op" v-if="showRule">
            <el-select
              v-model="verifyForm.regex[1].op"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 100px"
            >
              <el-option
                v-for="item in operatorList"
                :key="item.id"
                :label="item.value"
                :value="item.id"
              ></el-option>
            </el-select>
            <el-input
              v-model="verifyForm.regex[1].value"
              size="small"
              clearable
              oninput="value=value.replace(/[^0-9.]/g,'')"
              style="width: 150px"
            ></el-input>
            <el-button
              size="mini"
              :icon="ElIconMinus"
              @click="deleteRule"
              style="width: 40px"
            ></el-button>
          </el-form-item>
        </div>

        <!-- 身份证关联信息校验 -->
        <div v-if="verifyForm.vfType == 4">
          <el-form-item
            label="身份证字段："
            :prop="`idCardField[0].oofGuid`"
            :rules="[
              { required: true, message: '请选择身份证字段', tigger: 'change' },
            ]"
          >
            <el-select
              v-model="verifyForm.idCardField[0].oofGuid"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 260px"
            >
              <el-option
                v-for="item in fieldList"
                :key="item.guid"
                :label="`${item.chiName}(${item.dbName || item.engName})`"
                :value="item.guid"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="出生日期字段：">
            <el-select
              v-model="verifyForm.idCardField[1].oofGuid"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 260px"
            >
              <el-option
                v-for="item in fieldList"
                :key="item.guid"
                :label="`${item.chiName}(${item.dbName || item.engName})`"
                :value="item.guid"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="出生地字段：">
            <el-select
              v-model="verifyForm.idCardField[2].oofGuid"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 260px"
            >
              <el-option
                v-for="item in fieldList"
                :key="item.guid"
                :label="`${item.chiName}(${item.dbName || item.engName})`"
                :value="item.guid"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="性别字段：">
            <el-select
              v-model="verifyForm.idCardField[3].oofGuid"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 260px"
            >
              <el-option
                v-for="item in fieldList"
                :key="item.guid"
                :label="`${item.chiName}(${item.dbName || item.engName})`"
                :value="item.guid"
              ></el-option>
            </el-select>
          </el-form-item>
        </div>

        <!-- 省市校验 -->
        <div v-if="verifyForm.vfType == 5">
          <el-form-item
            label="省份字段："
            prop="regionField[0].oofGuid"
            :rules="[
              { required: true, message: '请选择省份字段', tigger: 'change' },
            ]"
          >
            <el-select
              v-model="verifyForm.regionField[0].oofGuid"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 260px"
            >
              <el-option
                v-for="item in fieldList"
                :key="item.guid"
                :label="`${item.chiName}(${item.dbName || item.engName})`"
                :value="item.guid"
              ></el-option>
            </el-select>
          </el-form-item>
          <el-form-item
            label="市区级字段："
            prop="regionField[1].oofGuid"
            :rules="[
              { required: true, message: '请选择市区级字段', tigger: 'change' },
            ]"
          >
            <el-select
              v-model="verifyForm.regionField[1].oofGuid"
              placeholder="请选择"
              size="small"
              filterable
              clearable
              style="width: 260px"
            >
              <el-option
                v-for="item in fieldList"
                :key="item.guid"
                :label="`${item.chiName}(${item.dbName || item.engName})`"
                :value="item.guid"
              ></el-option>
            </el-select>
          </el-form-item>
        </div>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <el-button type="primary" @click="submitForm('verifyForm')"
          >保 存</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  Plus as ElIconPlus,
  Delete as ElIconDelete,
  Minus as ElIconMinus,
} from '@element-plus/icons'
import {
  getDataVerificationList,
  getVerificationTypeEnum,
  getObjectFieldListApi,
  getOperatorEnum,
  saveOrUpdateDataVerification,
  deleteDataVerification,
} from '@/api/dataProcessing/cleanRule'
import isEqual from 'lodash/isEqual'
export default {
  data() {
    return {
      verifyTableData: [],
      dialogFormVisible: false,
      verifyForm: {
        vfType: '', // 校验类型
        oofGuid: '', // 校验字段Id
        regex: [
          {
            op: '',
            value: '',
          },
          {
            op: '',
            value: '',
          },
        ],
        idCardField: [
          {
            oofGuid: '',
            vfFieldType: '0',
          },
          {
            oofGuid: '',
            vfFieldType: '1',
          },
          {
            oofGuid: '',
            vfFieldType: '2',
          },
          {
            oofGuid: '',
            vfFieldType: '3',
          },
        ],
        regionField: [
          {
            oofGuid: '',
            vfFieldType: '0',
          },
          {
            oofGuid: '',
            vfFieldType: '1',
          },
        ],
      },
      rules: {
        vfType: [
          {
            type: 'string',
            required: true,
            message: '请选择校验类型',
            tigger: 'change',
          },
        ],
        oofGuid: [
          {
            type: 'string',
            required: true,
            message: '请选择校验字段',
            tigger: 'change',
          },
        ],
      },
      verifyList: [],
      selection: [],
      fieldList: [],
      operatorList: [],
      showRule: false,
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconPlus,
      ElIconDelete,
      ElIconMinus,
    }
  },
  name: 'gridTable',
  props: ['mapId', 'resourceId'],
  watch: {
    dialogFormVisible(val) {
      if (val) {
        this.$nextTick(() => {
          this.$refs.verifyForm && this.$refs.verifyForm.clearValidate()
        })
      }
    },
    vfType(val) {
      this.showRule = false
      this.verifyForm.oofGuid = ''
      this.verifyForm.regex = [
        {
          op: '',
          value: '',
        },
        {
          op: '',
          value: '',
        },
      ]
      this.verifyForm.idCardField = [
        {
          oofGuid: '',
          vfFieldType: '0',
        },
        {
          oofGuid: '',
          vfFieldType: '1',
        },
        {
          oofGuid: '',
          vfFieldType: '2',
        },
        {
          oofGuid: '',
          vfFieldType: '3',
        },
      ]
      this.verifyForm.regionField = [
        {
          oofGuid: '',
          vfFieldType: '0',
        },
        {
          oofGuid: '',
          vfFieldType: '1',
        },
      ]
    },
  },
  computed: {
    vfType() {
      return this.verifyForm.vfType
    },
  },
  created() {
    // 校验规则列表
    this.getDataVerificationList()
    // 校验类型
    this.DataVerificationTypeEnum()
    // 字段列表
    this.getObjectFieldList()
    this.getOperatorType()

    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      // 校验规则列表
      this.getDataVerificationList()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {
    console.log(this.mapId)
    console.log(this.resourceId)
  },
  methods: {
    getDataVerificationList() {
      let params = {
        oObjGuid: this.resourceId,
      }
      return new Promise((resolve, reject) => {
        getDataVerificationList(params)
          .then((res) => {
            this.verifyTableData = res.data ? res.data : []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    DataVerificationTypeEnum() {
      return new Promise((resolve, reject) => {
        getVerificationTypeEnum()
          .then((res) => {
            this.verifyList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 获取字段列表 fieldList
    getObjectFieldList() {
      let params = {
        objGuid: this.resourceId,
      }
      return new Promise((resolve, reject) => {
        getObjectFieldListApi(params)
          .then((res) => {
            this.fieldList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 运算符类型
    getOperatorType() {
      return new Promise((resolve, reject) => {
        getOperatorEnum()
          .then((res) => {
            this.operatorList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    deleteRule() {
      this.showRule = false
      this.verifyForm.regex[1] = {
        op: '',
        value: '',
      }
    },

    // 保存表单验证
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 身份证关联信息校验
          if (
            this.verifyForm.vfType == 4 &&
            this.verifyForm.idCardField.filter((item) => item.oofGuid).length <=
              1
          ) {
            this.$message({
              type: 'warning',
              message: '出生日期字段，出生地字段，性别字段中最少选择一个',
            })
            return
          }
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveOrUpdateUnify()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 保存格转规则请求
    saveOrUpdateUnify() {
      let regex = [],
        field = []
      if (this.verifyForm.vfType === '0') {
        regex = this.verifyForm.regex
        field = [
          {
            oofGuid: this.verifyForm.oofGuid,
            vfFieldType: -1,
          },
        ]
      } else if (this.verifyForm.vfType == 4) {
        field = this.verifyForm.idCardField.filter((item) => item.oofGuid)
      } else if (this.verifyForm.vfType == 5) {
        field = this.verifyForm.regionField
      } else {
        field = [
          {
            oofGuid: this.verifyForm.oofGuid,
            vfFieldType: -1,
          },
        ]
      }
      let vfTypeName = this.verifyList.find(
        (item) => item.id == this.verifyForm.vfType
      ).value
      let params = {
        oObjGuid: this.resourceId,
        vfTypeName: vfTypeName,
        vfType: this.verifyForm.vfType,
        vfGuid: '',
        describe: '',
        rule: {
          field: field,
          regex: regex,
        },
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateDataVerification(params)
          .then(() => {
            this.getDataVerificationList()
            this.closeDialog()
            this.$message({
              type: 'success',
              message: '保存成功!',
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    closeDialog() {
      this.verifyForm.vfType = ''
      this.dialogFormVisible = false
    },
    // 格转规则选中事件
    handleSelectionChange(val) {
      this.selection = val
    },
    // 表格删除按钮
    deleteRow() {
      if (this.selection.length == 0) {
        return this.$message.error('请选择')
      }
      this.$confirm('是否继续删除操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'warning',
      })
        .then(() => {
          this.deleteDataVerification()
        })
        .catch(() => {})
    },
    // 发送删除请求
    deleteDataVerification() {
      let vfGuid = this.selection.map((item) => {
        return item.vfGuid
      })
      let params = {
        oObjGuid: this.resourceId,
        vfGuidList: vfGuid,
      }
      return new Promise((resolve, reject) => {
        deleteDataVerification(params)
          .then(() => {
            this.getDataVerificationList()
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    addRow() {
      this.dialogFormVisible = true
    },
  },
}
</script>

<style lang="scss" scoped>
:deep(.el-form-item__label){
  min-width: 120px;
  text-align: right;
}
.title-grop {
  div:nth-child(2) {
    margin-right: 8px;
  }
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
</style>
