<template>
  <div>
    <el-dialog
      :model-value="isShow"
      :title="this.$route.query.resourceName + '协议的关联规则'"
      width="570px"
      @close="closeDialog"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <div>
        <el-form
          :inline="true"
          size="small"
          ref="associaForm"
          :model="associaForm"
          :rules="rules"
        >
          <el-form-item label="规则类型：" prop="typeId">
            <el-select
              v-model="associaForm.typeId"
              clearable
              filterable
              @change="ruleTypeChange"
              @clear="clearRuleType"
              :disabled="asGuid !== ''"
            >
              <el-option
                v-for="item in ruleTypeDialogData"
                :key="item.id"
                :value="item.id"
                :label="item.name"
              ></el-option>
            </el-select>
          </el-form-item>

          <el-form-item
            label="图片类型："
            prop="imageType"
            v-if="typeName == '图片文件采集'"
          >
            <el-select v-model="associaForm.imageType" clearable filterable>
              <el-option
                v-for="item in imageTypes"
                :key="item.dir"
                :value="item.dir"
                :label="item.memo"
              ></el-option>
            </el-select>
          </el-form-item>

          <div class="lac-relation" v-if="typeName == '空间标注'">
            <div class="lac-label">关联标识：</div>
            <div class="list-wrap">
              <div class="list-item list-hasLAC">
                <el-form-item prop="hasLAC" v-if="typeName == '空间标注'">
                  <div>是否根据LAC为0或空并且CI大于等于7位根据CI进行关联</div>
                  <el-radio-group v-model="associaForm.hasLAC">
                    <el-radio :label="true">是</el-radio>
                    <el-radio :label="false">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </div>
              <div class="list-item">
                <!-- operatorType	运营商类型列表:0:无 1:电信 2:联通 3:移动 4:广电 -->
                <el-form-item prop="operatorType" v-if="typeName == '空间标注'">
                  <div>是否选择运营商根据CI大于等于7位进行关联</div>
                  <el-checkbox-group v-model="associaForm.operatorType">
                    <el-checkbox
                      :label="item.code"
                      v-for="item in carrierOptions"
                      :key="item.code"
                      >{{ item.label }}</el-checkbox
                    >
                  </el-checkbox-group>
                </el-form-item>
                <!--  -->
              </div>
            </div>
          </div>

          <el-form-item prop="operatorType" v-if="typeName == '运营商回填'">
            <div>进行号码运营商一致性判断的运营商</div>
            <el-checkbox-group v-model="associaForm.operatorType">
              <el-checkbox :label="1">电信</el-checkbox>
              <el-checkbox :label="2">联通</el-checkbox>
              <el-checkbox :label="3">移动</el-checkbox>
            </el-checkbox-group>
          </el-form-item>

          <!--自定义关联 S-->

          <template v-if="typeName == '自定义关联'">
            <el-form-item label="关联名称：" prop="asName">
              <el-input
                v-model="associaForm.asName"
                clearable
                placeholder="请输入关联名称"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="关联用户：" prop="asUser">
              <el-input
                v-model="associaForm.asUser"
                clearable
                placeholder="请输入关联用户"
              >
              </el-input>
            </el-form-item>
            <el-form-item label="关联表名：" prop="asTableName">
              <el-input
                v-model="associaForm.asTableName"
                clearable
                placeholder="请输入关联表名"
              >
              </el-input>
            </el-form-item>
          </template>

          <template v-if="typeName == '自定义关联'">
            <div>输入字段</div>
            <div class="associa-wrapper">
              <div class="associa-content">
                <div class="custom-ass-title">关联字段</div>
                <div class="custom-stand-title">标准字段</div>
                <div class="custom-operate-title">操作</div>
              </div>
              <div class="associa-scroll">
                <div
                  class="associa-content"
                  v-for="(item, index) in associaForm.srcFieldList"
                  :key="index"
                >
                  <!-- 关联字段 -->
                  <div class="asso-field-custom">
                    <el-form-item :prop="'srcFieldList.' + index + '.label'">
                      <div class="stand-field-con">
                        <el-input
                          v-model="item.label"
                          clearable
                          filterable
                          size="mini"
                        >
                        </el-input>
                      </div>
                    </el-form-item>
                  </div>

                  <!-- 标准字段 -->
                  <div class="stand-field-custom">
                    <div :key="index">
                      <el-form-item
                        :prop="'srcFieldList.' + index + '.id'"
                        :rules="[{ validator: checkRepeat, trigger: 'change' }]"
                      >
                        <div class="stand-field-con">
                          <el-select
                            v-model="item.id"
                            clearable
                            filterable
                            size="mini"
                          >
                            <el-option
                              v-for="stand in standList"
                              :key="stand.guid"
                              :value="stand.guid"
                              :label="`${stand.chiName}(${
                                stand.dbName || stand.engName
                              })`"
                            ></el-option>
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                  </div>

                  <!-- 标准字段 -->
                  <div class="stand-operator-custom">
                    <div :key="index" class="operator-wrap">
                      <span
                        class="stand-field-icon delete"
                        @click="removeSrcieldList(item)"
                        v-if="associaForm.srcFieldList.length > 1"
                        title="删除"
                      ></span>

                      <span
                        class="stand-field-icon add"
                        @click="addSrcieldList(item)"
                        v-if="index == associaForm.srcFieldList.length - 1"
                        title="新增"
                      ></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>输出字段</div>
            <div class="associa-wrapper">
              <div class="associa-content">
                <div class="custom-ass-title">关联字段</div>
                <div class="custom-stand-title">标准字段</div>
                <div class="custom-operate-title">操作</div>
              </div>
              <div class="associa-scroll">
                <div
                  class="associa-content"
                  v-for="(item, index) in associaForm.dstFieldList"
                  :key="index"
                >
                  <!-- 关联字段 -->
                  <div class="asso-field-custom">
                    <el-form-item :prop="'dstFieldList.' + index + '.label'">
                      <div class="stand-field-con">
                        <el-input
                          v-model="item.label"
                          clearable
                          filterable
                          size="mini"
                        >
                        </el-input>
                      </div>
                    </el-form-item>
                  </div>

                  <!-- 标准字段 -->
                  <div class="stand-field-custom">
                    <div :key="index">
                      <el-form-item
                        :prop="'dstFieldList.' + index + '.id'"
                        :rules="[{ validator: checkRepeat, trigger: 'change' }]"
                      >
                        <div class="stand-field-con">
                          <el-select
                            v-model="item.id"
                            clearable
                            filterable
                            size="mini"
                          >
                            <el-option
                              v-for="stand in standList"
                              :key="stand.guid"
                              :value="stand.guid"
                              :label="`${stand.chiName}(${
                                stand.dbName || stand.engName
                              })`"
                            ></el-option>
                          </el-select>
                        </div>
                      </el-form-item>
                    </div>
                  </div>

                  <!-- 标准字段 -->
                  <div class="stand-operator-custom">
                    <div class="operator-wrap">
                      <span
                        class="stand-field-icon delete"
                        @click="removedDstField(item)"
                        v-if="associaForm.dstFieldList.length > 1"
                        title="删除"
                      ></span>

                      <span
                        class="stand-field-icon add"
                        @click="addDstField(item)"
                        v-if="index == associaForm.dstFieldList.length - 1"
                        title="新增"
                      ></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
          <!--自定义关联 E-->

          <div
            class="associa-wrapper"
            v-if="
              associaForm.associaList.length > 0 && typeName != '自定义关联'
            "
          >
            <div class="associa-content">
              <div class="ass-title">关联字段</div>
              <div class="stand-title">标准字段</div>
            </div>
            <div class="associa-scroll">
              <div
                class="associa-content"
                v-for="(item, index) in associaForm.associaList"
                :key="index"
              >
                <!-- 关联字段 -->

                <div class="asso-field">
                  {{ item.associateFieldName }}
                </div>
                <!-- 标准字段 -->

                <div class="stand-field">
                  <el-select
                    v-model="item.standardFieldGuid"
                    clearable
                    filterable
                    size="mini"
                  >
                    <el-option
                      v-for="stand in standList"
                      :key="stand.guid"
                      :value="stand.guid"
                      :label="`${stand.chiName}(${
                        stand.dbName || stand.engName
                      })`"
                    ></el-option>
                  </el-select>
                </div>
              </div>
            </div>
          </div>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="isShow = false">取 消</el-button>
        <el-button type="primary" @click="confrim('associaForm')"
          >保 存</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import {
  getObjectFieldListApi,
  getAssociateInfoApi,
  saveOrUpdateAssociateApi,
  getCapImageTypeEnum,
  getCarrierEnum,
} from '@/api/dataProcessing/associaRule'

export default {
  name: 'associaDialog',
  props: {
    dialogVisible: {
      type: null
    },
    dialogObj: {
      type: null
    },
    ruleTypeData: {
      type: null
    },
    asGuid: {
      type: null
    }
  },
  data() {
    var checkRepeat = (rule, value, callback) => {
      var isExistArr = this.associaForm.dstFieldList.filter((item) => {
        return value === item.id
      })
      if (value === '') {
        callback()
      } else if (isExistArr.length > 1) {
        // 地址组合字段
        callback(new Error('地址组合字段不可重复选择'))
      } else {
        callback()
      }
    }

    return {
      checkRepeat: checkRepeat,
      isShow: this.dialogVisible,
      ruleTypeDialogData: [], //规则类型数组

      associaForm: {
        typeId: '', //关联类型id
        associaList: [],
        hasLAC: false,
        operatorType: [],
        addressFieldList: [{ id: '' }], //地址组合字段,

        imageType: '', // 图片类型

        asName: '', // 关联名称 自定义关联独有
        asUser: '', //关联用户 自定义关联独有
        asTableName: '', //关联表名 自定义关联独有

        dstFieldList: [
          {
            id: '',
            label: '',
          },
        ], // 输出字段
        srcFieldList: [{ id: '', label: '' }], // 输入字段
      },

      standList: [],
      carrierOptions: [],
      imageTypes: [], // 图片类型
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val && this.asGuid) {
        // 关联规则数据回显
        this.getAssociateInfo()
      }
      if (!val) {
        this.$refs.associaForm.resetFields()

        this.associaForm.associaList = []
        this.associaForm.addressFieldList = [{ id: '' }]
        this.associaForm.hasLAC = false
        this.associaForm.operatorType = []
        this.associaForm.typeId = ''
        this.associaForm.imageType = ''
        this.associaForm.asName = ''
        this.associaForm.asUser = ''

        this.associaForm.asTableName = ''
        this.associaForm.dstFieldList = [
          {
            id: '',
            label: '',
          },
        ]

        this.associaForm.srcFieldList = [
          {
            id: '',
            label: '',
          },
        ]
      }
    },
    ruleTypeData: {
      handler(val) {
        this.ruleTypeDialogData = val
      },
      deep: true,
    },
  },
  computed: {
    rules() {
      let obj = {
        typeId: [
          {
            type: 'number',
            required: true,
            message: '请选择规则类型',
            tigger: 'change',
          },
        ],
      }

      if (this.typeName == '自定义关联') {
        obj['asName'] = {
          type: 'string',
          required: true,
          message: '输入关联名称',
          tigger: ['input', 'blur'],
        }

        obj['asUser'] = {
          type: 'string',
          required: true,
          message: '输入关联用户',
          tigger: ['input', 'blur'],
        }
        obj['asTableName'] = {
          type: 'string',
          required: true,
          message: '输入关联表名',
          tigger: ['input', 'blur'],
        }
      }
      return obj
    },
    typeName() {
      const sItem = this.ruleTypeDialogData.find((item) => {
        return this.typeId == item.id
      })
      return sItem ? sItem.name : ''
    },
    typeId() {
      return this.associaForm.typeId
    },

    dstFieldList() {
      return this.associaForm.dstFieldList
    },
    srcFieldList() {
      return this.associaForm.srcFieldList
    },
  },
  created() {
    this.getObjectFieldList()
    this.getCarrierEnumFn()
    this.getCapImageTypeEnumFn()
  },
  mounted() {},
  methods: {
    getCarrierEnumFn() {
      getCarrierEnum({}).then((res) => {
        const arr = res.data || []
        this.carrierOptions = arr
      })
    },

    getCapImageTypeEnumFn() {
      getCapImageTypeEnum({}).then((res) => {
        const arr = res.data || []
        this.imageTypes = arr
      })
    },
    //  查询标准字段
    getObjectFieldList() {
      let params = {
        objGuid: this.dialogObj.resourceId,
      }
      getObjectFieldListApi(params).then((res) => {
        this.standList = res.data || []
      })
    },
    getAssociateInfo() {
      let params = {
        asGuid: this.asGuid,
        oObjGuid: this.dialogObj.resourceId,
      }
      getAssociateInfoApi(params).then((res) => {
        let {
          typeId,
          fields = [],
          srcFields = [],
          asName,
          asUser,
          asTableName,
        } = res.data
        this.associaForm.typeId = typeId

        if (typeId == 35) {
          const dstArr = fields.map((item) => {
            return {
              label: item.associateFieldName,
              id: item.standardFieldGuid,
            }
          })

          const srcArr = srcFields.map((item) => {
            return {
              label: item.associateFieldName,
              id: item.standardFieldGuid,
            }
          })

          this.associaForm.dstFieldList =
            dstArr.length > 0 ? dstArr : [{ label: '', id: '' }]
          this.associaForm.srcFieldList =
            srcArr.length > 0 ? srcArr : [{ label: '', id: '' }]

          this.associaForm.asName = asName
          this.associaForm.asUser = asUser
          this.associaForm.asTableName = asTableName
          return
        }

        if (typeId === 34) {
          if (fields.length === 3) {
            const lastItem = fields[2]
            const brr = lastItem.standardFieldGuid
              ? lastItem.standardFieldGuid.split(':')
              : []
            this.associaForm.imageType = brr.length === 2 ? brr[1] : ''
            fields[2].standardFieldGuid = brr.length > 0 ? brr[0] : ''
          } else {
            this.associaForm.imageType = ''
          }
        }

        this.associaForm.associaList = fields
        this.associaForm.hasLAC = res.data.hasLAC
        this.associaForm.operatorType = res.data.operatorType
      })
    },
    //不同规则类型展示不同关联字段
    ruleTypeChange(id) {
      this.associaForm.associaList = []
      this.ruleTypeDialogData.map((item) => {
        if (id == item.id) {
          this.associaForm.associaList = item.fields.map((item) => {
            let obj = {
              associateFieldName: item,
              standardFieldGuid: '',
            }
            return obj
          })
        }
      })
    },
    clearRuleType() {
      this.associaForm.associaList = []
    },

    // 添加自定义输出字段
    addDstField() {
      this.associaForm.dstFieldList.push({ id: '' })
    },
    // 删除自定义输出字段
    removedDstField(item) {
      var index = this.associaForm.dstFieldList.indexOf(item)
      if (index !== -1) {
        this.associaForm.dstFieldList.splice(index, 1)
      }
    },

    // 添加自定义输入字段
    addSrcieldList() {
      this.associaForm.srcFieldList.push({ id: '' })
    },
    // 删除自定义输入字段
    removeSrcieldList(item) {
      var index = this.associaForm.srcFieldList.indexOf(item)
      if (index !== -1) {
        this.associaForm.srcFieldList.splice(index, 1)
      }
    },

    // 模态框保存按钮
    confrim(formName) {
      console.log(this.associaForm)
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveOrUpdateAssociate()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 新增关联规则
    saveOrUpdateAssociate() {
      let operatorType = this.associaForm.operatorType.map((item) => {
        return item
      })
      const { imageType, asName, asUser, asTableName } = this.associaForm

      let fieldList = this.associaForm.associaList.map((item) => {
        return item.standardFieldGuid || ''
      })

      // 是图片类型 特殊处理
      if (this.typeId == 34) {
        fieldList[2] = fieldList[2] + ':' + imageType
      }

      let params = {
        asGuid: this.asGuid,
        oObjGuid: this.dialogObj.resourceId,
        type: this.associaForm.typeId,
        fieldList: [],
        hasLAC: this.associaForm.hasLAC,
        operatorType: operatorType,
        asName: '',
        asUser: '',
        asTableName: '',
        srcFieldList: [],
      }

      if (this.typeId !== 35) {
        params.fieldList = fieldList
      }

      // 自定义关联独有的三个字段  不是自定义关联的时候 给空
      if (this.typeId == 35) {
        params.asName = asName
        params.asUser = asUser
        params.asTableName = asTableName

        const { srcFieldList, dstFieldList } = this.associaForm

        const srcArr = srcFieldList.map((item) => {
          return item.id + ':' + item.label
        })

        const dstArr = dstFieldList.map((item) => {
          return item.id + ':' + item.label
        })

        params.srcFieldList = srcArr
        params.fieldList = dstArr
      }

      if (this.typeId === 20) {
        const brr = this.associaForm.associaList
        const sItem = brr.find(
          (item) => item.associateFieldName === '详细地址（输入字段）'
        )
        if (!sItem.standardFieldGuid) {
          this.$message.info('详细地址（输入字段）必填')
          return
        }
      }

      return new Promise((resolve, reject) => {
        saveOrUpdateAssociateApi(params)
          .then(() => {
            // 当新增关联，点击保存返回时，应该显示该关联规则对应的所有规则信息
            this.closeDialog(
              true,
              this.asGuid == '' ? this.associaForm.typeId : ''
            )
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
    closeDialog(val, ruleType) {
      this.isShow = false
      this.$emit('hideDialog', val, ruleType)
    },
  },
}
</script>

<style lang="scss" scoped>
.associa-wrapper {
  margin-top: 6px;
  .associa-content {
    display: flex;
    justify-content: flex-start;
    .ass-title,
    .stand-title,
    .custom-ass-title,
    .custom-stand-title,
    .custom-operate-title {
      font-weight: bold;
      background: #e4e7ed;
      line-height: 34px;
      text-align: center;
    }
    .ass-title {
      width: 40%;
    }
    .stand-title {
      width: 60%;
    }

    .custom-ass-title {
      width: 40%;
    }
    .custom-stand-title {
      width: 44%;
    }
    .custom-operate-title {
      width: 16%;
    }

    .asso-field-custom {
      border: 1px solid #e4e7ed;
      width: 40%;
      margin: 0 -1px -1px 0;
      text-align: center;
      justify-content: center;
      display: flex;
      align-items: center;
      padding: 0px 20px;
    }
    .stand-field-custom {
      border: 1px solid #e4e7ed;
      width: 44%;
      justify-content: center;
      display: flex;
      align-items: center;
      margin: 0 -1px -1px 0;
      text-align: center;
    }

    .stand-operator-custom {
      border: 1px solid #e4e7ed;
      width: 16%;
      margin-bottom: -1px;
      padding-left: 20px;

      display: flex;
      align-items: center;
    }

    .asso-field {
      border: 1px solid #e4e7ed;
      width: 40%;
      justify-content: center;
      display: flex;
      align-items: center;
      margin: 0 -1px -1px 0;
      text-align: center;
    }
    .stand-field {
      border: 1px solid #e4e7ed;
      width: 60%;
      margin-bottom: -1px;
      line-height: 50px;
      padding-left: 20px;
    }
  }
  .associa-scroll {
    // border: 1px solid red;
    max-height: 350px;
    overflow-y: auto;
    border-bottom: 1px solid #e4e7ed;
  }
}
:deep(.el-form){
  // border: 1px solid red;
}

.stand-field-icon {
  cursor: pointer;
  display: block;
  width: 16px;
  height: 16px;
  margin-left: 12px;
  :deep(.el-select){
    width: 220px;
    display: flex;
    flex: 0 0 200;
  }
}

.add {
  background-image: url('@/assets/image/dataProcessing/new.png');
  background-repeat: no-repeat;

  &:hover {
    background-image: url('@/assets/image/dataProcessing/newactive.png');
    background-repeat: no-repeat;
  }
}
.delete {
  background-image: url('@/assets/image/dataProcessing/delelte.png');
  background-repeat: no-repeat;
  &:hover {
    background-image: url('@/assets/image/dataProcessing/delelteactive.png');
    background-repeat: no-repeat;
  }
}
:deep(.el-form-item){
  margin-bottom: 8px;
}

.stand-field-con {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-top: 8px;
}

.lac-relation {
  display: flex;
  flex-direction: row;
  border: 1px solid #e4e7ed;
}

.lac-label {
  display: flex;
  width: 120px;
  flex: 0 0 120px;
  align-items: center;
  border-right: 1px solid #e4e7ed;
  justify-content: center;
}
.list-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  .list-item {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    padding-left: 10px;
    box-sizing: border-box;
    .el-form-item {
      margin-bottom: 0px !important;
    }
  }

  .list-hasLAC {
    border-bottom: 1px solid #e4e7ed;
  }
}

.operator-wrap {
  display: flex;
  align-items: center;
}
</style>
