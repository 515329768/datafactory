<template>
  <div class="rule-manage">
    <div class="rule-manage-content">
      <div class="search-bar mb-m">
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入规则名称"
          @search="searchHandle"
          :disabled="disabledQuery"
        ></simple-search>
        <div>
          <el-button
            plain
            size="small"
            :disabled="disabledAdd"
            @click="handleAdd"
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
          <el-button plain size="small" @click="toggleRegexModal"
            >正则验证</el-button
          >
        </div>
      </div>
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="ruleTableData"
        tooltip-effect="light"
        v-loading="loading"
        @sort-change="sortChange"
        @selection-change="handleSelectionChange"
        height="calc(100% - 84px)"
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
          prop="ruleName"
          show-overflow-tooltip
          label="规则名称"
          min-width="120px"
        ></el-table-column>
        <el-table-column
          prop="ruleItems"
          show-overflow-tooltip
          label="规则内容"
          min-width="200px"
        >
          <template #default="scope">
            {{ getContent(scope.row) }}
          </template>
        </el-table-column>
        <el-table-column
          prop="updateTimeFormat"
          sortable
          show-overflow-tooltip
          label="最新修改时间"
          width="180px"
        ></el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template #default="scope">
            <i
              :class="[
                'el-icon-edit-outline icon-op',
                { 'cursor-not-allow': disabledEdit },
              ]"
              title="编辑"
              @click="handleEdit(scope.row)"
            />
            <i
              :class="[
                'el-icon-delete icon-op',
                { 'cursor-not-allow': disabledDel },
              ]"
              title="删除"
              style="margin-left: 10px"
              @click="handleDeleteRow(scope.row)"
            />
          </template>
        </el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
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
        title="规则信息"
        v-model="dialogVisible"
        width="700px"
        @close="closeDialog('ruleForm')"
        :close-on-click-modal="false"
      >
        <div>
          <el-form
            ref="ruleForm"
            :model="ruleForm"
            size="small"
            label-width="100px"
          >
            <el-form-item
              label="规则名称："
              prop="ruleName"
              :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            >
              <el-input v-model="ruleForm.ruleName"></el-input>
            </el-form-item>
            <el-form-item label="规则描述：">
              <el-input type="textarea" v-model="ruleForm.memo"></el-input>
            </el-form-item>
            <el-form-item
              label="规则详情："
              prop="logicalOperator"
              :inline-message="true"
              :rules="[
                {
                  required: ruleForm.ruleItems.length > 1 ? true : false,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <span>逻辑条件：&nbsp;&nbsp;</span>
              <el-select
                v-model="ruleForm.logicalOperator"
                clearable
                placeholder="请选择"
                class="mb-m"
              >
                <el-option
                  v-for="item in logicList"
                  :key="item.key"
                  :label="item.value"
                  :value="item.key"
                >
                </el-option>
              </el-select>
              <el-popover placement="right" width="265" trigger="hover">
                <span
                  >逻辑条件只支持全部或、全部且的关系，固定算法不支持复合规则</span
                >
                <el-icon style="color: #999999; margin-left: 8px"
                  ><el-icon-question
                /></el-icon>
              </el-popover>
            </el-form-item>
            <el-form-item>
              <el-table
                class="table-lined dialog-table"
                ref="multipleTable"
                border
                :data="ruleForm.ruleItems"
                tooltip-effect="light"
                max-height="330px"
                style="width: 100%"
              >
                <el-table-column prop="type" label="规则分类" min-width="120px">
                  <template #default="scope">
                    <el-form-item
                      :prop="`ruleItems.${scope.$index}.type`"
                      :rules="[
                        {
                          required: true,
                          message: '请选择',
                          trigger: 'change',
                        },
                      ]"
                    >
                      <el-select
                        v-model="scope.row.type"
                        size="mini"
                        placeholder=""
                        @change="scope.row.content = ''"
                      >
                        <el-option
                          v-for="item in ruleTypeList"
                          :key="item.key"
                          :label="item.value"
                          :value="item.key"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <el-table-column
                  prop="content"
                  label="规则内容"
                  min-width="200px"
                >
                  <template #default="scope">
                    <el-form-item
                      :prop="`ruleItems.${scope.$index}.content`"
                      :rules="[
                        {
                          required: true,
                          message: '请选择',
                          trigger: 'change',
                        },
                      ]"
                    >
                      <el-input-number
                        v-if="
                          scope.row.type == 'GREATER_THAN' ||
                          scope.row.type == 'LESS_THAN' ||
                          scope.row.type == 'EQUAL'
                        "
                        v-model="scope.row.content"
                        size="mini"
                        controls-position="right"
                        :step="1"
                        :min="0"
                      >
                      </el-input-number>
                      <el-select
                        v-else-if="scope.row.type == 'FIXED_ALGORITHM'"
                        v-model="scope.row.content"
                        size="mini"
                        placeholder=""
                      >
                        <el-option
                          v-for="item in ruleFixedAlgList"
                          :key="item.key"
                          :label="item.value"
                          :value="item.key"
                        ></el-option>
                      </el-select>
                      <el-input
                        v-else
                        v-model="scope.row.content"
                        size="mini"
                        clearable
                      ></el-input>
                    </el-form-item>
                  </template>
                </el-table-column>
                <el-table-column label="操作" width="100" align="center">
                  <template #default="scope">
                    <img
                      v-if="ruleForm.ruleItems.length != 1"
                      @click="ruleForm.ruleItems.splice(scope.$index, 1)"
                      src="@/assets/image/jobCanvas/-.png"
                      alt=""
                      title="删除"
                    />
                    <img
                      v-if="scope.$index == ruleForm.ruleItems.length - 1"
                      @click="addDataRules"
                      src="@/assets/image/jobCanvas/+.png"
                      alt=""
                      title="增加"
                    />
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-form>
        </div>
        <template #footer><span class="dialog-footer">
          <el-button @click="closeDialog('ruleForm')">取 消</el-button>
          <el-button type="primary" @click="submitForm('ruleForm')"
            >保 存</el-button
          >
        </span></template>
      </el-dialog>
    </div>
    <valid-regex-modal v-model="regexModal" />
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import ValidRegexModal from './components/validRegexModal'
import BaseUrl from '@/utils/baseUrl'
import {
  ruleGetList,
  getLogicalRuleType,
  getLogicalCon,
  ruleSaveOrUpdate,
  ruleUpdateTask,
  ruleDelete,
  ruleFixedAlg,
} from '@/api/dataQuality/qualityManage'
export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ValidRegexModal,
    ElIconQuestion,
  },
  name: 'ruleManage',
  data() {
    return {
      loading: false,
      currentInputVal: '',
      ruleTableData: [],
      multipleSelection: [], // 选中的数据
      uploadAction: BaseUrl.ruleImportFileUrl,
      dialogVisible: false,
      ruleForm: {
        ruleId: '',
        ruleName: '',
        memo: '',
        logicalOperator: '',
        ruleItems: [
          {
            type: '',
            content: '',
          },
        ],
        createTime: '',
        updateTime: '',
      },
      logicList: [],
      ruleTypeList: [],
      ruleFixedAlgList: [],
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
      regexModal: false, // 正则校验弹窗
    }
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
  created() {
    this.getLogicalRuleType()
    this.getLogicalCon()
    this.getRuleFixedAlg()
    this.getTableData()
  },
  methods: {
    getImageUrl,
    /**
     * @description: 显示隐藏正则校验弹窗
     */

    toggleRegexModal() {
      this.regexModal = !this.regexModal
    },
    searchHandle(val) {
      this.currentInputVal = val
      this.page.currentpage = 1
      this.getTableData()
    },
    // 获取规则列表
    getTableData() {
      let params = {
        currentPage: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchVal: this.currentInputVal,
        ids: '',
        sortName: 'update_time',
        sortOrder: this.sortTableDict.order ? this.sortTableDict.order : 'desc',
      }
      this.loading = true
      const { currentpage, pagesize } = this.page
      return new Promise((resolve, reject) => {
        ruleGetList(params)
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
    getContent(row) {
      let contentArr = []
      row.ruleItems.forEach((ruleItems) => {
        let ruleType =
          (this.ruleTypeList.filter(
            (ruleTypeItem) => ruleTypeItem.key == ruleItems.type
          ).length &&
            this.ruleTypeList.filter(
              (ruleTypeItem) => ruleTypeItem.key == ruleItems.type
            )[0].value) ||
          ''
        contentArr.push(ruleType + ruleItems.content)
      })
      let logicalOperator =
        (this.logicList.filter(
          (logicItem) => logicItem.key == row.logicalOperator
        ).length &&
          this.logicList.filter(
            (logicItem) => logicItem.key == row.logicalOperator
          )[0].value) ||
        ''
      return contentArr.join(logicalOperator)
    },
    // 规则分类
    getLogicalRuleType() {
      return new Promise((resolve, reject) => {
        getLogicalRuleType()
          .then((response) => {
            this.ruleTypeList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 逻辑条件
    getLogicalCon() {
      return new Promise((resolve, reject) => {
        getLogicalCon()
          .then((response) => {
            this.logicList = response.data || []

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 固定算法
    getRuleFixedAlg() {
      return new Promise((resolve, reject) => {
        ruleFixedAlg()
          .then((response) => {
            this.ruleFixedAlgList = response.data || []

            resolve(response)
          })
          .catch((error) => {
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
      let arr = [
        {
          type: '',
          content: '',
        },
      ]
      this.$nextTick(() => {
        Object.assign(this.ruleForm, {
          ruleId: row.ruleId,
          ruleName: row.ruleName,
          memo: row.memo,
          logicalOperator: row.logicalOperator,
          ruleItems:
            row.ruleItems.length > 0 ? this.$deepcopy(row.ruleItems) : arr,
          updateTime: row.updateTime,
          createTime: row.createTime,
        })
      })
    },
    addDataRules() {
      this.ruleForm.ruleItems.push({
        type: '',
        content: '',
      })
    },
    ruleSaveOrUpdate() {
      let params = {
        ruleId: this.ruleForm.ruleId,
        ruleName: this.ruleForm.ruleName,
        ruleContent: this.getContent(this.ruleForm),
        memo: this.ruleForm.memo,
        logicalOperator: this.ruleForm.logicalOperator,
        ruleItems: this.ruleForm.ruleItems,
        updateTime: this.ruleForm.updateTime || '',
        createTime: this.ruleForm.createTime || '',
      }
      return new Promise((resolve, reject) => {
        ruleSaveOrUpdate(params)
          .then((response) => {
            // 编辑时，选择是否更新任务
            if (this.ruleForm.ruleId != '') {
              this.$confirm('是否确定对使用该规则的任务更新?', '提示', {
                distinguishCancelAndClose: true,
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning',
              })
                .then((action) => {
                  this.ruleUpdateTask(this.ruleForm.ruleId)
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

            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    ruleUpdateTask(ruleId) {
      this.loading = true
      let formData = new FormData()
      formData.append('ruleId', ruleId)
      return new Promise((resolve, reject) => {
        ruleUpdateTask(formData)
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
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          // 固定算法，不能多规则
          if (
            this.ruleForm.ruleItems.some(
              (item) => item.type == 'FIXED_ALGORITHM'
            ) &&
            this.ruleForm.ruleItems.length > 1
          ) {
            this.$message.warning('固定算法不支持复合规则！')
            return
          }
          this.ruleSaveOrUpdate()
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    closeDialog(formName = 'ruleForm') {
      ;(this.ruleForm = {
        ruleId: '',
        ruleName: '',
        memo: '',
        logicalOperator: '',
        ruleItems: [
          {
            type: '',
            content: '',
          },
        ],
        createTime: '',
        updateTime: '',
      }),
        this.$refs[formName].resetFields()
      this.dialogVisible = false
    },
    // 导入
    fileUploadSuccess(response) {
      this.getTableData()
    },
    // 导出
    handleExport() {
      var ids = this.multipleSelection.map((item) => item.ruleId).join(',')
      window.location.href =
        BaseUrl.ruleExportUrl +
        '?searchValue=' +
        this.currentInputVal +
        '&ids=' +
        ids
    },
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
      let ids = this.multipleSelection.map((item) => item.ruleId).join(',')
      let formData = new FormData()
      formData.append('ruleIds', ids)
      return new Promise((resolve, reject) => {
        ruleDelete(formData)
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
          return new Promise((resolve, reject) => {
            let formData = new FormData()
            formData.append('ruleIds', row.ruleId)
            ruleDelete(formData)
              .then((response) => {
                this.loading = false
                this.$message({
                  message: '删除成功',
                  type: 'success',
                })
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
  },
}
</script>

<style lang="scss">
@import 'src/styles/index';
</style>

<style lang="scss" scoped>
.rule-manage {
  width: 100%;
  height: 100%;
  padding: 15px;
  background-color: #ebeef7;
  .rule-manage-content {
    width: 100%;
    height: 100%;
    padding: 15px;
    background-color: #ffffff;
    border-radius: 4px;
  }
  .search-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
.el-table {
  .cell {
    img {
      vertical-align: middle;
      cursor: pointer;
      & + img {
        margin-left: 10px;
      }
    }
  }
}
.dialog-table {
  :deep(.el-form-item){
    margin-bottom: 0 !important;
  }
}
</style>
