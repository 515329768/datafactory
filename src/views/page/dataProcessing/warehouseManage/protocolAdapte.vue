<template>
  <div>
    <el-dialog
      :title="`【${fieldRowData.fieldEngName}(${fieldRowData.code})】平台协议适配`"
      v-model="isShow"
      :close-on-click-modal="false"
      width="800px"
      @close="closeDialog"
    >
      <div>
        <div class="searchBar">
          <simple-search
            ref="simpleSearch"
            placehodlerContent="请输入字段原值关键字"
            @search="searchHandle"
            class="mb-m"
          ></simple-search>
          <el-button size="mini" plain @click="handleAdd">新增</el-button>
        </div>
        <el-form :model="formData" ref="ruleForm" size="mini">
          <el-table
            class="table-lined mb-m"
            ref="multipleTable"
            border
            :data="formData.fieldTableData"
            tooltip-effect="light"
            :height="tableHeight"
            style="width: 100%"
          >
            <el-table-column
              type="index"
              label="序号"
              align="center"
              width="50"
            ></el-table-column>
            <el-table-column
              min-width="120"
              prop="src"
              label="字段原值"
              :render-header="addRedStar"
            >
              <template #default="scope">
                <el-form-item
                  :prop="`fieldTableData.${scope.$index}.src`"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                  :inline-message="true"
                >
                  <el-input
                    v-model="scope.row.src"
                    size="mini"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column
              min-width="120"
              prop="target"
              label="转换后的值"
              :render-header="addRedStar"
            >
              <template #default="scope">
                <el-form-item
                  :prop="`fieldTableData.${scope.$index}.target`"
                  :rules="[
                    { required: true, message: '请选择', trigger: 'change' },
                  ]"
                  :inline-message="true"
                >
                  <el-input
                    v-model="scope.row.target"
                    size="mini"
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column
              min-width="120"
              prop="memo"
              show-overflow-tooltip
              label="备注说明"
              align="left"
            >
              <template #default="scope">
                <el-input
                  v-model="scope.row.memo"
                  size="mini"
                  placeholder="请输入"
                ></el-input>
              </template>
            </el-table-column>
            <el-table-column
              width="120"
              show-overflow-tooltip
              label="操作"
              align="center"
            >
              <template #default="scope">
                <el-link
                  type="primary"
                  :underline="false"
                  @click="handleDelete(scope.row)"
                  >删除</el-link
                >
              </template>
            </el-table-column>
          </el-table>
        </el-form>
      </div>
      <template #footer><span class="dialog-footer">
        <el-button @click="closeDialog">取消</el-button>
        <el-button type="primary" @click="savePlatformFieldAdapter"
          >确定</el-button
        >
      </span></template>
    </el-dialog>
  </div>
</template>

<script>
import uuidv1 from 'uuid/v1'
import SimpleSearch from '@/components/commons/simplesearch'
import {
  platformFieldAdapterList,
  savePlatformFieldAdapter,
} from '@/api/dataProcessing/warehouseManage'
export default {
  name: 'fieldInfo',
  props: {
    dialogVisible: Boolean,
    rowData: Object,
    fieldRowData: Object,
  },
  components: {
    'simple-search': SimpleSearch,
  },
  data() {
    return {
      isShow: this.dialogVisible,
      formData: {
        fieldData: [],
        fieldTableData: [],
      },
    }
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 390 + 'px'
    },
  },
  watch: {
    dialogVisible(val) {
      this.isShow = val
      if (val) {
        this.platformFieldAdapterList()
      }
    },
  },
  methods: {
    platformFieldAdapterList() {
      let params = {
        pfrGuid: this.rowData.pfrGuid,
        pfrfGuid: this.fieldRowData.fieldGuid,
      }
      return new Promise((resolve, reject) => {
        platformFieldAdapterList(params)
          .then((res) => {
            this.formData.fieldData = res.data || []
            this.formData.fieldTableData = this.formData.fieldData
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    searchHandle(val) {
      if (!val) {
        this.formData.fieldTableData = this.formData.fieldData
      } else {
        this.formData.fieldTableData = this.formData.fieldData.filter(
          (item) => {
            if (item.src && item.src.indexOf(val) > -1) {
              return item
            }
          }
        )
      }
    },
    clearSearchHandle() {
      this.$refs.simpleSearch.clearInputVal()
    },
    handleAdd() {
      this.formData.fieldTableData.push({
        src: '',
        target: '',
        memo: '',
        pffaGuid: uuidv1(),
      })
    },
    handleDelete(row) {
      this.$confirm('是否确定删除这条内容?', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.formData.fieldData = this.formData.fieldTableData.filter(
            (item) => item.pffaGuid != row.pffaGuid
          )
          this.formData.fieldTableData = this.formData.fieldTableData.filter(
            (item) => item.pffaGuid != row.pffaGuid
          )
        })
        .catch(() => {})
    },
    addRedStar(h, { column }) {
      return [
        h('span', { style: 'color: red' }, '* '),
        h('span', '' + column.label),
      ]
    },

    // 保存适配信息
    savePlatformFieldAdapter() {
      // 必填校验
      let flag = true
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          flag = true
        } else {
          flag = false
          console.log('error submit!!')
          return false
        }
      })
      if (!flag) return
      let params = {
        pfrGuid: this.rowData.pfrGuid,
        pfrfGuid: this.fieldRowData.fieldGuid,
        adapters: this.formData.fieldData,
        oObjGuid: this.$route.query.oObjGuid,
      }
      return new Promise((resolve, reject) => {
        savePlatformFieldAdapter(params)
          .then((res) => {
            this.closeDialog()
          })
          .catch((err) => {
            reject(err)
          })
      })
    },
    closeDialog() {
      this.clearSearchHandle()
      this.formData.fieldData = []
      this.formData.fieldTableData = []
      this.isShow = false
      this.$emit('update:dialogVisible', false)
    },
  },
}
</script>

<style lang="scss" scoped>
.searchBar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.el-col {
  height: 36px;
  line-height: 36px;
}
.form-label {
  display: inline-block;
  width: 120px;
  text-align: right;
  margin-right: 5px;
}
:deep(.el-table .cell){
  .el-form-item.el-form-item--mini {
    margin-top: 0px !important;
    margin-bottom: 0px !important;
  }
}
</style>
