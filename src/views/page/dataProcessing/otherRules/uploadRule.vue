<template>
  <div>
    <div class="gro-wrapper">
      <div class="title-grop">
        <span style="color: #303133; font-weight: bold"
          >实体文件上传规则信息</span
        >
        <el-button plain
          
          @click="viewDetail(null)"
          size="small"
          title="新增"><el-icon><Plus /></el-icon></el-button>
      </div>
      <div>
        <el-table
          :data="tableData"
          max-height="300"
          border
          style="border-bottom: 1px solid #dcdfe6"
          class="table-lined"
          tooltip-effect="light"
        >
          <el-table-column
            min-width="120"
            prop="storeTypeName"
            label="存储类型"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="groupId"
            label="存储群组"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="compareTypeName"
            label="比较类型"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="limit"
            label="文件阀值（B）"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column
            min-width="120"
            prop="filterTypeName"
            label="名单类型"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column min-width="120" prop="suffix" label="后缀列表">
            <template #default="scope">
              <span
                style="padding: 0 5px"
                v-for="(item, index) in scope.row.suffix"
                :key="index"
              >
                {{ item.name }}
                <span v-if="index != scope.row.suffix.length - 1">,</span>
              </span>
            </template>
          </el-table-column>
          <el-table-column width="100" label="操作">
            <template #default="scope">
              <el-icon class="icon-op"><el-icon-edit /></el-icon>
              <el-icon class="icon-op"><el-icon-delete /></el-icon>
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
      :title="rowObj === null ? '新增' : '编辑'"
      v-model="dialogFormVisible"
      width="580px"
      :close-on-click-modal="this.$store.state.dialogClose"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        size="small"
        :inline="true"
        label-width="180px"
      >
        <el-form-item label="存储类型：" prop="storeType">
          <el-select
            v-model="ruleForm.storeType"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in storeTypeList"
              :key="index"
              :label="item.value"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="存储群组："
          prop="groupId"
          v-if="
            getName(ruleForm.storeType, 'storeTypeList', 'id', 'value') !==
            'KAFKA'
          "
        >
          <el-select
            v-model="ruleForm.groupId"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in storeGroups"
              :key="index"
              :label="item.value"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="比较方式：" prop="compareType">
          <el-select
            v-model="ruleForm.compareType"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in compareTypeList"
              :key="index"
              :label="item.name"
              :value="item.id"
            ></el-option>
          </el-select>
          <!--          <div class="form-tooltip">单位：(KB)</div>-->
        </el-form-item>
        <el-form-item label="上传阈值：" prop="limit">
          <el-input
            v-model.number="ruleForm.limit"
            placeholder="请输入"
            filterable
            clearable
            style="width: 200px"
          ></el-input>
          <el-popover
            placement="right"
            trigger="hover"
            style="margin-left: 5px; margin-top: 1px"
          >
            <div>单位：(B)</div>
            <el-icon style="font-size: 16px"><el-icon-question /></el-icon>
          </el-popover>
        </el-form-item>
        <el-form-item label="名单类型：" prop="filterType">
          <el-select
            v-model="ruleForm.filterType"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in fileTypeList"
              :key="index"
              :label="item.name"
              :value="item.id"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item
          label="文件后缀："
          prop="fileSuffix"
          v-if="ruleForm.filterType !== 0"
        >
          <el-select
            multiple
            allow-create
            default-first-option
            v-model="ruleForm.fileSuffix"
            placeholder="请选择"
            filterable
            clearable
            style="width: 200px"
          >
            <el-option
              v-for="(item, index) in fileSuffixList"
              :key="index"
              :label="item.name"
              :value="item.type"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer><div class="dialog-footer">
        <el-button plain @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >保 存</el-button
        >
      </div></template>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  Edit as ElIconEdit,
  Delete as ElIconDelete,
  QuestionFilled as ElIconQuestion,
} from '@element-plus/icons'
import {
  fileUploadInfoListApi,
  fileUploadStoreTypeEnumApi,
  storeGroupsApi,
  fileUploadFilterTypeEnumApi,
  compareTypeEnumApi,
  saveFileUploadInfoApi,
  deleteFileUploadInfoApi,
  fileSuffixEnumApi,
} from '@/api/dataProcessing/otherRules'
export default {
  components: {
    ElIconEdit,
    ElIconDelete,
    ElIconQuestion,
  },
  name: 'uploadRule',
  data() {
    return {
      dialogFormVisible: false,
      tableData: [],
      ruleForm: {
        meiGuid: '',
        storeType: '',
        groupId: '',
        fileSuffix: [],
        compareType: 1,
        limit: '',
        filterType: 0,
      },
      rules: {
        storeType: [
          {
            // type: ["number", "string"],
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        groupId: [
          {
            // type: "number",
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        fileSuffix: [
          {
            type: 'array',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        compareType: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
        limit: [
          {
            type: 'number',
            required: true,
            message: '请输入数字',
            tigger: 'blur',
          },
        ],
        filterType: [
          {
            type: 'number',
            required: true,
            message: '请选择',
            tigger: 'change',
          },
        ],
      },
      rowObj: null,
      storeTypeList: [], //存储类型枚举
      storeGroups: [], //存储类型群组枚举
      fileSuffixList: [], //文件后缀枚举
      fileTypeList: [], //名单类型枚举
      compareTypeList: [], //比较方式枚举
      fileSuffixListArray: [],
      suffixListArray: [],
    }
  },
  props: ['objectId'],
  watch: {
    dialogFormVisible(val) {
      if (val) {
        this.getstoreTypeEnum()
        this.getfileSuffixEnum()
        this.getfileUploadFilterType()
        this.getcompareTypeEnum()
      } else {
        console.log('11111111111111111111')
        this.$refs.ruleForm.resetFields()
      }
    },
    storeType(val) {
      console.log('------------------------')
      if (val !== '') {
        this.getstoreGroups(val)
      } else {
        this.storeGroups = []
        this.ruleForm.groupId = ''
      }
    },
    objectId(val) {
      if (val === '') {
        this.tableData = []
        return
      }
      this.getfileUploadInfoList()
    },
  },
  computed: {
    storeType() {
      return this.ruleForm.storeType
    },
  },
  created() {
    if (this.objectId === '') return
    this.getfileUploadInfoList()
  },
  mounted() {},
  methods: {
    getImageUrl,
    // 实体文件上传规则列表
    getfileUploadInfoList() {
      let params = {
        oObjGuid: this.objectId,
      }
      return new Promise((resolve, reject) => {
        fileUploadInfoListApi(params)
          .then((res) => {
            this.tableData = res.data || []
            resolve()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 存储类型枚举
    getstoreTypeEnum() {
      return new Promise((resolve, reject) => {
        fileUploadStoreTypeEnumApi()
          .then((res) => {
            this.storeTypeList = res.data
            resolve()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 存储类型群组
    getstoreGroups(type) {
      let params = {
        type: type,
      }
      return new Promise((resolve, reject) => {
        storeGroupsApi(params)
          .then((res) => {
            this.storeGroups = res.data
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 文件后缀枚举
    getfileSuffixEnum() {
      return new Promise((resolve, reject) => {
        fileSuffixEnumApi()
          .then((res) => {
            console.log(res)
            let fileSuffixListArray = []
            this.fileSuffixList = res.data || []
            this.fileSuffixList.forEach((element) => {
              fileSuffixListArray.push(element.type)
            })
            this.fileSuffixListArray = fileSuffixListArray
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 名单类型枚举
    getfileUploadFilterType() {
      return new Promise((resolve, reject) => {
        fileUploadFilterTypeEnumApi()
          .then((res) => {
            this.fileTypeList = res.data
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 比较方式枚举
    getcompareTypeEnum() {
      return new Promise((resolve, reject) => {
        compareTypeEnumApi()
          .then((res) => {
            this.compareTypeList = res.data
            resolve()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 点击保存按钮表单校验
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$confirm('是否保存?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
          })
            .then(() => {
              this.saveFileUploadInfo()
            })
            .catch(() => {})
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    getAllSuffixList() {
      let suffixListArray = []
      this.ruleForm.fileSuffix.forEach((element) => {
        if (this.fileSuffixListArray.includes(element)) {
          this.fileSuffixList.forEach((ele) => {
            if (element == ele.type) {
              suffixListArray.push(ele)
            }
          })
        } else {
          let obj = {}
          obj.type = element
          obj.name = element
          obj.selectVal = false
          suffixListArray.push(obj)
        }
      })
      this.suffixListArray = suffixListArray
      console.log(suffixListArray)
    },
    saveFileUploadInfo() {
      this.getAllSuffixList()
      let params = {
        oObjGuid: this.objectId,
        compareType: this.ruleForm.compareType,
        compareTypeName: this.getName(
          this.ruleForm.compareType,
          'compareTypeList',
          'id',
          'name'
        ),
        filterType: this.ruleForm.filterType,
        filterTypeName: this.getName(
          this.ruleForm.filterType,
          'fileTypeList',
          'id',
          'name'
        ),
        groupId: this.ruleForm.groupId,
        limit: this.ruleForm.limit,
        meiGuid: this.ruleForm.meiGuid,
        storeType: parseInt(this.ruleForm.storeType),
        storeTypeName: this.getName(
          this.ruleForm.storeType,
          'storeTypeList',
          'id',
          'value'
        ),
        suffix: this.suffixListArray,
      }
      console.log(params)
      return new Promise((resolve, reject) => {
        saveFileUploadInfoApi(params)
          .then((res) => {
            console.log(res)
            this.getfileUploadInfoList()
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
    // 点击编辑按钮
    viewDetail(row) {
      this.dialogFormVisible = true
      this.ruleForm.fileSuffix = []
      this.$nextTick(() => {
        this.rowObj = row || null
        console.log(row)
        if (row === null) return

        this.ruleForm.meiGuid = row.meiGuid
        this.ruleForm.storeType = row.storeType.toString()
        this.ruleForm.groupId = row.groupId
        let fileSuffix = []
        row.suffix.forEach((element) => {
          fileSuffix.push(element.type)
        })

        this.ruleForm.fileSuffix = fileSuffix
        this.ruleForm.compareType = row.compareType
        this.ruleForm.limit = row.limit
        this.ruleForm.filterType = row.filterType
        console.log(this.ruleForm)
      })
    },
    // 表格删除按钮
    deleteRow(row) {
      this.$confirm('是否继续删除操作?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'error',
      })
        .then(() => {
          this.deleteFileUploadInfo(row)
        })
        .catch(() => {})
    },
    // 发送删除请求
    deleteFileUploadInfo(row) {
      let params = {
        oObjGuid: this.objectId,
        meiGuid: row.meiGuid,
        storeType: row.storeType,
      }
      console.log(params)
      console.log(row)
      return new Promise((resolve, reject) => {
        deleteFileUploadInfoApi(params)
          .then((res) => {
            console.log(res)
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.getfileUploadInfoList()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    // 根据数据字典id获取名称
    getName(val, listName, id, name) {
      let str
      this[listName].map((item) => {
        if (val == item[id]) {
          str = item[name]
        }
      })
      return str
    },
  },
}
</script>

<style lang="scss" scoped>
.title-grop {
  padding: 10px 0;
  font-size: 14px;
  color: #303133;
  display: -ms-flexbox;
  display: flex;
  -ms-flex-pack: justify;
  justify-content: space-between;
}
:deep(.el-form-item__label){
  min-width: 120px;
  text-align: right;
}
</style>
