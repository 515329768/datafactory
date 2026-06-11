<template>
  <div>
    <div class="gro-wrapper">
      <div style class="title-grop">
        <div style="display: flex">
          <span>过滤规则</span>
          <el-popover placement="top" trigger="click" width="240">
            <div slot>
              根据某个字段内容或实体文件内容判断整条记录是否垃圾数据，对垃圾数据进行过滤，支持post过滤、字段内容过滤、模糊匹配、精确匹配等。
            </div>
            <template #reference><span class="sjcl-tooltip-1"></span></template>
          </el-popover>
        </div>
        <div>
          <el-button-group>
            <el-button
              size="small"
              plain
              :icon="ElIconPlus"
              title="新增"
              @click="editRow(false)"
            ></el-button>
            <el-button
              size="small"
              plain
              :icon="ElIconEdit"
              title="编辑"
              @click="editRow(true)"
            ></el-button>
            <el-button
              size="small"
              plain
              :icon="ElIconDelete"
              title="删除"
              @click="deleteRow"
            ></el-button>
          </el-button-group>
        </div>
      </div>
      <div>
        <el-table
          class="table-lined"
          border
          :data="filterTableData"
          tooltip-effect="light"
          max-height="300"
          header-cell-class-name="headerRowClassName"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            width="50"
            align="center"
          ></el-table-column>
          <el-table-column
            prop="filterFieldNameLabel"
            show-overflow-tooltip
            label="过滤字段"
            width="250"
          ></el-table-column>

          <el-table-column label="过滤方式" width="120">
            <template #default="scope">
              <span>{{
                scope.row.matchType == 2 || scope.row.matchType == 3
                  ? '规则过滤'
                  : '样本过滤'
              }}</span>
            </template>
          </el-table-column>
          <el-table-column
            min-width="120"
            prop="matchTypeStr"
            label="过滤条件"
            width="120"
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="handleWayStr"
            label="处理方式"
            width="120"
          ></el-table-column>
          <el-table-column label="过滤内容" show-overflow-tooltip>
            <template #default="scope">
              <div
                v-for="(item, index) in scope.row.filterContentList.length > 3
                  ? scope.row.filterContentList.slice(0, 3)
                  : scope.row.filterContentList"
                :key="index"
              >
                {{ item }}
              </div>
              <div v-if="scope.row.filterContentList.length > 3">...</div>
            </template>
          </el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
      </div>
    </div>

    <el-dialog
      title="过滤规则"
      v-model="dialogFormVisible"
      width="870px"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-form
        :inline="true"
        :model="filterForm"
        ref="filterForm"
        :rules="rules"
        label-position="left"
        size="small"
        label-width="100px"
      >
        <el-form-item label="过滤字段：" prop="filterField">
          <el-select
            v-model="filterForm.filterField"
            placeholder="请选择"
            clearable
            style="width: 200px; margin-right: 50px"
            :disabled="isEdit"
            filterable
          >
            <el-option
              v-for="(item, index) in filterData"
              :key="index"
              :value="item.guid"
              :label="`${item.chiName}(${item.dbName || item.engName})`"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="过滤方式：" prop="filterType">
          <el-select
            v-model="filterForm.filterType"
            @change="filterTypeChange"
            placeholder="请选择"
            size="small"
            style="width: 200px"
            clearable
            :disabled="isEdit"
          >
            <el-option label="样本过滤" :value="0"></el-option>
            <el-option label="规则过滤" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="过滤条件：" prop="matchType">
          <!-- 过滤方式(0:全匹配 1:模糊匹配) -->
          <el-select
            v-model="filterForm.matchType"
            placeholder="请选择"
            style="width: 200px; margin-right: 50px"
            clearable
            :disabled="isEdit && filterForm.filterContentList.length > 0"
          >
            <el-option
              label="完全匹配"
              :value="0"
              v-if="filterForm.filterType == 0"
            ></el-option>
            <el-option
              label="模糊匹配"
              :value="1"
              v-if="filterForm.filterType == 0"
            ></el-option>
            <el-option
              label=">"
              :value="2"
              v-if="filterForm.filterType == 1"
            ></el-option>
            <el-option
              label="<"
              :value="3"
              v-if="filterForm.filterType == 1"
            ></el-option>
          </el-select>
        </el-form-item>
        <!-- 处理方式(0:删除 1:另存) -->
        <el-form-item label="处理方式：" prop="handleWay">
          <el-select
            v-model="filterForm.handleWay"
            placeholder="请选择"
            style="width: 200px"
            clearable
          >
            <el-option label="删除" :value="0"></el-option>
            <el-option label="另存" :value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="filterForm.filterType == 0"
          label="样本内容："
          prop="filterContent"
        >
          <el-input
            type="text"
            placeholder="请输入样本内容"
            v-model.trim="filterForm.filterContent"
            clearable
            style="width: 560px"
          ></el-input>
        </el-form-item>
        <el-form-item
          v-if="filterForm.filterType == 1"
          prop="filterValue"
          key="filterValue"
          label="过滤值："
        >
          <el-input-number
            v-model="filterForm.filterValue"
            placeholder="请输入"
            clearable
            size="small"
            style="width: 200px"
          ></el-input-number>
        </el-form-item>
        <div v-if="filterForm.filterType == 0">
          <el-button @click="addFilterContent" type="primary" size="small"
            >添加</el-button
          >
        </div>
        <el-form-item
          prop="filterContentList"
          v-if="filterForm.filterType == 0"
        >
          <div
            style="background: #f7f9fc; width: 790px"
            v-if="filterForm.filterContentList.length > 0"
          >
            <div style="padding: 6px 0 0 10px; font-size: 14px; color: #303133">
              已添加的样本内容：
            </div>
            <div class="filter-wrapper">
              <div
                class="filter-content"
                v-for="(item, index) in filterForm.filterContentList"
                :key="index"
              >
                <div>{{ item.filterContent }}</div>
                <div>
                  <el-icon><el-icon-delete /></el-icon>
                </div>
              </div>
            </div>
          </div>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('filterForm')"
          >确 定</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Delete as ElIconDelete,
  Plus as ElIconPlus,
  Edit as ElIconEdit,
} from '@element-plus/icons'
import {
  getFilterRuleListApi,
  getFilterRuleApi,
  getObjectFieldListApi,
  deleteFilterRuleByFieldApi,
  saveOrUpdateFilterRuleApi,
} from '@/api/dataProcessing/cleanRule'
import isEqual from 'lodash/isEqual'

export default {
  data() {
    let checkFilterField = (rule, value, callback) => {
      let arr = this.filterTableData.filter((item) => {
        return value == item.filterFieldGuid
      })
      if (arr.length > 0) {
        callback(new Error('不能重复添加过滤字段'))
      } else {
        callback()
      }
    }
    return {
      isEdit: false,
      //过滤规则表格数据
      filterTableData: [],
      dialogFormVisible: false,
      filterForm: {
        filterField: '',
        filterGuid: '',
        filterType: 0,
        matchType: '',
        handleWay: '',
        filterContent: '',
        filterValue: undefined,
        filterContentList: [],
      },
      rules: {
        filterField: [
          {
            required: true,
            message: '请选择过滤字段',
            trigger: 'change',
          },
          // { validator: checkFilterField, trigger: "change" }
        ],
        filterType: [
          {
            type: 'number',
            required: true,
            message: '请选择过滤方式',
            trigger: 'change',
          },
        ],
        matchType: [
          {
            type: 'number',
            required: true,
            message: '请选择过滤条件',
            trigger: 'change',
          },
        ],
        handleWay: [
          {
            type: 'number',
            required: true,
            message: '请选择处理方式',
            trigger: 'change',
          },
        ],
        filterValue: [
          {
            type: 'number',
            required: true,
            message: '请输入',
            trigger: 'blur',
          },
        ],
      },
      selection: [],
      filterData: [],
      //删除已添加过的过滤规则
      deleteSavedContent: [],
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
      ElIconPlus,
      ElIconEdit,
      ElIconDelete,
    }
  },
  components: {
    ElIconDelete,
  },
  name: 'filterTable',
  props: ['mapId', 'resourceId'],
  watch: {
    dialogFormVisible(val) {
      if (!val) {
        this.$refs.filterForm.resetFields()
        this.filterForm.filterGuid = ''
        this.filterForm.filterContentList = []
        this.deleteSavedContent = []
      }
    },
  },
  created() {
    this.getFilterRuleList()
    this.getObjectFieldList()
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      this.queryValue = Object.assign({}, this.$route.query)
      this.getFilterRuleList()
      this.getObjectFieldList()
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  mounted() {
    console.log(this.mapId)
    console.log(this.resourceId)
  },
  methods: {
    getImageUrl,
    filterTypeChange() {
      this.filterForm.matchType = ''
      this.filterForm.filterContent = ''
      this.filterForm.filterValue = undefined
      this.filterForm.filterContentList = []
    },
    // 查询过滤规则表格数据
    getFilterRuleList() {
      let params = {
        oObjGuid: this.resourceId,
      }
      console.log(params)
      getFilterRuleListApi(params).then((res) => {
        //  :label="`${item.chiName}(${item.dbName || item.engName})`"

        this.filterTableData = res.data ? res.data : []
      })
    },
    //  查询过滤字段
    getObjectFieldList() {
      let params = {
        objGuid: this.resourceId,
      }

      getObjectFieldListApi(params)
        .then((res) => {
          this.filterData = res.data || []
        })
        .catch(() => {})
    },
    // 过滤规则回显接口
    getFilterRule(code, guid) {
      let params = {
        oObjGuid: this.resourceId,
        keyWord: code,
        oofGuid: guid,
      }
      getFilterRuleApi(params).then((res) => {
        if (res.data.length == 0) return
        this.filterForm.filterField = res.data[0].filterFieldGuid
        this.filterForm.filterGuid = res.data[0].filterGuid
        this.filterForm.matchType = res.data[0].matchType
        this.filterForm.filterType =
          this.filterForm.matchType == 2 || this.filterForm.matchType == 3
            ? 1
            : 0
        this.filterForm.handleWay = res.data[0].handleWay
        this.filterForm.filterContentList = res.data
        this.filterForm.filterValue =
          this.filterForm.filterType == 1 ? res.data[0].filterContent : ''
      })
    },
    // 过滤规则radio选中事件
    handleSelectionChange(scope) {
      console.log(scope)
      this.selection = scope
      console.log(this.selection)
    },
    // 表格删除按钮
    deleteRow() {
      if (this.selection.length == 0) {
        return this.$message.error('请选择')
      }
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteFilterRule()
        })
        .catch(() => {})
    },
    // 发送删除请求
    deleteFilterRule() {
      let keywords = this.selection.map((item) => {
        return item.filterFieldCode
      })
      let params = {
        oObjGuid: this.resourceId,
        keywords: keywords,
      }
      return new Promise((resolve, reject) => {
        deleteFilterRuleByFieldApi(params)
          .then(() => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.getFilterRuleList()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 点击保存按钮
    submitForm(formName) {
      console.log(this.filterForm)
      this.$refs[formName].validate((valid) => {
        if (valid) {
          console.log('submit!')
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveOrUpdateFilterRule()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    saveOrUpdateFilterRule() {
      if (
        this.filterForm.filterType == 0 &&
        this.filterForm.filterContentList.length == 0
      ) {
        return this.$message.error('请添加样本内容')
      }
      let filterContent = this.filterForm.filterContentList
        .filter((item) => {
          return item.filterGuid == '' || !item.filterGuid
        })
        .map((item) => {
          return item.filterContent
        })
      let deleteFieldGuidList = this.deleteSavedContent.map((item) => {
        return item.filterGuid
      })
      let params = {
        oObjGuid: this.resourceId,
        filterFieldGuid: this.filterForm.filterField,
        filterGuid: this.filterForm.filterGuid,
        matchType: this.filterForm.matchType,
        handleWay: this.filterForm.handleWay,
        filterContent:
          this.filterForm.filterType == 0
            ? filterContent
            : [this.filterForm.filterValue + ''],
        deleteFieldGuidList: deleteFieldGuidList,
        type: this.isEdit ? 0 : 1, //0:修改 1:新增
      }
      return new Promise((resolve, reject) => {
        saveOrUpdateFilterRuleApi(params)
          .then(() => {
            this.getFilterRuleList()
            this.$message({
              type: 'success',
              message: '保存成功!',
            })
            this.dialogFormVisible = false
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 点击模态框添加按钮
    addFilterContent() {
      if (!this.filterForm.filterContent) return
      // 判断是否重复添加
      if (this.isReapeat(this.filterForm.filterContent)) {
        return this.$message.error('不可重复添加')
      }
      let obj = {
        filterGuid: '',
        filterContent: this.filterForm.filterContent,
      }
      this.filterForm.filterContentList.push(obj)
    },
    isReapeat(val) {
      let isReapeat
      this.filterForm.filterContentList.map((item) => {
        if (val == item.filterContent) {
          isReapeat = true
        }
      })
      return isReapeat
    },
    // 点击删除按钮
    deleteContent(scope) {
      console.log(scope)
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.confirmDelete(scope)
        })
        .catch(() => {})
    },
    confirmDelete(scope) {
      var index = this.filterForm.filterContentList.indexOf(scope)
      if (index !== -1) {
        this.filterForm.filterContentList.splice(index, 1)
      }
      if (scope.filterGuid) {
        this.deleteSavedContent.push(scope)
      }
    },
    editRow(val) {
      this.isEdit = val
      if (val) {
        if (this.selection.length == 0) {
          return this.$message.error('请选择')
        }
        if (this.selection.length > 1) {
          return this.$message.error('只能编辑单条')
        }
        this.getFilterRule(
          this.selection[0].filterFieldCode,
          this.selection[0].filterFieldGuid
        )
      }

      this.dialogFormVisible = true
    },
  },
}
</script>

<style lang="scss" scoped>
.title-grop {
  div:nth-child(2) {
    margin-right: 8px;
  }
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
.filter-wrapper {
  // border: 1px solid blue;
  max-height: 200px;
  overflow-y: auto;
  padding: 0 10px 10px 10px;
  // background: #f7f9fc;
}
.filter-content {
  // border: 1px solid red;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-top: 10px;
  &:hover {
    color: #00c2de;
  }
  div:first-child {
    flex: 1;
  }
  div:last-child {
    width: 50px;
    text-align: center;
    i {
      // display: block;
      cursor: pointer;
    }
  }
}
</style>
