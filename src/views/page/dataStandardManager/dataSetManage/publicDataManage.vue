<template>
  <div class="public-data-manage">
    <div class="side-bar" v-loading="loadingBar">
      <div class="header-title">分组列表</div>
      <div class="bar-content">
        <el-input
          v-model="searchInput"
          size="small"
          :prefix-icon="ElIconSearch"
          placeholder="请输入关键字"
          @keyup.enter.native="searchGroup"
          style="width: 180px; margin: 10px 0"
        ></el-input>

        <i
          :class="['el-icon-plus', { 'disabled-icon': disabledAdd }]"
          title="新增分组"
          @click="addGroup"
        ></i>

        <div class="bar-list" v-show="searchGroupList.length > 0">
          <div
            v-for="(item, index) in searchGroupList"
            :key="index"
            @click="getPublicData(item)"
            :class="currentGroup == item.value ? 'activeLine' : ''"
          >
            <span :title="item.label">{{ item.label }}</span>
            <i
              :class="['el-icon-delete', { 'disabled-icon': disabledDel }]"
              @click.stop="deleteGroup(item)"
            ></i>
          </div>
        </div>
        <el-empty
          v-show="searchGroupList.length == 0"
          :image-size="200"
          :image="require(`@/assets/image/notree.png`)"
        ></el-empty>
      </div>
    </div>

    <div class="public-content" v-loading="loading">
      <div class="public-main" v-if="currentGroup != ''">
        <div class="header-btn" style>
          <el-button plain size="small" @click="closeTab">取 消</el-button>

          <el-button
            type="primary"
            size="small"
            :disabled="
              loading ||
              (currentGroup == 'add'
                ? disabledAdd
                : currentGroup && currentGroup !== 'add'
                ? disabledEdit
                : false)
            "
            @click="addOrUpdateOnePublicData"
            >保 存</el-button
          >
        </div>
        <div class="header-title">分组信息</div>
        <el-form
          :model="formData"
          ref="groupForm"
          size="small"
          label-width="140px"
        >
          <el-row>
            <el-col :span="10">
              <el-form-item
                label="分组名称："
                prop="groupName"
                :rules="[
                  { required: true, message: '请输入', trigger: 'blur' },
                ]"
              >
                <el-input
                  v-model="formData.groupName"
                  placeholder="请输入"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="创建人：">
                <el-input v-model="formData.creator" placeholder></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item label="创建时间：">
                <el-input v-model="formData.createTime" placeholder></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="20">
              <el-form-item label="分类描述：">
                <el-input
                  type="textarea"
                  v-model="formData.memo"
                  placeholder
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <div class="header-title">包含数据项信息</div>
        <div class="btn-line">
          <simple-search
            ref="simpleSearch"
            placehodlerContent="输入数据项中文名/英文名关键词"
            @search="searchHandle"
            :disabled="disabledQuery"
          ></simple-search>
          <div>
            <el-button
              size="small"
              plain
              :disabled="disabledAdd"
              @click="handleAdd"
              >添加</el-button
            >
            <el-button
              size="small"
              plain
              :disabled="disabledDel"
              @click="beforeDelete"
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
              @click="downloadPublicDataExcel"
              :disabled="disabledQuery"
              >导出</el-button
            >
          </div>
        </div>

        <el-table
          class="my-table"
          ref="multipleTable"
          row-key="id"
          border
          :data="publicTableData"
          tooltip-effect="light"
          @selection-change="handleSelectionChange"
          height="calc(100% - 310px)"
          style="width: 100%"
          :loading="loading"
          @header-dragend="headerDragend"
        >
          <el-table-column fixed type="selection" width="40"></el-table-column>
          <el-table-column
            type="index"
            align="center"
            label="序号"
            width="50"
          ></el-table-column>
          <el-table-column
            prop="fieldChineseName"
            label="数据项中文名"
            min-width="140px"
          >
            <template slot-scope="scope">
              <el-select
                v-if="scope.row.fieldEdit"
                v-model="scope.row.fieldId"
                size="mini"
                clearable
                filterable
                remote
                :remote-method="searchFieldChineseList"
                :loading="loadingSelect"
                @focus.stop="searchFieldChineseList()"
                @change="
                  fieldChineseNameChange($event, scope.row, scope.$index)
                "
                placeholder="请选择"
                :ref="'fieldEdit' + scope.$index"
                @visible-change="
                  (isShow) => visibleChange(scope, 'fieldEdit', isShow)
                "
                @clear="visibleChange(scope, 'fieldEdit', false)"
                :key="'fieldEdit' + scope.$index"
              >
                <el-option
                  v-for="item in chineseList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                  :disabled="disabledChineseName(item)"
                >
                  <span>{{ `${item.label}(${item.value})` }}</span>
                </el-option>
              </el-select>

              <div
                v-else
                style="cursor: pointer"
                @click.stop="spanClick(scope, 'fieldEdit', 'fieldId')"
              >
                {{ scope.row.fieldChineseName || '请选择' }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="fieldId"
            show-overflow-tooltip
            label="数据项唯一编码"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="fieldName"
            show-overflow-tooltip
            label="数据项英文名"
            min-width="120px"
          ></el-table-column>
          <el-table-column
            prop="determinerId"
            show-overflow-tooltip
            label="限定词"
            min-width="120px"
          >
            <template slot-scope="scope">
              <el-select
                v-if="scope.row.determinerEdit"
                v-model="scope.row.determinerId"
                size="mini"
                filterable
                clearable
                @change="determinerIdChange($event, scope.row, scope.$index)"
                placeholder="请选择"
                :ref="'determinerEdit' + scope.$index"
                @visible-change="
                  (isShow) => visibleChange(scope, 'determinerEdit', isShow)
                "
                @clear="visibleChange(scope, 'determinerEdit', false)"
                :key="'determinerEdit' + scope.$index"
              >
                <el-option
                  v-for="item in determineList"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>

              <div
                style="cursor: pointer"
                @click.stop="spanClick(scope, 'determinerEdit', 'determinerId')"
                v-else
              >
                {{ scope.row.determinerName || '请选择' }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="isQuery"
            label="可查询"
            align="center"
            width="70px"
          >
            <template slot-scope="scope">
              <el-checkbox
                v-model="scope.row.isQuery"
                :true-label="1"
                :false-label="0"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            prop="isContorl"
            label="可布控"
            align="center"
            width="70px"
          >
            <template slot-scope="scope">
              <el-checkbox
                v-model="scope.row.isContorl"
                :true-label="1"
                :false-label="0"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            prop="needValue"
            label="必填项"
            align="center"
            width="70px"
          >
            <template slot-scope="scope">
              <el-checkbox
                v-model="scope.row.needValue"
                :true-label="1"
                :false-label="0"
              ></el-checkbox>
            </template>
          </el-table-column>
          <el-table-column
            prop="md5Index"
            label="md5计算列"
            align="center"
            width="100px"
          >
            <template slot-scope="scope">
              <el-checkbox
                v-model="scope.row.md5Index"
                :true-label="1"
                :false-label="0"
              ></el-checkbox>
            </template>
          </el-table-column>

          <el-table-column prop="memo" label="数据项说明" min-width="120px">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.memo"
                clearable
                size="mini"
                placeholder="请输入"
              ></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="headMemo" label="表头说明" min-width="120px">
            <template slot-scope="scope">
              <el-input
                v-model="scope.row.headMemo"
                clearable
                size="mini"
                placeholder="请输入"
              ></el-input>
            </template>
          </el-table-column>
          <template slot="empty">
            <el-empty
              :image-size="300"
              :image="require(`@/assets/image/nodata.png`)"
            ></el-empty>
          </template>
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
        ></el-pagination>
      </div>
      <el-empty
        v-else
        :image-size="500"
        :image="require(`@/assets/image/nocard.png`)"
      ></el-empty>
    </div>

    <el-dialog
      title="公共数据项导入"
      :visible.sync="importDialogVisible"
      :close-on-click-modal="false"
      width="500px"
    >
      <div>
        导入模式：
        <el-radio-group v-model="importRadio">
          <el-radio :label="0">追加导入列表</el-radio>
          <el-radio :label="1">先清空列表，再导入</el-radio>
        </el-radio-group>
      </div>
      <div style="margin-top: 15px">
        文件路径：
        <el-input
          v-model="fileName"
          size="small"
          :readonly="true"
          placeholder="支持固定格式Excel文件导入"
          style="width: 280px; margin-right: 5px"
        ></el-input>
        <simple-button
          buttonValue="浏览"
          buttonType="httpImportBut"
          @httpUpload="httpUpload"
        ></simple-button>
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
import uuidv1 from 'uuid/v1'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import {
  searchGroupName,
  deleteOnePublicDataGroup,
  searchPublicDataByGroupName,
  searchDeterminerNameList,
  searchFieldChineseList,
  addOrUpdateOnePublicData,
  importPublicDataFieldExcel,
  downloadPublicDataExcel,
} from '@/api/dataStandardManager/dataSetManagement'
import { formatDate } from '@/utils/index'
import { debounce } from 'throttle-debounce'

export default {
  data() {
    return {
      loadingBar: false,
      loading: false,
      loadingSelect: false,
      searchInput: '',
      groupList: [],
      searchGroupList: [],
      searchGroupTemp: null,
      currentGroup: '',
      formData: {
        groupName: '',
        creator: '',
        createTime: '',
        memo: '',
      },
      currentInputVal: '',
      multipleSelection: [],
      publicDataFieldList: [],
      publicDataFieldListFilter: [],
      publicTableData: [],
      chineseList: [],
      determineList: [],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      importDialogVisible: false,
      importRadio: 0,
      fileName: '',
      fileList: [],
      formDataValue: null,
      ElIconSearch,
    }
  },
  name: 'publicDataManage',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.searchDeterminerNameList()
    this.getGroupList()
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
    headerDragend() {
      if (this.$refs.multipleTable && this.$refs.multipleTable.doLayout) {
        this.$nextTick(() => {
          this.$refs.multipleTable.doLayout()
        })
      }
    },

    searchGroup() {
      this.searchGroupList = this.groupList.filter((item) => {
        if (item.label && item.label.indexOf(this.searchInput) > -1) {
          return item
        }
      })
    },
    // 获取分组列表
    getGroupList() {
      this.loadingBar = true
      return new Promise((resolve, reject) => {
        searchGroupName()
          .then((response) => {
            this.groupList = [...response.data]
            this.searchGroupList = [...response.data]
            if (this.searchGroupList.length > 0) {
              this.getPublicData(this.searchGroupList[0])
            }
            this.loadingBar = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingBar = false
            reject(error)
          })
      })
    },

    // 获取数据项信息
    getPublicData: debounce(200, false, function (item) {
      this.searchGroupTemp = item
      this.loading = true
      this.currentGroup = item.value

      let params = {
        groupName: item.label,
      }
      searchPublicDataByGroupName(params)
        .then((response) => {
          let { groupName, creator, createTime, memo } = response.data || {}
          this.formData = { groupName, creator, createTime, memo }

          const arr = response.data.publicDataFieldList || []
          // 数据项信息表格数据
          this.publicDataFieldList = arr
          this.publicDataFieldListFilter = arr
          this.resetTable(arr)
          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    }),
    /**
     * 数据项中文名select绑定的是唯一值fieldId
     * 获取数据项信息表格中当前页的数据项中文名数据作为数据项中文名的下拉数据，用于回显出数据项中文名fieldChineseName
     */
    getChineseList() {
      this.chineseList = []
      const map = new Map()

      this.publicTableData.forEach((item) => {
        const fieldId = item.fieldId
        if (!fieldId) return
        if (map.get(fieldId)) {
          map.set(fieldId, true)
          this.chineseList.push({
            value: item.fieldId,
            label: item.fieldChineseName,
            memo: item.fieldName,
          })
        }
      })

      this.loading = false
    },
    // 前端分页
    handleCurrentChange(val) {
      this.page.currentpage = val

      const start = (this.page.currentpage - 1) * this.page.pagesize
      const end = this.page.currentpage * this.page.pagesize
      console.log(new Date().getTime(), 'start')
      const data = this.publicDataFieldListFilter.slice(start, end)
      this.publicTableData = data
      console.log(new Date().getTime(), 'end')

      this.getChineseList()
    },
    handleSizeChange(val) {
      this.page.pagesize = val

      this.publicTableData = this.publicDataFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )

      this.getChineseList()
    },
    // 多选
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 搜索
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.publicDataFieldListFilter = this.publicDataFieldList
        this.resetTable(this.publicDataFieldListFilter)
        return
      }
      this.publicDataFieldListFilter = this.publicDataFieldList.filter(
        (item) => {
          if (
            (item.fieldChineseName &&
              item.fieldChineseName.indexOf(val) > -1) ||
            (item.fieldId && item.fieldId.indexOf(val) > -1) ||
            (item.fieldName && item.fieldName.indexOf(val) > -1)
          ) {
            return item
          }
        }
      )
      this.resetTable(this.publicDataFieldListFilter)
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.page.total = array.length
      this.publicTableData = array.slice(0, this.page.pagesize)
      this.getChineseList()
    },
    // 新增分组
    addGroup() {
      if (this.disabledAdd) {
        return
      }
      this.currentGroup = 'add'
      this.clearGroup()
    },
    // 置空当前分组信息配置
    clearGroup() {
      Object.assign(this.formData, {
        groupName: '',
        creator: this.getUserName(),
        createTime: formatDate(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        memo: '',
      })
      this.publicDataFieldList = []
      this.publicDataFieldListFilter = this.publicDataFieldList
      this.publicTableData = this.publicDataFieldListFilter
    },
    // 删除分组
    deleteGroup(item) {
      if (this.disabledDel) {
        return
      }
      this.$confirm('是否删除当前分组信息?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.deleteOnePublicDataGroup(item)
        })
        .catch(() => {})
    },
    deleteOnePublicDataGroup(item) {
      this.loading = true
      let params = {
        id: item.value,
        groupName: item.label,
      }
      return new Promise((resolve, reject) => {
        deleteOnePublicDataGroup(params)
          .then((response) => {
            this.searchGroupList = this.searchGroupList.filter(
              (listItem) => listItem.value != item.value
            )
            this.groupList = this.groupList.filter(
              (listItem) => listItem.value != item.value
            )
            if (item.value == this.currentGroup) {
              this.currentGroup = ''
            }

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    determinerIdChange(val, row) {
      if (val) {
        let arr = this.determineList.filter((item) => item.value == val)[0]
        this.$set(row, 'determinerName', arr.label)
      } else {
        this.$set(row, 'determinerName', '')
      }
      this.$set(row, 'determinerEdit', false)
    },
    fieldChineseNameChange(val, row) {
      if (val) {
        let arr = this.chineseList.filter((item) => item.value == val)[0]
        this.$set(row, 'fieldChineseName', arr.label)
        this.$set(row, 'fieldId', arr.value)
        this.$set(row, 'fieldName', arr.memo)
      } else {
        this.$set(row, 'fieldChineseName', '')
        this.$set(row, 'fieldId', '')
        this.$set(row, 'fieldName', '')
      }
      this.$set(row, 'fieldEdit', false)
    },

    visibleChange(scope, type, isShow) {
      if (!isShow) {
        scope.row[type] = false
        this.$forceUpdate()
      }
    },

    spanClick(scope, type) {
      scope.row[type] = true
      this.publicTableData.splice(scope.$index, 1, scope.row)
      this.$nextTick(() => {
        const refName = type + '' + scope.$index
        this.$refs[refName] && this.$refs[refName].focus()
      })
    },

    disabledChineseName(row) {
      if (
        this.publicDataFieldList.filter((item) => item.fieldId == row.value)
          .length > 0
      ) {
        return true
      } else {
        return false
      }
    },
    handleAdd() {
      if (this.disabledAdd) {
        return
      }
      let obj = {
        id: uuidv1(),
        fieldChineseName: '',
        fieldId: '',
        fieldName: '',
        determinerId: '',
        determinerName: '',
        isQuery: 0,
        isContorl: 0,
        needValue: 0,
        memo: '',
        headMemo: '',
        determinerEdit: false,
        fieldEdit: false,
      }

      this.publicDataFieldListFilter.push(obj)

      this.publicTableData = this.publicDataFieldListFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = this.publicDataFieldListFilter.length
    },
    // 删除
    beforeDelete() {
      if (this.disabledDel) {
        return
      }
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        return
      }
      this.$confirm('是否删除当前选中的记录?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          this.handleDeleteAll()
        })
        .catch(() => {})
    },
    handleDeleteAll() {
      this.publicDataFieldList = this.publicDataFieldList.filter((item) => {
        return this.multipleSelection.every((n) => {
          return n.id != item.id
        })
      })
      this.searchHandle(this.currentInputVal)
    },
    // 导入确定
    uploadFile() {
      if (this.fileName == '') {
        this.$message.warning('请选择要上传的文件')
        return
      }
      importPublicDataFieldExcel(this.formDataValue)
        .then((response) => {
          this.fileList = response.data || []
          if (this.importRadio == 0) {
            this.publicDataFieldList = this.publicDataFieldList.concat(
              this.fileList
            )
          } else {
            this.publicDataFieldList = this.$deepcopy(this.fileList)
          }
          this.publicDataFieldListFilter = this.publicDataFieldList
          this.resetTable(this.publicDataFieldListFilter)
          this.cancelImportDialog()
          this.$message.success('导入成功!')
        })
        .catch((error) => {})
    },
    // 取消
    cancelImportDialog() {
      this.importDialogVisible = false
      this.fileName = ''
      this.fileList = []
      this.formDataValue = null
      this.importRadio = 0
    },
    // 导入
    httpUpload(file) {
      let formData = new FormData()
      formData.append('file', file.file)
      formData.append('id', this.currentGroup)
      this.formDataValue = formData
      this.fileName = file.file.name
    },
    // 导出
    downloadPublicDataExcel() {
      let data =
        this.multipleSelection.length > 0
          ? this.multipleSelection
          : this.publicDataFieldListFilter
      return new Promise((resolve, reject) => {
        downloadPublicDataExcel(data)
          .then((response) => {
            resolve(response)
            const blob = new Blob([response], {
              type: 'application/binary;charset=utf-8',
            })
            let fileName = '数据项信息.xls'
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
    searchFieldChineseList(query) {
      this.loadingSelect = true
      let params = {
        searchName: query,
      }
      return new Promise((resolve, reject) => {
        searchFieldChineseList(params)
          .then((response) => {
            this.loadingSelect = false
            this.chineseList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            this.loadingSelect = false
            reject(error)
          })
      })
    },
    searchDeterminerNameList() {
      let params = {
        searchName: '',
      }
      return new Promise((resolve, reject) => {
        searchDeterminerNameList(params)
          .then((response) => {
            this.determineList = [...response.data]

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    addOrUpdateOnePublicData() {
      if (this.disabledEdit && this.currentGroup) {
        return
      }
      if (this.disabledAdd && this.currentGroup == 'add') {
        return
      }

      let flag = true
      this.$refs.groupForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return
      let publicArr = this.publicDataFieldList.filter(
        (item) => item.fieldChineseName
      )
      if (publicArr.length == 0) {
        this.$message.warning('请最少添加一行数据项信息!')
        return
      }

      this.loading = true
      let params = {
        id: this.currentGroup == 'add' ? '' : this.currentGroup,
        groupName: this.formData.groupName,
        creator: this.formData.creator,
        memo: this.formData.memo,
        publicDataFieldList: publicArr,
      }
      return new Promise((resolve, reject) => {
        addOrUpdateOnePublicData(params)
          .then((response) => {
            this.$message.success('保存成功')
            if (this.currentGroup == 'add') {
              this.getGroupList()
              this.clearGroup()
            }
            this.getPublicData(this.searchGroupTemp)

            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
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
  },
}
</script>

<style lang="scss" scoped>
.public-data-manage {
  .disabled-icon {
    cursor: not-allowed !important;
  }
  width: 100%;
  height: 100%;
  display: flex;

  .side-bar {
    width: 230px;
    padding: 10px 0;

    .bar-content {
      padding: 0 10px;
      border-top: 1px solid #dbdce1;
      & > i {
        cursor: pointer;
        font-size: 16px;
        margin-left: 8px;
      }
    }
    .bar-list {
      height: calc(100% - 64px);
      border-radius: 4px;
      border: solid 1px #dbdce1;
      border-bottom: none;
      & > div {
        height: 32px;
        padding: 0 10px;
        font-size: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #818590;
        border-bottom: solid 1px #dbdce1;
        cursor: pointer;
        span {
          display: inline-block;
          width: 170px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        i {
          font-size: 14px;
        }
      }
      .activeLine {
        color: #ffffff;
        background-color: #06c3df;
      }
    }
  }
  .public-content {
    width: calc(100% - 230px);
    height: 100%;
    padding: 12px 15px 20px;
    background-color: #ebeef7;
    .public-main {
      position: relative;
      height: 100%;
      padding: 15px 15px 10px;
      overflow: scroll;
      background-color: #ffffff;
      border-radius: 4px;
    }
    .header-btn {
      position: absolute;
      right: 15px;
    }
    .btn-line {
      display: flex;
      justify-content: space-between;
      margin: 5px 0 10px;
    }
  }
}
</style>
