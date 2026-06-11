<template>
  <div
    class="cont-table"
    :tableType="tableType"
    :tableProject="tableProject"
    :tableNameEn="tableNameEn"
  >
    <el-table
      class="table-lined"
      border
      size="small"
      tooltip-effect="light"
      ref="exampleTable"
      style="width: 100%; overflow-y: auto"
      :height="scrollerHeight - 210"
      v-loading="loading"
      :data="tableExampleData"
    >
      <el-table-column
        v-if="totalCount != 0"
        type="index"
        align="center"
        label="序号"
        width="70"
        fixed="left"
      >
        <template #default="scope">
          <span>{{ (currentPage - 1) * pageSize + scope.$index + 1 }}</span>
        </template>
      </el-table-column>
      <el-table-column
        v-for="(item, index) in tableHead"
        :key="index"
        :label="item.label"
        :property="item.property"
        align="center"
        :minWidth="Math.max(item.label.length, 5) * 16 + 'px'"
      >
        <template #header="{ column }">
          <div
            class="table-head"
            :style="{ lineHeight: '23px', verticalAlign: 'middle' }"
          >
            <el-tooltip
              effect="light"
              :content="column.chLabel || column.label"
            >
              <div style="cursor: pointer">{{ column.label }}</div>
            </el-tooltip>
          </div>
        </template>
        <template #default="scope">
          {{ scope.row[scope.column.property] }}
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
import {
  getTableStructure,
  getTableExampleData,
} from '@/api/tableOrganization/organizationDetail'
import { pageSizes } from '@/utils'
export default {
  name: 'TableExampleDataPane',
  props: {
    tableType: String,
    tableProject: String,
    tableNameEn: String,
    resourceId: String,
  },
  data() {
    return {
      tableHead: [], //表头
      tableExampleData: [], //table数据
      showData: [], //table展示数据
      loading: false, //table loading
      currentPage: 1,
      pageSize: 20,
      pageSizes: pageSizes,
      totalCount: 0,
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.exampleTable && this.$refs.exampleTable.doLayout()
    })
    this.getTableExampleData()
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
      console.log('getTableStructureList,resourceid==' + _this.resourceId)
      return new Promise((resolve, reject) => {
        getTableStructure(param)
          .then((response) => {
            resolve(response)
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 获取样例数据
    getTableExampleDataList() {
      let _this = this
      let param = {
        tableType: _this.tableType, //表类型
        tableProject: _this.tableProject, //项目名称
        tableNameEn: _this.tableNameEn, //表名
        resourceId: _this.resourceId,
      }
      console.log('getTableExampleDataList,resourceid==' + _this.resourceId)
      _this.loading = true
      return new Promise((resolve, reject) => {
        getTableExampleData(param)
          .then((response) => {
            _this.loading = false
            _this.showData = response.data
            _this.currentPage = 1
            if (_this.showData != null) {
              _this.tableExampleData = _this.showData.slice(
                (_this.currentPage - 1) * _this.pageSize,
                _this.currentPage * _this.pageSize
              )
              _this.totalCount = response.data.length
            }
            resolve(response)
          })
          .catch((error) => {
            _this.loading = false
            reject(error)
          })
      })
    },
    getTableExampleData() {
      let _this = this
      _this.getTableStructureList().then(function (response) {
        if (response.data && response.data.length > 0) {
          response.data.forEach(function (item) {
            _this.tableHead.push({
              label: item.fieldName,
              property: item.fieldName,
              chLabel: item.comments,
            })
          })
        }
        _this.getTableExampleDataList()
      })
    },
    // 分页
    handleSizeChange(val) {
      this.pageSize = val
      this.tableExampleData = this.showData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
    handleCurrentChange(val) {
      this.currentPage = val
      this.tableExampleData = this.showData.slice(
        (this.currentPage - 1) * this.pageSize,
        this.currentPage * this.pageSize
      )
    },
  },
  watch: {
    tableNameEn(newDate, oldData) {
      this.$nextTick(() => {
        this.$refs.exampleTable && this.$refs.exampleTable.doLayout()
      })
      this.getTableExampleData()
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
</style>
