<template>
  <div class="regional-code-wrap">
    <div class="wrap-left">
      <el-autocomplete
        class="search-input"
        @keyup.enter.native="search"
        v-model="codeText"
        :fetch-suggestions="dmzdzwmSuggestions"
        placeholder="请输入代码中文名称"
        @select="search"
        :prefix-icon="ElIconSearch"
        size="small"
        style="width: 260px"
      />

      <el-menu
        default-active=""
        class="el-menu-vertical"
        v-loading="treeLoading"
      >
        <el-menu-item
          v-for="(item, index) in treeList"
          :key="index"
          :index="index + ''"
          @click="getRight(item)"
          :title="item.text"
        >
          <template #title><span>{{ item.text }}</span></template>
        </el-menu-item>
      </el-menu>
    </div>

    <div class="wrap-right">
      <div class="right-title mb-m">元素代码集</div>
      <div>
        <el-table
          class="table-lined dmzd-detail"
          tooltip-effect="light"
          :data="dmzdTableList"
          height="80"
          border
        >
          <el-table-column
            prop="codeId"
            show-overflow-tooltip
            align="center"
            label="代码ID"
          ></el-table-column>
          <el-table-column
            prop="codeName"
            show-overflow-tooltip
            align="center"
            label="代码名"
          ></el-table-column>
          <el-table-column
            prop="codeText"
            show-overflow-tooltip
            align="center"
            label="代码中文名"
          ></el-table-column>
          <el-table-column
            prop="memo"
            show-overflow-tooltip
            align="center"
            label="备注"
          ></el-table-column>
        </el-table>
      </div>
      <div class="right-title mb-m">元素代码集值</div>
      <div class="btn-and-search">
        <simple-search
          ref="simpleSearch"
          @suggestions="dmmcSuggestions"
          @search="dmmcSearch"
          @handleEnterKey="dmmcSearch"
          placehodlerContent="请输入代码中文名称"
        ></simple-search>
        <div class="mb-m">
          <el-button size="small" @click="codeValTableBtnExport"
            >导出</el-button
          >
        </div>
      </div>
      <el-table
        class="table-lined"
        tooltip-effect="light"
        :data="codeValueTableList"
        :height="tableHeight"
        :loading="loading"
        border
      >
        <el-table-column
          prop="codeValId"
          show-overflow-tooltip
          align="center"
          label="序号"
        ></el-table-column>
        <el-table-column
          prop="codeId"
          show-overflow-tooltip
          align="center"
          label="代码ID"
        ></el-table-column>
        <el-table-column
          prop="valText"
          show-overflow-tooltip
          align="center"
          label="代码中文名"
        ></el-table-column>
        <el-table-column
          prop="valValue"
          show-overflow-tooltip
          align="center"
          label="代码名称"
        ></el-table-column>
      </el-table>
      <div style="text-align: right; padding: 10px 0 0 0">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[10, 20, 30, 50, 100]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="totalCount"
        ></el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import { Search as ElIconSearch } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import {
  createNationalCodeTableTree,
  getCodeTextsQuery,
  getFieldCodeTableQuery,
  getFieldCodeValTable,
  getValTextQuery,
} from '@/api/dataStandardManager/nationalCodeTableMonitor'
export default {
  data() {
    return {
      treeLoading: true,
      codeText: '',
      treeList: [],
      codeId: '',
      dmzdTableList: [
        {
          codeId: null,
          codeName: null,
          codeText: '',
          memo: '',
        },
      ],
      valText: '',
      codeValueTableList: [],
      currentPage: 1,
      pageSize: 20,
      totalCount: 0,
      loading: false,
      ElIconSearch,
    }
  },
  name: 'nationalCodeTableMonitor',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getCreateDMZDZWMTree()
  },
  methods: {
    codeValTableBtnExport() {
      this.$confirm('确定要导出数据？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          window.location.href =
            BaseUrl.exportFieldCodeValBtnExportUrl +
            `?codeId=` +
            this.codeId +
            `&valText=` +
            this.valText
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消导出',
          })
        })
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.getFieldCodeValTable()
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.getFieldCodeValTable()
    },
    getRight(item) {
      this.dmzdzwm = item.text
      this.codeId = item.tabs[0]
      this.currentPage = 1
      this.pageSize = 20
      this.valText = ''
      this.$refs.simpleSearch.clearInputVal()
      this.getFieldCodeTableQuery()
      this.get()
    },
    getCreateDMZDZWMTree() {
      let params = {
        codeText: this.codeText,
      }
      this.treeLoading = true
      createNationalCodeTableTree(params)
        .then((response) => {
          this.treeLoading = false
          this.treeList = response.data || []
        })
        .catch((error) => {})
    },
    getFieldCodeTableQuery() {
      let params = {
        codeId: this.codeId,
      }
      getFieldCodeTableQuery(params)
        .then((response) => {
          this.dmzdTableList = response.data || []
        })
        .catch((error) => {})
    },
    getFieldCodeValTable() {
      let params = {
        pageSize: this.pageSize,
        pageNum: this.currentPage,
        codeId: this.codeId,
        valText: this.valText,
      }
      this.loading = true
      getFieldCodeValTable(params)
        .then((response) => {
          let obj = response.data || {
            rows: [],
            total: 0,
          }
          this.codeValueTableList = obj.rows
          this.totalCount = obj.total
          this.loading = false
        })
        .catch((error) => {})
    },
    dmzdzwmSuggestions(queryString, cb) {
      let params = {
        codeText: queryString,
      }
      getCodeTextsQuery(params).then((response) => {
        let resultArray = []
        let arr = response.data || []
        arr.forEach((element) => {
          var resultObj = {}
          resultObj.value = element
          resultArray.push(resultObj)
        })
        cb(resultArray)
      })
    },
    dmmcSuggestions(queryString, cb) {
      let params = {
        codeId: this.codeId,
        valText: queryString,
      }
      getValTextQuery(params).then((response) => {
        let resultArray = []
        const data = response.data || []
        data.forEach((element) => {
          var resultObj = {}
          resultObj.value = element
          resultArray.push(resultObj)
        })
        cb(resultArray)
      })
    },
    search(val) {
      this.getCreateDMZDZWMTree()
    },
    dmmcSearch(val) {
      this.valText = val
      this.currentPage = 1
      this.pageSize = 20
      this.getFieldCodeValTable()
    },
    // 提示信息
    sendMessage(messageText, type) {
      return Message({
        message: messageText,
        type: type,
        duration: 2 * 1000,
      })
    },
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 357 + 'px'
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.regional-code-wrap {
  padding: 15px;
  display: flex;
  height: 100%;
  .wrap-left {
    width: 280px;
    height: 100%;
    .el-menu-vertical {
      height: calc(100% - 50px);
      width: 270px;
      overflow: auto;
      margin-top: 10px;
      border: 1px solid #f1f1f1;
      .el-menu-item {
        height: 32px;
        line-height: 32px;
        font-size: 13px;
        color: #606266;
        border: 1px solid #f1f1f1;
        margin-top: -1px;
        border-left: 0;
        border-right: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        &.is-active {
          background: $mainColor;
          color: #fff;
        }
      }
    }
  }
  .wrap-right {
    width: calc(100% - 280px);
    .right-title {
      font-size: 15px;
      color: #333;
      border-left: 4px solid $mainColor;
      padding-left: 5px;
    }
    .dmzd-detail {
      margin-bottom: 20px;
    }
    .btn-and-search {
      border-radius: 4px 4px 4px 4px;
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
