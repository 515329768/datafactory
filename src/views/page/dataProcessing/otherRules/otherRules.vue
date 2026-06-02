<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>协议{{ this.$route.query.resourceChiName }}的其他规则</div>
    </div>
    <div class="page-content">
      <div class="top-content">
        <div style="margin-bottom: 16px; font-size: 14px; font-weight: 700">
          时间管理规则信息
        </div>
        <div class="form-content">
          <el-form
            :inline="true"
            :model="ruleForm"
            ref="ruleForm"
            size="small"
            :rules="rules"
            label-width="110px"
          >
            <el-form-item label="时间字段:" prop="code">
              <el-select
                v-model="ruleForm.code"
                @change="timeFiledChange"
                placeholder="请选择"
                filterable
                clearable
              >
                <el-option
                  v-for="(item, index) in objectFieldList"
                  :key="index"
                  :value="item.guid"
                  :label="`${item.chiName}（${item.dbName}）`"
                ></el-option>

                <!--                   :label="`${item.chiName}（${item.dbName}）`"
                  -->
              </el-select>
            </el-form-item>
            <el-form-item label="处理规则:" prop="timeRule">
              <el-select
                v-model="ruleForm.timeRule"
                placeholder="请选择"
                clearable
              >
                <el-option
                  v-for="(item, index) in timeRuleEnum"
                  :key="index"
                  :label="item.name"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <el-button
            type="primary"
            style="margin-top: 40px"
            @click="saveTimeRule('ruleForm')"
            size="small"
            >保存</el-button
          >
        </div>

        <div style="margin: 10px 0 16px 0; font-size: 14px; font-weight: 700">
          数据对账字段设置
        </div>
        <div class="form-content">
          <el-form
            :inline="true"
            :model="ruleForm1"
            size="small"
            :disabled="true"
            ref="ruleForm1"
            label-width="110px"
          >
            <el-form-item label="原始数据标识:">
              <el-select
                v-model="ruleForm1.dataIdField"
                placeholder="请选择"
                filterable
                :disabled="!ruleForm1.isCheck"
                clearable
              >
                <el-option
                  v-for="(item, index) in objectFieldList"
                  :key="index"
                  :value="item.guid"
                  :label="`${item.chiName}（${item.dbName}）`"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="数据抽取时间:">
              <el-select
                v-model="ruleForm1.dataTimeField"
                placeholder="请选择"
                filterable
                :disabled="!ruleForm1.isCheck"
                clearable
              >
                <el-option
                  v-for="(item, index) in objectFieldList"
                  :key="index"
                  :value="item.guid"
                  :label="`${item.chiName}（${item.dbName}）`"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
        </div>

        <!--问题数据采集规则 S-->
        <div style="margin: 10px 0 16px 0; font-size: 14px; font-weight: 700">
          问题数据采集规则
        </div>
        <div class="form-content-two">
          <div class="mb-m">
            <el-checkbox
              :true-label="1"
              :false-label="0"
              v-model="errorForm.capSwitch"
              >启用问题数据采集服务</el-checkbox
            >
          </div>

          <el-form
            :model="errorForm"
            size="small"
            ref="errorForm"
            label-width="150px"
            :rules="errorRules"
            :disabled="errorForm.capSwitch === 0"
          >
            <el-form-item label="采集问题数据类型：" prop="capDataType">
              <div class="form-inline-wrap">
                <el-radio-group
                  v-model="errorForm.capDataType"
                  @change="capDataTypeChange"
                  class="radio-class"
                >
                  <el-radio :label="0">全部</el-radio>
                  <el-radio :label="1">指定采集类型</el-radio>
                </el-radio-group>

                <!-- objectFieldList -->
                <el-select
                  v-model="errorForm.dataTypes"
                  style="minwidth: 240px"
                  multiple
                  v-if="errorForm.capDataType === 1"
                >
                  <el-option
                    v-for="item in typeOptions"
                    :value="item.value"
                    :label="item.label"
                    :key="item.value"
                  ></el-option>
                </el-select>
              </div>
            </el-form-item>

            <el-form-item label="采集数据处理节点：" prop="capNodeType">
              <div class="form-inline-wrap">
                <el-radio-group
                  v-model="errorForm.capNodeType"
                  @change="capNodeChange"
                  class="radio-class"
                >
                  <el-radio :label="0">全部</el-radio>
                  <el-radio :label="1">指定数据处理节点</el-radio>
                </el-radio-group>

                <el-select
                  multiple
                  v-model="errorForm.dataNodes"
                  v-if="errorForm.capNodeType === 1"
                  style="minwidth: 240px"
                >
                  <el-option
                    v-for="item in nodeOptions"
                    :value="item.value"
                    :label="item.label"
                    :key="item.value"
                  ></el-option>
                </el-select>
              </div>
            </el-form-item>

            <el-form-item label="原始数据属性标注：">
              <div class="form-block-wrap">
                <div class="form-inline-wrap mb-m">
                  <div class="label-width">数据来源：</div>
                  <div>
                    <el-select
                      v-model="errorForm.dataSource"
                      clearable
                      style="minwidth: 240px"
                      filterable
                    >
                      <el-option
                        v-for="(item, index) in objectFieldList"
                        :key="index"
                        :value="item.guid"
                        :label="`${item.chiName}（${item.dbName}）`"
                      ></el-option>
                      <!-- <el-option
                          v-for="item in otherOptions"
                          :value="item.value"
                          :label="item.label"
                          :key="item.value"
                        ></el-option>-->
                    </el-select>
                  </div>
                </div>

                <div class="form-inline-wrap mb-m">
                  <div class="label-width">数据记录ID：</div>
                  <div>
                    <el-select
                      v-model="errorForm.dataId"
                      clearable
                      style="minwidth: 240px"
                      filterable
                    >
                      <el-option
                        v-for="(item, index) in objectFieldList"
                        :key="index"
                        :value="item.guid"
                        :label="`${item.chiName}（${item.dbName}）`"
                      ></el-option>
                      <!-- <el-option
                          v-for="item in otherOptions"
                          :value="item.value"
                          :label="item.label"
                          :key="item.value"
                        ></el-option>-->
                    </el-select>
                  </div>
                </div>

                <div class="form-inline-wrap mb-m">
                  <div class="label-width">数据批次ID：</div>
                  <div>
                    <el-select
                      v-model="errorForm.batchId"
                      clearable
                      filterable
                      style="minwidth: 240px"
                    >
                      <!-- <el-option
                          v-for="item in otherOptions"
                          :value="item.value"
                          :label="item.label"
                          :key="item.value"
                        ></el-option>-->

                      <el-option
                        v-for="(item, index) in objectFieldList"
                        :key="index"
                        :value="item.guid"
                        :label="`${item.chiName}（${item.dbName}）`"
                      ></el-option>
                    </el-select>
                  </div>
                </div>
              </div>
            </el-form-item>
          </el-form>

          <div class="btn-save-wrap">
            <el-button
              type="primary"
              @click="saveErrorRuleFn"
              size="small"
              :loading="errorLoad"
              >保存</el-button
            >
          </div>
        </div>
        <!--问题数据采集规则 E-->
      </div>
      <div class="extract-rules-gro">
        <encoding-rule
          :objectId="oObjGuid"
          :objectFieldList="objectFieldList"
        ></encoding-rule>

        <upload-rule
          :objectId="oObjGuid"
          :objectFieldList="objectFieldList"
        ></upload-rule>
      </div>
    </div>
  </div>
</template>

<script>
import uploadRule from './uploadRule.vue'
import encodingRule from './encodingRule'
import {
  getTimeFieldRuleApi,
  getStatementFieldRuleApi,
  getObjectFieldListApi,
  timeFieldTypeEnumApi,
  saveTimeFieldRuleApi,
  saveStatementFieldRuleApi,
} from '@/api/dataProcessing/otherRules'

import {
  getErrorDataCapRuleInfo, // 获取问题数据采集规则
  saveErrorDataCapRuleInfo, // 保存问题数据采集规则
  errorDataTypeEnum, // 采集问题数据类型Options
  errorDataProcessNodeList, // 采集数据处理节点Options
  objectFieldList,
} from '@/api/problemManage'
import uuidv1 from 'uuid/v1'

import isEqual from 'lodash/isEqual'

export default {
  name: 'otherRules',
  components: { uploadRule, encodingRule },
  data() {
    return {
      ruleForm: {
        code: '',
        timeRule: '',
      },
      ruleForm1: {
        isCheck: false,
        dataIdField: '',
        dataIdFieldcfGuid: '',
        dataTimeField: '',
        dataTimeFieldcfGuid: '',
      },

      rules: {
        code: [{ required: true, message: '请选择', tigger: 'change' }],
        timeRule: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
      },

      objectFieldList: [],
      timeRuleEnum: [], //时间处理规则枚举
      cfGuid: '',
      oObjGuid: '',
      loadFlag: true, // 首次打开页面
      queryValue: {}, // 页面中携带的参数信息

      nodeOptions: [], //采集数据处理节点列表
      typeOptions: [], // 采集问题数据类型
      otherOptions: [],
      errorForm: {
        batchId: '', // 数据批次ID字段配置
        capDataType: null, // 采集问题数据的类型范围：0-全部 1-指定采集类型
        capNodeType: null, // 采集问题数据的处理节点范围：0-全部 1-指定处理节点
        capSwitch: null, //  问题数据采集开关
        dataId: '', // 数据记录ID字段配置
        dataNodes: [], // 指定问题数据处理节点列表 array integer
        dataSource: '', // 数据来源字段配置 string
        dataTypes: [], // 指定问题数据采集类型列表 array integer
        ecrGuid: '', // 问题数据采集规则guid string
      },
      errorRules: {
        capNodeType: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        capDataType: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
      },
      errorLoad: false,
    }
  },
  created() {
    this.initFn()
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.initFn()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    capDataTypeChange() {
      this.errorForm.dataTypes = []
    },
    capNodeChange() {
      this.errorForm.dataNodes = []
    },
    initFn() {
      this.queryValue = Object.assign({}, this.$route.query)
      this.oObjGuid = this.$route.query.resourceId

      // 时间管理规则信息 和数据对账的options获取
      this.getObjectFieldList()
      this.getTimeFieldTypeEnum()

      // 问题管理新增的Options获取
      this.getErrorDataNodeListFn()
      this.getErrorDataTypeFn()

      // this.getOtherObjectFieldListFn();

      // 获取回显 时间管理规则
      this.getTimeFieldRule()
      // 获取回显 数据对账
      this.getDataIdField()
      // 获取回显问题管理
      this.getErrorDataCapRuleInfoFn()
    },
    getOtherObjectFieldListFn() {
      objectFieldList({ OObjGuid: this.oObjGuid })
        .then((res) => {
          const arr = res.data || []
          const brr = arr.map((item) => {
            return {
              label: item.value2,
              value: item.id,
            }
          })
          this.otherOptions = brr
        })
        .catch(() => {})
    },
    getErrorDataTypeFn() {
      errorDataTypeEnum({})
        .then((res) => {
          const arr = res.data || []
          const brr = arr.map((item) => {
            return {
              label: item.value2,
              value: item.id,
            }
          })
          this.typeOptions = brr
        })
        .catch(() => {})
    },
    getErrorDataNodeListFn() {
      errorDataProcessNodeList({})
        .then((res) => {
          const arr = res.data || []
          const brr = arr.map((item) => {
            return {
              label: `${item.progName}[${item.ip}]`,
              value: `${item.progName}[${item.ip}]`,
            }
          })
          this.nodeOptions = brr
        })
        .catch(() => {
          this.nodeOptions = []
        })
    },

    // 获取问题管理规则的回显
    getErrorDataCapRuleInfoFn() {
      getErrorDataCapRuleInfo({ oObjGuid: this.$route.query.resourceId }).then(
        (res) => {
          this.errorForm = res.data || {
            batchId: '', // 数据批次ID字段配置
            capDataType: null, // 采集问题数据的类型范围：0-全部 1-指定采集类型
            capNodeType: null, // 采集问题数据的处理节点范围：0-全部 1-指定处理节点
            capSwitch: null, //  问题数据采集开关
            dataId: '', // 数据记录ID字段配置
            dataNodes: [], // 指定问题数据处理节点列表 array integer
            dataSource: '', // 数据来源字段配置 string
            dataTypes: [], // 指定问题数据采集类型列表 array integer
            ecrGuid: '', // 问题数据采集规则guid string
            oObjGuid: '', // 协议id string
          }
        }
      )
    },
    saveErrorRuleFn() {
      // ecrGuid: "", // 问题数据采集规则guid string

      const { capSwitch, ecrGuid, ...resetParmas } = this.errorForm

      this.$refs['errorForm'].validate((valid) => {
        if (!valid) {
          this.$message({
            showClose: true,
            type: 'error',
            message: '请按提示完成填写!',
          })
          return false
        }

        const { capDataType, dataTypes, capNodeType, dataNodes } =
          this.errorForm

        if (capDataType === 1 && dataTypes.length === 0) {
          this.$message({
            type: 'info',
            message: '指定采集类型不能为空!',
          })
          return
        }

        if (capNodeType === 1 && dataNodes.length === 0) {
          this.$message({
            type: 'info',
            message: '指定数据处理节点不能为空!',
          })
          return
        }

        this.errorLoad = true
        saveErrorDataCapRuleInfo({
          ...resetParmas,
          ecrGuid: ecrGuid,
          oObjGuid: this.$route.query.resourceId,
          capSwitch: capSwitch ? 1 : 0,
        })
          .then(() => {
            this.$message({
              type: 'success',
              message: '保存成功!',
            })

            if (!ecrGuid) {
              this.getErrorDataCapRuleInfoFn()
            }
          })
          .catch()
          .finally(() => {
            this.errorLoad = false
          })
      })
    },

    // 时间字段为CAPTURE_TIME时，处理规则固定选择“常用时间格式”
    timeFiledChange(val) {
      let engName = this.objectFieldList.filter((item) => item.guid == val)[0]
        .engName
      if (engName == 'CAPTURE_TIME') {
        this.ruleForm.timeRule = 2
      }
    },
    getTimeFieldRule() {
      let params = {
        oObjGuid: this.$route.query.resourceId,
      }
      return new Promise((resolve, reject) => {
        getTimeFieldRuleApi(params)
          .then((res) => {
            // 回填
            this.ruleForm.code = res.data ? res.data.oofGuid : ''
            this.ruleForm.timeRule = res.data ? res.data.cfTimeType : ''
            this.cfGuid = res.data ? res.data.cfGuid : ''
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    getDataIdField() {
      let params = {
        oObjGuid: this.$route.query.resourceId,
      }
      return new Promise((resolve, reject) => {
        getStatementFieldRuleApi(params)
          .then((res) => {
            // 回填
            this.ruleForm1.isCheck = res.data ? res.data.isCheck : ''
            this.ruleForm1.dataIdField = res.data
              ? res.data.dataIdField
                ? res.data.dataIdField.oofGuid
                : ''
              : ''
            this.ruleForm1.dataIdFieldcfGuid = res.data
              ? res.data.dataIdField
                ? res.data.dataIdField.scfGuid
                : ''
              : ''
            this.ruleForm1.dataTimeField = res.data
              ? res.data.dataTimeField
                ? res.data.dataTimeField.oofGuid
                : ''
              : ''
            this.ruleForm1.dataTimeFieldcfGuid = res.data
              ? res.data.dataTimeField
                ? res.data.dataTimeField.scfGuid
                : ''
              : ''
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    getObjectFieldList() {
      let params = {
        objGuid: this.$route.query.resourceId,
      }
      return new Promise((resolve, reject) => {
        getObjectFieldListApi(params)
          .then((res) => {
            this.objectFieldList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    getTimeFieldTypeEnum() {
      return new Promise((resolve, reject) => {
        timeFieldTypeEnumApi()
          .then((res) => {
            this.timeRuleEnum = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    changeCheck() {
      if (this.ruleForm.isCheck) {
        let tempArray = this.objectFieldList.filter((item) => {
          return item.code == 'SYN0970'
        })
        this.ruleForm1.dataIdField = tempArray[0].guid
        this.ruleForm1.dataTimeField = tempArray[1].guid
      } else {
        this.$refs.ruleForm1.clearValidate()
        this.ruleForm1.dataIdField = ''
        this.ruleForm1.dataTimeField = ''
      }
    },
    // 保存时间规则信息
    saveTimeRule(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.saveTimeFieldRule()
        } else {
          console.log('error submit!!')
          this.$message({
            showClose: true,
            type: 'error',
            message: '请按提示完成填写!',
          })
          return false
        }
      })
    },
    // 数据对账字段设置
    saveStatementRule() {
      const { dataTimeField, isCheck } = this.ruleForm1
      if (!dataTimeField && isCheck) {
        return this.$message({
          type: 'error',
          showClose: true,
          message: '请选择数据抽取时间',
        })
      }
      this.saveStatementFieldRule()
    },
    saveTimeFieldRule() {
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          let params = {
            oofGuid: this.ruleForm.code,
            cfGuid: this.cfGuid,
            cfTimeType: this.ruleForm.timeRule,
          }
          return new Promise((resolve, reject) => {
            saveTimeFieldRuleApi(params)
              .then((res) => {
                if (res.data) {
                  this.$message({
                    showClose: true,
                    type: 'success',
                    message: '保存成功!',
                  })
                }
              })
              .catch((err) => {
                reject(err)
              })
          })
        })
        .catch(() => {})
    },
    saveStatementFieldRule() {
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          const { ruleForm1 } = this
          const { isCheck, dataIdField, dataTimeField } = ruleForm1
          const params = {
            isCheck,
            //oobjGuid: this.oObjGuid,
            dataIdField: {
              oofGuid: dataIdField,
              scfGuid: dataIdField ? ruleForm1.dataIdFieldcfGuid : '',
            },
            dataTimeField: {
              oofGuid: dataTimeField,
              scfGuid: dataTimeField ? ruleForm1.dataTimeFieldcfGuid : '',
            },
            // ,
            // billNoField: {
            //   oofGuid: billNoField,
            //   scfGuid: billNoField ? ruleForm1.billNoFieldGuid: ""
            // }
          }
          return new Promise((resolve, reject) => {
            saveStatementFieldRuleApi(params)
              .then((res) => {
                if (res.data) {
                  this.$message({
                    showClose: true,
                    type: 'success',
                    message: '保存成功!',
                  })
                }
              })
              .catch((err) => {
                reject(err)
              })
          })
        })
        .catch(() => {})
    },
  },
}
</script>

<style lang="scss" scoped>
.page-content {
  padding: 20px;
  .top-content {
    .form-content {
      border-bottom: 1px solid #e4e7ed;
      display: flex;
      justify-content: space-between;
      padding-bottom: 20px;
    }
  }
}

.form-content-two {
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 20px;
}
.extract-rules-gro {
  padding: 14px 0px;
}

.form-inline-wrap {
  display: flex;
  align-items: center;
  .label-width {
    display: flex;
    width: 100px;
    flex: 0 0 100;
    margin-right: 10px;
    justify-content: flex-end;
  }
}

.mb-m {
  margin-bottom: 10px;
}

.radio-class {
  margin-right: 20px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 32px;
}

.btn-save-wrap {
  display: flex;
  justify-content: flex-end;
}
</style>
