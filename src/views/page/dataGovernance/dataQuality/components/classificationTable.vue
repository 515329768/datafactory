<template>
  <div class="classification-table">
    <div class="sub-title" v-if="type === 'BUSINESS_RATIONALITY'">
      {{ subTitle }}
    </div>
    <div class="sub-title cur-pointer" @click="showDialog" v-else>
      {{ subTitle }}
    </div>
    <div class="table-content">
      <simple-search
        v-if="!isExport"
        ref="simpleSearch"
        placehodlerContent="请输入关键词"
        @search="searchHandle"
      ></simple-search>
      <el-table
        class="table-lined"
        ref="multipleTable1"
        border
        :data="isExport ? fieldReports : fieldTableData"
        tooltip-effect="light"
        :header-cell-style="isExport ? {} : { background: '#ebeef7' }"
        :row-style="isExport ? {} : { background: '#ebeef7' }"
        style="width: 100%; margin-top: 10px"
      >
        <el-table-column
          prop="quotaName"
          label="指标名称"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="weight"
          label="权重(系数)"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="fieldNameCh"
          label="中文字段名"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="fieldNameEn"
          label="英文字段名"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="sjxbh"
          label="数据项标识符"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="passRatio"
          sortable
          label="指标合格率(%)"
          align="center"
          min-width="140px"
        >
          <template #default="scope">
            <span class="table-font-red" v-if="`${scope.row.passRatio}` === '0'"
              >0</span
            >
            <span v-else>{{ scope.row.passRatio }}</span>
            <img
              @click="handleDetail(scope.row)"
              src="@/assets/image/dataquality/rate.png"
              alt
            />
          </template>
        </el-table-column>
        <el-table-column prop="trendNum" align="center" min-width="140px">
          <template #header="scope">
            <span>指标状态(%)</span>
            <el-popover placement="right" trigger="hover">
              <span>以当前字段指标合格率与前一天对比展示状态</span>
              <el-icon style="color: #999999; margin-left: 5px"
                ><el-icon-question
              /></el-icon>
            </el-popover>
          </template>
          <template #default="scope">
            <span
              class="text"
              :class="
                scope.row.trend == 'UP'
                  ? 'red'
                  : scope.row.trend == 'DOWN'
                  ? 'green'
                  : ''
              "
              >{{ scope.row.trendNum }}</span
            >
            <img
              v-if="scope.row.trend == 'UP'"
              src="@/assets/image/dataquality/up.png"
              alt
            />
            <img
              v-else-if="scope.row.trend == 'DOWN'"
              src="@/assets/image/dataquality/down.png"
              alt
            />
            <span
              v-else
              style="display: inline-block; width: 10px; margin-left: 5px"
            ></span>
          </template>
        </el-table-column>
        <template #empty>
          <div
            style="width: 100%; height: 100%"
            :style="isExport ? {} : { backgroundColor: '#ebeef7' }"
          >
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </div>
        </template>
      </el-table>
      <el-pagination
        v-if="!isExport"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin-top: 10px"
        :current-page="page.currentpage"
        :page-size="page.pagesize"
        :page-sizes="page.sizes"
        :total="page.total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>

    <el-dialog
      :title="dialogTitle"
      v-model="visible"
      :append-to-body="true"
      width="58%"
      class="my-rule"
    >
      <div class="my-rule-title">{{ dialogTitle }}</div>
      <div class="my-rule-table">
        <el-table
          class="table-lined"
          border
          :data="dialogData"
          tooltip-effect="light"
          :header-cell-style="{ background: '#ebeef7' }"
          style="width: 100%"
        >
          <el-table-column
            prop="sIndex"
            label="序号"
            align="center"
            min-width="60px"
          ></el-table-column>
          <el-table-column
            prop="zwmc"
            label="数据项中文名称"
            align="center"
            min-width="130px"
          ></el-table-column>
          <el-table-column
            prop="nbbsf"
            label="数据元内部标识符"
            align="center"
            min-width="130px"
          ></el-table-column>
          <el-table-column
            prop="xdcbsf"
            label="限定词标识符"
            align="center"
            min-width="130px"
          ></el-table-column>
          <el-table-column
            prop="sjxbsf"
            label="数据项标识符"
            align="center"
            min-width="130px"
          ></el-table-column>
          <template #empty>
            <div style="width: inherit; height: 100%; margin: 0px auto">
              <el-empty
                :image-size="300"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </div>
          </template>
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { QuestionFilled as ElIconQuestion } from '@element-plus/icons'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import {
  ATTRIBUTE_COMPLETENESS,
  FORMAT_VALIDITY,
  LOGICAL_VALIDITY,
  RANGE_VALIDITY,
  BUSINESS_RATIONALITY,
} from './config'

export default {
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
    ElIconQuestion,
  },
  name: 'classificationTable',
  props: {
    type: {
      type: String,
    },
    fieldReports: {
      type: Array,
      default: [],
    },
    isExport: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    subTitle() {
      let title = ''
      switch (this.type) {
        case 'ATTRIBUTE_COMPLETENESS':
          title = '属性完整性'
          break
        case 'FORMAT_VALIDITY':
          title = '格式有效性'
          break
        case 'LOGICAL_VALIDITY':
          title = '逻辑合理性'
          break
        case 'RANGE_VALIDITY':
          title = '值域有效性'
          break
        case 'BUSINESS_RATIONALITY':
          title = '业务合理性'
        default:
          break
      }
      return title
    },
    dialogTitle() {
      return this.subTitle + '指标信息表'
    },
    dialogData() {
      let arr = []
      switch (this.type) {
        case 'ATTRIBUTE_COMPLETENESS':
          arr = ATTRIBUTE_COMPLETENESS
          break
        case 'FORMAT_VALIDITY':
          arr = FORMAT_VALIDITY
          break
        case 'LOGICAL_VALIDITY':
          arr = LOGICAL_VALIDITY
          break
        case 'RANGE_VALIDITY':
          arr = RANGE_VALIDITY
          break
        case 'BUSINESS_RATIONALITY':
          arr = BUSINESS_RATIONALITY
        default:
          break
      }
      return arr
    },
  },
  data() {
    return {
      currentInputVal: '',
      fieldReportsFilter: [],
      fieldTableData: [],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      visible: false,
    }
  },
  watch: {
    fieldReports: {
      handler(val) {
        this.fieldReportsFilter = val
        this.resetTable(this.fieldReportsFilter)
      },
      immediate: true,
      deep: true,
    },
  },
  methods: {
    getImageUrl,
    showDialog() {
      this.visible = true
    },
    searchHandle(val) {
      this.currentInputVal = val
      if (!val) {
        this.fieldReportsFilter = this.fieldReports
        this.resetTable(this.fieldReportsFilter)
      } else {
        this.fieldReportsFilter = this.fieldReports.filter((item) => {
          if (
            (item.quotaName && item.quotaName.indexOf(val) > -1) ||
            (item.fieldNameCh && item.fieldNameCh.indexOf(val) > -1) ||
            (item.fieldNameEn && item.fieldNameEn.indexOf(val) > -1)
          ) {
            return item
          }
        })
        this.resetTable(this.fieldReportsFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.fieldTableData = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
      this.page.total = array.length
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.fieldTableData = this.fieldReportsFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.fieldTableData = this.fieldReportsFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleDetail(row) {
      this.$emit('getFieldPassRatio', row, this.type)
    },
  },
}
</script>

<style lang="scss" scoped>
.classification-table {
  .table-content {
    padding: 0 50px 0 60px;
  }
  .sub-title {
    padding: 15px 0 10px 10px;
    color: #141736;
    font-size: 16px;
    font-weight: bold;
  }
  .text {
    vertical-align: middle;
    &.red {
      color: #ff5959;
    }
    &.green {
      color: #00de7d;
    }
  }
}
:deep(.el-table){
  img {
    cursor: pointer;
    margin-left: 5px;
    vertical-align: middle;
  }
}
:deep(.el-table__empty-text){
  width: 100%;
}
</style>
