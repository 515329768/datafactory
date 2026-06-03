<template>
  <div class="determiner-manage">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-select
          v-model="regOrgList"
          @change="regOrgChanged"
          clearable
          collapse-tags
          multiple
          size="small"
          placeholder="请选择提交机构"
          style="margin-right: 10px"
        >
          <el-option
            v-for="(item, index) in regOrgOptions"
            :key="index"
            :label="item.text"
            :value="item.value"
          ></el-option>
        </el-select>
        <simple-search
          ref="simpleSearch"
          isSingleBtn
          @suggestions="determinerSuggestions"
          placehodlerContent="请输入限定词关键字"
          @search="search"
          @handleEnterKey="search"
          :disabled="disabledQuery"
        ></simple-search>
      </div>
      <div>
        <el-button
          plain
          size="small"
          @click="addDeterminer"
          :disabled="disabledAdd"
          >新增</el-button
        >
      </div>
    </div>
    <div class="table-list">
      <baseTable
        :frontPagination="true"
        :columns="columns"
        :data="determinerTableList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        @sortChangeTable="sortChangeTable"
        @filterChange="filterChange"
      >
        <el-table-column
          slot="table_oper"
          width="130"
          align="center"
          label="操作"
        >
          <template slot-scope="scope">
            <div class="blue-box">
              <span
                :class="[
                  'el-icon-edit',
                  {
                    'pointer-box': !disabledEdit,
                    'cursor-not-allow': disabledEdit,
                  },
                ]"
                title="编辑"
                @click="editDeterminer(scope.row)"
                :disabled="disabledEdit"
              ></span>
            </div>
          </template>
        </el-table-column>
      </baseTable>
    </div>
    <div class="my-dialog">
      <el-dialog
        width="744px"
        :title="dialogTitle"
        @close="closeDeterminerForm"
        :visible.sync="newAddDialogVisible"
        :close-on-click-modal="false"
      >
        <el-form
          :model="determinerForm"
          :rules="rules"
          size="small"
          ref="determinerForm"
          label-width="110px"
        >
          <el-row>
            <el-col :span="12">
              <el-form-item label="中文名称：" prop="dchinseName">
                <el-input
                  @input="getDNameByChinese"
                  @clear="clearNameByChinese"
                  :disabled="dchinseNameDisabled"
                  placeholder="请输入中文名称"
                  v-model="determinerForm.dchinseName"
                  clearable
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="标识符：" prop="dname">
                <el-input
                  disabled
                  placeholder="请输入标识符"
                  v-model="determinerForm.dname"
                  clearable
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="内部标识符：" prop="determinerId">
                <el-input
                  :disabled="determinerIdDisabled"
                  placeholder="请输入内部标识符"
                  v-model="determinerForm.determinerId"
                  clearable
                  style="width: 220px"
                ></el-input>
                <el-popover
                  placement="right"
                  trigger="hover"
                  style="margin-left: 5px; margin-top: 1px"
                >
                  <div>
                    限定词标识命名规则如下：<br />
                    1、标识符共十位，前两位为固定值大写字母DQ<br />
                    2、第三位为阿拉伯数字<br />
                    3、第四位为除"O"以外的大写字母<br />
                    4、后续六位为阿拉伯数字<br />
                    型如：DQ9A000334
                  </div>
                  <el-icon><el-icon-question /></el-icon>
                </el-popover>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="提交机构：" prop="regOrg">
                <el-input
                  placeholder="请输入提交机构"
                  v-model="determinerForm.regOrg"
                  clearable
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="提交日期：" prop="onDate">
                <el-input
                  disabled
                  placeholder="请输入提交日期"
                  v-model="determinerForm.onDate"
                  clearable
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="制作厂商：" prop="facturer">
                <el-select
                  v-model="determinerForm.facturer"
                  clearable
                  style="width: 220px"
                  value-key="facturer"
                  placeholder="请选择制作厂商"
                >
                  <el-option
                    v-for="(item, index) in facturerOptions"
                    :key="index"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="修订人：" prop="author">
                <el-input
                  placeholder="请输入修订人"
                  v-model="determinerForm.author"
                  clearable
                  style="width: 220px"
                ></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12" v-if="isupdate">
              <el-form-item label="发布日期：" prop="onDate">
                <el-input
                  disabled
                  v-model="determinerForm.onDate"
                  clearable
                ></el-input>
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="部标标准：" prop="fieldStandard">
                <el-select
                  style="width: 220px"
                  placeholder="请选择内部标识符"
                  v-model="determinerForm.fieldStandard"
                  filterable
                  allow-create
                  default-first-option
                >
                  <el-option
                    v-for="item in standardOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="状态：" prop="determinerStateNum">
                <el-select
                  @change="determinerStateChange"
                  v-model="determinerForm.determinerStateNum"
                  clearable
                  style="width: 220px"
                  value-key="determinerStateNum"
                  placeholder="请选择状态"
                >
                  <el-option
                    v-for="(item, index) in statusOptions"
                    :key="index"
                    :label="item.text"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row>
            <el-col :span="24">
              <el-form-item label="限定词描述：" prop="memo">
                <el-input
                  type="textarea"
                  v-model="determinerForm.memo"
                ></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeDeterminerForm">取 消</el-button>
          <el-button
            type="primary"
            @click="saveDeterminerForm('determinerForm')"
            >保 存</el-button
          >
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import SimpleSearch from '@/components/commons/simplesearch'
import baseTable from '@/components/baseTable/index'
import { parseTime } from '@/utils/index'
import {
  getfieldDeterminer,
  getFilterObject,
  addOneData,
  upOneData,
  updateDeterminerState,
  getDNameByChinese,
  getDeterminerId,
  checkIsDeactivate,
} from '@/api/determinerManage'
import { searchValtextInfo } from '@/api/dataElementManage'
import { checkInt, validateUpperCase } from '../../../../utils/validate'
import { getSelectObjectByName } from '@/api/dataElementManage'

export default {
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    SimpleSearch,
    ElIconQuestion,
  },
  name: 'determinerManage',
  data() {
    var checkDeterminerId = (rule, value, callback) => {
      if (value !== '' && value.length === 10) {
        let str1_2 = value.slice(0, 2)
        let str3 = value.slice(2, 3)
        let str4 = value.slice(3, 4)
        let str5_10 = value.slice(4)
        if (
          str1_2 === 'DQ' &&
          checkInt(str3) &&
          validateUpperCase(str4) &&
          str4 != 'O' &&
          checkInt(str5_10)
        ) {
          if (this.handleType == 'add') {
            for (let i = 0; i < this.determinerTableListAll.length; i++) {
              if (this.determinerTableListAll[i].determinerId === value) {
                callback(new Error('限定词标识符重复请重新输入'))
                break
              }
            }
          }
          callback()
        } else {
          callback(new Error('请按照限定词标识符命名规则进行输入'))
        }
      } else {
        callback(new Error('请按照限定词标识符命名规则进行输入'))
      }
    }
    return {
      statusOptions: [],
      standardOptions: [
        {
          label: '公司标准',
          value: 0,
        },
        {
          label: '公安部标',
          value: 1,
        },
        {
          label: '技侦部标',
          value: 2,
        },
        {
          label: '网安部标',
          value: 3,
        },
        {
          label: '伪标准',
          value: 99,
        },
      ],
      isupdate: false,
      facturerOptions: [],
      regOrgOptions: [],
      regOrgList: [],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      searchName: '',
      sortOrder: '',
      sort: '',
      determinerStateList: [],
      determinerTypeList: [],
      versionList: [],
      loading: false,
      determinerTableList: [],
      determinerTableListAll: [],
      columns: [
        {
          show: true,
          prop: 'num',
          label: '序号',
          width: '50',
        },
        {
          show: true,
          prop: 'dname',
          label: '标识符',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'determinerId',
          label: '内部标识符',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'dchinseName',
          label: '中文名称',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'determinerType',
          label: '部标标准',
          sortable: 'custom',
          filters: [],
          columnKey: 'determinerType',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'determinerState',
          label: '状态',
          sortable: 'custom',
          filters: [],
          columnKey: 'determinerState',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'versions',
          label: '版本',
          sortable: 'custom',
          filters: [],
          columnKey: 'versions',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'memo',
          label: '描述信息',
          minWidth: '140',
          align: 'left',
        },
      ],
      dialogTitle: '新增限定词',
      handleType: 'add',
      newAddDialogVisible: false,
      rules: {
        dchinseName: [
          { required: true, message: '请输入中文名称', trigger: 'blur' },
        ],
        dname: [
          {
            required: true,
            message: '请输入中文名称,回填标识符',
            trigger: 'blur',
          },
        ],
        determinerId: [
          { required: true, validator: checkDeterminerId, trigger: 'blur' },
        ],
        versions: [
          { required: true, message: '请输入版本号', trigger: 'blur' },
        ],
        regOrg: [
          { required: true, message: '请输入提交机构', trigger: 'blur' },
        ],
        facturer: [
          { required: true, message: '请输入制作厂商', trigger: 'blur' },
        ],
        determinerTypeNum: [
          { required: true, message: '请选择部标标准', trigger: 'change' },
        ],
        author: [{ required: true, message: '请输入修订人', trigger: 'blur' }],
      },
      dchinseNameDisabled: false,
      determinerIdDisabled: false,
      determinerForm: {
        dchinseName: '',
        dname: '',
        determinerId: '',
        versions: '',
        regOrg: '',
        onDate: '',
        facturer: '',
        author: '',
        determinerTypeNum: 1,
        memo: '',
        determinerStateNum: null,
        determinerState: '',
      },
    }
  },
  async mounted() {
    this.getSelectObjectByName()
    this.getFilterObject()
    await this.getfieldDeterminer()
    this.searchValtextInfo()
    this.determinerTableListAll = this.$deepcopy(this.determinerTableList)
  },
  methods: {
    determinerStateChange(value) {
      const sItem = this.statusOptions.find((item) => item.value === value)
      this.determinerForm.determinerState = sItem.text
    },
    // 状态下拉菜单list
    getSelectObjectByName() {
      let params = {
        name: 'SYNLTEFIELD_STATUS',
      }
      return new Promise((resolve, reject) => {
        getSelectObjectByName(params)
          .then((response) => {
            resolve(response)
            this.statusOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    searchValtextInfo() {
      return new Promise((resolve, reject) => {
        searchValtextInfo()
          .then((response) => {
            resolve(response)
            this.facturerOptions = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    saveDeterminerForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.handleType == 'add') {
            this.addOneDataHandle()
          } else {
            this.upOneDataHandle()
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    upOneDataHandle() {
      let params = { ...this.determinerForm }
      return new Promise((resolve, reject) => {
        upOneData(params)
          .then((response) => {
            resolve(response)
            if (response.data == '限定词未做任何改动') {
              this.$message.info(response.data)
            } else {
              this.$message.success(response.data)
              this.getfieldDeterminer()
            }
            this.closeDeterminerForm()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    addOneDataHandle() {
      let params = { ...this.determinerForm }
      return new Promise((resolve, reject) => {
        addOneData(params)
          .then((response) => {
            resolve(response)
            this.$message.success(response.data)
            this.closeDeterminerForm()
            this.getfieldDeterminer()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    checkIsDeactivate(row, type) {
      let params = {
        determinerId: row.determinerId,
        dName: row.dname,
        modDate: row.modDate,
      }
      return new Promise((resolve, reject) => {
        checkIsDeactivate(params)
          .then((response) => {
            resolve(response)
            if (response.data == true) {
              this.$confirm(
                `限定词【${row.dchinseName}】已被多个数据标准引用，不允许停用操作！`,
                '限定词停用',
                {
                  showConfirmButton: false,
                  cancelButtonText: '取消',
                  type: 'warning',
                }
              )
                .then(() => {})
                .catch(() => {})
            } else {
              this.$confirm(
                `限定词【${row.dchinseName}】被停用后，不可再使用，确定要继续操作吗?`,
                '限定词停用',
                {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  type: 'warning',
                }
              )
                .then(() => {
                  this.updateDeterminerState(row, type)
                })
                .catch(() => {})
            }
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    /** 启用停用 */
    changeState(row, type) {
      if (type === '07') {
        this.checkIsDeactivate(row, type)
      } else {
        this.$confirm(
          `限定词发布后，必填信息不允许再修改，确定发布限定词【${row.dchinseName}】吗?`,
          '限定词发布',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          }
        )
          .then(() => {
            this.updateDeterminerState(row, type)
          })
          .catch(() => {})
      }
    },
    updateDeterminerState(row, type) {
      let params = {
        determinerId: row.determinerId,
        state: type,
        modDate: row.modDate,
      }
      return new Promise((resolve, reject) => {
        updateDeterminerState(params)
          .then((response) => {
            resolve(response)
            this.$message.success(response.data)
            this.getfieldDeterminer()
            this.getFilterObject()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.getfieldDeterminer()
    },
    filterChange(filters) {
      // 表格筛选条件发生改变
      let row = null
      for (const i in filters) {
        row = i
      }
      // 部标标准
      if (row === 'determinerType') {
        this.determinerTypeList = filters.determinerType
        // 状态
      } else if (row === 'determinerState') {
        this.determinerStateList = filters.determinerState
        // 版本
      } else if (row === 'versions') {
        this.versionList = filters.versions
      }
      this.pager.pageNo = 1
      this.getfieldDeterminer()
    },
    regOrgChanged() {
      this.pager.pageNo = 1
      this.getfieldDeterminer()
    },
    getFilterObject() {
      return new Promise((resolve, reject) => {
        getFilterObject()
          .then((response) => {
            resolve(response)
            this.columns.forEach((element) => {
              if (element.columnKey) {
                if (element.columnKey == 'determinerType') {
                  element.filters =
                    response.data && response.data.determinerTypeFilter
                } else if (element.columnKey == 'determinerState') {
                  element.filters =
                    response.data && response.data.determinerStateFilter
                } else if (element.columnKey == 'versions') {
                  element.filters = response.data && response.data.versionFilter
                }
              }
            })
            this.regOrgOptions = response.data && response.data.regOrgFilter
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getfieldDeterminer() {
      let params = {
        determinerStateList: this.determinerStateList,
        determinerTypeList: this.determinerTypeList,
        versionList: this.versionList,
        regOrgList: this.regOrgList,
        sortOrder: this.sortOrder,
        sort: this.sort,
        searchName: this.searchName,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getfieldDeterminer(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            let data = (response && response.data) || []
            data.forEach((item) => {
              if (item.determinerStateNum == '05') {
                this.$set(item, 'determinerStateSwitch', true)
              } else {
                this.$set(item, 'determinerStateSwitch', false)
              }
            })
            this.determinerTableList = data
            this.pager.total = this.determinerTableList.length
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    getDeterminerId() {
      return new Promise((resolve, reject) => {
        getDeterminerId()
          .then((response) => {
            resolve(response)
            this.determinerForm.determinerId = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },

    /** 新增限定词 */
    addDeterminer() {
      this.newAddDialogVisible = true
      this.dchinseNameDisabled = false
      this.determinerIdDisabled = false
      this.dialogTitle = '新增限定词'
      this.handleType = 'add'
      this.determinerForm.author = sessionStorage.getItem('userName')
      this.determinerForm.onDate = parseTime(new Date(), '{y}{m}{d}')
    },
    clearNameByChinese() {
      this.determinerForm.dname = ''
    },
    getDNameByChinese() {
      if (!this.determinerForm.dchinseName) {
        return
      }
      let params = {
        chineseName: this.determinerForm.dchinseName,
      }
      return new Promise((resolve, reject) => {
        getDNameByChinese(params)
          .then((response) => {
            resolve(response)
            this.determinerForm.dname = response.data
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    editDeterminer(row) {
      if (this.disabledEdit) {
        return
      }
      this.newAddDialogVisible = true
      this.dialogTitle = '编辑限定词'
      this.handleType = 'update'
      this.isupdate = true
      this.dchinseNameDisabled = true
      this.determinerIdDisabled = true
      this.$nextTick(() => {
        this.determinerForm.author = row.author
        this.determinerForm.dchinseName = row.dchinseName
        this.determinerForm.determinerId = row.determinerId
        this.determinerForm.determinerState = row.determinerState
        this.determinerForm.determinerStateNum = row.determinerStateNum
        this.determinerForm.determinerType = row.determinerType
        this.determinerForm.determinerTypeNum = row.determinerTypeNum
        this.determinerForm.dname = row.dname
        this.determinerForm.facturer = row.facturer
        this.determinerForm.memo = row.memo
        this.determinerForm.modDate = row.modDate
        this.determinerForm.onDate = row.onDate
        this.determinerForm.regOrg = row.regOrg
        this.determinerForm.releaseDate = row.releaseDate
        this.determinerForm.versions = row.versions
      })
    },
    closeDeterminerForm() {
      this.newAddDialogVisible = false
      this.$refs.determinerForm.resetFields()
    },
    search(val) {
      this.pager.pageNo = 1
      this.searchName = val
      this.getfieldDeterminer()
    },
    determinerSuggestions(queryString, cb) {
      let resultList = []
      if (queryString == '' || this.determinerTableList.length == 0) {
        cb(resultList)
      }
      this.determinerTableList.forEach((item, i) => {
        if (item.dchinseName.indexOf(queryString) != -1) {
          var temp = {
            key: item.dchinseName,
            value: item.dchinseName,
          }
          resultList.push(temp)
        }
      })
      cb(resultList)
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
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
.determiner-manage {
  padding: 15px;
  .hand-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    .search-groups {
      display: flex;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
    }
  }
  .blue-box {
    .pointer-box {
      cursor: pointer;
      margin: 0 5px;
      &:hover {
        color: $mainColor;
      }
    }
  }
}
:deep(.determiner-switch.el-switch.is-disabled){
  margin-left: 10px;
  opacity: 1;
  .el-switch__core {
    cursor: pointer;
  }
}
</style>
