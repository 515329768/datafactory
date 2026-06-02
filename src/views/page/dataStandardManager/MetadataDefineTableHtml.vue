<template>
  <div class="metadata-table-container">
    <div class="hand-box mb-m">
      <div>
        <el-button @click="onExport" class="handlerButton">导出</el-button>
      </div>
      <div class="search-groups">
        <el-input
          v-model="searchForm.fieldId"
          placeholder="请输入元素编码"
          size="small"
        ></el-input>
        <el-input
          v-model="searchForm.columnName"
          placeholder="请输入数据库列名"
          size="small"
        ></el-input>
        <el-input
          v-model="searchForm.fieldChineseName"
          placeholder="请输入中文字段名"
          size="small"
        ></el-input>
        <el-button
          size="small"
          class="search-btn"
          @click="searchMetadataDefineTable"
          >搜索</el-button
        >
      </div>
    </div>
    <div>
      <baseTable
        :columns="columns"
        :data="metaDataTableList"
        :pager="pager"
        :loading="loading"
        :height="tableHeight"
        @handleSizeChange="handleSizeChange"
        @handleCurrentChange="handleCurrentChange"
        @textClickHandle="textClickHandle"
        @sortChangeTable="sortChangeTable"
      >
        <el-table-column
          slot="table_oper"
          width="90"
          align="center"
          label="关联表"
        >
          <template slot-scope="scope">
            <el-icon class="my-icon" style="font-size: 16px"
              ><el-icon-view
            /></el-icon>
          </template>
        </el-table-column>
      </baseTable>
    </div>
    <div class="my-dialog">
      <el-dialog
        :title="relationTableDialogTitle"
        :visible.sync="relationTableDialogVisible"
        :close-on-click-modal="false"
        width="60%"
      >
        <el-button
          @click="onRelationTableExport"
          class="handlerButton"
          style="margin-bottom: 10px"
          >导出</el-button
        >
        <baseTable
          :columns="relationTableColumns"
          :data="relationTableList"
          :pager="relationTablePager"
          :height="relationTableHeight"
          :headerStyle="{ height: '20px', padding: '6px 0' }"
          @handleSizeChange="relationHandleSizeChange"
          @handleCurrentChange="relationHandleCurrentChange"
        ></baseTable>
      </el-dialog>
    </div>
    <div class="my-dialog">
      <el-dialog
        :title="codeTableDialogTitle"
        :visible.sync="codeTableDialogVisible"
        @close="cancelCodeTableDialog"
        :close-on-click-modal="false"
        width="60%"
      >
        <div class="hand-box mb-m">
          <el-button @click="onCodeTableExport" class="handlerButton"
            >导出</el-button
          >
          <div class="search-groups">
            <el-input
              v-model="codeForm.valText"
              placeholder="请输入代码集名"
              size="small"
            ></el-input>
            <el-input
              v-model="codeForm.valValue"
              placeholder="请输入代码集值"
              size="small"
            ></el-input>
            <el-button
              size="small"
              class="search-btn"
              @click="searchCodeValTableOld()"
              >搜索</el-button
            >
          </div>
        </div>
        <baseTable
          :columns="codeTableColumns"
          :data="codeTableList"
          :pager="codeTablePager"
          :height="codeTableHeight"
          :headerStyle="{ height: '20px', padding: '6px 0' }"
          @handleSizeChange="codeHandleSizeChange"
          @handleCurrentChange="codeHandleCurrentChange"
        ></baseTable>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import { View as ElIconView } from '@element-plus/icons'
import SimpleButton from '@/components/commons/simplebutton'
import baseTable from '@/components/baseTable/index'
import BaseUrl from '@/utils/baseUrl'
import {
  getMetadataDefineTable,
  getAllTableName,
  getCodeValTableOld,
} from '@/api/dataStandardManager/metadataDefineTableHtml'
export default {
  components: {
    'simple-button': SimpleButton,
    baseTable: baseTable,
    ElIconView,
  },
  name: 'MetadataDefineTableHtml',
  data() {
    return {
      searchForm: {
        fieldId: '',
        columnName: '',
        fieldChineseName: '',
      },
      columns: [
        {
          show: true,
          prop: 'fieldid',
          label: '元素编码',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'columnname',
          label: '数据库列名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldname',
          label: '标准列名',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldchinesename',
          label: '中文名称',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldMessage',
          label: '字段信息',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'fieldClassCh',
          label: '字段分类',
          sortable: 'custom',
          align: 'left',
          minWidth: '120',
        },
        {
          show: true,
          prop: 'codeText',
          label: '代码表ID',
          align: 'left',
          minWidth: '120',
          type: 'click',
        },
        {
          show: true,
          prop: 'wordName',
          label: '语义类型',
          align: 'left',
          minWidth: '120',
        },
      ],
      pager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      loading: false,
      metaDataTableList: [],
      relationTableDialogTitle: '',
      relationTableDialogVisible: false,
      relationTableColumns: [
        {
          show: true,
          prop: 'tableId',
          label: '表Id',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableName',
          label: '表名',
          minWidth: '120',
          align: 'left',
        },
        {
          show: true,
          prop: 'tableNameCh',
          label: '表中文名',
          minWidth: '120',
          align: 'left',
        },
      ],
      relationTableList: [],
      relationTablePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      fieldid: '',
      text: '',
      codeTableDialogTitle: '',
      codeTableDialogVisible: false,
      codeForm: {
        valText: '',
        valValue: '',
      },
      codeTableColumns: [
        {
          show: true,
          prop: 'valText',
          label: '代码中文名',
          align: 'left',
          minWidth: 140,
        },
        {
          show: true,
          prop: 'valValue',
          label: '代码英文值',
          align: 'left',
          minWidth: 140,
        },
        {
          show: true,
          prop: 'sortIndex',
          label: '代码值顺序',
          align: 'left',
          minWidth: 140,
        },
        {
          show: true,
          prop: 'memo',
          label: '备注',
          align: 'left',
          minWidth: 140,
        },
        {
          show: true,
          prop: 'valTextTitle',
          label: '英文简介',
          align: 'left',
          minWidth: 140,
        },
        {
          show: true,
          prop: 'codeId',
          label: '外键',
          align: 'left',
        },
      ],
      codeTableList: [],
      codeTablePager: {
        pageNo: 1,
        limit: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      codeId: '',
      sort: '',
      sortOrder: '',
    }
  },
  methods: {
    cancelCodeTableDialog() {
      this.codeForm.valText = ''
      this.codeForm.valValue = ''
      //长大的人被挟裹着说不得不
    },
    searchMetadataDefineTable() {
      this.pager.pageNo = 1
      this.pager.limit = 20
      this.getMetadataDefineTable()
    },
    sortChangeTable(data) {
      // 点击的排序的字段
      let column = data.prop
      let order = data.order
      this.sort = column
      this.sortOrder = order
      this.getMetadataDefineTable()
    },
    getMetadataDefineTable() {
      let params = {
        fieldId: this.searchForm.fieldId,
        columName: this.searchForm.columnName,
        fieldChineseName: this.searchForm.fieldChineseName,
        pageSize: this.pager.limit,
        pageIndex: this.pager.pageNo,
        sortOrder: this.sortOrder,
        sort: this.sort,
      }
      this.loading = true
      return new Promise((resolve, reject) => {
        getMetadataDefineTable(params)
          .then((response) => {
            const data = response.data || {
              rows: [],
              total: 0,
            }
            this.loading = false
            this.metaDataTableList = data.rows
            this.pager.total = data.total
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    getAllTableName(fieldId) {
      let params = {
        fieldId: fieldId,
        pageSize: this.relationTablePager.limit,
        pageIndex: this.relationTablePager.pageNo,
      }
      return new Promise((resolve, reject) => {
        getAllTableName(params)
          .then((response) => {
            resolve(response)
            this.relationTableList = response.data.rows
            this.relationTablePager.total = response.data.total
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    searchCodeValTableOld() {
      this.codeTablePager.pageNo = 1
      this.codeTablePager.limit = 20
      this.getCodeValTableOld(this.codeId)
    },
    getCodeValTableOld(codeId) {
      let params = {
        codeId: codeId,
        pageSize: this.codeTablePager.limit,
        pageIndex: this.codeTablePager.pageNo,
        valValue: this.codeForm.valValue,
        valText: this.codeForm.valText,
      }
      return new Promise((resolve, reject) => {
        getCodeValTableOld(params)
          .then((response) => {
            resolve(response)
            this.codeTableList = response.data.rows
            this.codeTablePager.total = response.data.total
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    //点击下一页或者选择页数 val为点击后的第几页
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.getMetadataDefineTable()
    },
    //每页几条的change size为点击选择后的pageSize
    handleSizeChange(size) {
      this.pager.limit = size
      this.getMetadataDefineTable()
    },
    relationHandleCurrentChange(val) {
      this.relationTablePager.pageNo = val
      this.getAllTableName(this.fieldid)
    },
    relationHandleSizeChange(size) {
      this.relationTablePager.limit = size
      this.getAllTableName(this.fieldid)
    },
    codeHandleCurrentChange(val) {
      this.codeTablePager.pageNo = val
      this.getCodeValTableOld(this.codeId)
    },
    codeHandleSizeChange(size) {
      this.codeTablePager.limit = size
      this.getCodeValTableOld(this.codeId)
    },
    textClickHandle(column, row, prop) {
      this.codeTableDialogVisible = true
      this.codeTableList = []
      this.codeTableDialogTitle = '【' + row.fieldchinesename + '】码表值信息'
      this.codeId = row.codeid
      this.text = row.fieldchinesename
      this.codeTablePager.pageNo = 1
      this.codeTablePager.limit = 20
      this.getCodeValTableOld(row.codeid)
    },
    onExport() {
      let { fieldId, columnName, fieldChineseName } = this.searchForm
      window.location.href =
        BaseUrl.metadataDefineExportUrl +
        '?fieldId=' +
        fieldId +
        '&columnName=' +
        columnName +
        '&fieldChineseName=' +
        fieldChineseName
    },
    onRelationTableExport() {
      window.location.href =
        BaseUrl.metadataExportTableNamesUrl +
        '?fieldId=' +
        this.fieldid +
        '&text=' +
        this.text
    },
    onCodeTableExport() {
      window.location.href =
        BaseUrl.metadataExportFieldCodeValUrl +
        '?codeId=' +
        this.codeId +
        '&text=' +
        this.text +
        '&valValue=' +
        this.codeForm.valValue +
        '&valText=' +
        this.codeForm.valText
    },
    tableView(row) {
      this.relationTableList = []
      this.relationTableDialogVisible = true
      this.relationTableDialogTitle =
        '【' + row.fieldchinesename + '】关联表信息'
      this.fieldid = row.fieldid
      this.text = row.fieldchinesename
      this.relationTablePager.pageNo = 1
      this.relationTablePager.limit = 20
      this.getAllTableName(row.fieldid)
    },
  },
  mounted() {
    this.getMetadataDefineTable()
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 122
    },
    relationTableHeight: function () {
      return window.innerHeight - 231
    },
    codeTableHeight: function () {
      return window.innerHeight - 251
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.metadata-table-container {
  padding: 15px;
  .hand-box {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
  .handlerButton {
    border-radius: 4px 4px 4px 4px;
    height: 30px;
    padding: 5px 5px;
    width: 70px;
    border: 1px solid $mainColor;
    color: $mainColor;
    border-radius: 2px;
    &:hover {
      @include transitionBg;
    }
  }
}
</style>

<style lang="scss">
@import 'src/styles/index.scss';
.metadata-table-container {
  .search-groups {
    display: flex;
    .el-input--small .el-input__inner {
      height: 30px;
      line-height: 30px;
    }
    .search-btn {
      height: 30px;
      border-radius: 2px;
      border: 1px solid #409eff;
      color: #409eff;
      font-size: 13px;
      padding: 6px 21px;
      &:hover {
        @include transitionBg;
      }
    }
  }
  .el-dialog__body {
    padding: 15px;
  }
}
</style>
