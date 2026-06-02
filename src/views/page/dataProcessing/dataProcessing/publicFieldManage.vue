<template>
  <div class="page-dealwrapper">
    <div class="page-title">
      <div>公共字段处理规则管理</div>
    </div>
    <div class="page-content">
      <div class="mb-m">
        <el-input
          placeholder="请输入"
          v-model="searchVal"
          debounce="1000"
          clearable
          size="small"
          style="width: 220px; margin-right: 10px"
          @keyup.enter.native="searchHandle"
        ></el-input>
        <el-button
          type="primary"
          size="small"
          @click="searchHandle"
          class="el-icon-search"
        >
          搜索</el-button
        >
        <el-button
          type="primary"
          size="small"
          @click="
            dialogFormVisible = true
            publicForm.update = false
          "
          style="float: right"
          >新增</el-button
        >
      </div>
      <el-table
        class="my-table"
        :data="publicTableData"
        border
        v-loading="loading"
      >
        <el-table-column
          type="index"
          width="60"
          align="center"
          label="序号"
        ></el-table-column>
        <el-table-column
          prop="chiName"
          label="中文名"
          min-width="200"
        ></el-table-column>
        <el-table-column
          prop="engName"
          label="英文名"
          min-width="200"
        ></el-table-column>
        <el-table-column
          prop="fieldCode"
          label="数据元唯一编码"
          min-width="200"
        ></el-table-column>
        <el-table-column
          prop="internCode"
          label="数据元内部标识符"
          min-width="200"
        ></el-table-column>
        <el-table-column
          prop="defaultVal"
          label="缺省值"
          min-width="200"
        ></el-table-column>
        <el-table-column
          prop="fixVal"
          label="固定值"
          min-width="200"
        ></el-table-column>
        <el-table-column label="操作" align="center" width="160">
          <template slot-scope="scope">
            <el-icon class="my-icon"><el-icon-edit /></el-icon>
            <el-icon class="my-icon" style="margin-left: 20px"
              ><el-icon-delete
            /></el-icon>
          </template>
        </el-table-column>
      </el-table>
      <div style="padding-top: 10px; text-align: right; height: 46px">
        <mixin-page
          :total="total"
          :currentPage="currentPage"
          :pageSize="pageSize"
          :pageSizes="[10, 20, 50]"
          eventName="getCommonFieldList"
          @handleSizeChange="handleSizeChange"
          @handleCurrentChange="handleCurrentChange"
        ></mixin-page>
      </div>
    </div>

    <el-dialog
      :title="publicForm.update ? '编辑' : '新增'"
      :visible.sync="dialogFormVisible"
      width="550px"
      :close-on-click-modal="false"
      @close="cancelDialog"
    >
      <el-form :model="publicForm" ref="publicForm" label-width="120px">
        <el-form-item
          label="中文名："
          prop="chiName"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]"
        >
          <el-select
            v-model="publicForm.chiName"
            filterable
            remote
            :reserve-keyword="false"
            placeholder="请输入"
            :remote-method="getCommonFieldsInfoFn"
            :loading="dialogLoading"
            @change="fieldNameChange"
            :disabled="publicForm.update"
            @focus.stop="getCommonFieldsInfoFn()"
            size="small"
            style="width: 300px"
          >
            <el-option
              v-for="item in fieldsNameList"
              :key="`${item.chiName}(${item.fieldCode})`"
              :label="`${item.chiName}(${item.fieldCode})`"
              :value="item.chiName"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="英文名：">
          <el-input
            v-model="publicForm.engName"
            disabled
            size="small"
            style="width: 300px"
          ></el-input>
        </el-form-item>
        <el-form-item label="缺省值：">
          <el-select
            v-model="defaultValSelect"
            @change="publicForm.defaultVal = ''"
            placeholder="请选择"
            clearable
            size="small"
            style="width: 150px"
          >
            <el-option label="常量值" :value="1"></el-option>
            <el-option label="按规则生成" :value="2"></el-option>
          </el-select>
          <el-input
            v-if="defaultValSelect == 1"
            v-model="publicForm.defaultVal"
            clearable
            size="small"
            style="width: 150px"
          ></el-input>
          <el-select
            v-else
            v-model="publicForm.defaultVal"
            placeholder="请选择"
            filterable
            clearable
            size="small"
            style="width: 150px"
          >
            <el-option
              v-for="item in ruleList"
              :key="item.describeId"
              :label="item.describeValue"
              :value="item.describeValue"
            ></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="固定值：">
          <el-select
            v-model="fixValSelect"
            @change="publicForm.fixVal = ''"
            placeholder="请选择"
            filterable
            clearable
            size="small"
            style="width: 150px"
          >
            <el-option label="常量值" :value="1"></el-option>
            <el-option label="按规则生成" :value="2"></el-option>
          </el-select>
          <el-input
            v-if="fixValSelect == 1"
            v-model="publicForm.fixVal"
            clearable
            size="small"
            style="width: 150px"
          ></el-input>
          <el-select
            v-else
            v-model="publicForm.fixVal"
            placeholder="请选择"
            filterable
            clearable
            size="small"
            style="width: 150px"
          >
            <el-option
              v-for="item in ruleList"
              :key="item.describeId"
              :label="item.describeValue"
              :value="item.describeValue"
            ></el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button plain @click="cancelDialog">取 消</el-button>
        <el-button type="primary" @click="saveDialog">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { Edit as ElIconEdit, Delete as ElIconDelete } from '@element-plus/icons'
import { debounce } from '../common/debounce'
import mixinPage from '../mixins/pagination.vue'
import { mixin } from '../mixins/pagination.js'
import {
  getCommonFieldList,
  getCommonFieldsInfo,
  getDefaultFixValueEnum,
  deleteFieldRule,
  saveFieldRule,
} from '@/api/dataProcessing/dataProcessing'
import { getDefaultOrFixedValueEnum } from '@/api/dataProcessing/creatMap'

export default {
  components: {
    mixinPage,
    ElIconEdit,
    ElIconDelete,
  },
  name: 'publicFieldManage',
  mixins: [mixin],
  data() {
    return {
      loading: false,
      publicTableData: [],
      pageSize: 10,
      searchVal: '',
      dialogFormVisible: false,
      publicForm: {
        chiName: '',
        engName: '',
        fieldCode: '',
        internCode: '',
        defaultVal: '',
        fixVal: '',
        update: false,
      },
      defaultValSelect: '',
      fixValSelect: '',
      fieldsNameList: [],
      ruleList: [],
      dialogLoading: false,
      defaultObj: {},
    }
  },
  created() {
    this.getCommonFieldList()
    this.getDefaultFixValueEnum()
  },
  mounted() {},
  methods: {
    async initFn() {
      await this.getDefaultOrFixedValueEnumFn()
      this.getCommonFieldList()
      this.getDefaultFixValueEnum()
    },
    getDefaultOrFixedValueEnumFn() {
      return new Promise((resolve) => {
        getDefaultOrFixedValueEnum()
          .then((res) => {
            let brr = res.data || []
            let obj = {}
            brr.forEach((item) => {
              obj[item.value] = item.value2
            })
            this.defaultObj = obj
            resolve()
          })
          .catch(() => {
            resolve()
          })
      })
    },

    searchHandle() {
      this.currentPage = 1
      this.getCommonFieldList()
    },
    // 获取公共字段列表接口
    getCommonFieldList() {
      this.loading = true
      let params = {
        content: this.searchVal,
        pageSize: this.pageSize,
        pageNo: this.currentPage,
      }
      return new Promise((resolve, reject) => {
        getCommonFieldList(params)
          .then((res) => {
            this.publicTableData =
              res.data &&
              res.data.commonFieldListInfo &&
              res.data.commonFieldListInfo.commonFieldList
                ? res.data.commonFieldListInfo.commonFieldList
                : []
            this.total =
              res.data && res.data.commonFieldListInfo
                ? res.data.commonFieldListInfo.total || 0
                : 0

            this.loading = false
          })
          .catch((err) => {
            this.loading = false
            reject(err)
          })
      })
    },

    getCommonFieldsInfoFn: debounce(function (query) {
      this.dialogLoading = true
      let params = {
        field: query || '',
      }
      getCommonFieldsInfo(params)
        .then((res) => {
          this.fieldsNameList = res.data || []
          this.dialogLoading = false
        })
        .catch(() => {
          this.fieldsNameList = []
          this.dialogLoading = false
        })
    }),

    fieldNameChange(val) {
      if (val) {
        let select = this.fieldsNameList.filter((item) => item.chiName == val)
        this.publicForm.engName = (select[0] && select[0].engName) || ''
        this.publicForm.fieldCode = (select[0] && select[0].fieldCode) || ''
        this.publicForm.internCode = (select[0] && select[0].internCode) || ''
      }
    },

    getDefaultFixValueEnum() {
      return new Promise((resolve, reject) => {
        getDefaultFixValueEnum()
          .then((res) => {
            this.ruleList = res.data || []
          })
          .catch((err) => {
            reject(err)
          })
      })
    },

    handleEdit(row) {
      this.dialogFormVisible = true
      this.publicForm.update = true
      this.$nextTick(() => {
        this.publicForm.chiName = row.chiName
        this.publicForm.engName = row.engName
        this.publicForm.fieldCode = row.fieldCode
        this.publicForm.internCode = row.internCode
        this.publicForm.defaultVal = row.defaultVal
        this.publicForm.fixVal = row.fixVal
        if (!this.fieldsNameList.some((item) => item.chiName == row.chiName)) {
          this.fieldsNameList.push({
            chiName: row.chiName,
            engName: row.engName,
            fieldCode: row.fieldCode,
            internCode: row.internCode,
          })
        }
        this.defaultValSelect = this.ruleList.some(
          (item) => item.describeValue === row.defaultVal
        )
          ? 2
          : 1
        this.fixValSelect = this.ruleList.some(
          (item) => item.describeValue === row.fixVal
        )
          ? 2
          : 1
      })
    },

    handleDelete(row) {
      this.$confirm('是否继续删除操作?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        closeOnClickModal: false,
        type: 'warning',
      })
        .then(() => {
          let params = {
            engName: row.engName,
            fieldCode: row.fieldCode,
          }
          return new Promise((resolve, reject) => {
            deleteFieldRule(params)
              .then(() => {
                this.$message({
                  type: 'success',
                  message: '删除成功',
                })
                this.getCommonFieldList()
              })
              .catch((err) => {
                reject(err)
              })
          })
        })
        .catch(() => {})
    },

    saveDialog() {
      this.$refs.publicForm.validate((valid) => {
        if (valid) {
          // if (!this.publicForm.defaultVal && !this.publicForm.fixVal) {
          //   this.$message({
          //     type: "error",
          //     message: "缺省值和固定值不允许都为空!",
          //   });
          //   return;
          // }
          return new Promise((resolve, reject) => {
            saveFieldRule(this.publicForm)
              .then(() => {
                this.cancelDialog()
                this.getCommonFieldList()
              })
              .catch((err) => {
                reject(err)
              })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    cancelDialog() {
      this.$refs.publicForm && this.$refs.publicForm.resetFields()
      Object.assign(this.publicForm, {
        chiName: '',
        engName: '',
        fieldCode: '',
        internCode: '',
        defaultVal: '',
        fixVal: '',
        update: false,
      })
      this.defaultValSelect = ''
      this.fixValSelect = ''
      this.dialogFormVisible = false
    },
  },
}
</script>

<style lang="scss" scoped>
.page-content {
  padding: 20px;
}
</style>
