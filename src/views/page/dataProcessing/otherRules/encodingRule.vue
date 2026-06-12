<template>
  <div>
    <div class="gro-wrapper" style="position: relative">
      <div class="title-grop">
        <span style="color: #303133; font-weight: bold"
          >实体文件编码转换规则信息</span
        >
        <div>
          <el-button size="small" type="primary" @click="fieldSetting"
            >字段配置</el-button
          >
          <el-button size="small"
            plain
            title="新增"
            
            @click="viewDetail(null)"><el-icon><Plus /></el-icon></el-button>
        </div>
      </div>
      <div>
        <el-table
          :data="tableData"
          max-height="300"
          border
          class="table-lined"
          tooltip-effect="light"
        >
          <!-- <el-table-column type="selection" width="35"></el-table-column> -->
          <el-table-column
            min-width="120"
            prop="encodeTypeName"
            label="编码转换方式"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="fileSuffixName"
            label="文件后缀"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="100"
            prop="fileSize"
            label="文件大小(KB)"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="140"
            prop="originalField"
            label="转换前字段"
          >
            <template #default="scope">
              <div
                v-for="(item, index) in scope.row.originalField"
                :key="index"
              >
                <span>{{ item.chiName }}({{ item.engName }})</span>
                <span v-if="index != scope.row.originalField.length - 1"
                  >,</span
                >
              </div>
            </template>
          </el-table-column>
          <el-table-column
            min-width="120"
            prop="targetField.chiName"
            label="转换后字段"
            show-overflow-tooltip
          >
            <template #default="scope">
              <div>
                <span
                  >{{ scope.row.targetField.chiName }}({{
                    scope.row.targetField.engName
                  }})</span
                >
              </div>
            </template>
          </el-table-column>

          <el-table-column width="100" prop="repTargetVal" label="操作">
            <template #default="scope">
              <el-icon class="icon-op"><el-icon-edit /></el-icon>
              <el-icon class="icon-op"><el-icon-delete /></el-icon>
            </template>
          </el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
        <!-- <div style="padding:14px 0;text-align:right;">
            <span class="custom-btn">保存</span>
          </div>-->
      </div>
    </div>

    <el-dialog
      :title="rowObj === null ? '新增' : '编辑'"
      v-model="dialogFormVisible"
      width="580px"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        size="small"
        :inline="true"
        label-width="180px"
      >
        <el-form-item label="编码方式：" prop="encodeType">
          <el-select
            v-model="ruleForm.encodeType"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in encodeTypeList"
              :key="index"
              :label="item.encodeTypeName"
              :value="item.encodeType"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="实体文件后缀：" prop="fileSuffix">
          <el-select
            v-model="ruleForm.fileSuffix"
            placeholder="请选择"
            filterable
            clearable
            multiple
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in fileSuffixList"
              :key="index"
              :label="`${item.name}`"
              :value="item.type"
            ></el-option>
          </el-select>
          <el-popover
            placement="right"
            trigger="hover"
            style="margin-left: 5px; margin-top: 1px"
          >
            <div>多个用后缀间隔 “;”隔开</div>
            <el-icon style="font-size: 16px"><el-icon-question /></el-icon>
          </el-popover>
        </el-form-item>
        <el-form-item label="实体文件大小阈值：" prop="fileSize">
          <el-input
            v-model.number="ruleForm.fileSize"
            placeholder="请输入"
            filterable
            clearable
            style="width: 200px"
          ></el-input>
          <!--          <div class="form-tooltip">单位：(KB)</div>-->
          <el-popover
            placement="right"
            trigger="hover"
            style="margin-left: 5px; margin-top: 1px"
          >
            <div>单位：（KB）</div>
            <el-icon style="font-size: 16px"><el-icon-question /></el-icon>
          </el-popover>
        </el-form-item>

        <el-form-item label="转换前字段：" prop="originalField">
          <el-select
            v-model="ruleForm.originalField"
            placeholder="请选择"
            filterable
            clearable
            multiple
            :disabled="rowObj !== null"
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :value="item.guid"
              :label="`${item.chiName}（${item.dbName}）`"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="转换后字段：" prop="targetField">
          <el-select
            v-model="ruleForm.targetField"
            placeholder="请选择"
            filterable
            clearable
            :disabled="rowObj !== null"
            style="width: 200px"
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
      <template #footer><div class="dialog-footer">
        <el-button plain @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>

    <el-dialog
      title="实体文件字段管理"
      v-model="fieldDialogFormVisible"
      width="580px"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-form
        :model="fieldRuleForm"
        :rules="fieldRules"
        ref="fieldRuleForm"
        size="small"
        :inline="true"
        label-width="180px"
      >
        <el-form-item label="主实体文件名：" prop="mainNameField">
          <el-select
            v-model="fieldRuleForm.mainNameField"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="主实体文件MD5：" prop="mainMd5Field">
          <el-select
            v-model="fieldRuleForm.mainMd5Field"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="主实体文件大小：" prop="mainSizeField">
          <el-select
            v-model="fieldRuleForm.mainSizeField"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="其他实体文件名：" prop="otherNameField">
          <el-select
            v-model="fieldRuleForm.otherNameField"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="其他实体文件MD5：" prop="otherMd5Field">
          <el-select
            v-model="fieldRuleForm.otherMd5Field"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="其他实体文件大小：" prop="otherSizeField">
          <el-select
            v-model="fieldRuleForm.otherSizeField"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in objectFieldList"
              :key="index"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
              :value="item.guid"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="fieldDialogFormVisible = false"
          >取 消</el-button
        >
        <el-button type="primary" @click="submitFieldForm('fieldRuleForm')"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Edit as ElIconEdit,
  Delete as ElIconDelete,
  QuestionFilled as ElIconQuestion,
} from '@element-plus/icons'
import {
  saveEntityFileInfoApi,
  entityFileInfoApi,
  fileEncodeInfoListApi,
  fileEncodeTypeEnumApi,
  fileSuffixEnumApi,
  deleteFileEncodeInfoApi,
  saveFileEncodeInfoApi,
} from '@/api/dataProcessing/otherRules'
export default {
  components: {
    ElIconEdit,
    ElIconDelete,
    ElIconQuestion,
  },
  props: {
    objectId: {
      type: null
    },
    objectFieldList: {
      type: null
    }
  },
  data() {
    var checkMainMd5Field = (rule, value, callback) => {
      if (value === '' || value == null) {
        callback()
      } else {
        if (
          value == this.fieldRuleForm.mainNameField ||
          value == this.fieldRuleForm.mainSizeField ||
          value == this.fieldRuleForm.otherMd5Field ||
          value == this.fieldRuleForm.otherNameField ||
          value == this.fieldRuleForm.otherSizeField
        ) {
          callback(new Error('所选字段有重复值，请重新选择'))
        } else {
          callback()
        }
      }
    }
    var checkMainNameField = (rule, value, callback) => {
      if (value === '' || value == null) {
        callback()
      } else {
        if (
          value == this.fieldRuleForm.mainMd5Field ||
          value == this.fieldRuleForm.mainSizeField ||
          value == this.fieldRuleForm.otherMd5Field ||
          value == this.fieldRuleForm.otherNameField ||
          value == this.fieldRuleForm.otherSizeField
        ) {
          callback(new Error('所选字段有重复值，请重新选择'))
        } else {
          callback()
        }
      }
    }
    var checkMainSizeField = (rule, value, callback) => {
      if (value === '' || value == null) {
        callback()
      } else {
        if (
          value == this.fieldRuleForm.mainMd5Field ||
          value == this.fieldRuleForm.mainNameField ||
          value == this.fieldRuleForm.otherMd5Field ||
          value == this.fieldRuleForm.otherNameField ||
          value == this.fieldRuleForm.otherSizeField
        ) {
          callback(new Error('所选字段有重复值，请重新选择'))
        } else {
          callback()
        }
      }
    }
    var checkOtherMd5Field = (rule, value, callback) => {
      if (value === '' || value == null) {
        callback()
      } else {
        if (
          value == this.fieldRuleForm.mainMd5Field ||
          value == this.fieldRuleForm.mainSizeField ||
          value == this.fieldRuleForm.mainNameField ||
          value == this.fieldRuleForm.otherNameField ||
          value == this.fieldRuleForm.otherSizeField
        ) {
          callback(new Error('所选字段有重复值，请重新选择'))
        } else {
          callback()
        }
      }
    }
    var checkOtherNameField = (rule, value, callback) => {
      if (value === '' || value == null) {
        callback()
      } else {
        if (
          value == this.fieldRuleForm.mainMd5Field ||
          value == this.fieldRuleForm.mainSizeField ||
          value == this.fieldRuleForm.otherMd5Field ||
          value == this.fieldRuleForm.mainNameField ||
          value == this.fieldRuleForm.otherSizeField
        ) {
          callback(new Error('所选字段有重复值，请重新选择'))
        } else {
          callback()
        }
      }
    }
    var checkOtherSizeField = (rule, value, callback) => {
      if (value === '' || value == null) {
        callback()
      } else {
        if (
          value == this.fieldRuleForm.mainMd5Field ||
          value == this.fieldRuleForm.mainSizeField ||
          value == this.fieldRuleForm.otherMd5Field ||
          value == this.fieldRuleForm.otherNameField ||
          value == this.fieldRuleForm.mainNameField
        ) {
          callback(new Error('所选字段有重复值，请重新选择'))
        } else {
          callback()
        }
      }
    }
    return {
      fieldDialogFormVisible: false,
      dialogFormVisible: false,
      fieldRuleForm: {
        mainMd5Field: '',
        mainNameField: '',
        mainSizeField: '',
        otherMd5Field: '',
        otherNameField: '',
        otherSizeField: '',
      },
      fieldRules: {
        mainMd5Field: [{ validator: checkMainMd5Field, trigger: 'change' }],
        mainNameField: [{ validator: checkMainNameField, trigger: 'change' }],
        mainSizeField: [{ validator: checkMainSizeField, trigger: 'change' }],
        otherMd5Field: [{ validator: checkOtherMd5Field, trigger: 'change' }],
        otherNameField: [{ validator: checkOtherNameField, trigger: 'change' }],
        otherSizeField: [{ validator: checkOtherSizeField, trigger: 'change' }],
      },
      allFieldList: [],
      tableData: [],
      ruleForm: {
        encodeType: '',
        fileSuffix: [],
        fileSize: '',
        originalField: [],

        targetField: '',
        eftGuid: '',
      },
      rules: {
        encodeType: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        fileSuffix: [
          {
            type: 'array',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        fileSize: [
          {
            type: 'number',
            required: true,
            message: '请输入',
            tigger: 'blur',
          },
        ],
        originalField: [
          {
            type: 'array',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        targetField: [
          {
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
      },
      rowObj: null,
      encodeTypeList: [], //编码方式枚举
      fileSuffixList: [], //文件后缀枚举
    }
  },
  watch: {
    dialogFormVisible(val) {
      if (val) {
        this.getfileEncodeTypeEnum()
        this.getfileSuffixEnum()
      } else {
        this.$refs.ruleForm.resetFields()
      }
    },
    objectId: {
      handler: function (val) {
        if (val === '') {
          this.tableData = []
          return
        }
        this.getfileEncodeInfoList()
      },
      immediate: true,
    },
  },
  computed: {},
  created() {
    if (this.objectId === '') return
    this.getfileEncodeInfoList()
  },
  mounted() {
    this.$nextTick(() => {
      console.log(this.objectFieldList)
    })
  },
  methods: {
    getImageUrl,
    submitFieldForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveEntityFileInfoFun()
            })
            .catch(() => {})
        } else {
          return false
        }
      })
    },
    saveEntityFileInfoFun() {
      let params = {
        oObjGuid: this.objectId,
        mainMd5Field: {
          oofGuid: this.fieldRuleForm.mainMd5Field,
          eiGuid: '',
        },
        mainNameField: {
          oofGuid: this.fieldRuleForm.mainNameField,
          eiGuid: '',
        },
        mainSizeField: {
          oofGuid: this.fieldRuleForm.mainSizeField,
          eiGuid: '',
        },
        otherMd5Field: {
          oofGuid: this.fieldRuleForm.otherMd5Field,
          eiGuid: '',
        },
        otherNameField: {
          oofGuid: this.fieldRuleForm.otherNameField,
          eiGuid: '',
        },
        otherSizeField: {
          oofGuid: this.fieldRuleForm.otherSizeField,
          eiGuid: '',
        },
      }
      saveEntityFileInfoApi(params).then((res) => {
        if (res.data) {
          this.$message({
            type: 'success',
            message: '保存成功!',
          })
        }
        this.fieldDialogFormVisible = false
      })
    },

    // 字段配置
    fieldSetting() {
      this.fieldDialogFormVisible = true
      this.getEntityFileInfo()
    },
    // 字段配置的下拉菜单
    getEntityFileInfo() {
      let params = {
        oObjGuid: this.objectId,
      }
      entityFileInfoApi(params).then((res) => {
        if (res.data) {
          this.fieldRuleForm.mainMd5Field =
            res.data.mainMd5Field && res.data.mainMd5Field.oofGuid
          this.fieldRuleForm.mainNameField =
            res.data.mainNameField && res.data.mainNameField.oofGuid
          this.fieldRuleForm.mainSizeField =
            res.data.mainSizeField && res.data.mainSizeField.oofGuid
          this.fieldRuleForm.otherMd5Field =
            res.data.otherMd5Field && res.data.otherMd5Field.oofGuid
          this.fieldRuleForm.otherNameField =
            res.data.otherNameField && res.data.otherNameField.oofGuid
          this.fieldRuleForm.otherSizeField =
            res.data.otherSizeField && res.data.otherSizeField.oofGuid
        }
      })
    },
    // 实体文件编码转换规则列表
    getfileEncodeInfoList() {
      let params = {
        oObjGuid: this.objectId,
      }

      fileEncodeInfoListApi(params).then((res) => {
        this.tableData = res.data || []
      })
    },
    // 实体文件编码转换类型枚举
    getfileEncodeTypeEnum() {
      return new Promise(() => {
        fileEncodeTypeEnumApi().then((res) => {
          this.encodeTypeList = res.data || []
        })
      })
    },
    // 文件后缀枚举
    getfileSuffixEnum() {
      return new Promise(() => {
        fileSuffixEnumApi().then((res) => {
          this.fileSuffixList = res.data || []
        })
      })
    },
    viewDetail(row) {
      this.dialogFormVisible = true
      this.rowObj = row || null
      if (row === null) return
      this.ruleForm.eftGuid = row.etfGuid || ''
      this.ruleForm.encodeType = row.encodeType

      this.ruleForm.fileSuffix = row.fileSuffix.split(';').map((item) => {
        return item
      })

      this.ruleForm.fileSuffixName = row.fileSuffixName
      this.ruleForm.fileSize = row.fileSize
      this.ruleForm.originalField = row.originalField.map((item) => {
        return item.oofGuid
      })

      this.ruleForm.targetField = row.targetField.oofGuid
    },
    // 表格删除按钮
    deleteRow(row) {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteFileEncodeInfo(row)
        })
        .catch(() => {})
    },
    // 发送删除请求
    deleteFileEncodeInfo(row) {
      let params = {
        oObjGuid: this.objectId,
        eftGuid: row.etfGuid,
        type: row.encodeType,
      }
      console.log(params)
      console.log(row)
      return new Promise(() => {
        deleteFileEncodeInfoApi(params).then(() => {
          this.$message({
            type: 'success',
            message: '删除成功!',
          })
          this.getfileEncodeInfoList()
        })
      })
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveFileEncodeInfo()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    saveFileEncodeInfo() {
      let params = {
        oObjGuid: this.objectId,
        eftGuid: this.ruleForm.eftGuid,
        encodeType: this.ruleForm.encodeType,
        fileSize: this.ruleForm.fileSize,
        fileSuffix: this.ruleForm.fileSuffix.join(';'),

        originalField: this.ruleForm.originalField.map((item) => {
          return this.getFieldObj(item)
        }),

        targetField: this.getFieldObj(this.ruleForm.targetField),
      }

      return new Promise(() => {
        saveFileEncodeInfoApi(params).then((res) => {
          this.getfileEncodeInfoList()
          this.$message({
            type: 'success',
            message: '保存成功!',
          })
          this.dialogFormVisible = false
        })
      })
    },
    getFieldObj(guid) {
      let obj = null
      this.objectFieldList.forEach((item) => {
        if (guid === item.guid) {
          obj = {
            code: item.code,
            oofGuid: item.guid,
            dbName: item.dbName,
            chiName: item.chiName,
          }
        }
      })
      return obj
    },
  },
}
</script>

<style lang="scss" scoped>
.title-grop {
  height: 50px;
  font-size: 14px;
  color: #303133;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
:deep(.el-form-item__label){
  text-align: right;
}
:deep(.el-select__tags-text){
  white-space: pre-wrap;
}
:deep(.el-tag--mini){
  height: auto;
  padding: 0 5px;
  line-height: 19px;
}
</style>
