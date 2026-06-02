<template>
  <div class="original-dictionary">
    <div class="tree-bar">
      <div class="top-search">
        <el-input
          placeholder="请输入关键字"
          size="small"
          clearable
          v-model.trim="searchInput"
          @keyup.enter.native="searchTree"
          :prefix-icon="ElIconSearch"
          style="width: 180px"
        ></el-input>
        <i
          title="新增字典"
          :class="[
            'el-icon-plus',
            { 'cursor-not-allow': disabledAdd, 'cursor-point': !disabledAdd },
          ]"
          @click="addDictionary"
        ></i>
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
        :filter-node-method="filterNode"
      >
        <div slot-scope="{ node }" :title="node.label" class="tree-content">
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
      </el-tree>
    </div>
    <div class="dictionary-content" v-loading="loading" v-if="showContent">
      <div class="dictionary-main">
        <div class="header-btn">
          <el-button
            plain
            size="small"
            @click="deleteDictionary"
            :disabled="disabledDel"
            >删 除</el-button
          >
          <el-button plain size="small" @click="closeTab">取 消</el-button>
          <el-button
            type="primary"
            size="small"
            @click="addOrUpdateOneOriginalDictionary"
            :disabled="formData.id ? disabledEdit : disabledAdd"
            >保 存</el-button
          >
        </div>
        <div class="header-title mb-m">基本信息</div>
        <el-form
          ref="dictionaryForm"
          :model="formData"
          size="small"
          label-width="140px"
        >
          <el-row>
            <el-col :span="10">
              <el-form-item
                label="所属厂商："
                prop="facturer"
                :rules="[
                  { required: true, message: '请选择', trigger: 'input' },
                ]"
              >
                <el-input
                  v-model="formData.facturer"
                  size="small"
                  placeholder=""
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item
                label="字典名称："
                prop="dictionaryName"
                :rules="[
                  { required: true, message: '请输入', trigger: 'change' },
                ]"
              >
                <el-input
                  v-model="formData.dictionaryName"
                  placeholder=""
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="创建时间：">
                <el-date-picker
                  v-model="formData.createTime"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  type="date"
                  placeholder="选择日期"
                  style="width: 100%"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="创建人：">
                <el-input v-model="formData.creator" placeholder=""></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="20">
              <el-form-item label="备注说明：">
                <el-input
                  type="textarea"
                  v-model="formData.memo"
                  placeholder=""
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class="header-title">对标字典信息</div>
        <el-form :model="formData" size="small" label-width="140px">
          <el-row>
            <el-col :span="10">
              <el-form-item label="对应标准字典：" prop="standardDictionaryId">
                <el-select
                  v-model="formData.standardDictionaryId"
                  @change="dictionaryChange"
                  ref="dictionarySelect"
                  filterable
                  size="small"
                  placeholder=""
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in dictionaryList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  >
                    <div @click.stop="beforeDictionaryChange(item)">
                      {{ item.name }}
                    </div>
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="标准字典编码：">
                <el-input
                  v-model="formData.standardDictionaryId"
                  placeholder=""
                  disabled
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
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
              @click="downloadDictionaryFieldExcel"
              :disabled="disabledQuery"
              >导出</el-button
            >
          </div>
        </div>
        <el-table
          class="my-table"
          ref="multipleTable"
          border
          :data="dictionaryTableData"
          tooltip-effect="light"
          @selection-change="handleSelectionChange"
          height="calc(100% - 400px)"
          style="width: 100%"
        >
          <el-table-column type="selection" width="40"></el-table-column>
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="codeValText"
            minWidth="120"
            align="left"
            show-overflow-tooltip
            label="代码名称"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="codeValValue"
            minWidth="120"
            align="left"
            show-overflow-tooltip
            label="代码编码"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="standardCodeValText"
            minWidth="155"
            align="left"
            show-overflow-tooltip
            label="对应标准代码名称"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="standardCodeValValue"
            minWidth="155"
            align="left"
            show-overflow-tooltip
            label="对应标准代码编码"
            min-width="120px"
          ></el-table-column>
          <el-table-column label="操作" width="100" align="center">
            <template slot-scope="scope">
              <i
                :class="[
                  'el-icon-edit-outline',
                  {
                    'my-icon': !disabledEdit,
                    'cursor-not-allow': disabledEdit,
                  },
                ]"
                title="编辑"
                :disabled="disabledEdit"
                @click="handleEdit(scope.row)"
              />
              <i
                :class="[
                  'el-icon-delete',
                  { 'my-icon': !disabledDel, 'cursor-not-allow': disabledDel },
                ]"
                :disabled="disabledDel"
                title="删除"
                @click="handleDeleteRow(scope.row)"
              />
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          style="text-align: right; margin-top: 10px"
          :current-page="page.currentpage"
          :page-size="page.pagesize"
          :page-sizes="page.sizes"
          :total="page.total"
          layout="total, sizes, prev, pager, next, jumper"
        >
        </el-pagination>
      </div>
    </div>
    <div class="dictionary-content" v-if="!showContent">
      <el-empty
        :image-size="500"
        :image="require(`@/assets/image/nocard.png`)"
      ></el-empty>
    </div>

    <!-- 新增/编辑字典代码 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      :close-on-click-modal="false"
      @close="closeDialogVisible"
      width="500px"
    >
      <el-form
        :model="dialogForm"
        ref="dialogForm"
        size="small"
        label-width="130px"
      >
        <el-form-item
          label="代码名称:"
          prop="codeValText"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-input
            v-model="dialogForm.codeValText"
            style="width: 260px"
          ></el-input>
        </el-form-item>
        <el-form-item
          label="代码编码:"
          prop="codeValValue"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-input
            v-model="dialogForm.codeValValue"
            style="width: 260px"
          ></el-input>
        </el-form-item>

        <el-form-item
          label="对应代码名称:"
          prop="standardCodeValValue"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-select
            v-model="dialogForm.standardCodeValText"
            @focus="searchDictionaryValueListByCodeId"
            @change="standardCodeValValueChange"
            :loading="loadingSelect"
            filterable
            allow-create
            default-first-option
            size="small"
            placeholder=""
            style="width: 260px"
          >
            <el-option
              v-for="(item, index) in dictionaryListByCodeId"
              :key="index"
              :label="item.label"
              :value="item.label"
            >
              <div
                style="max-width: 1000px"
                @click="dialogForm.standardCodeValText = item.label"
              >
                {{ item.label }}
              </div>
            </el-option>
          </el-select>
        </el-form-item>

        <el-form-item
          label="对应代码编码:"
          prop="standardCodeValValue"
          :rules="[{ required: true, message: '请输入', trigger: 'change' }]"
        >
          <el-input
            v-model="dialogForm.standardCodeValValue"
            style="width: 260px"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="closeDialogVisible">取 消</el-button>
        <el-button type="primary" @click="submitForm('dialogForm')"
          >保 存</el-button
        >
      </span>
    </el-dialog>

    <!-- 导入 -->
    <el-dialog
      title="导入设置"
      :visible.sync="importDialogVisible"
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
          @click="downloadDictionaryFieldExcelTemplate"
          >模板下载</el-button
        >
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button class="footer-btn" @click="cancelImportDialog"
          >取 消</el-button
        >
        <el-button class="footer-btn-submit" type="primary" @click="uploadFile"
          >确 定</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  originalDictionaryTree,
  searchValtextInfo,
  searchDictionaryListInfo,
  searchDictionaryByIdAndName,
  addOrUpdateOneOriginalDictionary,
  deleteOneOriginalDictionary,
  searchDictionaryValueListByCodeId,
  downloadDictionaryFieldExcel,
  importDictionaryFieldExcel,
  downloadDictionaryExcelTemplate,
} from '@/api/dataStandardManager/elementCodeSetManage'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import { formatDate } from '@/utils/index'
import uuidv1 from 'uuid/v1'
export default {
  data() {
    return {
      loading: false,
      currentInputVal: '',
      searchInput: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      showContent: false,
      treeName: '',
      formData: {
        id: '',
        facturer: '',
        facturerId: '',
        dictionaryName: '',
        createTime: '',
        creator: '',
        memo: '',
        standardDictionary: '',
        standardDictionaryId: '',
      },
      multipleSelection: [],
      dictionaryFieldList: [],
      dictionaryFieldListFilter: [],
      dictionaryTableData: [],
      facturerOptions: [],
      dictionaryList: [],
      dictionaryListByCodeId: [],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      dialogTitle: '添加字典代码',
      dialogVisible: false,
      dialogForm: {
        uuid: '',
        codeValText: '',
        codeValValue: '',
        standardCodeValText: '',
        standardCodeValValue: '',
      },
      loadingSelect: false,
      importDialogVisible: false,
      fileList: [],
      fileName: '',
      ElIconSearch,
    }
  },
  name: 'originalDictionary',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getTreeData()
    this.searchValtextInfo()
    this.searchDictionaryListInfo()
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据定义'] || []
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
  methods: {
    // 获取左侧树
    getTreeData(id) {
      originalDictionaryTree().then((response) => {
        this.treeData = response.data
        if (!!id) {
          this.$nextTick(() => {
            this.$refs.nodeTree.setCurrentKey(id)
          })
        }
      })
    },
    searchTree() {
      this.$refs.nodeTree.filter(this.searchInput)
    },
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    handleNodeClick(data) {
      if (data.level == 1) return
      this.showContent = true
      this.searchDictionaryByIdAndName(data)
    },
    // 获取原始字典详细信息
    searchDictionaryByIdAndName(data) {
      this.loading = true
      let params = {
        id: data.id,
        dictionaryName: data.label,
      }
      searchDictionaryByIdAndName(params)
        .then((response) => {
          let {
            id,
            facturer,
            facturerId,
            dictionaryName,
            creator,
            createTime,
            memo,
            standardDictionary,
            standardDictionaryId,
          } = response.data || {}
          this.formData = {
            id,
            facturer,
            facturerId,
            dictionaryName,
            creator,
            createTime,
            memo,
            standardDictionary,
            standardDictionaryId,
          }
          this.treeName = dictionaryName
          // 字典代码管理
          let arr = response.data.originalDictionaryFieldList || []
          arr.forEach((item) => {
            item.uuid = uuidv1()
          })
          this.dictionaryFieldList = arr
          this.dictionaryFieldListFilter = this.dictionaryFieldList
          this.dictionaryTableData = this.dictionaryFieldListFilter.slice(
            (this.page.currentpage - 1) * this.page.pagesize,
            this.page.currentpage * this.page.pagesize
          )
          this.page.total = this.dictionaryFieldListFilter.length

          this.loading = false
        })
        .catch(() => {
          this.loading = false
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
      Object.assign(this.formData, {
        id: '',
        facturer: '',
        facturerId: '',
        dictionaryName: '',

        createTime: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        creator: this.getUserName(),
        memo: '',
        standardDictionary: '',
        standardDictionaryId: '',
      })
      this.dictionaryFieldList = []
      this.dictionaryFieldListFilter = this.dictionaryFieldList
      this.dictionaryTableData = this.dictionaryFieldListFilter
    },
    // 删除字典
    deleteDictionary() {
      if (this.formData.id == '') {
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
            this.deleteOneOriginalDictionary()
          })
          .catch(() => {})
      }
    },
    // 厂商change
    facturerChange(val) {
      if (!val) return
      this.formData.facturer = this.facturerOptions.filter(
        (item) => item.value == val
      )[0].label
    },
    // 标准字典change
    dictionaryChange(val) {
      if (!val) return
      this.formData.standardDictionary = this.facturerOptions.filter(
        (item) => item.value == val
      )[0].name
    },
    // 验证列表中是否已配置“对应标准代码名称”和“对标代码编码”
    beforeDictionaryChange(item) {
      let arr = this.dictionaryFieldList.filter(
        (item) => item.standardCodeValValue != ''
      )
      if (arr.length > 0) {
        this.$confirm(
          '切换对标字典后，系统自动清除列表中的“对应标准代码名称”列和“对标代码编码”列内容，确定要切换对标字典吗？?',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          }
        )
          .then(() => {
            this.dictionaryFieldList.forEach((item) => {
              item.standardCodeValValue = ''
              item.standardCodeValText = ''
            })
            this.formData.standardDictionaryId = item.value
            this.formData.standardDictionary = item.name
            this.$refs.dictionarySelect.blur()
          })
          .catch(() => {})
      } else {
        this.formData.standardDictionaryId = item.value
        this.formData.standardDictionary = item.name
        this.$refs.dictionarySelect.blur()
      }
    },
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.dictionaryFieldListFilter = this.dictionaryFieldList
        this.resetTable(this.dictionaryFieldListFilter)
      } else {
        this.dictionaryFieldListFilter = this.dictionaryFieldListFilter.filter(
          (item) => {
            if (
              (item.codeValTexg && item.codeValTexg.indexOf(val) > -1) ||
              (item.codeValValue && item.codeValValue.indexOf(val) > -1) ||
              (item.standardCodeValText &&
                item.standardCodeValText.indexOf(val) > -1) ||
              (item.standardCodeValValue &&
                item.standardCodeValValue.indexOf(val) > -1)
            ) {
              return item
            }
          }
        )
        this.resetTable(this.dictionaryFieldListFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.page.total = array.length
      this.dictionaryTableData = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    // 添加
    handleAdd() {
      this.dialogTitle = '添加字典代码'
      this.dialogVisible = true
    },
    handleEdit(row) {
      if (this.disabledEdit) {
        return
      }
      Object.assign(this.dialogForm, row)
      this.dialogTitle = '编辑字典代码'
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
      this.dictionaryFieldList = this.dictionaryFieldList.filter((item) => {
        return this.multipleSelection.every((n) => {
          return n.uuid != item.uuid
        })
      })
      this.searchHandle(this.currentInputVal)
    },
    handleDeleteRow(row) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.dictionaryFieldList = this.dictionaryFieldList.filter(
            (item) => item.uuid != row.uuid
          )
          this.searchHandle(this.currentInputVal)
        })
        .catch(() => {})
    },

    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.dictionaryTableData = this.dictionaryFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.dictionaryTableData = this.dictionaryFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },

    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 新增
          if (this.dialogForm.uuid == '') {
            let obj = {
              uuid: uuidv1(),
              codeValText: this.dialogForm.codeValText,
              codeValValue: this.dialogForm.codeValValue,
              standardCodeValText: this.dialogForm.standardCodeValText,
              standardCodeValValue: this.dialogForm.standardCodeValValue,
            }
            this.dictionaryFieldListFilter.push(obj)
          }
          // 编辑
          else {
            this.dictionaryFieldListFilter.forEach((item) => {
              if (item.uuid == this.dialogForm.uuid) {
                item.codeValText = this.dialogForm.codeValText
                item.codeValValue = this.dialogForm.codeValValue
                item.standardCodeValText = this.dialogForm.standardCodeValText
                item.standardCodeValValue = this.dialogForm.standardCodeValValue
              }
            })
          }
          this.dictionaryTableData = this.dictionaryFieldListFilter.slice(
            (this.page.currentpage - 1) * this.page.pagesize,
            this.page.currentpage * this.page.pagesize
          )
          this.page.total = this.dictionaryFieldListFilter.length
          this.closeDialogVisible()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeDialogVisible() {
      this.dialogForm = {
        uuid: '',
        codeValText: '',
        codeValValue: '',
        standardCodeValText: '',
        standardCodeValValue: '',
      }
      this.$refs.dialogForm.resetFields()
      this.dialogVisible = false
    },

    // 新增/编辑
    addOrUpdateOneOriginalDictionary() {
      if (this.formData.id && this.disabledEdit) {
        return
      }
      if (!this.formData.id && this.disabledAdd) {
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
      if (this.dictionaryFieldList.length == 0) {
        this.$message.warning('请最少添加一行字典代码信息!')
        return
      }
      let arr = this.dictionaryFieldList.filter(
        (item) =>
          item.standardCodeValText == '' || item.standardCodeValValue == ''
      )
      if (arr.length > 0) {
        this.$message.warning('请完成字典代码的配置!')
        return
      }

      let originalDictionaryFieldList = this.$deepcopy(this.dictionaryFieldList)
      originalDictionaryFieldList.forEach((item, index) => {
        item.recno = index
        delete item.uuid
      })
      let params = Object.assign({}, this.formData, {
        originalDictionaryFieldList: originalDictionaryFieldList,
      })
      addOrUpdateOneOriginalDictionary(params)
        .then((response) => {
          this.$message.success('保存成功')
          this.getTreeData(this.formData.id)
          if (this.formData.id == '') {
            this.clearConfig()
          }
        })
        .catch((error) => {})
    },
    // 删除
    deleteOneOriginalDictionary() {
      let params = {
        id: this.formData.id,
        dictionaryName: this.treeName,
      }
      deleteOneOriginalDictionary(params)
        .then(() => {
          this.$message.success('删除成功')
          this.getTreeData()
          this.clearConfig()
          this.showContent = false
        })
        .catch(() => {})
    },
    //导出模板文件
    downloadDictionaryFieldExcelTemplate() {
      return new Promise((resolve, reject) => {
        downloadDictionaryExcelTemplate()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '原始字典模板说明.xls'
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
    // 导出
    downloadDictionaryFieldExcel() {
      let params = {
        id: this.formData.id,
        originalDictionaryFieldPojoList: this.multipleSelection,
      }
      return new Promise((resolve, reject) => {
        downloadDictionaryFieldExcel(params)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '原始字典管理信息.xlsx'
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
      let formData = new FormData()
      formData.append('file', file.file)
      formData.append('id', this.formData.id)
      importDictionaryFieldExcel(formData).then((response) => {
        this.$message.success('文件上传成功!')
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
      this.dictionaryFieldList = this.dictionaryFieldList.concat(this.fileList)
      this.page.currentpage = 1
      this.dictionaryFieldListFilter = this.dictionaryFieldList
      this.dictionaryTableData = this.dictionaryFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = this.dictionaryFieldListFilter.length
      this.cancelImportDialog()
    },
    // 取消
    cancelImportDialog() {
      this.importDialogVisible = false
      this.fileName = ''
      this.fileList = []
    },

    // 厂商下拉框
    searchValtextInfo() {
      searchValtextInfo()
        .then((response) => {
          this.facturerOptions = response.data
        })
        .catch(() => {})
    },
    // 对应标准字典：
    searchDictionaryListInfo() {
      let params = {
        searchText: '',
      }
      searchDictionaryListInfo(params)
        .then((response) => {
          this.dictionaryList = response.data
        })
        .catch(() => {})
    },
    standardCodeValValueChange(value) {
      if (!value) {
        this.dialogForm.standardCodeValValue = ''
      }

      const item = this.dictionaryListByCodeId.find(
        (item) => item.label === value
      )

      this.dialogForm.standardCodeValValue = item.value
    },
    searchDictionaryValueListByCodeId() {
      this.loadingSelect = true
      let params = {
        codeId: this.formData.standardDictionaryId,
      }
      searchDictionaryValueListByCodeId(params)
        .then((response) => {
          this.dictionaryListByCodeId = response.data

          this.loadingSelect = false
        })
        .catch((error) => {
          this.loadingSelect = false
          reject(error)
        })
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
            this.$bus.$emit('closeSelectedTag', this.$route)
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
}
</script>

<style lang="scss" scoped>
.original-dictionary {
  width: 100%;
  height: 100%;
  display: flex;

  .disabled-icon {
    cursor: default !important;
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
    padding: 12px 20px 15px;
    background-color: #ebeef7;
    .dictionary-main {
      position: relative;
      height: 100%;
      padding: 15px 15px 10px;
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
