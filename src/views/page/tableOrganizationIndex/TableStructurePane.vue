<template>
  <div
    class="cont-table"
    :tableType="tableType"
    :tableProject="tableProject"
    :tableNameEn="tableNameEn"
  >
    <div class="stucture-search mb-m">
      <df-search-input
        v-on:inputVal="search"
        v-on:onsubmit="search"
        :placeholder="placeholder"
        ref="searchInput"
      ></df-search-input>
    </div>
    <el-table
      class="table-lined"
      border
      size="small"
      tooltip-effect="light"
      ref="structureTable"
      style="width: 100%; overflow-y: auto"
      :height="scrollerHeight - 250"
      v-loading="loading"
      :data="structureTableData"
      @filter-change="filterMethod"
    >
      <el-table-column
        type="index"
        align="center"
        label="序号"
        width="70"
        fixed="left"
      >
        <template scope="scope">
          <span>{{ (currentPage - 1) * pageSize + scope.$index + 1 }}</span>
        </template>
      </el-table-column>
      <el-table-column
        prop="fieldName"
        show-overflow-tooltip
        label="字段名称"
      ></el-table-column>
      <el-table-column
        prop="type"
        show-overflow-tooltip
        label="字段类型"
      ></el-table-column>
      <el-table-column
        prop="comments"
        show-overflow-tooltip
        label="描述"
      ></el-table-column>
      <el-table-column
        prop="isPartitionField"
        show-overflow-tooltip
        label="是否分区字段"
        column-key="isPartitionField"
        :filters="[
          { text: '是', value: '是' },
          { text: '否', value: '否' },
        ]"
        :filter-method="filterStatus"
        :filter-multiple="false"
        filter-placement="bottom-end"
      >
        <template scope="scope">
          <span v-if="!scope.row.isPartitionField">否</span>
          <span v-else>{{ scope.row.isPartitionField }}</span>
        </template>
      </el-table-column>
      <template #empty>
        <el-empty
          :image-size="300"
          :image="getImageUrl('@/assets/image/nodata.png')"
        ></el-empty>
      </template>
    </el-table>
    <div style="text-align: right; padding: 10px 0">
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="currentPage"
        :page-sizes="pageSizes"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="totalCount"
      >
      </el-pagination>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { getTableStructure } from '@/api/tableOrganization/organizationDetail'
import SearchInput from '@/components/df-search-input'
export default {
  name: 'TableStructurePane',
  components: {
    SearchInput,
  },
  props: {
    tableType: String,
    tableProject: String,
    tableNameEn: String,
    resourceId: String,
  },
  data() {
    return {
      allData: [], //全部数据
      structureTableData: [], //table数据
      showData: [], //table展示数据
      loading: false, //table loading
      currentPage: 1,
      pageSize: 20,
      pageSizes: [10, 20, 30, 50, 100],
      totalCount: 0,
      placeholder: '请输入字段名称或描述',
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.structureTable && this.$refs.structureTable.doLayout()
    })
    this.getTableStructureList()
  },
  methods: {
    getImageUrl,
    // 获取字段信息
    getTableStructureList() {
      let _this = this
      let param = {
        tableType: _this.tableType, //表类型
        tableProject: _this.tableProject, //项目名称
        tableNameEn: _this.tableNameEn, //表名
        resourceId: _this.resourceId,
      }
      _this.loading = true
      return new Promise((resolve, reject) => {
        getTableStructure(param)
          .then((response) => {
            _this.loading = false
            _this.showData = response.data
            _this.allData = response.data
            _this.currentPage = 1
            if (_this.showData != null) {
              _this.structureTableData = _this.showData.slice(
                (_this.currentPage - 1) * _this.pageSize,
                _this.currentPage * _this.pageSize
              )
            }
            _this.totalCount = response.data.length
            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            _this.allData = []
            _this.structureTableData = []
            reject(error)
          })
      })
    },
    // 分页
    handleSizeChange(val) {
      this.pageSize = val
      this.structureTableData = this.showData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.structureTableData = this.showData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    filterStatus(value, row) {
      return true
    },
    filterMethod(filter) {
      let tableData = this.allData
      console.log(tableData)
      console.log(filter.isPartitionField)
      if (filter.isPartitionField.length > 0) {
        if (filter.isPartitionField[0] === '是') {
          tableData = tableData.filter((item) => item.isPartitionField === '是')
        } else {
          tableData = tableData.filter(
            (item) =>
              item.isPartitionField === '否' ||
              item.isPartitionField === '' ||
              item.isPartitionField === null
          )
        }
      }
      this.currentPage = 1
      this.showData = tableData
      this.totalCount = tableData.length
      this.structureTableData = tableData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    // 查询
    search(inputVal) {
      let tableData = this.allData
      if (inputVal.trim()) {
        // tableData = tableData.filter(item => item.fieldName.indexOf(inputVal)!=-1 || item.comments.indexOf(inputVal)!=-1);
        tableData = tableData.filter(
          (item) => item.fieldName == inputVal || item.comments == inputVal
        )
      }
      this.currentPage = 1
      this.showData = tableData
      this.totalCount = tableData.length
      this.structureTableData = tableData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
  },
  watch: {
    tableNameEn(newDate, oldData) {
      this.$nextTick(() => {
        this.$refs.structureTable && this.$refs.structureTable.doLayout()
      })
      this.getTableStructureList()
    },
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.cont-table {
  margin-top: 10px;
}
.stucture-search {
  float: left;
  .search-wrap {
    padding: 0px;
  }
}
</style>
