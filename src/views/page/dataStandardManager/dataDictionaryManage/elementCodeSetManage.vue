<template>
  <div class="element-code-wrap">
    <div class="handle-area mb-m">
      <el-input
        v-model="codeNameInput"
        size="small"
        class="search-input"
        placeholder="请输入代码英文名"
      ></el-input>
      <el-input
        v-model="codeTextInput"
        size="small"
        class="search-input"
        placeholder="请输入代码中文名"
      ></el-input>
      <el-button plain :icon="ElIconSearch" size="small" @click="searchHandle"
        >搜索</el-button
      >
      <div style="float: right">
        <el-button plain size="small" @click="addElementCode">新建</el-button>
        <df-button
          buttonValue="删除"
          buttonType="deleteBut"
          @beforeDelete="beforeDelete"
          @handleDelete="manageDelete"
        ></df-button>
      </div>
    </div>
    <df-base-table
      style="width: 100%"
      :rowEditable="true"
      :rowDeletable="true"
      :showSelection="true"
      :columns="columns"
      :height="tableHeight"
      :data="elementCodeData"
      :pager="pager"
      :loading="loading"
      @handleSizeChange="handleSizeChange"
      @handleCurrentChange="handleCurrentChange"
      @handleSelectionChange="handleSelectionChange"
      @handleOneRowEdit="handleOneRowEdit"
      @handleOneRowDelete="handleOneRowDelete"
    ></df-base-table>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import SimpleButton from '@/components/df-commons/df-button'
import baseTable from '@/components/df-base-table/index'
import {
  getCodeTable,
  delAllSelectCode,
  delCodeTable,
} from '@/api/dataStandardManager/elementCodeSetManage'
export default {
  data() {
    return {
      codeNameInput: '',
      codeTextInput: '',
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 40, 50],
        total: 0,
      },
      loading: false,
      columns: [
        {
          show: true,
          prop: 'serialNum',
          label: '序号',
          width: '50',
        },
        {
          show: true,
          prop: 'codeText',
          label: '代码集中文名',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'codeName',
          label: '代码集英文名',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'parcodeId',
          label: '代码集父ID',
          minWidth: '140',
          align: 'left',
        },
        {
          show: true,
          prop: 'brotherCodeId',
          label: '引用的代码集ID',
          minWidth: '140',
          align: 'left',
        },
      ],
      elementCodeData: [],
      multipleSelection: [],
      ElIconSearch,
    }
  },
  name: 'elementCodeSetManage',
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
  },
  mounted() {
    this.codeNameInput = sessionStorage.getItem('codeName') || ''
    this.getCodeTable()
  },
  methods: {
    getCodeTable() {
      let params = {
        pageSize: this.pager.limit,
        pageIndex: this.pager.pageNo,
        codeName: this.codeNameInput,
        codeText: this.codeTextInput,
        codeId: '',
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getCodeTable(params)
          .then((response) => {
            resolve(response)
            this.loading = false
            this.elementCodeData = response.data.rows
            this.pager.total = response.data.total
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    searchHandle() {
      sessionStorage.removeItem('codeName')
      let codeTextInput = this.codeTextInput.trim()
      this.codeTextInput = codeTextInput
      let codeNameInput = this.codeNameInput.trim()
      this.codeNameInput = codeNameInput
      this.pager.limit = 20
      this.pager.pageNo = 1
      this.getCodeTable()
    },
    handleOneRowEdit(row) {
      var params = {
        codeId: row.codeId,
        codeName: row.codeName,
        codeText: row.codeText,
        parcodeId: row.parcodeId,
        brotherCodeId: row.brotherCodeId,
        flag: 'edit',
      }
      this.$router.push({
        name: 'elementCodeSetConfig',
        query: params,
      })
    },
    handleOneRowDelete(row) {
      this.$confirm('确定要删除这条数据？', '删除', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'error',
      })
        .then(() => {
          this.delCodeTable(row)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    delCodeTable(params) {
      let _this = this
      _this.loading = true
      delCodeTable(JSON.stringify(params))
        .then((response) => {
          _this.loading = false
          _this.$message.success(response.data)
          _this.getCodeTable()
        })
        .catch(() => {
          _this.loading = false
        })
    },
    addElementCode() {
      this.$router.push({
        name: 'elementCodeSetConfig',
        query: {
          flag: 'add',
        },
      })
    },
    manageDelete() {
      let params = this.multipleSelection,
        _this = this
      _this.loading = true
      delAllSelectCode(JSON.stringify(params))
        .then((response) => {
          _this.loading = false
          _this.$message.success(response.data)
          _this.getCodeTable()
        })
        .catch(() => {
          _this.loading = false
        })
    },
    beforeDelete(callBack) {
      if (this.multipleSelection.length <= 0) {
        this.$message.warning('请至少选择一条数据进行操作')
        callBack(false)
        return
      }
      callBack(true)
    },
    handleSizeChange(size) {
      this.pager.limit = size
      this.getCodeTable()
    },
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.getCodeTable()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
  },
  watch: {
    codeNameInput() {
      sessionStorage.removeItem('codeName')
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 214
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.element-code-wrap {
  padding: 15px;
  .handle-area {
    .search-input {
      width: 150px;
      display: inline-block;
      margin-right: 3px;
    }
  }
}
</style>
