<template>
  <div class="synlte-element-manage">
    <div class="tree-bar">
      <div class="top-search">
        <el-input
          placeholder="请输入关键字搜索"
          size="small"
          clearable
          v-model.trim="filterText"
          @keyup.enter.native="searchVal"
          :prefix-icon="ElIconSearch"
          style="width: 210px"
        ></el-input>
      </div>
      <el-tree
        v-if="treeData.length > 0"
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
        <template #default="{ node }">
          <div class="tree-content">
          <img
            v-if="node.level == 1"
            src="@/assets/image/icon-datacenter.png"
            alt
            class="img-icon"
          />
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
      <div v-else class="no-tree">
        <el-empty
          :image-size="200"
          :image="getImageUrl('@/assets/image/notree.png')"
        ></el-empty>
      </div>
    </div>
    <div class="content-right">
      <div class="handle-area mb-m">
        <simple-search
          ref="simpleSearch"
          class="handle-area-item"
          @suggestions="resourceNameSuggestions"
          placehodlerContent="请输入关键字"
          @search="search"
          @handleEnterKey="search"
          :disabled="disabledQuery"
        ></simple-search>
        <div class="handle-area-item">
          <el-button
            plain
            size="small"
            @click="addSynlteElement"
            :disabled="disabledAdd"
            >新增</el-button
          >
          <simple-button
            style="margin: 0 10px"
            buttonValue="导入"
            buttonType="importBut"
            :uploadUrl="uploadAction"
            @fileUploadSuccess="fileUploadSuccess"
            :disabled="disabledAdd"
          ></simple-button>
          <el-button
            plain
            size="small"
            @click="openExport"
            :disabled="disabledQuery"
            >导出</el-button
          >
          <el-button plain size="small" @click="templateDownload"
            >模板下载</el-button
          >
        </div>
      </div>
      <div class="table-list">
        <baseTable
          ref="myTable"
          :rowEditable="true"
          :rowDeletable="true"
          :frontPagination="true"
          :columns="columns"
          :data="elementTableList"
          :pager="pager"
          :loading="loading"
          :height="tableHeight"
          @handleOneRowEdit="handleOneRowEdit"
          @handleOneRowDelete="handleOneRowDelete"
          @sortChangeTable="sortChangeTable"
          @filterChange="filterChange"
          :disabled-edit="disabledEdit"
          :disabled-del="disabledDel"
          :disabled-query="disabledQuery"
        ></baseTable>
      </div>
    </div>
    <el-dialog
      :title="dialogTitle"
      v-model="dialogVisible"
      :close-on-click-modal="false"
      @close="closeDialogVisible"
      width="500px"
    >
      <el-form
        :model="dialogForm"
        :rules="dialogRules"
        ref="dialogForm"
        size="small"
        label-width="120px"
        class="dialog-form"
      >
        <el-form-item label="关联主体：" prop="elementObject">
          <el-select
            v-model="dialogForm.elementObject"
            placeholder="请选择关联主体"
            style="width: 220px"
          >
            <el-option
              v-for="(item, index) in elementObjectList"
              :key="index"
              :label="item.value"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="要素名称：" prop="elementChname">
          <el-input
            v-model="dialogForm.elementChname"
            style="width: 220px"
          ></el-input>
        </el-form-item>
        <el-form-item label="要素标识：" prop="elementCode">
          <el-input
            v-model="dialogForm.elementCode"
            placeholder="选择数据元后会回填"
            style="width: 220px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="语义类型：" prop="sameId">
          <el-input
            v-model="dialogForm.sameId"
            style="width: 220px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="修订时间：" prop="modDate">
          <el-input
            v-model="dialogForm.modDate"
            style="width: 220px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="修订人：" prop="author">
          <el-input
            v-model="dialogForm.author"
            style="width: 220px"
            disabled
          ></el-input>
        </el-form-item>
        <el-form-item label="要素来源：" prop="isElement">
          <el-radio-group v-model="dialogForm.isElement">
            <el-radio label="1">标准</el-radio>
            <el-radio label="2">私有</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="要素描述：" prop="elementRule">
          <el-input
            type="textarea"
            v-model="dialogForm.elementRule"
            style="width: 220px"
          ></el-input>
        </el-form-item>
        <el-form-item label="生成方式：" prop="createMode">
          <el-radio-group
            v-model="dialogForm.createMode"
            @change="createModeChange()"
            :disabled="editNodeDisabled"
          >
            <el-radio :label="1">数据元</el-radio>
            <el-radio :label="2">数据元+数字字典</el-radio>
          </el-radio-group>
        </el-form-item>
        <!--            这是一个搜索提示框 用于选中之后回填 要素标识-->
        <el-form-item label="数据元：" prop="dataElementId">
          <el-select
            style="width: 220px"
            v-model="dialogForm.dataElementId"
            filterable
            clearable
            remote
            value-key="dataElementId"
            placeholder="请选择数据元信息"
            :remote-method="
              (query) => {
                remoteMethods(query)
              }
            "
            @focus.stop="remoteMethods(dialogForm.dataElementId)"
            :loading="dataElementIdLoading"
            :disabled="editNodeDisabled"
            @change="getElementCodeChanged($event, 'dataElementId')"
          >
            <el-option
              v-for="(item, index) in dataElementIdOptions"
              :key="index"
              :label="item.value"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <!--             这是一个多选框 选择之后回填要素标识-->
        <el-form-item
          label="数据字典:"
          v-show="showDictionaryTable"
          prop="dataDictionary"
        >
          <el-row>
            <el-col :span="8" prop="firstDictionary">
              <el-select
                v-model="dialogForm.firstDictionary"
                filterable
                clearable
                remote
                value-key="firstDictionary"
                placeholder="请选择元素代码集信息"
                :remote-method="
                  (query) => {
                    remoteFirstDictionaryMethods(query)
                  }
                "
                @focus.stop="
                  remoteFirstDictionaryMethods(dialogForm.firstDictionary)
                "
                :loading="firstDictionaryLoading"
              >
                <el-option
                  v-for="(item, index) in firstDictionaryList"
                  :key="index"
                  :label="item.value"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-col>
            <el-col
              :span="8"
              style="margin-left: 5px"
              prop="secondaryDictionary"
            >
              <el-select
                v-model="dialogForm.secondaryDictionary"
                filterable
                clearable
                remote
                value-key="secondaryDictionary"
                placeholder="请选择元素代码值名称"
                :remote-method="
                  (query) => {
                    remoteSecondaryDictionaryMethods(query)
                  }
                "
                @focus.stop="
                  remoteSecondaryDictionaryMethods(
                    dialogForm.secondaryDictionary
                  )
                "
                :loading="secondaryDictionaryLoading"
                @change="getElementCodeChanged($event, 'secondaryDictionary')"
              >
                <el-option
                  v-for="(item, index) in secondaryDictionaryList"
                  :key="index"
                  :label="item.value"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-col>
          </el-row>
        </el-form-item>
      </el-form>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialogVisible">取 消</el-button>
        <el-button type="primary" @click="submitForm('dialogForm')"
          >保 存</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import {
  getElementTreeData,
  getElementManageData,
  searchAllElementObjectInfo,
  getDataElementList,
  getFirstDictionaryMethods,
  getSecondaryDictionaryMethods,
  deleteElementByCode,
  addElementManageData,
  updateElementManageData,
  exportElementErrorMessage,
  downloadElementTableExcel,
  downloadTemplateExcel,
  getTableFilterList,
  searchSameWord,
} from '@/api/elementManage'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import SimpleSearch from '@/components/commons/simplesearch'
import { parseTime } from '@/utils/index'
import BaseUrl from '@/utils/baseUrl'
export default {
  data() {
    // 检查要素标识 它有2个规则 如果生成方式选择的是数据元 则
    var checkElementCode = (rule, value, callback) => {
      if (!value) {
        callback(new Error('要素标识不能为空'))
      } else if (this.dialogForm.createMode === 1) {
        let pattern = /[\u4e00-\u9fa5]/
        if (pattern.test(value)) {
          callback(new Error('要素标识符不能存在中文'))
        } else {
          callback()
        }
      } else if (this.dialogForm.createMode === 2) {
        let pattern = /[\u4e00-\u9fa5]/
        if (pattern.test(value)) {
          callback(new Error('要素标识符不能存在中文'))
        } else if (value.indexOf('_') === -1 || !value.split('_')[1].trim()) {
          callback(new Error('请选择具体的数据字典信息'))
        } else if (value.indexOf('_') === -1 || !value.split('_')[0].trim()) {
          callback(new Error('请选择具体的数据元信息'))
        } else {
          callback()
        }
      } else {
        callback(new Error('生成方式存在非法值' + this.dialogForm.createMode))
      }
    }
    var checkLabelName = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入要素名称'))
      } else {
        let patrn = /[`~!@#$%^&*()_+<>?:"{}|,.\\\-\=\/;'[\]]/im
        if (patrn.test(value)) {
          if (value.indexOf('+') !== -1) {
            callback()
          } else {
            callback(new Error('您输入的要素名称含有非法字符'))
          }
        } else {
          callback()
        }
      }
    }
    return {
      uploadAction: BaseUrl.importElementTableExcelUrl,
      filterText: '',
      treeData: [],
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      elementTableList: [],
      columns: [
        {
          show: true,
          prop: 'elementObjectType',
          label: '主体类型',
          sortable: 'custom',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'elementChname',
          label: '中文名称',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'elementCode',
          label: '要素标识符',
          minWidth: '140',
          align: 'left',
        },
        {
          show: false,
          prop: 'isElementType',
          label: '要素来源',
          sortable: 'custom',
          filters: [],
          columnKey: 'isElementType',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'elementRule',
          label: '要素描述',
          minWidth: '200',
          align: 'left',
        },
        // {
        //  show: true,
        //  prop: "relatedTablesCount",
        //  label: "关联数据集",
        //  sortable: "custom",
        // }
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      dialogTitle: '新增要素',
      dialogVisible: false,
      dialogForm: {
        elementObject: '', //关联主体
        elementChname: '', // 要素名称
        elementCode: '', // 要素标识
        sameId: '', //语义,
        sameIdVal: '',
        modDate: '', // 修订时间
        author: '', //修订人
        elementRule: '', // 规则描述
        createMode: 1, //生成方式
        firstDictionary: '', // 一级字典表的相关数据
        secondaryDictionary: '', //二级字典表的相关数据
        dataElementId: '',
        isElement: '2',
      },
      dialogRules: {
        elementObject: [
          { required: true, message: '请选择关联主体', trigger: 'change' },
        ],
        elementChname: [
          { required: true, validator: checkLabelName, trigger: 'blur' },
        ],
        createMode: [
          { required: true, validator: checkLabelName, trigger: 'change' },
        ],
        author: [{ required: true, message: '请输入修订人', trigger: 'blur' }],
        elementCode: [
          { required: true, validator: checkElementCode, trigger: 'blur' },
        ],
        dataElementId: [
          { required: true, message: '请选择数据元信息', trigger: 'change' },
        ],
        // secondaryDictionary:[
        //     { required: true, message: '请选择数据字典', trigger: 'change'}
        // ]
      },
      treeId: '',
      searchName: '',
      sortOrder: 'desc',
      sort: '',
      elementObjectList: [],
      dataDictionaryDisabled: false,
      handleType: 'add',
      dataElementIdLoading: false,
      dataElementIdOptions: [],
      showDictionaryTable: false,
      firstDictionaryList: [],
      secondaryDictionaryList: [],
      firstDictionaryLoading: false,
      secondaryDictionaryLoading: false,
      editNodeDisabled: false,
      elementTypeFilter: [],
      ElIconSearch,
    }
  },
  name: 'resourceTagManage',
  components: {
    SimpleButton,
    baseTable,
    SimpleSearch,
  },
  mounted() {
    this.remoteMethods('')
    this.getElementTreeData()
    this.getElementManageData()
    this.getElementObjectSelectList()
    this.getTableFilterList()
  },
  methods: {
    getImageUrl,
    //判断是否为空
    checkIsNull(value) {
      if (
        value == 'undefine' ||
        value == null ||
        value == 'NaN' ||
        value == ''
      ) {
        return true
      }
      return false
    },
    getElementCodeChanged(val, type) {
      if (val) {
        let fieldObj = this.dataElementIdOptions.find((item) => item.id === val)
        if (!this.checkIsNull(fieldObj)) {
          if (!fieldObj.sameId) {
            this.dialogForm.sameIdVal = ''
          } else {
            this.dialogForm.sameIdVal = fieldObj.sameId
          }

          this.searchSameWord(this.dialogForm.sameIdVal)
        }

        if (type === 'dataElementId') {
          if (!val) {
            this.dialogForm.dataElementId = ''
          } else {
            this.dialogForm.dataElementId = val
          }
        } else if (type === 'secondaryDictionary') {
          if (!val) {
            this.dialogForm.secondaryDictionary = ''
          } else {
            this.dialogForm.secondaryDictionary = val
          }
        }
        if (this.dialogForm.createMode === 1) {
          this.dialogForm.elementCode = this.dialogForm.dataElementId
        } else if (this.dialogForm.createMode === 2) {
          if (!this.checkIsNull(this.dialogForm.dataElementId)) {
            this.dialogForm.elementCode =
              this.dialogForm.dataElementId +
              '_' +
              this.dialogForm.secondaryDictionary
          }
        } else {
          this.$message.error(
            '生成方式为[' + this.dialogForm.elementCode + ']配置相关方法'
          )
        }
      }
    },
    //语义类型回填
    searchSameWord(query) {
      query = { sameId: this.dialogForm.sameIdVal }
      searchSameWord(query).then((response) => {
        this.dialogForm.sameId = response.data
      })
    },
    remoteFirstDictionaryMethods(query) {
      let params = {
        searchName: query,
      }
      this.firstDictionaryLoading = true
      return new Promise((resolve, reject) => {
        getFirstDictionaryMethods(params)
          .then((response) => {
            this.firstDictionaryLoading = false
            this.firstDictionaryList = response.data
            resolve(response)
          })
          .catch((error) => {
            this.firstDictionaryList = []
            this.firstDictionaryLoading = false
            reject(error)
          })
      })
    },
    /**
     *  获取数据字典第二个下拉框的列表
     */
    remoteSecondaryDictionaryMethods(query) {
      if (this.checkIsNull(this.dialogForm.firstDictionary)) {
        return
      }
      let params = {
        searchName: query,
        codeId: this.dialogForm.firstDictionary,
      }
      this.secondaryDictionaryLoading = true
      return new Promise((resolve, reject) => {
        getSecondaryDictionaryMethods(params)
          .then((response) => {
            resolve(response)
            this.secondaryDictionaryLoading = false
            this.secondaryDictionaryList = response.data
          })
          .catch((error) => {
            this.secondaryDictionaryLoading = false
            this.secondaryDictionaryList = []
            reject(error)
          })
      })
    },
    // 获取筛选的码表信息
    getTableFilterList() {
      return new Promise((resolve, reject) => {
        getTableFilterList()
          .then((response) => {
            resolve(response)
            this.columns.forEach((element) => {
              if (element.columnKey === 'isElementType') {
                element.filters = response.data
              }
            })
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getElementObjectSelectList() {
      return new Promise((resolve, reject) => {
        searchAllElementObjectInfo()
          .then((response) => {
            resolve(response)
            this.elementObjectList = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    //  生成方式发生变化后 页面选择框也发生变化
    createModeChange() {
      switch (this.dialogForm.createMode) {
        case 1:
          this.showDictionaryTable = false
          this.dialogForm.secondaryDictionary = ''
          this.dialogForm.firstDictionary = ''
          this.getElementCodeChanged(
            this.dialogForm.dataElementId,
            'dataElementId'
          )
          break
        case 2:
          this.showDictionaryTable = true
          this.getElementCodeChanged(
            this.dialogForm.secondaryDictionary,
            'secondaryDictionary'
          )
          break
        default:
          this.$message.error(
            '生成方式的值为[' +
              this.dialogForm.createMode +
              ']没有编写对应的方法'
          )
          break
      }
    },
    //  数据元的搜索
    remoteMethods(query) {
      let params = {
        searchName: query,
      }
      this.dataElementIdLoading = true
      return new Promise((resolve, reject) => {
        getDataElementList(params)
          .then((response) => {
            resolve(response)
            this.dataElementIdLoading = false
            this.dataElementIdOptions = response.data
          })
          .catch((error) => {
            this.dataElementIdLoading = false
            reject(error)
          })
      })
    },
    /** 获取列表 */
    getElementManageData() {
      let params = {
        searchText: this.searchName,
        sortOrder: this.sortOrder,
        sort: this.sort,
        elementObject: this.treeId,
        isElementList: this.elementTypeFilter,
      }
      this.loading = true
      // eslint-disable-next-line no-unused-vars
      getElementManageData(params)
        .then((response) => {
          this.loading = false
          this.elementTableList = response.data
          this.pager.total = response.data.length
        })
        .catch(() => {
          this.loading = false
        })
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 标签类型
      if (row != null && row === 'isElementType') {
        this.elementTypeFilter = filters.isElementType
      }
      this.getElementManageData()
    },
    /** 表格排序 */
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.getElementManageData()
    },
    /** 获取左侧树  */
    getElementTreeData() {
      // eslint-disable-next-line no-unused-vars
      getElementTreeData().then((response) => {
        this.treeData = response.data
      })
    },
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    searchVal() {
      if (this.disabledQuery) {
        return
      }
      this.$refs.nodeTree.filter(this.filterText)
    },
    handleNodeClick(data) {
      this.pager.pageNo = 1
      this.treeId = data.id
      this.getElementManageData()
    },
    clearAllFliter() {
      this.searchName = ''
      this.sortOrder = 'desc'
      this.sort = ''
      this.elementObject = ''
      this.$refs.simpleSearch.clearInputVal()
      this.$refs.myTable.clearAllCondition()
    },
    /** 新增 */
    addSynlteElement() {
      this.handleType = 'add'
      this.dialogVisible = true
      this.dialogTitle = '新增要素'
      let timeToday = parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}')
      this.dialogForm.modDate = timeToday
      this.dialogForm.author = sessionStorage.getItem('userName') || ''
      this.dialogForm.createMode = 1
      this.dialogForm.isElement = '2'
      this.editNodeDisabled = false
    },
    /** 导入成功 */
    fileUploadSuccess(respones) {
      this.loading = true
      let status = respones.status
      if (status === 1) {
        let param = respones.data
        this.$message.info('文件导入成功，有' + param.length + '条数据导入失败')
        this.clearAllFliter()
        this.getElementTreeData()
        this.treeId = ''
        this.getElementManageData()
        this.getElementObjectSelectList()
        if (param.length > 0) {
          return new Promise((resolve, reject) => {
            exportElementErrorMessage(param)
              .then((response) => {
                resolve(response)
                const blob = new Blob([response], {
                  type: 'application/binary;charset=utf-8',
                })
                let fileName = '数据要素管理信息错误数据文件.xls'
                const elink = document.createElement('a')
                elink.download = fileName
                elink.style.display = 'none'
                elink.href = URL.createObjectURL(blob)
                document.body.appendChild(elink)
                elink.click()
                URL.revokeObjectURL(elink.href)
                document.body.removeChild(elink)
                this.loading = false
              })
              .catch((error) => {
                reject(error)
                this.loading = false
              })
          })
        } else {
          this.loading = false
        }
      } else {
        this.$message.error(respones.message)
        this.loading = false
      }
    },
    templateDownload() {
      return new Promise((resolve, reject) => {
        downloadTemplateExcel()
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '数据要素管理模板.xls'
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
    /** 导出 */
    downloadElementTableExcel() {
      return new Promise((resolve, reject) => {
        downloadElementTableExcel(this.elementTableList)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName
            fileName = '数据要素管理信息.xls'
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
    openExport() {
      this.$confirm('确定要导出吗？', '提示', {
        confirmButtonText: '导出',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.downloadElementTableExcel()
        })
        .catch((action) => {
          this.$message({
            type: 'info',
            message: '已取消导出',
          })
        })
    },

    /** 搜索输入建议 */
    resourceNameSuggestions(queryString, cb) {
      let resultList = []
      if (queryString === '' || this.elementTableList.length === 0) {
        cb(resultList)
      }
      this.elementTableList.forEach((item, i) => {
        if (item.elementChname.indexOf(queryString) !== -1) {
          var temp = {
            key: item.elementChname,
            value: item.elementChname,
          }
          if (
            resultList.find((value) => value.key === item.elementChname) ===
            undefined
          ) {
            resultList.push(temp)
          }
        }
      })
      cb(resultList)
    },
    /** 搜索 */
    search(val) {
      this.searchName = val
      this.getElementManageData()
    },
    /** 编辑 */
    handleOneRowEdit(row) {
      this.dialogTitle = '编辑要素'
      this.dialogVisible = true
      this.handleType = 'update'
      // 编辑之后 要素标识符和生成方式不可编辑，其余属性值可编辑
      this.editNodeDisabled = true
      this.dialogForm.isElement = row.isElement
      this.$nextTick(() => {
        let dataElementId
        if (!this.checkIsNull(row.elementCode)) {
          dataElementId = row.elementCode.split('_')[0]
        }
        this.dialogForm.dataElementId = dataElementId
        this.dialogForm.elementObject = row.elementObject
        this.dialogForm.elementObjectType = row.elementObjectType
        this.dialogForm.elementChname = row.elementChname
        this.dialogForm.elementCode = row.elementCode
        this.dialogForm.sameIdVal = row.sameId
        this.searchSameWord(row.sameId)
        this.dialogForm.modDate = row.modDate
        this.dialogForm.author = row.author
        this.dialogForm.elementRule = row.elementRule
        this.dialogForm.createMode = row.createMode
        this.dialogForm.firstDictionary = ''
        this.dialogForm.secondaryDictionary = ''
        this.dialogForm.modDate = row.modDate
        this.dialogForm.author = row.author
      })
    },
    deleteElementByCode(elementCode) {
      let params = {
        elementCode: elementCode,
      }
      deleteElementByCode(params).then((response) => {
        this.$message.success(response.data)
        this.getElementManageData()
      })
    },
    /** 删除 */
    handleOneRowDelete(row) {
      this.$confirm('确定要删除此条记录吗？', '删除', {
        confirmButtonText: '确 定',
        cancelButtonText: '取 消',
        type: 'error',
      })
        .then(() => {
          this.deleteElementByCode(row.elementCode)
        })
        .catch((action) => {})
    },
    /** 关闭弹窗 */
    closeDialogVisible() {
      this.dialogVisible = false
      this.showDictionaryTable = false
      this.$refs.dialogForm.resetFields()
      // this.dialogForm.firstDictionary="";
      // this.dialogForm.secondaryDictionary="";
    },
    /** 保存 */
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.addUpdateElementManageData()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    addUpdateElementManageData() {
      // 更新修订时间信息和修订人。
      let timeToday = parseTime(new Date(), '{y}-{m}-{d} {h}:{i}:{s}')
      this.dialogForm.modDate = timeToday
      let userName = sessionStorage.getItem('userName') || ''
      if (!userName === false) {
        this.dialogForm.author = userName
      }

      let params = { ...this.dialogForm }
      if (this.handleType === 'add') {
        addElementManageData(params).then((response) => {
          this.$message.success(response.data)
          this.closeDialogVisible()
          this.getElementTreeData()
          this.getElementManageData()
        })
      } else {
        updateElementManageData(params).then((response) => {
          this.$message.success(response.data)
          this.closeDialogVisible()
          this.getElementManageData()
        })
      }
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 255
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
@import 'src/styles/index.scss';
.synlte-element-manage {
  display: flex;
  flex-direction: row;
  height: 100%;
  .tree-bar {
    width: 230px;
    height: 100%;
    flex-shrink: 0;
    padding-top: 26px;
    background-color: #fafafa;
    font-size: 14px;
    .top-search {
      margin: 0 10px 10px 10px;
    }
    .custom-tree {
      height: calc(100% - 42px);
    }
    .no-tree {
      height: calc(100% - 42px);
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .content-right {
    padding: 15px;
    .handle-area {
      background-color: #fff;
      padding: 0 10px 0px 10px;
      height: 55px;
      width: 100%;
      display: flex;
      justify-content: space-between;
      .btn-group {
        border-radius: 4px 4px 4px 4px;
        border: 1px solid $mainColor;
      }
      .handle-area-item {
        display: flex;
        justify-content: center;
        align-items: center;
      }
    }
    .table-list {
      height: calc(100% - 65px);
      background-color: #fff;
      padding: 15px;
    }
  }
}
</style>

<style lang="scss">
.synlte-element-manage {
  .el-dialog {
    min-width: 500px;
  }
}
</style>
