<template>
  <div class="quota-manage">
    <div class="quota-manage-content">
      <div class="checkbox-bar">
        <el-row type="flex">
          <el-col :span="3">
            <div class="checkboxTitle">指标分类：</div>
          </el-col>
          <el-col :span="21">
            <el-tabs
              type="border-card"
              v-model="activeName"
              :class="activeName && activeName != 0 ? 'openTab' : ''"
            >
              <el-tab-pane
                v-for="(item, index) in quotaClassifyList"
                :key="item.value"
                :name="item.value"
                :lazy="true"
              >
                <span slot="label">
                  <el-checkbox
                    :indeterminate="item.indeterminate"
                    v-model="item.selected"
                    @change="handleFirstLevelChange($event, item, index)"
                    style="margin-right: 5px"
                  >
                  </el-checkbox>
                  <span>{{ `${item.label}（${item.num}）` }}</span>
                  <i
                    v-show="item.children.length > 0"
                    :class="[
                      activeName == item.value
                        ? 'el-icon-arrow-up'
                        : 'el-icon-arrow-down',
                    ]"
                    @click="handleTabShow($event, item)"
                  ></i>
                </span>
                <!-- 二级多选 -->
                <transition name="fade" appear>
                  <el-checkbox-group
                    v-model="item.checkList"
                    @change="handleSecondLevelChange($event, item, index)"
                  >
                    <el-checkbox
                      v-for="secondItem in item.children"
                      :label="secondItem.value"
                      :key="secondItem.value"
                      >{{
                        `${secondItem.label}（${secondItem.num}）`
                      }}</el-checkbox
                    >
                  </el-checkbox-group>
                </transition>
              </el-tab-pane>
            </el-tabs>
          </el-col>
        </el-row>
        <el-row type="flex">
          <el-col :span="3">
            <div class="checkboxTitle">指标权重：</div>
          </el-col>
          <el-col :span="21">
            <el-checkbox-group v-model="weightSelected">
              <el-checkbox
                v-for="item in weightList"
                :label="item.key"
                :key="item.key"
                >{{ item.value }}</el-checkbox
              >
            </el-checkbox-group>
          </el-col>
        </el-row>
      </div>
      <div class="search-bar mb-m">
        <div>
          <el-input
            size="small"
            @keyup.enter.native="searchHandle"
            :prefix-icon="ElIconSearch"
            v-model="currentInputVal"
            placeholder="请输入指标名称或者指标语义"
            clearable
            style="width: 220px; margin-right: 10px"
          >
          </el-input>
          <el-button
            plain
            :icon="ElIconSearch"
            size="small"
            @click="searchHandle"
            :disabled="disabledQuery"
            >查询</el-button
          >
          <el-button
            plain
            :icon="ElIconRefresh"
            size="small"
            @click="resetSearch"
            >重置</el-button
          >
        </div>
        <div>
          <el-button
            plain
            size="small"
            @click="handleAdd"
            :disabled="disabledAdd"
            >新增</el-button
          >
          <el-button
            plain
            size="small"
            @click="beforeDelete"
            :disabled="disabledDel"
            >删除</el-button
          >
          <simple-button
            buttonValue="导入"
            buttonType="importBut"
            :uploadUrl="uploadAction"
            @fileUploadSuccess="fileUploadSuccess"
            style="margin: 0 10px"
            :disabled="disabledAdd"
          ></simple-button>
          <el-button
            plain
            size="small"
            @click="handleExport"
            :disabled="disabledQuery"
            >导出</el-button
          >
        </div>
      </div>
      <el-table
        class="my-table"
        ref="multipleTable"
        border
        :data="ruleTableData"
        tooltip-effect="light"
        v-loading="loading"
        @filter-change="filterChange"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange"
        :height="
          activeName && activeName != 0
            ? 'calc(100% - 210px)'
            : 'calc(100% - 178px)'
        "
        style="width: 100%"
      >
        <el-table-column fixed type="selection" width="40"></el-table-column>
        <el-table-column
          fixed
          prop="sIndex"
          label="序号"
          align="center"
          width="50"
        ></el-table-column>
        <el-table-column
          prop="name"
          show-overflow-tooltip
          label="指标名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="firstClassificationCh"
          show-overflow-tooltip
          label="指标大类"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="secondClassificationCh"
          show-overflow-tooltip
          label="指标小类"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="sameName"
          show-overflow-tooltip
          label="指标语义"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="weight"
          :formatter="
            (row) => {
              return `${
                weightList.filter((item) => row.weight == item.key)[0].value
              }（${row.weight}）`
            }
          "
          label="指标权重(系数)"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="status"
          column-key="status"
          :formatter="
            (row) => {
              return row.status == 1 ? '是' : '否'
            }
          "
          :filters="[
            { text: '是', value: 1 },
            { text: '否', value: 0 },
          ]"
          :filter-method="filterMethod"
          label="启用状态"
          show-overflow-tooltip
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="updateTimeFormat"
          sortable
          show-overflow-tooltip
          label="最新修改时间"
          width="180px"
        ></el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template slot-scope="scope">
            <i
              :class="[
                'el-icon-edit-outline my-icon',
                { 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleEdit(scope.row)"
            />
            <i
              :class="[
                'el-icon-delete my-icon',
                { 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              style="margin-left: 10px"
              @click="handleDeleteRow(scope.row)"
            />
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
      >
      </el-pagination>

      <!-- 新增、编辑弹框 -->
      <el-dialog
        title="指标信息"
        :visible.sync="dialogVisible"
        width="700px"
        @close="closeDialog()"
        :close-on-click-modal="false"
      >
        <div>
          <el-form
            ref="ruleForm"
            :model="ruleForm"
            size="small"
            label-width="120px"
          >
            <el-row>
              <el-col :span="24">
                <el-form-item
                  label="指标名称："
                  prop="name"
                  :rules="[
                    { required: true, message: '请输入', trigger: 'blur' },
                  ]"
                >
                  <el-input
                    v-model="ruleForm.name"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="指标大类："
                  prop="firstClassification"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                >
                  <el-select
                    v-model="ruleForm.firstClassification"
                    @change="firstClassificationChange"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in quotaClassifyList"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="指标小类："
                  prop="secondClassification"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                >
                  <el-select
                    v-model="ruleForm.secondClassification"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in quotaClassifyList.filter(
                        (item) => item.value == ruleForm.firstClassification
                      ).length > 0
                        ? quotaClassifyList.filter(
                            (item) => item.value == ruleForm.firstClassification
                          )[0].children
                        : []"
                      :key="item.label"
                      :label="item.label"
                      :value="item.value"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="关联规则："
                  prop="ruleId"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                >
                  <el-select
                    v-model="ruleForm.ruleName"
                    filterable
                    @focus.stop="getRuleList()"
                    @change="ruleChange"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in ruleClassifyList"
                      :key="item.ruleId"
                      :label="item.ruleName"
                      :value="item.ruleName"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="指标语义：">
                  <el-select
                    v-model="ruleForm.sameId"
                    clearable
                    @change="sameChange"
                    filterable
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in sameWordList"
                      :key="item.key"
                      :label="item.value"
                      :value="item.key"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="指标权重(系数)："
                  prop="weight"
                  :rules="[
                    { required: true, message: '请输入', trigger: 'change' },
                  ]"
                >
                  <el-select v-model="ruleForm.weight" placeholder="请选择">
                    <el-option
                      v-for="item in weightList"
                      :key="item.key"
                      :label="`${item.value}（${item.key}）`"
                      :value="item.key"
                    ></el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="启用状态："
                  prop="status"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                >
                  <el-radio-group v-model="ruleForm.status">
                    <el-radio :label="1">是</el-radio>
                    <el-radio :label="0">否</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="描述：" prop="memo">
                  <el-input type="textarea" v-model="ruleForm.memo"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <span slot="footer" class="dialog-footer">
          <el-button @click="closeDialog()">取 消</el-button>
          <el-button type="primary" @click="submitForm()">保 存</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import {
  Search as ElIconSearch,
  Refresh as ElIconRefresh,
} from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import {
  quotaGetList,
  quotaSaveOrUpdate,
  quotaUpdateTask,
  quotaDelete,
  quotaGetWeight,
  quotaGetSameWord,
  quotaGetClassification,
  ruleGetList,
} from '@/api/dataQuality/qualityManage'
export default {
  data() {
    return {
      loading: false,
      activeName: '',
      quotaClassifyList: [],
      weightSelected: [],
      weightList: [],
      sameWordList: [],
      currentInputVal: '',
      ruleTableData: [],
      // 选中的数据
      multipleSelection: [],
      uploadAction: BaseUrl.quotaImportFileUrl,
      dialogVisible: false,
      ruleForm: {
        quotaId: '',
        name: '',
        firstClassification: '',
        secondClassification: '',
        weight: '',
        ruleName: '',
        ruleId: '',
        ruleContent: '',
        sameName: '',
        sameId: '',
        status: 1,
        memo: '',
        updateTime: '',
        createTime: '',
      },
      ruleClassifyList: [],
      filterStatus: '',
      sortTableDict: {
        column: '',
        order: '',
      },
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      ElIconSearch,
      ElIconRefresh,
    }
  },
  name: 'quotaManage',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.loading = true
    this.quotaGetClassification()
    this.quotaGetWeight()
    this.quotaGetSameWord()
    this.getRuleList()
    this.getTableData()
  },
  computed: {
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据质量'] || []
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
    searchHandle() {
      if (this.disabledQuery) {
        return
      }
      this.page.currentpage = 1
      this.getTableData()
    },
    resetSearch() {
      this.currentInputVal = ''
      this.weightSelected = []
      this.activeName = ''
      this.quotaClassifyList.forEach((item) => {
        this.$set(item, 'selected', false)
        this.$set(item, 'indeterminate', false)
        this.$set(item, 'checkList', [])
      })
      this.filterStatus = ''
      this.$refs.multipleTable.clearFilter()
      this.$refs.multipleTable.clearSort()
      this.page.currentpage = 1
      this.getTableData()
    },
    getTableData() {
      this.loading = true
      let typeArr = []
      this.quotaClassifyList.forEach((item) => {
        if (item.children.length > 0 && item.checkList.length > 0) {
          typeArr = typeArr.concat(item.checkList)
        }
        if (item.children.length == 0 && item.selected) {
          typeArr.push(item.value)
        }
      })
      let params = {
        currentPage: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchVal: this.currentInputVal,
        sortName: 'update_time',
        sortOrder: this.sortTableDict.order ? this.sortTableDict.order : 'desc',
        secondClassificationFilter: typeArr.join(','),
        weightFilter: this.weightSelected.join(','),
        status: this.filterStatus,
        ids: '',
      }
      const { currentpage, pagesize } = this.page

      return new Promise((resolve, reject) => {
        quotaGetList(params)
          .then((response) => {
            const rows = response.data.list || []
            const arr = rows.map((item, index) => {
              return {
                ...item,
                sIndex: (currentpage - 1) * pagesize + index + 1,
              }
            })
            this.ruleTableData = arr
            this.page.total = response.data.total
            this.loading = false
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    // 过滤
    filterChange(filters) {
      this.filterStatus =
        filters.status.length > 1 || filters.status.length == 0
          ? ''
          : filters.status[0]
      this.getTableData()
    },
    filterMethod(value, row) {
      return true
    },
    // 排序
    sortChange(data) {
      this.sortTableDict.order = data.order === 'ascending' ? 'asc' : 'desc'
      // 重新获取列表
      this.getTableData()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    // 获取指标分类
    quotaGetClassification() {
      return new Promise((resolve, reject) => {
        quotaGetClassification()
          .then((response) => {
            let arr = response.data || []
            arr.forEach((item) => {
              this.$set(item, 'selected', false)
              this.$set(item, 'indeterminate', false)
              this.$set(item, 'checkList', [])
            })
            this.quotaClassifyList = arr

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取指标权重
    quotaGetWeight() {
      return new Promise((resolve, reject) => {
        quotaGetWeight()
          .then((response) => {
            this.weightList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取指标语义
    quotaGetSameWord() {
      return new Promise((resolve, reject) => {
        quotaGetSameWord()
          .then((response) => {
            this.sameWordList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    handleTabShow(event, item) {
      if (item.value == this.activeName) {
        event.stopPropagation()
        this.activeName = ''
      } else {
        this.activeName = item.value
      }
    },
    handleFirstLevelChange(val, item, index) {
      item.indeterminate = false
      if (val) {
        let arr = item.children.map((item) => item.value)
        item.checkList = arr
      } else {
        item.checkList = []
      }
    },
    handleSecondLevelChange(val, item, index) {
      console.log('handleSecondLevelChange', val, item, index)
      item.indeterminate = val.length > 0 && val.length < item.children.length
      item.selected = val.length == item.children.length
    },
    // 获取规则列表
    getRuleList() {
      let params = {
        currentPage: 1,
        pageSize: '0x7fffffff',
        searchVal: '',
        ids: '',
        sortName: 'update_time',
        sortOrder: 'desc',
      }
      return new Promise((resolve, reject) => {
        ruleGetList(params)
          .then((response) => {
            this.ruleClassifyList = [...response.data.list]

            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    handleAdd() {
      this.dialogVisible = true
    },
    handleEdit(row) {
      if (this.disabledEdit) {
        return
      }
      this.dialogVisible = true
      Object.assign(this.ruleForm, row)
    },
    firstClassificationChange(val) {
      this.$set(this.ruleForm, 'secondClassification', '')
    },
    ruleChange(val) {
      let ruleItem = this.ruleClassifyList.filter(
        (item) => item.ruleName == val
      )[0]
      this.ruleForm.ruleId = ruleItem.ruleId
      this.ruleForm.memo = ruleItem.memo
    },
    sameChange(val) {
      let item = this.sameWordList.filter((item) => item.key == val)[0]
      this.ruleForm.sameName = item.value
    },
    // 指标保存
    quotaSaveOrUpdate() {
      let params = {
        quotaId: this.ruleForm.quotaId,
        name: this.ruleForm.name,
        firstClassification: this.ruleForm.firstClassification,
        secondClassification: this.ruleForm.secondClassification,
        weight: this.ruleForm.weight,
        ruleName: this.ruleForm.ruleName,
        ruleId: this.ruleForm.ruleId,
        ruleContent: this.ruleForm.ruleContent,
        sameName: this.ruleForm.sameName,
        sameId: this.ruleForm.sameId,
        status: this.ruleForm.status,
        memo: this.ruleForm.memo,
        updateTime: this.ruleForm.updateTime,
        createTime: this.ruleForm.createTime,
      }
      return new Promise((resolve, reject) => {
        quotaSaveOrUpdate(params)
          .then((response) => {
            // 编辑时，选择是否更新任务
            if (this.ruleForm.quotaId != '') {
              this.$confirm('是否确定对使用该指标的任务更新?', '提示', {
                distinguishCancelAndClose: true,
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
              })
                .then((action) => {
                  this.quotaUpdateTask(this.ruleForm.quotaId)
                  this.closeDialog()
                })
                .catch((action) => {
                  this.closeDialog()
                  // 重新加载表格数据
                  this.getTableData()
                })
            } else {
              this.closeDialog()
              // 重新加载表格数据
              this.getTableData()
            }
            // 更新指标分类中的num
            this.quotaGetClassification()

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    quotaUpdateTask(quotaId) {
      this.loading = true
      let formData = new FormData()
      formData.append('quotaId', quotaId)
      return new Promise((resolve, reject) => {
        quotaUpdateTask(formData)
          .then((response) => {
            this.$message.success('更新成功')
            // 重新加载表格数据
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    submitForm(formName = 'ruleForm') {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.quotaSaveOrUpdate()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeDialog(formName = 'ruleForm') {
      ;(this.ruleForm = {
        quotaId: '',
        name: '',
        firstClassification: '',
        secondClassification: '',
        weight: '',
        ruleName: '',
        ruleId: '',
        ruleContent: '',
        sameName: '',
        sameId: '',
        status: 1,
        memo: '',
        createTime: '',
        updateTime: '',
      }),
        this.$refs[formName].resetFields()
      this.dialogVisible = false
    },
    // 删除
    beforeDelete() {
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
      this.loading = true
      let ids = this.multipleSelection.map((item) => item.quotaId).join(',')
      let formData = new FormData()
      formData.append('quotaIds', ids)
      return new Promise((resolve, reject) => {
        quotaDelete(formData)
          .then((response) => {
            this.loading = false
            this.$message.success('删除成功')
            this.getTableData()
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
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
          this.loading = true
          let formData = new FormData()
          formData.append('quotaIds', row.quotaId)
          return new Promise((resolve, reject) => {
            quotaDelete(formData)
              .then((response) => {
                this.loading = false
                this.$message.success('删除成功')
                this.getTableData()

                resolve(response)
              })
              .catch((error) => {
                this.loading = false
                reject(error)
              })
          })
        })
        .catch(() => {})
    },
    // 导入
    fileUploadSuccess(response) {
      this.getTableData()

      this.getTableData()
    },
    // 导出
    handleExport() {
      let ids = this.multipleSelection.map((item) => item.quotaId).join(',')
      let typeArr = []
      this.quotaClassifyList.forEach((item) => {
        if (item.children.length > 0 && item.checkList.length > 0) {
          typeArr = typeArr.concat(item.checkList)
        }
        if (item.children.length == 0 && item.selected) {
          typeArr.push(item.value)
        }
      })
      let typeFilter = typeArr.join(',')
      let weightFilter = this.weightSelected.join(',')
      window.location.href =
        BaseUrl.quotaExportUrl +
        '?typeFilter=' +
        typeFilter +
        '&weightFilter=' +
        weightFilter +
        '&status=' +
        this.filterStatus +
        '&ids=' +
        ids
    },
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';
</style>

<style lang="scss" scoped>
.quota-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .quota-manage-content {
    width: 100%;
    height: 100%;
    padding: 15px 15px 10px;
    overflow: scroll;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .checkbox-bar {
    margin-bottom: 25px;
    border: 1px solid #c3c8d3;
    .el-col-3 {
      position: relative;
      border-right: 1px solid #c3c8d3;
      background-color: #efeff3;
    }
    .checkboxTitle {
      width: 100%;
      text-align: center;
      font-size: 14px;
      color: #333333;
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      -webkit-transform: translate(-50%, -50%);
      -moz-transform: translate(-50%, -50%);
      -ms-transform: translate(-50%, -50%);
      -o-transform: translate(-50%, -50%);
    }
    .el-col {
      min-height: 32px;
    }
  }
  /deep/ .el-checkbox-group > .el-checkbox {
    padding: 6px 20px;
  }
  /deep/ .el-checkbox.is-checked .el-checkbox__label {
    color: #00c2de;
  }
  /deep/ .el-checkbox__label {
    font-size: 14px;
    color: #595959;
    &:hover {
      color: #00c2de;
    }
  }
  /deep/ .el-tabs--border-card {
    box-shadow: none;
    -webkit-box-shadow: none;
    border: none;
    .el-tabs__header {
      padding: 0;
      background-color: #ffffff;
      border-bottom: 1px solid #e8e8e8;
    }
    .el-tabs__header .el-tabs__item.is-active {
      border-right-color: #00c2de;
      border-left-color: #00c2de;
      border-top-color: #00c2de;
      background-color: #e5f9fc;
      margin-left: 0;
      margin-top: 0;
      .el-checkbox.is-checked + span {
        color: #00c2de;
      }
    }
    .el-tabs__item span {
      color: #595959;
      &:hover {
        color: #00c2de;
      }
    }
    .el-tabs__content {
      padding: 0;
    }
    .el-tab-pane {
      border-right: 1px solid #00c2de;
      border-left: 1px solid #00c2de;
      border-bottom: 1px solid #00c2de;
      .el-checkbox-group {
        background-color: #e5f9fc;
      }
    }
  }
  /deep/ .openTab .el-tabs__header {
    border-bottom: 1px solid #00c2de;
  }
  .search-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
