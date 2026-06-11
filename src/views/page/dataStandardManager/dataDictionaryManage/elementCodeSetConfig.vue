<template>
  <div class="element-code-config">
    <div class="element-code-form">
      <div class="handlerButton">
        <el-button type="primary" size="small" @click="addOneCodeValMessage"
          >保存</el-button
        >
      </div>
      <el-form
        :model="elementCodeForm"
        :rules="elementCodeRules"
        ref="elementCodeForm"
        size="small"
        label-width="150px"
        class="element-Form"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="主键ID：" prop="codeId">
              <el-input
                v-model="elementCodeForm.codeId"
                :disabled="codeIdDisabled"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="代码英文名称：" prop="codeName">
              <el-input
                v-model="elementCodeForm.codeName"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="代码中文名称：" prop="codeText">
              <el-input
                v-model="elementCodeForm.codeText"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="代码集父ID：" prop="parcodeId">
              <el-select
                v-model="elementCodeForm.parcodeId"
                filterable
                clearable
                remote
                value-key="parcodeId"
                :remote-method="remoteParcodeId"
                @focus="remoteParcodeId()"
                :loading="parcodeIdLoading"
                placeholder="代码集父ID"
                style="width: 100%"
              >
                <el-option
                  v-for="item in parcodeIdOptions"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                >
                  <span style="float: left">{{ item.name }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{
                    item.id
                  }}</span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="引用的代码集ID：" prop="brotherCodeId">
              <el-select
                v-model="elementCodeForm.brotherCodeId"
                filterable
                clearable
                remote
                value-key="brotherCodeId"
                :remote-method="remoteParcodeId"
                @focus="remoteParcodeId()"
                :loading="parcodeIdLoading"
                placeholder="引用的代码集ID"
                style="width: 100%"
              >
                <el-option
                  v-for="item in brotherCodeIdOptions"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                >
                  <span style="float: left">{{ item.name }}</span>
                  <span style="float: right; color: #8492a6; font-size: 13px">{{
                    item.id
                  }}</span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="element-code-table">
      <div class="btn-groups mb-m">
        <el-button plain size="small" @click="openAddDialog('add')"
          >添加</el-button
        >
        <simple-button
          buttonValue="导入"
          buttonType="httpImportBut"
          @httpUpload="httpUpload"
          style="margin: 0 10px"
        ></simple-button>
        <simple-button
          buttonValue="删除"
          buttonType="deleteBut"
          @beforeDelete="beforeDelete"
          @handleDelete="manageDelete"
        ></simple-button>
        <el-button plain size="small" @click="downTemplateFile"
          >模板下载</el-button
        >
      </div>
      <baseTable
        :frontPagination="true"
        style="width: 100%"
        :rowEditable="true"
        :rowDeletable="true"
        :showSelection="true"
        :columns="columns"
        :height="tableHeight"
        :data="elementConfigData"
        :pager="pager"
        :loading="loading"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @handleSelectionChange="handleSelectionChange"
        @handleOneRowEdit="handleOneRowEdit"
        @handleOneRowDelete="handleOneRowDelete"
      ></baseTable>
    </div>
    <div class="dialog-common">
      <el-dialog
        title="代码值信息"
        @close="closeAddDialog"
        v-model="addElementDialogVisible"
        :close-on-click-modal="false"
        width="700px"
      >
        <div class="hand-box">
          <el-form
            :model="dialogForm"
            :rules="dialogRules"
            ref="dialogForm"
            size="small"
            label-width="110px"
            class="dialog-form"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="代码集名：" prop="valText">
                  <el-input v-model="dialogForm.valText"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="代码集值：" prop="valValue">
                  <el-input v-model="dialogForm.valValue"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="代码值顺序：" prop="sortIndex">
                  <el-input v-model="dialogForm.sortIndex"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="英文缩写：" prop="valTextTitle">
                  <el-input v-model="dialogForm.valTextTitle"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-form-item label="备注：" prop="memo">
                  <el-input
                    type="textarea"
                    v-model="dialogForm.memo"
                  ></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <template #footer><span class="dialog-footer">
          <el-button @click="closeAddDialog">取 消</el-button>
          <el-button type="primary" @click="submitForm('dialogForm')"
            >添 加</el-button
          >
        </span></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import isEqual from 'lodash/isEqual'
import BaseUrl from '@/utils/baseUrl'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import {
  getCodeValTable,
  addOneCodeValMessage,
  getCodeValIdList,
  uploadCodeValXlsFile,
} from '@/api/dataStandardManager/elementCodeSetManage'
export default {
  name: 'elementCodeSetConfig',
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
  },
  data() {
    var checkSortIndex = (rule, value, callback) => {
      if (!value || !value.trim()) {
        callback(new Error('代码值顺序必须为数字值'))
      } else {
        var re = new RegExp('^[0-9]*$')
        if (re.test(value.trim())) {
          callback()
        } else {
          callback(new Error('代码值顺序必须为数字值'))
        }
      }
    }
    return {
      codeIdDisabled: false,
      elementCodeForm: {
        codeId: '',
        codeName: '',
        codeText: '',
        parcodeId: '',
        brotherCodeId: '',
      },
      elementCodeRules: {
        codeId: [
          { required: true, message: '主键ID不能为空', trigger: 'blur' },
        ],
        codeName: [
          { required: true, message: '代码英文名称不能为空', trigger: 'blur' },
        ],
        codeText: [
          { required: true, message: '代码中文名称不能为空', trigger: 'blur' },
        ],
      },
      parcodeIdOptions: [],
      brotherCodeIdOptions: [],
      parcodeIdLoading: false,
      brotherCodeIdLoading: false,
      columns: [
        {
          show: true,
          prop: 'rowNum',
          label: '序号',
          minWidth: '50',
        },
        {
          show: true,
          prop: 'valText',
          label: '代码集名',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'valValue',
          label: '代码集值',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'sortIndex',
          label: '代码值顺序',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'valTextTitle',
          label: '英文缩写',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '备注',
          minWidth: '140',
          align: 'left',
        },
      ],
      elementConfigData: [],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      loading: false,
      multipleSelection: [],
      addElementDialogVisible: false,
      dialogForm: {
        valText: '',
        valValue: '',
        sortIndex: null,
        valTextTitle: '',
        memo: '',
      },
      dialogRules: {
        valText: [
          { required: true, message: '代码集名不能为空', trigger: 'blur' },
        ],
        valValue: [
          { required: true, message: '代码集值不能为空', trigger: 'blur' },
        ],
        sortIndex: [
          { required: true, validator: checkSortIndex, trigger: 'blur' },
        ],
      },
      handleType: '',
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  mounted() {
    this.getParmasFrom()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据 避免影响新增功能
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      this.$nextTick(() => {
        this.$refs.elementCodeForm.clearValidate()
      })
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.getParmasFrom()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  methods: {
    httpUpload(file) {
      this.file = file
      let _this = this
      let formData = new FormData()
      formData.append('codeValXlsFile', this.file.file)
      uploadCodeValXlsFile(formData).then((response) => {
        let codeValIdList = []
        _this.elementConfigData.forEach(function (value) {
          codeValIdList.push(value.codeValId)
        })
        let addData = response.data
        if (addData != null && addData.length >= 1) {
          addData.forEach(function (value) {
            let codeValId = value.codeValId
            if (codeValIdList.indexOf(codeValId) === -1) {
              _this.elementConfigData.push(value)
            }
          })
          this.$message.success('文件导入成功')
          var rowNum = 1
          _this.elementConfigData.forEach(function (value) {
            value.rowNum = rowNum
            rowNum = rowNum + 1
          })
        } else {
          this.$message.error('文件中没有数据能插入')
        }
      })
    },
    downTemplateFile() {
      window.location.href = BaseUrl.downElementCodeTemplateFileUrl
    },
    addOneCodeValMessage() {
      this.$refs.elementCodeForm.validate((valid) => {
        if (valid) {
          let elementCodeForm = {}
          elementCodeForm.brotherCodeId =
            this.elementCodeForm.brotherCodeId || ''
          elementCodeForm.codeId = this.elementCodeForm.codeId
          elementCodeForm.codeName = this.elementCodeForm.codeName
          elementCodeForm.codeText = this.elementCodeForm.codeText
          elementCodeForm.parcodeId = this.elementCodeForm.parcodeId || ''
          let params = {
            oneFieldcode: elementCodeForm,
            oneFieldCodeVal: this.elementConfigData,
          }
          this.loading = true
          return new Promise((resolve, reject) => {
            addOneCodeValMessage(JSON.stringify(params))
              .then((response) => {
                resolve(response)
                this.$message.success(response.data)
                sessionStorage.setItem(
                  'codeName',
                  this.elementCodeForm.codeName
                )
                this.$router.push({
                  name: 'elementCodeSetManage',
                })

                this.loading = false
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    getCodeValTable(codeId) {
      let params = {
        codeId: codeId,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getCodeValTable(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.elementConfigData = response.data
            this.elementConfigData.forEach((element, index) => {
              element.rowNum =
                (this.pager.pageNo - 1) * this.pager.limit + (index + 1)
            })
            this.pager.total = response.data.length
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    getParmasFrom() {
      if (this.$route.query.flag == 'edit') {
        this.codeIdDisabled = true
        this.elementCodeForm = { ...this.$route.query }
        this.getCodeValTable(this.$route.query.codeId)
      }
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.handleType == 'edit') {
            let codeValIdModalBack = this.dialogForm.codeValId
            this.elementConfigData.forEach((element, index) => {
              if (
                element.codeValId.toLowerCase() ==
                codeValIdModalBack.toLowerCase()
              ) {
                let row = { ...this.dialogForm }
                row.codeValId = codeValIdModalBack.trim()
                row.codeId = this.elementCodeForm.codeId
                this.elementConfigData[index] = row
              }
            })
          } else {
            let codeValIdModalBack =
              this.elementCodeForm.codeId + this.dialogForm.valValue
            let obj = { ...this.dialogForm }
            obj.rowNum = this.elementConfigData.length + 1
            obj.codeValId = codeValIdModalBack.trim()
            obj.codeId = this.elementCodeForm.codeId
            this.elementConfigData.push(obj)
          }
          this.addElementDialogVisible = false
          this.$refs.dialogForm.resetFields()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeAddDialog() {
      this.$refs.dialogForm.resetFields()
      this.dialogForm = {}
      this.addElementDialogVisible = false
    },
    handleSizeChange() {},
    handleCurrentChange() {},
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleOneRowEdit(row) {
      this.openAddDialog('edit')
      this.dialogForm = { ...row }
    },
    handleOneRowDelete(row) {
      this.$confirm('是否要删除选择的代码集基本信息？', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          var codeValId = row.codeValId
          var deleteI = null
          for (var i = 0; i < this.elementConfigData.length; i++) {
            if (
              this.elementConfigData[i].codeValId.toLowerCase() ===
              codeValId.toLowerCase()
            ) {
              deleteI = i
              break
            }
          }
          if (deleteI === null) {
            this.$message.error('没有找到要删除的数据，删除失败')
          } else {
            this.elementConfigData.splice(deleteI, 1)
            this.$message.success('数据删除成功')
          }
          var rowNum = 1
          this.elementConfigData.forEach(function (value) {
            value.rowNum = rowNum
            rowNum = rowNum + 1
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    remoteParcodeId(query) {
      let params = {
        condition: query,
      }
      this.parcodeIdLoading = true
      getCodeValIdList(params)
        .then((response) => {
          this.parcodeIdOptions = response.data
          this.brotherCodeIdOptions = response.data
          this.parcodeIdLoading = false
        })
        .catch((error) => {
          this.parcodeIdLoading = false
        })
    },
    openAddDialog(type) {
      this.handleType = type
      this.addElementDialogVisible = true
    },
    manageDelete() {
      for (
        var deleteNum = 0;
        deleteNum < this.multipleSelection.length;
        deleteNum++
      ) {
        var row = this.multipleSelection[deleteNum]
        var codeValId = row.codeValId
        var deleteI = null
        for (var i = 0; i < this.elementConfigData.length; i++) {
          if (
            this.elementConfigData[i].codeValId.toLowerCase() ===
            codeValId.toLowerCase()
          ) {
            deleteI = i
            break
          }
        }
        if (deleteI === null) {
          this.$message.error('没有找到要删除的数据，删除失败')
        } else {
          this.elementConfigData.splice(deleteI, 1)
          this.$message.success('数据删除成功')
        }
        var rowNum = 1
        this.elementConfigData.forEach(function (value) {
          value.rowNum = rowNum
          rowNum = rowNum + 1
        })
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
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 345
    },
  },
  watch: {
    elementConfigData(newVal, oldVal) {
      this.pager.total = newVal.length
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.element-code-config {
  padding: 15px;
  .element-code-form {
    position: relative;
    overflow: hidden;
    .element-Form {
      margin-top: 20px;
    }
    .handlerButton {
      text-align: right;
    }
  }
  .element-code-table {
    .btn-groups {
      display: inline-block;
      vertical-align: middle;
    }
  }
}
</style>

<style lang="scss">
.element-code-config {
  .element-Form {
    .el-form-item__label {
      font-size: 14px !important;
    }
  }
  .hand-box {
    .el-form-item__label {
      font-size: 14px !important;
    }
    .el-textarea__inner {
      min-height: 86px !important;
    }
  }
  .element-code-config {
    .el-dialog__body {
      padding: 20px 20px 0 20px;
    }
  }
}
</style>
