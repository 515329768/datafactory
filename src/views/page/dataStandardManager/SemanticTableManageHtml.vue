<template>
  <div class="semantic-table-container">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-input
          v-model="searchForm.id"
          placeholder="请输入主键ID"
          size="small"
        ></el-input>
        <el-input
          v-model="searchForm.wordname"
          placeholder="请输入中文语义"
          size="small"
          style="margin: 0 10px"
        ></el-input>
        <el-input
          v-model="searchForm.word"
          placeholder="请输入英文语义"
          size="small"
          style="margin-right: 10px"
        ></el-input>
        <el-button
          plain
          :icon="ElIconSearch"
          size="small"
          @click="getSemanticTableManage"
          :disabled="disabledQuery"
          >搜索</el-button
        >
      </div>
      <div>
        <el-button
          plain
          size="small"
          @click="openAddDialog"
          :disabled="disabledAdd"
          >新增</el-button
        >
        <simple-button
          buttonValue="删除"
          buttonType="deleteBut"
          @beforeDelete="beforeDelete"
          @handleDelete="deleteHandle"
          :disabled="disabledDel"
        />
        <el-button
          plain
          size="small"
          @click="exportHandle"
          :disabled="disabledQuery"
          >导出</el-button
        >

        <simple-button
          style="margin: 0 10px"
          buttonValue="导入"
          buttonType="httpImportBut"
          @httpUpload="httpUpload"
          @fileUploadSuccess="fileUploadSuccess"
          :disabled="disabledAdd"
        ></simple-button>

        <el-button plain size="small" @click="exportTemp">模板下载</el-button>
      </div>
    </div>
    <div class="table-list">
      <baseTable
        :rowEditable="true"
        :rowDeletable="true"
        :frontPagination="true"
        :showSelection="true"
        :columns="columns"
        :data="semanticTableList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        :headerStyle="{ height: '20px', padding: '6px 0' }"
        @handleSelectionChange="handleSelectionChange"
        @handleOneRowEdit="handleOneRowEdit"
        @handleOneRowDelete="handleOneRowDelete"
        :disabled-del="disabledDel"
        :disabled-edit="disabledEdit"
        :disabled-query="disabledQuery"
      >
        <el-table-column
          slot="table_oper"
          width="95"
          align="center"
          label="关联数据元"
        >
          <template slot-scope="scope">
            <i
              :class="[
                'el-icon-view',
                {
                  'my-icon': !disabledQuery,
                  'cursor-not-allow': disabledQuery,
                },
              ]"
              title="查看关联数据元"
              style="font-size: 16px"
              @click="viewElement(scope.row)"
            />
          </template>
        </el-table-column>
      </baseTable>
    </div>
    <div class="my-dialog">
      <el-dialog
        width="700px"
        :title="dialogTitle"
        @close="cancelNewSemantic('semanticForm')"
        :visible.sync="newAddDialogVisible"
        :close-on-click-modal="false"
      >
        <el-form
          :model="semanticForm"
          :rules="semanticRules"
          ref="semanticForm"
          label-width="80px"
        >
          <div class="add-item">
            <el-form-item label="主键ID" prop="id">
              <el-input
                v-model="semanticForm.id"
                size="small"
                :disabled="idDisabled"
              ></el-input>
            </el-form-item>
            <el-form-item label="中文语义" prop="wordname">
              <el-input v-model="semanticForm.wordname" size="small"></el-input>
            </el-form-item>
          </div>
          <div class="add-item">
            <el-form-item label="英文语义" prop="word">
              <el-input v-model="semanticForm.word" size="small"></el-input>
            </el-form-item>

            <el-form-item label="关联主体:" prop="elementObject">
              <el-select
                v-model="semanticForm.elementObject"
                placeholder="请选择关联主体"
                style="width: 250px; height: 32px"
              >
                <el-option
                  v-for="(item, index) in elementObjectList"
                  :key="index"
                  :label="item.value"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </div>
          <div class="add-item">
            <el-form-item label="备注" prop="memo">
              <el-input v-model="semanticForm.memo" size="small"></el-input>
            </el-form-item>
          </div>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="cancelNewSemantic('semanticForm')"
            >取 消</el-button
          >
          <el-button type="primary" @click="saveNewSemantic('semanticForm')"
            >保 存</el-button
          >
        </span>
      </el-dialog>
    </div>
    <div class="my-dialog">
      <el-dialog
        :title="elementDialogTitle"
        :visible.sync="elementDialogVisible"
        :close-on-click-modal="false"
        width="60%"
      >
        <baseTable
          :columns="dialogColumns"
          :data="elementTableList"
          :pager="dialogPager"
          :height="dialogTableHeight"
          :headerStyle="{ height: '20px', padding: '6px 0' }"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
        ></baseTable>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import BaseUrl from '@/utils/baseUrl'
import {
  getSemanticTableManage,
  addOneSemanticManage,
  delAllSemanticManage,
  delOneSemanticManage,
  getMetadataDefineTableBySameid,
  uploadSemanticFile,
  getElementObjectList,
  semanticTableExport,
} from '@/api/dataStandardManager/semanticTableManageHtml'
export default {
  data() {
    return {
      elementObjectList: [],
      semanticTableList: [],
      multipleSelection: [],
      columns: [
        {
          show: true,
          prop: 'id',
          label: '主键ID',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'elementObjectVo',
          label: '主体类型',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'wordname',
          label: '中文语义',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'word',
          label: '英文语义',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '备注',
          minWidth: '180',
          align: 'left',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      newAddDialogVisible: false,
      semanticRules: {
        id: [{ required: true, message: '请填写主键ID', trigger: 'blur' }],
        wordname: [
          { required: true, message: '请填写中文语义', trigger: 'blur' },
        ],
        word: [{ required: true, message: '请填写英文语义', trigger: 'blur' }],
        elementObject: [
          { required: true, message: '请选择关联主体', trigger: 'change' },
        ],
      },
      semanticForm: {
        id: '',
        wordname: '',
        word: '',
        memo: '',
        elementObject: '',
        elementObjectVo: '',
      },
      idDisabled: false,
      dialogTitle: '新建语义',
      elementDialogVisible: false,
      elementDialogTitle: '',
      elementTableList: [],
      dialogColumns: [
        {
          show: false,
          prop: 'fieldid',
          label: '元素编码',
          width: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'gadsjFieldId',
          label: '数据元内部标识符',
          minWidth: '160',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldname',
          label: '标准名',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'fieldchinesename',
          label: '中文名',
          minWidth: '120',
          align: 'left',
        },
      ],
      dialogPager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      searchForm: {
        id: '',
        wordname: '',
        word: '',
      },
      sameId: '',
      ElIconSearch,
    }
  },
  name: 'SemanticTableManageHtml',
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
  },
  mounted() {
    this.getSemanticTableManage()
    this.getElementObjectList()
  },
  methods: {
    //语义新增时的主体类型下拉列表
    getElementObjectList() {
      return new Promise((resolve, reject) => {
        getElementObjectList()
          .then((response) => {
            resolve(response)
            this.elementObjectList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getSemanticTableManage() {
      let params = {
        sameId: this.searchForm.id,
        wordName: this.searchForm.wordname,
        word: this.searchForm.word,
      }
      this.loading = true
      getSemanticTableManage(params)
        .then((response) => {
          this.loading = false
          this.semanticTableList = response.data
          this.pager.total = response.data.length
        })
        .catch((error) => {
          this.loading = false
        })
    },
    getMetadataDefineTableBySameid(sameId) {
      let params = {
        sameId: sameId,
        pageSize: this.dialogPager.limit,
        pageIndex: this.dialogPager.pageNo,
      }
      getMetadataDefineTableBySameid(params)
        .then((response) => {
          const data = response.data || {
            rows: [],
            total: 0,
          }

          this.elementTableList = data.rows
          this.dialogPager.total = data.total
        })
        .catch((error) => {})
    },
    //点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.dialogPager.pageNo = val
      this.getMetadataDefineTableBySameid(this.sameId)
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.dialogPager.limit = size
      this.getMetadataDefineTableBySameid(this.sameId)
    },
    handleOneRowEdit(row) {
      this.dialogTitle = '编辑语义'
      this.newAddDialogVisible = true
      this.$nextTick(() => {
        this.semanticForm.id = row.id
        this.semanticForm.wordname = row.wordname
        this.semanticForm.word = row.word
        this.semanticForm.memo = row.memo
        this.semanticForm.elementObject = row.elementObject
        this.idDisabled = true
      })
    },
    handleOneRowDelete(row) {
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          let params = row,
            _this = this
          _this.loading = true
          delOneSemanticManage(JSON.stringify(params))
            .then((response) => {
              _this.loading = false
              _this.$message.success(response.data)
              _this.getSemanticTableManage()
            })
            .catch(() => {
              _this.loading = false
            })
        })
        .catch(() => {
          this.$message.info('已取消删除')
        })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    beforeDelete(callBack) {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },
    openAddDialog() {
      this.newAddDialogVisible = true
      this.idDisabled = false
      this.dialogTitle = '新建语义'
    },
    deleteHandle() {
      let params = this.multipleSelection,
        _this = this
      _this.loading = true
      delAllSemanticManage(JSON.stringify(params))
        .then((response) => {
          _this.loading = false
          _this.$message.success(response.data)
          _this.getSemanticTableManage()
        })
        .catch(() => {
          _this.loading = false
        })
    },
    exportHandle() {
      let { elementObject } = this.semanticForm
      window.location.href =
        BaseUrl.semanticTableExportUrl +
        '?sameId=' +
        this.searchForm.id +
        '&wordName=' +
        this.searchForm.wordname +
        '&word=' +
        this.searchForm.word +
        '&elementObject' +
        elementObject
    },
    exportTemp() {
      window.location.href = BaseUrl.downSemanticTableTemplateFileUrl
    },
    httpUpload(file) {
      this.file = file
      let formData = new FormData()
      formData.append('semanticFile', this.file.file)
      uploadSemanticFile(formData).then((response) => {
        this.$message.success(response.data)
        this.getSemanticTableManage()
      })
    },
    fileUploadSuccess() {
      this.loading = true
      let status = respones.status
      if (status === 1) {
        let param = respones.result
        if (param.length > 0) {
          this.sendMessage(
            '文件导入成功，共导入' + param.length + '条数据',
            'success'
          )
          this.searchApplicationBloodTable()
        } else {
          this.loading = false
          this.sendMessage(respones.message, 'error')
        }
      } else {
        this.sendMessage(respones.message, 'error')
        this.loading = false
      }
    },
    saveNewSemantic(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addOneSemanticManage()
        } else {
          this.$message.error('请填写提示信息!')
          return false
        }
      })
    },
    addOneSemanticManage() {
      let params = { ...this.semanticForm }
      return new Promise((resolve, reject) => {
        addOneSemanticManage(JSON.stringify(params))
          .then((response) => {
            resolve(response)
            this.$message.success(response.data)
            this.newAddDialogVisible = false
            this.$refs['semanticForm'].resetFields()
            this.getSemanticTableManage()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    cancelNewSemantic(formName) {
      this.newAddDialogVisible = false
      this.$refs.semanticForm.resetFields()
    },
    viewElement(row) {
      if (this.disabledQuery) {
        return
      }
      this.elementTableList = []
      this.elementDialogVisible = true
      this.elementDialogTitle = '【' + row.wordname + '】关联数据元信息'
      this.sameId = row.id
      this.dialogPager.pageNo = 1
      this.dialogPager.limit = 20
      this.getMetadataDefineTableBySameid(row.id)
    },
    sendMessage(messageText, type) {
      this.$message({
        message: messageText,
        type: type,
      })
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
    dialogTableHeight: function () {
      return window.innerHeight - 268
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据标准'] || []
    },
    disabledAdd: function () {
      return !this.operateAuth.includes('新增')
    },
    disabledEdit: function () {
      return !this.operateAuth.includes('编辑')
    },
    disabledDel: function () {
      return !this.operateAuth.includes('删除')
    },
    disabledQuery: function () {
      return !this.operateAuth.includes('查询')
    },
  },
  watch: {
    semanticTableList(newVal, oldVal) {
      this.pager.pageNo = 1
      this.pager.limit = 20
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';

.semantic-table-container {
  padding: 15px;
  .hand-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .btn-groups {
      border-radius: 4px;
      border: 1px solid $mainColor;
      height: 30px;
      display: inline-block;
      .handle-btn {
        width: 70px;
        &:hover {
          @include transitionBg;
        }
      }
    }
  }

  .add-item {
    width: 100%;
    display: flex;
    .el-form-item {
      width: 50%;
    }
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';

.semantic-table-container {
  .add-item {
    .el-input.is-disabled .el-input__inner {
      color: #606266;
    }
  }
  .search-groups {
    display: flex;
  }
  .el-input__inner {
    height: 32px;
  }
}
</style>
