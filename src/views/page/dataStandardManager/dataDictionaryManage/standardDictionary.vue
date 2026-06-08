<template>
  <div class="original-dictionary">
    <div class="tree-bar">
      <div class="top-search">
        <el-input
          placeholder="请输入中文名或代码"
          size="small"
          clearable
          v-model.trim="searchInput"
          @keyup.enter.native="searchTree"
          :prefix-icon="ElIconSearch"
          style="width: 180px"
        ></el-input>
        <el-icon :class="{ 'disabled-cursor': disabledAdd }"
          title="新增字典"
          @click="addDictionary"><Plus /></el-icon>
      </div>
      <el-tree
        ref="nodeTree"
        class="custom-tree"
        :data="treeData"
        :highlight-current="true"
        :props="defaultProps"
        node-key="id"
        @node-click="handleNodeClick"
        default-expand-all
        :check-strictly="true"
        :check-on-click-node="true"
        :expand-on-click-node="false"
      >
        <template #default="{ node }">
          <div :title="node.label" class="tree-content">
          <img
            v-if="node.level == 1"
            src="@/assets/image/icon-datacenter.png"
            alt=""
            class="img-icon"
          />
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
    </div>

    <div class="dictionary-content" v-loading="loading" v-if="showContent">
      <div class="dictionary-main">
        <div class="header-btn">
          <el-button
            type="primary"
            size="small"
            @click="manageDelete"
            :disabled="disabledDel"
            >删 除</el-button
          >
          <el-button
            type="primary"
            size="small"
            @click="addOrUpdateOneOriginalDictionary"
            :disabled="elementCodeForm.codeId ? disabledEdit : disabledAdd"
            >保 存</el-button
          >
        </div>
        <div class="header-title">基本信息</div>
        <el-form
          ref="dictionaryForm"
          :model="elementCodeForm"
          size="small"
          label-width="120px"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item
                label="代码集中文名："
                prop="codeText"
                :rules="[
                  { required: true, message: '请输入', trigger: 'change' },
                ]"
              >
                <el-input
                  v-model="elementCodeForm.codeText"
                  placeholder=""
                  style="width: 260px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item
                label="代码集英文名："
                prop="codeName"
                :rules="[
                  { required: true, message: '请输入', trigger: 'change' },
                ]"
              >
                <el-input
                  v-model="elementCodeForm.codeName"
                  placeholder=""
                  style="width: 260px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="代码集主键ID：">
                <el-input
                  v-model="elementCodeForm.codeId"
                  placeholder=""
                  style="width: 260px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="父集代码集：">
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
                  style="width: 260px"
                >
                  <el-option
                    v-for="item in parcodeIdOptions"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  >
                    <span style="float: left">{{ item.name }}</span>
                    <span
                      style="float: right; color: #8492a6; font-size: 13px"
                      >{{ item.id }}</span
                    >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-form-item label="引用代码集：">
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
              style="width: 260px"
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
        </el-form>

        <div class="header-title">字典代码管理</div>
        <div class="btn-line">
          <simple-search
            ref="simpleSearch"
            placehodlerContent="输入代码名称"
            @search="searchHandle"
            :disabled="disabledQuery"
          ></simple-search>
          <div>
            <el-button
              size="small"
              plain
              @click="handleAdd"
              :disabled="disabledAdd"
              >添加</el-button
            >
            <el-button
              size="small"
              plain
              @click="handleDelete"
              :disabled="disabledDel"
              >删除</el-button
            >
            <el-button
              size="small"
              plain
              @click="importDialogVisible = true"
              :disabled="disabledAdd"
              >导入</el-button
            >
            <el-button
              size="small"
              plain
              @click="downloadStandardDictionaryFieldExcel"
              :disabled="disabledQuery"
              >导出</el-button
            >
          </div>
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
          :pager="page"
          :loading="loading"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
          @handleSelectionChange="handleSelectionChange"
          @handleOneRowEdit="handleEdit"
          @handleOneRowDelete="handleDeleteRow"
          :disabled-edit="disabledEdit"
          :disabled-query="disabledQuery"
          :disabled-add="disabledAdd"
          :disabled-del="disabledDel"
        ></baseTable>
      </div>
    </div>
    <div class="dictionary-content" v-if="!showContent">
      <el-empty
        :image-size="500"
        :image="getImageUrl('@/assets/image/nocard.png')"
      ></el-empty>
    </div>

    <!-- 新增/编辑代码 -->
    <el-dialog
      :title="dialogTitle"
      v-model="dialogVisible"
      :close-on-click-modal="false"
      @close="closeDialogVisible"
      width="700px"
    >
      <el-form
        :model="dialogForm"
        ref="dialogForm"
        size="small"
        label-width="100px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item
              label="代码中文名:"
              prop="valText"
              :rules="[
                { required: true, message: '请输入', trigger: 'change' },
              ]"
            >
              <el-input
                v-model="dialogForm.valText"
                style="width: 200px"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="代码值:"
              prop="valValue"
              :rules="[
                { required: true, message: '请输入', trigger: 'change' },
              ]"
            >
              <el-input
                v-model="dialogForm.valValue"
                style="width: 200px"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="代码主键ID:"
              prop="codeValId"
              :rules="[
                { required: true, message: '请输入', trigger: 'change' },
              ]"
            >
              <el-input
                v-model="dialogForm.codeValId"
                style="width: 200px"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label="顺序号:"
              prop="sortIndex"
              :rules="[
                { required: true, message: '请输入', trigger: 'change' },
              ]"
            >
              <el-input
                v-model="dialogForm.sortIndex"
                type="number"
                style="width: 200px"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="英文缩写:" prop="valTextTitle">
              <el-input
                v-model="dialogForm.valTextTitle"
                style="width: 200px"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注说明:" prop="memo">
              <el-input
                type="textarea"
                v-model="dialogForm.memo"
                :rows="5"
                style="width: 100%"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialogVisible">取 消</el-button>
        <el-button type="primary" @click="submitForm('dialogForm')"
          >保 存</el-button
        >
      </span></template>
    </el-dialog>

    <!--导入-->
    <el-dialog
      title="导入设置"
      v-model="importDialogVisible"
      :close-on-click-modal="false"
      width="560px"
    >
      <div style="margin-top: 15px">
        文件路径：
        <el-input
          v-model="fileName"
          size="small"
          :readonly="true"
          placeholder="支持固定格式Excel文件导入"
          style="width: 260px; margin-right: 5px"
        ></el-input>
        <simple-button
          buttonValue="浏览"
          buttonType="httpImportBut"
          @httpUpload="httpUpload"
        ></simple-button>
        <el-button
          size="small"
          plain
          style="margin-left: 10px"
          @click="downTemplateFile"
          >模板下载</el-button
        >
      </div>
      <template #footer><div class="dialog-footer">
        <el-button class="footer-btn" @click="cancelImportDialog"
          >取 消</el-button
        >
        <el-button class="footer-btn-submit" type="primary" @click="uploadFile"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import BaseUrl from '@/utils/baseUrl'
import {
  getCodeTable,
  delAllSelectCode,
  delCodeTable,
  getCodeValTable,
  addOneCodeValMessage,
  getCodeValIdList,
  uploadCodeValXlsFile,
  downloadStandardDictionaryFieldExcel,
} from '@/api/dataStandardManager/elementCodeSetManage'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseTable from '@/components/baseTable/index'
import cloneDeep from 'lodash/cloneDeep'
export default {
  data() {
    return {
      loading: false,
      currentInputVal: '',
      searchInput: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'codeText',
      },
      showContent: false,
      elementCodeForm: {
        codeId: '',
        codeName: '',
        codeText: '',
        parcodeId: '',
        brotherCodeId: '',
      },
      parcodeIdOptions: [],
      brotherCodeIdOptions: [],
      parcodeIdLoading: false,
      brotherCodeIdLoading: false,
      elementConfigData: [],
      elementConfigDataAll: [],
      columns: [
        {
          show: true,
          prop: 'rowNum',
          label: '序号',
          minWidth: '50',
        },
        {
          show: true,
          prop: 'codeValId',
          label: '代码主键ID',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'valText',
          label: '代码中文名',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'valValue',
          label: '代码值',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'valTextTitle',
          label: '英文缩写',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'sortIndex',
          label: '代码值顺序',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '备注',
          minWidth: '150',
          align: 'left',
        },
      ],
      multipleSelection: [],
      dictionaryFieldList: [],
      dictionaryFieldListFilter: [],
      dictionaryTableData: [],
      page: {
        pageNo: 1,
        limit: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dialogTitle: '添加代码值',
      dialogVisible: false,
      dialogForm: {
        codeValId: '',
        valText: '',
        valValue: '',
        sortIndex: null,
        valTextTitle: '',
        memo: '',
      },
      importDialogVisible: false,
      fileList: [],
      fileName: '',
      ElIconSearch,
    }
  },
  name: 'standardDictionary',
  components: {
    baseTable: BaseTable,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getTreeData()
  },
  methods: {
    getImageUrl,
    searchTree() {
      this.getTreeData()
    },
    // 获取左侧树
    getTreeData(id) {
      let params = {
        pageSize: 0,
        pageIndex: 1,
        codeName: this.searchInput,
        codeText: this.searchInput,
        codeId: '',
      }
      return new Promise((resolve) => {
        getCodeTable(params).then((response) => {
          resolve(response)
          this.treeData = response.data.rows
        })
      })
    },
    manageDelete() {
      if (this.elementCodeForm.codeId == '') {
        this.$confirm('是否确定删除新增字典信息?', '删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'error',
        })
          .then(() => {
            this.clearConfig()
            this.showContent = false
          })
          .catch(() => {})
      } else {
        this.$confirm('是否确定删除这条字典?', '删除', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'error',
        })
          .then(() => {
            this.delAllSelectCode()
          })
          .catch(() => {})
      }
    },
    delAllSelectCode() {
      let params = []
      params.push(this.elementCodeForm)
      this.loading = true
      delAllSelectCode(JSON.stringify(params))
        .then((response) => {
          this.loading = false
          this.$message.success(response.data)
          this.getTreeData()
          this.clearConfig()
        })
        .catch(() => {
          this.loading = false
        })
    },
    handleNodeClick(data) {
      if (data.level == 1) return
      this.showContent = true
      this.elementCodeForm = { ...data }
      this.getCodeValTable(data)
    },
    getCodeValTable(data) {
      let params = {
        codeId: data.codeId,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getCodeValTable(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.elementConfigDataAll = response.data
            this.elementConfigData = cloneDeep(this.elementConfigDataAll)
            this.page.pageNo = 1
            this.elementConfigData.forEach((element, index) => {
              element.rowNum =
                (this.page.pageNo - 1) * this.page.limit + (index + 1)
            })
            this.elementConfigDataAll.forEach((element, index) => {
              element.rowNum =
                (this.page.pageNo - 1) * this.page.limit + (index + 1)
            })
            this.page.total = response.data.length
            this.searchHandle('')
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    remoteParcodeId(query) {
      let params = {
        condition: query,
      }
      this.parcodeIdLoading = true
      return new Promise((resolve, reject) => {
        getCodeValIdList(params)
          .then((response) => {
            resolve(response)
            this.parcodeIdOptions = response.data
            this.brotherCodeIdOptions = response.data

            this.parcodeIdLoading = false
          })
          .catch((error) => {
            this.parcodeIdLoading = false
            reject(error)
          })
      })
    },
    // 新增字典
    addDictionary() {
      if (this.disabledAdd) {
        return
      }
      this.showContent = true
      this.clearConfig()
      this.$refs.nodeTree.setCurrentKey(null)
    },
    // 置空当前字典配置信息
    clearConfig() {
      Object.assign(this.elementCodeForm, {
        codeId: '',
        codeName: '',
        codeText: '',
        parcodeId: '',
        brotherCodeId: '',
      })
      this.elementConfigData = []
      this.elementConfigDataAll = []
    },
    searchHandle(val) {
      let tableData = this.elementConfigDataAll
      this.page.pageNo = 1
      if (val.trim()) {
        tableData = tableData.filter(
          (item) =>
            item.codeId == val || item.codeValId == val || item.valValue == val
        )
        this.elementConfigData = tableData.slice(
          (this.page.pageNo - 1) * this.page.limit,
          this.page.pageNo * this.page.limit
        )
      } else {
        this.elementConfigData = this.elementConfigDataAll
      }
      this.page.total = this.elementConfigData.length
    },
    // 添加
    handleAdd() {
      this.dialogTitle = '添加代码值'
      this.dialogVisible = true
    },
    handleEdit(row) {
      Object.assign(this.dialogForm, row)
      this.dialogTitle = '编辑代码值'
      this.dialogVisible = true
    },
    // 删除
    handleDelete() {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.handleDeleteAll()
        })
        .catch(() => {})
    },
    handleDeleteAll() {
      for (
        let deleteNum = 0;
        deleteNum < this.multipleSelection.length;
        deleteNum++
      ) {
        var row = this.multipleSelection[deleteNum]
        this.deleteRow(row)
      }
    },
    deleteRow(row) {
      var codeValId = row.codeValId
      let deleteI = this.getDeleteI(this.elementConfigData, codeValId)
      let deleteAllI = this.getDeleteI(this.elementConfigDataAll, codeValId)
      if (deleteI != null) {
        this.elementConfigData.splice(deleteI, 1)
      }
      if (deleteAllI != null) {
        this.elementConfigDataAll.splice(deleteAllI, 1)
      }
      this.page.total = this.elementConfigData.length
      let rowNum = 1
      this.elementConfigData.forEach(function (value) {
        value.rowNum = rowNum
        rowNum = rowNum + 1
      })
      let rowNum1 = 1
      this.elementConfigDataAll.forEach(function (value) {
        value.rowNum = rowNum1
        rowNum1 = rowNum1 + 1
      })
    },
    getDeleteI(data, codeValId) {
      var deleteI = null
      for (var i = 0; i < data.length; i++) {
        if (data[i].codeValId.toLowerCase() === codeValId.toLowerCase()) {
          deleteI = i
          break
        }
      }
      return deleteI
    },
    handleDeleteRow(row) {
      this.$confirm('是否要删除选择的代码集基本信息？', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.deleteRow(row)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },

    handleSizeChange() {},
    handleCurrentChange() {},
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.dialogTitle == '编辑代码值') {
            let codeValIdModalBack = this.dialogForm.codeValId
            console.log(codeValIdModalBack)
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
          this.dialogVisible = false
          this.$refs.dialogForm.resetFields()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeDialogVisible() {
      this.dialogForm = {
        codeValId: '',
        valText: '',
        valValue: '',
        sortIndex: null,
        valTextTitle: '',
        memo: '',
      }
      this.$refs.dialogForm.resetFields()
      this.dialogVisible = false
    },

    // 新增/编辑
    addOrUpdateOneOriginalDictionary() {
      if (!this.elementCodeForm.codeId && this.disabledAdd) {
        return
      }
      if (this.elementCodeForm.codeId && this.disabledEdit) {
        return
      }
      let flag = true
      this.$refs.dictionaryForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return
      let elementCodeForm = {}
      elementCodeForm.codeId = this.elementCodeForm.codeId
      elementCodeForm.codeName = this.elementCodeForm.codeName
      elementCodeForm.codeText = this.elementCodeForm.codeText
      elementCodeForm.parcodeId = this.elementCodeForm.parcodeId || ''
      elementCodeForm.brotherCodeId = this.elementCodeForm.brotherCodeId || ''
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
            this.getTreeData()
            this.loading = false
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    //导出模板文件
    downTemplateFile() {
      window.location.href = BaseUrl.downElementCodeTemplateFileUrl
    },
    // 导出
    downloadStandardDictionaryFieldExcel() {
      let params = {
        id: this.elementCodeForm.codeId,
        standardDictionaryFieldPojoList: this.multipleSelection,
      }
      return new Promise((resolve, reject) => {
        downloadStandardDictionaryFieldExcel(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '标准字典管理信息.xlsx'
            const elink = document.createElement('a')
            elink.download = fileName
            elink.style.display = 'none'
            elink.href = URL.createObjectURL(blob)
            document.body.appendChild(elink)
            elink.click()
            URL.revokeObjectURL(elink.href)
            document.body.removeChild(elink)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 导入
    httpUpload(file) {
      this.file = file
      let formData = new FormData()
      formData.append('codeValXlsFile', this.file.file)
      uploadCodeValXlsFile(formData).then((response) => {
        this.$message.success('文件上传成功')
        this.fileName = file.file.name
        this.fileList = [...response.data]
      })
    },
    // 导入确定
    uploadFile() {
      if (this.fileList.length == 0 || this.fileName == '') {
        this.$message.success('请选择要上传的文件', 'warning')
        return
      }
      let _this = this
      let codeValIdList = []
      _this.elementConfigData.forEach(function (value) {
        codeValIdList.push(value.codeValId)
      })
      if (this.fileList != null && this.fileList.length >= 1) {
        this.fileList.forEach(function (value) {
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
      this.cancelImportDialog()
    },
    // 取消
    cancelImportDialog() {
      this.importDialogVisible = false
      this.fileName = ''
      this.fileList = []
    },

    // 取消（关闭此tab页）
    closeTab() {
      this.$confirm('取消会放弃已编辑内容, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          setTimeout(() => {
            this.$bus.emit('closeSelectedTag', this.$route)
          }, 100)
        })
        .catch(() => {})
    },

    /**
     *  获取用户登录名称
     * @returns {string}
     */
    getUserName() {
      var userName
      try {
        userName = sessionStorage.getItem('userName')
      } catch (e) {
        userName = ''
      }
      return userName
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 290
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
}
</script>

<style lang="scss" scoped>
.original-dictionary {
  width: 100%;
  height: 100%;
  display: flex;

  .disabled-cursor {
    cursor: not-allowed !important;
  }

  .tree-bar {
    width: 230px;
    height: 100%;
    flex-shrink: 0;
    padding-top: 26px;
    background-color: #fafafa;
    font-size: 14px;
    .top-search {
      margin: 0 10px 10px 10px;
      i {
        font-size: 16px;
        margin-left: 10px;
        cursor: pointer;
      }
    }
    .custom-tree {
      height: calc(100% - 42px);
    }
  }
  .dictionary-content {
    width: calc(100% - 230px);
    height: 100%;
    padding: 12px 15px 20px;
    background-color: #ebeef7;
    .dictionary-main {
      position: relative;
      height: 100%;
      padding: 15px;
      overflow: scroll;
      background-color: #ffffff;
      border-radius: 4px;
      .header-btn {
        position: absolute;
        right: 10px;
      }
    }
    .btn-line {
      display: flex;
      justify-content: space-between;
      margin: 5px 0 10px;
    }
  }
}
</style>
