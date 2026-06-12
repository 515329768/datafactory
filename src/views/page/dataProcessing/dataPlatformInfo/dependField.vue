<template>
  <div>
    <el-dialog
      title="平台协议依赖字段配置信息"
      :model-value="isShow"
      width="600px"
      @close="closeDialog"
      :close-on-click-modal="false"
    >
      <div style="padding: 0px">
        <el-table
          class="table-lined"
          :data="tableData"
          ref="singleTable"
          style="width: 100%"
          border
          max-height="400"
          header-cell-class-name="headerRowClassName"
        >
          <el-table-column
            min-width="180"
            prop="value6"
            label="字段数据元内部标识符"
            align="center"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="value"
            label="字段名称"
            align="center"
          ></el-table-column>
          <el-table-column label="子协议适配" align="center" width="100">
            <template #default="scope">
              <el-button
                @click.native.stop="columnClick('adapterVisible', scope.row)"
                type="text"
                size="mini"
                title="编辑"
                class="column-btn btnEdit"
                style="width: 18px; border: none; height: 18px"
              ></el-button>
              <!-- <el-button
                  @click.native.stop="deleteRow(scope.row)"
                  type="text"
                  size="mini"
                  title="删除"
                  class="column-btn delete"
                ></el-button>-->
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="closeDialog">取 消</el-button>
        <!-- <span class="custom-btn" @click="saveaDepend">保 存</span> -->
      </div></template>
    </el-dialog>

    <!-- 子协议适配 -->
    <el-dialog
      :model-value="adapterVisible"
      width="500px"
      @close="adapterVisible = false"
      :close-on-click-modal="false"
      title="子协议适配"
    >
      <div style="padding: 0px">
        <div style="padding-bottom: 10px">
          <el-button size="mini" @click="adapterColumn('null')">
            <el-icon><el-icon-plus /></el-icon>新增
          </el-button>
        </div>

        <el-table
          class="table-lined"
          :data="adapterData"
          ref="singleTable"
          style="width: 100%"
          border
          header-cell-class-name="headerRowClassName"
        >
          <el-table-column
            prop="src"
            label="原值"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="target"
            label="转换后值"
            align="center"
          ></el-table-column>
          <el-table-column label="操作" align="center" width="80">
            <template #default="scope">
              <el-button
                @click.native.stop="adapterColumn(scope.row, scope.$index)"
                type="text"
                size="mini"
                title="编辑"
                class="column-btn btnEdit"
                style="width: 18px; border: none; height: 18px"
              ></el-button>
              <el-button
                @click.native.stop="deleteAdapterField(scope.row)"
                type="text"
                size="mini"
                title="删除"
                class="column-btn delete"
                style="width: 18px; border: none; height: 18px"
              ></el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="adapterVisible = false">取 消</el-button>
        <el-button type="primary" @click="saveAdapter">保 存</el-button>
      </div></template>
    </el-dialog>

    <!-- 新增编辑原值转换值 -->
    <el-dialog
      :model-value="addVisible"
      width="630px"
      @close="addVisible = false"
      :close-on-click-modal="false"
      :title="ruleForm.index === null ? '新增' : '编辑'"
    >
      <div style="padding: 0px">
        <el-form
          :inline="true"
          :model="ruleForm"
          ref="ruleForm"
          :rules="rules"
          label-width="100px"
        >
          <el-form-item label="原值：" prop="src">
            <el-input
              v-model="ruleForm.src"
              placeholder="原值"
              size="mini"
              clearable
              style="width: 180px"
            ></el-input>
          </el-form-item>
          <el-form-item label="转换后值：" prop="target">
            <el-input
              v-model="ruleForm.target"
              placeholder="转换后值"
              size="mini"
              clearable
              style="width: 180px"
            ></el-input>
          </el-form-item>
        </el-form>
      </div>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="addVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >保 存</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { Plus as ElIconPlus } from '@element-plus/icons'
import {
  platformFieldAdapterListApi,
  savePlatformFieldAdapterApi,
  getEnumListApi,
} from '@/api/dataProcessing/dataPlatformInfo'
export default {
  components: {
    ElIconPlus,
  },
  name: 'dependField',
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
      tableData: [],
      adapterVisible: false,
      addVisible: false,
      adapterData: [],
      ruleForm: {
        src: '',
        target: '',
        isEdit: 0,
        index: null,
      },
      rules: {
        src: [{ required: true, message: '请输入', tigger: 'blur' }],
        target: [{ required: true, message: '请输入', tigger: 'blur' }],
      },
      scopeRow: {},
      deleteAdapters: [],
    }
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.tableData = []
        this.deleteAdapters = []
        this.getTableData()
      }
    },
    adapterVisible(val) {
      if (val) {
        this.adapterData = []
        this.getplatformFieldAdapterList()
      }
    },
    addVisible(val) {
      if (!val) {
        this.$refs.ruleForm.resetFields()
        this.ruleForm = this.$options.data().ruleForm
      }
    },
  },
  computed: {},
  created() {},
  mounted() {},
  methods: {
    // 平台协议依赖字段配置信息
    getTableData() {
      console.log(this.protocolFields)
      let params = this.getUrlParams(this.protocolFields[0].dataSourceUrl)
      this.getEnumList(
        this.protocolFields[0].dataSourceUrl.split('?')[0],
        params
      )
    },
    // /other/objectFieldList
    getEnumList(url, params) {
      let isobjectId = params.hasOwnProperty('oObjGuid')
      if (isobjectId) {
        params.oObjGuid = params.oObjGuid
      }
      getEnumListApi(url, params)
        .then((res) => {
          this.tableData = res.data || []
        })
        .catch(() => {})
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
    // 子协议适配列表
    getplatformFieldAdapterList() {
      console.log(this.rowObj)
      console.log(this.scopeRow)
      let params = {
        oofGuid: this.scopeRow.id, //协议元素编码
        pfrGuid: this.rowObj.guid, //协议平台关系id
      }
      platformFieldAdapterListApi(params).then((res) => {
        this.adapterData = res.data
          ? res.data.map((item) => {
              // isEdit 0:默认 1：新增 2：编辑 3：删除
              item['isEdit'] = 0
              return item
            })
          : []
      })
    },
    columnClick(type, row) {
      this[type] = true
      this.scopeRow = row
    },
    adapterColumn(row, index) {
      this.addVisible = true
      console.log(row)
      if (row) {
        this.ruleForm.src = row.src
        this.ruleForm.target = row.target
        this.ruleForm.isEdit = row.isEdit
        this.ruleForm.index = index
      }
    },
    // 保存平台协议依赖字段
    saveDepend() {},
    // 删除平台协议依赖字段
    deleteRow(row) {},
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('submit!')
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              if (this.ruleForm.index !== null) {
                this.adapterData[this.ruleForm.index].src = this.ruleForm.src
                this.adapterData[this.ruleForm.index].target =
                  this.ruleForm.target
                this.adapterData[this.ruleForm.index].isEdit = 2
              } else {
                this.adapterData.push({
                  pffaGuid: '',
                  src: this.ruleForm.src,
                  target: this.ruleForm.target,
                  isEdit: 1,
                })
              }

              this.addVisible = false
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    // 删除平台协议字段适配
    deleteAdapterField(row) {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          let index = this.adapterData.indexOf(row)
          if (index !== -1) {
            this.adapterData.splice(index, 1)
          }
          if (row.pffaGuid !== '') {
            this.deleteAdapters.push(row)
          }
        })
        .catch(() => {})
    },
    // 保存子协议适配
    saveAdapter() {
      this.$confirm('是否保存?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
      })
        .then(() => {
          console.log(this.adapterData)
          this.savePlatformFieldAdapter()
        })
        .catch(() => {})
    },
    //保存平台协议字段适配
    savePlatformFieldAdapter() {
      // isEdit 0:默认 1：新增 2：编辑 3：删除
      let adapters = this.adapterData.filter((item) => {
        return item.isEdit === 1 || item.isEdit === 2
      })
      if (adapters.length === 0 && this.deleteAdapters.length === 0) {
        return this.$message.error('未修改任何信息')
      }
      let params = {
        adapters: adapters,
        deleteAdapters: this.deleteAdapters,
        oofGuid: this.scopeRow.id,
        pfrGuid: this.rowObj.guid, //协议平台关系id
        oObjGuid: this.oObjGuid,
      }
      savePlatformFieldAdapterApi(params).then((res) => {
        this.adapterVisible = false
        this.$message({
          type: 'success',
          message: '保存成功!',
        })
      })
    },
    closeDialog() {
      this.isShow = false
      this.$emit('hideDialog', this.isShow, 'dependVisible')
    },
  },
}
</script>

<style lang="scss" scoped>
.btnEdit {
  background-image: url('@/assets/image/dataProcessing/edit.png');
  &:hover {
    background-image: url('@/assets/image/dataProcessing/editactive.png');
  }
}
.delete {
  background-image: url('@/assets/image/dataProcessing/delelte.png');
  &:hover {
    background-image: url('@/assets/image/dataProcessing/delelteactive.png');
  }
}
</style>
