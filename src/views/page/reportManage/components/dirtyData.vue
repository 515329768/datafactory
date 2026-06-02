<template>
  <div class="content-wrap">
    <div class="main-content" :style="{ height: scrollerHeight }">
      <div class="btn-group mb-m">
        <simple-button
          buttonValue="导出"
          buttonType="defaultBut"
          @handleClick="exportDirtyData"
        />
      </div>
      <div class="cont-table">
        <el-table
          :data="dataTempList"
          v-loading="loadingTable"
          :height="tableHeight"
          size="small"
          @filter-change="dirtyDataFilter"
          stripe
          border
          :header-cell-style="{ height: '38px', padding: '0px 0' }"
          :cell-style="{ padding: '3px', height: '30px' }"
        >
          <el-table-column
            v-for="(col, index) in dirtyDataCols"
            align="center"
            :key="index"
            show-overflow-tooltip
            :prop="col.prop"
            :label="col.label"
            :column-key="col.label"
            :filters="col.filters"
            :formatter="colFormatter"
          >
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pager.pageNo"
          :page-size="pager.limit"
          :page-sizes="pager.sizes"
          :total="pager.total"
          layout="total, sizes, prev, pager, next, jumper"
          style="text-align: right; margin: 10px 0 15px 0"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import SimpleButton from '@/components/commons/simplebutton'
import BaseUrl from '@/utils/baseUrl'
import { transformArrayToStr } from '@/utils/dqcUtil'
import { ElMessage as Message } from 'element-plus'
import { parseTime } from '@/utils/index'
import XLSX from 'xlsx'

import { getDirtyData } from '@/api/reporter'

export default {
  name: 'dirtyData',
  components: {
    'simple-button': SimpleButton,
  },
  data() {
    return {
      reportId: '',
      loadingTable: false,
      pager: {
        pageNo: 1,
        limit: 20,
        total: 0,
        sizes: [10, 20, 30, 50, 100],
      },
      dirtyData: [], //原始数据
      filterData: [], //过滤数据
      dataTempList: [], //展示数据

      dirtyDataCols: [],
      colsMap: new Map(),
      filterRightFieldSet: new Set(),
      filterErrorFieldSet: new Set(),
    }
  },
  computed: {
    scrollerHeight: function () {
      return window.innerHeight - 30 + 'px'
    },
    tableHeight: function () {
      return window.innerHeight - 120 + 'px'
    },
  },
  mounted() {
    this.reportId = this.$route.query.reportId
    this.initDirtyDataList()
  },

  methods: {
    exportExcel() {
      require.ensure([], () => {
        const { export_json_to_excel } = require('@/plugins/Export2Excel')
        const tHeader = this.dirtyDataCols.map((e) => e.label)
        const props = this.dirtyDataCols.map((e) => e.prop)
        const list = this.dirtyData
        const data = this.formatJson(props, list)
        export_json_to_excel(tHeader, data, '数据质量-错误数据')
      })
    },
    formatJson(filterVal, jsonData) {
      return jsonData.map((v) => filterVal.map((j) => v[j]))
    },
    handleFrontPagination() {
      this.dataTempList.splice(0, this.dataTempList.length)
      var startRowNum = (this.pager.pageNo - 1) * this.pager.limit
      var endRowNum = this.pager.pageNo * this.pager.limit
      this.dataTempList = this.filterData.slice(startRowNum, endRowNum)
    },
    handleSizeChange(val) {
      this.pager.limit = val
      this.handleFrontPagination()
    },
    handleCurrentChange(val) {
      this.pager.pageNo = val
      this.handleFrontPagination()
    },
    setColsMap() {
      if (this.colsMap.size == 0) {
        this.dirtyDataCols.forEach((item, i) => {
          this.colsMap.set(item.label, i + 1 + '')
        })
      }
    },
    colFormatter(row, column, cellValue, index) {
      this.setColsMap()
      var colIndex = this.colsMap.get(column.label)
      var attr = this.matcherErrorCol(row.attribute_completeness, colIndex),
        dataUnique = this.matcherErrorCol(row.field_uniqueness, colIndex),
        format = this.matcherErrorCol(row.format_validity, colIndex),
        logical = this.matcherErrorCol(row.logic_validity, colIndex),
        primaryKey = this.matcherErrorCol(row.primaykey_uniqueness, colIndex),
        range = this.matcherErrorCol(row.range_validity, colIndex)

      var errorCol =
        attr || dataUnique || format || logical || primaryKey || range
      var content = ''
      content += attr ? '属性完整性错误\r\n' : ''
      content += dataUnique ? '数据唯一性错误\r\n' : ''
      content += format ? '格式有效性错误\r\n' : ''
      content += logical ? '逻辑有效性错误\r\n' : ''
      content += primaryKey ? '主键唯一性错误\r\n' : ''
      content += range ? '值域有效性错误\r\n' : ''

      if (errorCol) {
        return (
          <el-tooltip placement="top">
            <div slot="content">
              <span class="text-wrapper">{content}</span>
            </div>
            <span class="red-box"> {cellValue} </span>
          </el-tooltip>
        )
      }
      return <span> {cellValue} </span>
    },
    //true表示能匹配上，表示错误数据;false表示不能匹配上，表示正确数据
    matcherErrorCol(srcStr, aimStr) {
      if (!srcStr || srcStr == '0') {
        return false
      }
      var srcArray = srcStr.split(',')
      var aimArray = aimStr.split(',')
      var j = 0
      for (var i = 0; i < srcArray.length; i++) {
        if (srcArray[i] == aimArray[j]) {
          j++
        }
      }
      if (j == aimArray.length) {
        return true
      }
      return false
    },
    exportDirtyData() {
      this.exportExcel()
      //window.location.href = BaseUrl.dirtyDataExportUrl + "?reportId="+this.reportId;
    },

    initDirtyDataList() {
      let params = {
          reportId: this.reportId,
        },
        _this = this
      getDirtyData(params)
        .then((response) => {
          _this.dirtyDataCols = response.data.colNameList
          _this.dirtyData = response.data.data
          _this.pager.total = response.data.data.length

          _this.filterData = _this.dirtyData.slice(0, _this.dirtyData.length)
          _this.handleFrontPagination()
          _this.loadingTable = false
        })
        .catch(() => {
          _this.loadingTable = false
        })
    },

    dirtyDataFilter(filterNames) {
      var fieldName, filterValues
      for (let item in filterNames) {
        if (item.hasOwnProperty) {
          fieldName = item
          filterValues = transformArrayToStr(filterNames[item])
        }
      }
      //分析此字段是过滤正确的还是错误.

      if (filterValues.indexOf('error') != -1) {
        this.filterRightFieldSet.delete(fieldName)
        this.filterErrorFieldSet.add(fieldName)
      }

      if (filterValues.indexOf('normal') != -1) {
        this.filterErrorFieldSet.delete(fieldName)
        this.filterRightFieldSet.add(fieldName)
      }

      //重置，则删除此
      if (
        !filterValues ||
        (filterValues.indexOf('normal') != -1 &&
          filterValues.indexOf('error') != -1)
      ) {
        this.filterRightFieldSet.delete(fieldName)
        this.filterErrorFieldSet.delete(fieldName)
      }

      //重新渲染数据:先将list中数据过滤，再重新分页
      this.filterData.splice(0, this.filterData.length)

      for (var i = 0; i < this.dirtyData.length; i++) {
        if (this.filterFields(this.dirtyData[i])) {
          this.filterData.push(this.dirtyData[i])
        }
      }

      this.pager.total = this.filterData.length
      this.handleFrontPagination()
    },

    filterFields(row) {
      var errorMatcherResult = true,
        rightMatcherResult = true
      //先过滤错误值，再过滤正确值
      this.filterErrorFieldSet.forEach((item, i) => {
        var colIndex = this.colsMap.get(item)
        var attr = this.matcherErrorCol(row.attribute_completeness, colIndex),
          dataUnique = this.matcherErrorCol(row.field_uniqueness, colIndex),
          format = this.matcherErrorCol(row.format_validity, colIndex),
          logical = this.matcherErrorCol(row.logic_validity, colIndex),
          primaryKey = this.matcherErrorCol(row.primaykey_uniqueness, colIndex),
          range = this.matcherErrorCol(row.range_validity, colIndex)

        var errorCol =
          attr || dataUnique || format || logical || primaryKey || range
        if (!errorCol) {
          errorMatcherResult = false
        }
      })

      this.filterRightFieldSet.forEach((item, i) => {
        var colIndex = this.colsMap.get(item)
        var attr = this.matcherErrorCol(row.attribute_completeness, colIndex),
          dataUnique = this.matcherErrorCol(row.field_uniqueness, colIndex),
          format = this.matcherErrorCol(row.format_validity, colIndex),
          logical = this.matcherErrorCol(row.logic_validity, colIndex),
          primaryKey = this.matcherErrorCol(row.primaykey_uniqueness, colIndex),
          range = this.matcherErrorCol(row.range_validity, colIndex)

        var errorCol =
          attr || dataUnique || format || logical || primaryKey || range
        if (errorCol) {
          rightMatcherResult = false
        }
      })
      return rightMatcherResult && errorMatcherResult
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.main-content {
  padding: 15px;
}
.btn-group {
  width: 70px;
  border-radius: 2px;
  border: 1px solid $mainColor;
}
.text-wrapper {
  white-space: pre-wrap;
}
.red-box {
  color: red;
  width: 100%;
  display: inline-block;
  text-align: center;
  cursor: pointer;
}
</style>
