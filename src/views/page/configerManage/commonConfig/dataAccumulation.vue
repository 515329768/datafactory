<template>
  <div class="dataAccumulation">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <df-search
          ref="simpleSearch"
          placehodlerContent="请输入规则名称"
          @search="search"
          @handleEnterKey="search"
        ></df-search>
      </div>
      <div>
        <el-button plain size="small" @click="add">新增</el-button>
        <el-button
          plain
          size="small"
          :disabled="checkedRows.length !== 1"
          @click="edit"
          >编辑</el-button
        >
        <el-button
          plain
          size="small"
          :disabled="checkedRows.length === 0"
          @click="del"
          >删除</el-button
        >
      </div>
    </div>
    <div class="table-list">
      <df-base-table
        ref="baseTable"
        :showSelection="true"
        :isIndex="true"
        :columns="columns"
        :data="tableData"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        @handleSelectionChange="handleSelectionChange"
        @textClickHandle="textClickHandle"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
      ></df-base-table>
    </div>
    <div class="dialog-common">
      <el-dialog
        :title="dialogTitle"
        v-model="dataAccumulationVisible"
        :close-on-click-modal="false"
        width="800px"
        @close="closeDialog"
      >
        <el-form :model="form" ref="form" size="small">
          <el-form-item
            label="数据名称:"
            :label-width="formLabelWidth"
            prop="dataName"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
          >
            <el-input v-model="form.dataName"></el-input>
          </el-form-item>
          <el-form-item
            label="数据中心:"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            :label-width="formLabelWidth"
            prop="dataCenter"
          >
            <el-input v-model="form.dataCenter"></el-input>
          </el-form-item>
          <el-form-item
            label="数据仓库:"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            :label-width="formLabelWidth"
            prop="dataCenter2"
          >
            <el-input v-model="form.dataCenter2"></el-input>
          </el-form-item>
          <el-form-item
            label="启用状态:"
            :label-width="formLabelWidth"
            prop="status"
          >
            <el-radio-group v-model="form.status">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
          <!-- <el-form-item label="消费主体:" :label-width="formLabelWidth" prop="status"><el-input v-model="form.dataCenter"></el-input></el-form-item>
                      <el-form-item label="消费组名:" :label-width="formLabelWidth" prop="status"><el-input v-model="form.dataCenter"></el-input></el-form-item>-->

          <el-form-item
            label="偏移量警告阈值:"
            label-width="140px"
          ></el-form-item>
          <el-form-item
            label="一般:"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            :label-width="formLabelWidth"
            prop="offset1"
          >
            <el-input v-model="form.offset1"></el-input>
          </el-form-item>
          <el-form-item
            label="警告:"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            :label-width="formLabelWidth"
            prop="offset2"
          >
            <el-input v-model="form.offset2"></el-input>
          </el-form-item>
          <el-form-item
            label="严重:"
            :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            :label-width="formLabelWidth"
            prop="offset3"
          >
            <el-input v-model="form.offset3"></el-input>
          </el-form-item>
          <el-form-item
            label="备注:"
            :label-width="formLabelWidth"
            prop="message"
          >
            <el-input type="textarea" v-model="form.message"></el-input>
          </el-form-item>
        </el-form>
        <template #footer><span class="dialog-footer">
          <el-button @click="closeDialog">取 消</el-button>
          <template>
            <el-button
              v-if="dialogTitle === '添加'"
              type="primary"
              @click="addForm"
              >提 交</el-button
            >
            <el-button
              v-if="dialogTitle === '编辑'"
              type="primary"
              @click="editForm"
              >保 存</el-button
            >
          </template>
        </span></template>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import SimpleButton from '@/components/df-commons/df-button'
import SimpleSearch from '@/components/df-commons/df-search'
import BaseTable from '@/components/df-base-table/index'
import { del, add, edit, fetchTable } from './fekerTableData'

export default {
  name: 'dataAccumulationMonitoring',
  components: {
    SimpleButton,
    BaseTable,
    SimpleSearch,
  },
  data() {
    return {
      searchStr: '',
      dialogTitle: '',
      dataAccumulationVisible: false,
      columns: [
        {
          show: true,
          prop: 'dataName',
          label: '数据名称',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'dataCenter',
          label: '数据中心',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'dataCenter2',
          label: '数据仓库',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'status',
          label: '启用状态',
          minWidth: '100',
          align: 'center',
        },
        {
          show: true,
          prop: 'offset1',
          label: '偏移量阈值(一般)',
          minWidth: '160',
          align: 'center',
        },
        {
          show: true,
          prop: 'offset2',
          label: '偏移量阈值(警告)',
          minWidth: '160',
          align: 'center',
        },
        {
          show: true,
          prop: 'offset3',
          label: '偏移量阈值(严重)',
          minWidth: '160',
          align: 'center',
        },
        {
          show: true,
          prop: 'message',
          label: '备注',
          minWidth: '200',
          align: 'left',
        },
      ],
      tableData: [],
      loading: false,
      checkedRows: [],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      formLabelWidth: '120px',
      form: {
        dataName: '',
        dataCenter: '',
        dataCenter2: '',
        status: 1,
        offset1: '',
        offset2: '',
        offset3: '',
        message: '',
      },
    }
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
  },
  created() {
    this.searchTable()
  },
  methods: {
    search(val) {
      this.pager.pageNo = 1
      this.searchStr = val
      this.searchTable()
    },
    searchTable() {
      console.log('searchTable 模拟数据')
      this.loading = true
      fetchTable().then((res) => {
        console.log(res)
        this.tableData = res
        this.loading = false
      })
    },
    add() {
      this.dataAccumulationVisible = true
      this.dialogTitle = '添加'
    },
    edit() {
      this.form = this.checkedRows[0]
      this.dataAccumulationVisible = true
      this.dialogTitle = '编辑'
    },
    del() {
      this.delTableData()
    },
    delTableData() {
      this.loading = true
      del(this.checkedRows).then((res) => {
        this.searchTable()
        this.loading = false
        this.checkedRows = []
      })
    },
    closeDialog() {
      this.dataAccumulationVisible = false
      this.dialogTitle = ''
      this.$refs.form.resetFields()
    },
    addForm() {
      console.log('addForm')
      this.$refs.form.validate((valid) => {
        if (valid) {
          add(this.form)
            .then((res) => {
              this.searchTable()
            })
            .finally(() => {
              this.closeDialog()
            })
        }
      })
    },
    editForm() {
      console.log('editForm')
      this.$refs.form.validate((valid) => {
        if (valid) {
          edit(this.form)
            .then((res) => {
              this.searchTable()
            })
            .finally(() => {
              this.closeDialog()
            })
        }
      })
    },
    handleSelectionChange(checkedRows) {
      this.checkedRows = checkedRows
    },
    textClickHandle() {},
    handleSizeChange() {},
    handleCurrentChange() {},
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dataAccumulation {
  padding: 15px;
  height: 100%;
  overflow: hidden;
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
  .dialog-title {
    display: inline-block;
    font-size: 14px;
    padding-left: 10px;
    border-left: 4px solid $mainColor;
    color: #606266;
    margin-bottom: 8px;
    margin-left: 10px;
  }
  .dialogContainer {
    padding: 10px;
    & > span {
      display: inline-block;
      height: 54px;
      vertical-align: top;
      margin-right: 15px;
    }
  }
  .form-content {
    width: 100%;
    margin: 0 auto;
  }
  .blue-box {
    .pointer-box {
      cursor: pointer;
      margin: 0 5px;
      font-size: 14px;
      &:hover {
        color: $mainColor;
      }
    }
  }
}
</style>
