<template>
  <div class="content-container dataDefinitionIndex">
    <div class="hand-box mb-m">
      <div class="search-groups">
        <el-input
          v-model="searchInput"
          placeholder="输入关键字"
          size="small"
          clearable
          @keyup.enter.native="searchHandle"
          style="width: 200px"
        ></el-input>
        <el-button
          type="primary"
          :icon="ElIconSearch"
          size="small"
          @click="searchHandle"
          :disabled="disabledQuery"
        >
          搜索
        </el-button>
      </div>
    </div>
    <div class="list-table">
      <el-table
        class="table-lined"
        border
        :data="tableList"
        v-loading="loading"
        tooltip-effect="light"
        :height="tableHeight"
        style="width: 100%"
      >
        <el-table-column
          prop="sIndex"
          label="序号"
          align="center"
          width="80"
        ></el-table-column>
        <el-table-column
          prop="objectChineseName"
          label="数据集中文名"
          min-width="110px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="objectEnglishName"
          label="数据集英文名"
          min-width="110px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="tableId"
          label="数据集编码"
          min-width="110px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="sourceId"
          label="数据来源协议"
          min-width="110px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column
          prop="dataSourceClassify"
          label="数据来源分类"
          min-width="110px"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column align="center" label="数据标准定义" width="110px">
          <template #default="scope">
            <span
              :class="[
                { textSpan: !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              @click="toJumpPageStandard(scope.row)"
              >编辑</span
            >
          </template>
        </el-table-column>
        <el-table-column align="center" label="数据质量定义" width="110px">
          <template #default="scope">
            <span
              :class="[
                { textSpan: !disabledEdit, 'cursor-not-allow': disabledEdit },
              ]"
              @click="toJumpPageQuality(scope.row)"
              >编辑</span
            >
          </template>
        </el-table-column>
        <el-table-column
          prop="modDate"
          sortable
          label="发布时间"
          width="160px"
        ></el-table-column>
        <template #empty>
          <el-empty
            :image-size="300"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
    </div>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      class="page-right"
      :current-page="page.currentpage"
      :page-size="page.pagesize"
      :page-sizes="page.sizes"
      :total="page.total"
      layout="total, sizes, prev, pager, next, jumper"
    >
    </el-pagination>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import { searchDataDefinitionTable } from '@/api/dataDefinition/dataDefinition'
export default {
  data() {
    return {
      loading: false,
      searchSelect: '',
      searchInput: '',
      options: [
        {
          label: '数据集中文名',
          value: 'objectChineseName',
        },
        {
          label: '数据集英文名',
          value: 'objectEnglishName',
        },
        {
          label: '数据集编码',
          value: 'tableId',
        },
        {
          label: '数据来源协议',
          value: 'sourceId',
        },
      ],
      tableList: [],
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      ElIconSearch,
    }
  },
  name: 'dataDefinition',
  created() {
    this.getTableData()
  },
  computed: {
    tableHeight: function () {
      return window.innerHeight - 218
    },
    operateAuth: function () {
      return this.$store.state.permission.operateAuth['数据定义'] || []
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
    getImageUrl,
    searchHandle(val) {
      if (this.disabledQuery) {
        return
      }
      this.page.currentpage = 1
      this.getTableData()
    },
    getTableData() {
      this.loading = true
      let params = {
        pageIndex: this.page.currentpage,
        pageSize: this.page.pagesize,
        searchText: this.searchInput,
        searchType: this.searchSelect,
        sortOrder: '',
        sort: '',
      }
      return new Promise((resolve, reject) => {
        searchDataDefinitionTable(params)
          .then((response) => {
            const rows = response.data.rows || []
            const { currentpage, pagesize } = this.page

            const arr = rows.map((item, index) => {
              return {
                ...item,
                sIndex: (currentpage - 1) * pagesize + index + 1,
              }
            })
            // page: {
            // currentpage: 1,

            this.tableList = arr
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
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.getTableData()
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.getTableData()
    },
    // 跳转至数据定义格式定义详情页
    toJumpPageStandard(row) {
      if (this.disabledEdit) {
        return
      }
      this.$router.push({
        name: 'dataStandardDefinition',
        query: {
          jumpType: 'edit',
          jumpUrl: 'dataDefinition',
          tableId: row.tableId,
        },
      })
    },
    // 跳转至数据集质量知识库模板编辑页面
    toJumpPageQuality(row) {
      if (this.disabledEdit) {
        return
      }
      this.$router.push({
        name: 'knowledgeBaseConfig',
        query: {
          knowledgeId: row.objectId,
        },
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.dataDefinitionIndex {
  overflow: hidden;

  .list-table {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .textSpan {
    color: #00c2de;
    cursor: pointer;
  }
}
</style>
