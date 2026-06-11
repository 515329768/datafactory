<template>
  <!-- <div>数据质量错误数据</div> -->
  <div class="dirtyData">
    <div class="dirtyData-content">
      <div class="search-bar" v-loading="loadingBar">
        <div class="header-title">质检错误数据</div>
        <simple-search
          ref="simpleSearch"
          placehodlerContent="请输入关键字"
          @search="searchHandle"
          class="simpleSearch"
        ></simple-search>
        <div class="bar-list" v-show="searchQuotaList.length > 0">
          <div
            v-for="(item, index) in searchQuotaList"
            :key="index"
            @click="getTableData(item)"
            :class="currentQuota == item.value ? 'activeLine' : ''"
          >
            <span>{{ item.value }}</span>
          </div>
        </div>
      </div>

      <!-- 竖分割线 -->
      <!-- <div class="column-line"></div> -->

      <div
        class="table-content"
        v-loading="loading"
        v-show="dataTempList && dataTempList.length > 0"
      >
        <div class="table-header">
          <span class="table-header-lable">规则名：</span>
          <div class="table-header-value" style="margin-right: 100px">
            {{ ruleName }}
          </div>
          <span class="table-header-lable">规则描述：</span>
          <div class="table-header-value">{{ ruleMemo }}</div>
        </div>
        <el-table
          :data="dataTempList"
          class="table-lined"
          ref="multipleTable"
          :header-cell-style="cellStyle"
          border
          :isIndex="true"
          tooltip-effect="light"
          height="calc(100% - 84px)"
          style="width: 100%"
          id="my-table"
          v-if="columns.length"
          :class="'dirtyDataTanle'"
        >
          <el-table-column
            label="序号"
            type="index"
            align="center"
            width="50"
          ></el-table-column>
          <el-table-column
            v-for="(item, index) in columns"
            :key="index"
            :prop="item"
            show-overflow-tooltip
            :label="item"
            align="center"
            min-width="120px"
          ></el-table-column>
          <template #empty>
            <el-empty
              :image-size="300"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </template>
        </el-table>
        <el-pagination
          style="text-align: right; margin-top: 10px"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="page.currentpage"
          :page-size="page.pagesize"
          :page-sizes="page.sizes"
          :total="page.total"
          layout="total, sizes, prev, pager, next, jumper"
        ></el-pagination>
      </div>

      <div
        class="table-content"
        v-show="!dataTempList || dataTempList.length == 0"
      >
        <el-empty
          :image-size="500"
          :image="getImageUrl('@/assets/image/nocard.png')"
        ></el-empty>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import isEqual from 'lodash/isEqual'
import SimpleSearch from '@/components/commons/simplesearch'
import SimpleButton from '@/components/commons/simplebutton'
import {
  getQuotaByReportId,
  getDirtyDataById,
} from '@/api/dataQuality/qualityManage'
import { setTimeout, clearTimeout } from 'timers'
let timerScrollCol = null
export default {
  name: 'dirtyData',
  components: {
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  data() {
    return {
      loading: false,
      loadingBar: false,
      searchVal: '',
      searchQuotaList: [],
      currentQuota: '',
      columns: [],
      dataSouce: [], //原始数据
      filterData: [], //过滤数据
      dataTempList: [], //展示数据
      page: {
        currentpage: 1,
        pagesize: 20,
        sizes: [10, 20, 30, 50, 100],
        total: 0,
      },
      ruleName: '',
      ruleMemo: '',
      colLable: '',
      // 首次打开页面
      loadFlag: true,
      // 页面中携带的参数信息
      queryValue: {},
    }
  },
  created() {
    this.getSearchQuotaList().then((res) => {
      if (res.data.length > 0) {
        this.getTableData(res.data[0])
      }
    })
    this.queryValue = Object.assign({}, this.$route.query)
    this.loadFlag = false
  },
  activated() {
    if (this.loadFlag && !isEqual(this.queryValue, this.$route.query)) {
      // 先清空之前的数据
      Object.assign(this.$data, this.$options.data.call(this), {
        loadFlag: this.loadFlag,
        queryValue: this.queryValue,
      })
      this.queryValue = Object.assign({}, this.$route.query)
      // 从其他页面跳转进来时，重新加载数据
      this.getSearchQuotaList().then((res) => {
        if (res.data.length > 0) {
          this.getTableData(res.data[0])
        }
      })
    }
  },
  deactivated() {
    this.loadFlag = true
  },
  beforeDestroy() {
    if (timerScrollCol) {
      clearTimeout(timerScrollCol)
    }
  },
  methods: {
    getImageUrl,
    searchHandle(val) {
      this.searchVal = val
      this.getSearchQuotaList()
    },
    getHeightLightCol(value) {
      // "中文名字-MD_ID(MDID)"
      // 得到目标列规则  '中文名字' + '-' + '列名' ?+ '(' + MDID + ')'
      console.log(value)
      let startNum = value.indexOf('-')
      let endNum = value.indexOf('(')
      let heightLightCol = ''

      if (endNum === -1) {
        heightLightCol = value.slice(startNum + 1)
      } else {
        heightLightCol = value.slice(startNum + 1, endNum)
      }
      console.log(heightLightCol)
      return heightLightCol
    },
    moveScrollCol(item) {
      const multipleTable = this.$refs['multipleTable']
      //  table 内容实际长度 bodyWidth
      const tableContentWidth = multipleTable.bodyWidth
      const columns = multipleTable.columns
      // 存放table的容器可视长度 bodyWrapper  clientWidth
      const tableBodyWrapperWidth = multipleTable.bodyWrapper.clientWidth
      //  存放table的容器的class Name 用以判断是否   is-scrolling-none
      //  容器无滚动条时 类名字符串中会含有 is-scrolling-none
      const tableBodyWrapperClassName = multipleTable.bodyWrapper.className
      let heightLightCol = this.getHeightLightCol(item.value) //测试目标列
      this.colLable = heightLightCol
      if (tableBodyWrapperClassName.indexOf('is-scrolling-none') !== -1) return //没有滚动条  就不需要此操作
      let temWidthMap = new Map()
      let temWidth = 50 //滚动初始距离   序号那列长度为50
      let scrollValue = 0
      let maxScrollValue = tableContentWidth - tableBodyWrapperWidth //最大滚动距离

      // 记录每一列距离初始距离的长度
      columns.forEach((column, index) => {
        if (column.realWidth) {
          temWidth += column.realWidth
          temWidthMap.set(column.label, {
            prveWidth: temWidth, //起始位置距离当前列的长度
            selfWidth: column.realWidth, //当前列自身的长度
          })
        }
      })

      temWidthMap.forEach((value, key) => {
        if (key.indexOf(testCol) !== -1) {
          scrollValue =
            value.prveWidth + value.selfWidth - tableBodyWrapperWidth
        }
      })

      let v = document.getElementsByClassName('el-table__body-wrapper')[0]
      if (v) {
        v.scrollLeft = scrollValue
      }
    },
    getSearchQuotaList() {
      this.loadingBar = true
      let params = {
        reportId: this.$route.query.reportId,
        searchVal: this.searchVal,
      }
      return new Promise((resolve, reject) => {
        getQuotaByReportId(params)
          .then((response) => {
            this.searchQuotaList = [...response.data]

            this.loadingBar = false
            resolve(response)
          })
          .catch((error) => {
            this.loadingBar = false
            reject(error)
          })
      })
    },
    getTableData(item) {
      if (timerScrollCol) {
        clearTimeout(timerScrollCol)
      }
      this.currentQuota = item.value
      this.loading = true
      let params = {
        dirtyDataId: item.key,
      }
      return new Promise((resolve, reject) => {
        getDirtyDataById(params)
          .then((response) => {
            this.dealDirtyData(response.data)
            timerScrollCol = setTimeout(() => {
              this.moveScrollCol(item)
            }, 200)
            resolve(response)
          })
          .catch((error) => {
            this.loading = false
            reject(error)
          })
      })
    },
    dealColumns(columns) {
      columns.map((item) => {
        return item
      })
      return columns
    },
    cellStyle(data) {
      if (data.column.label === this.colLable) {
        return 'color: #06c3df;'
      } else {
        return 'color: inherit;'
      }
    },
    dealDirtyData(data) {
      let _this = this
      _this.ruleName = ''
      _this.ruleMemo = ''
      if (data.columns) {
        _this.columns = data.columns
      }
      if (data.values) {
        _this.dataSouce = JSON.parse(data.values)
        _this.page.total = _this.dataSouce.length
        _this.filterData = _this.dataSouce.slice(0, _this.dataSouce.length)
        _this.handleFrontPagination()
      }
      if (data.ruleName) {
        _this.ruleName = data.ruleName
      }
      if (data.ruleMemo) {
        _this.ruleMemo = data.ruleMemo
      }
    },
    handleFrontPagination() {
      this.dataTempList.splice(0, this.dataTempList.length)
      let startRowNum = (this.page.currentpage - 1) * this.page.pagesize
      let endRowNum = this.page.currentpage * this.page.pagesize
      this.dataTempList = this.filterData.slice(startRowNum, endRowNum)
      this.loading = false
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.handleFrontPagination()
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.handleFrontPagination()
    },
  },
}
</script>

<style lang="scss" scoped>
.dirtyData {
  width: 100%;
  height: 100%;

  .simpleSearch {
    display: flex;
    margin: 10px 0px;
    width: 226px;
  }

  .dirtyData-content {
    width: 100%;
    height: 100%;
    background-color: #ebeef7;
    border-radius: 4px;
    display: flex;
  }
  .search-bar {
    display: flex;
    flex-direction: column;
    background-color: #fff;
    padding: 15px;
    margin-right: 15px;
    .bar-list {
      border-radius: 4px;
      border: solid 1px #dbdce1;
      border-bottom: none;
      & > div {
        height: 32px;
        padding: 0 10px;
        font-size: 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: #818590;
        border-bottom: solid 1px #dbdce1;
        cursor: pointer;
        i {
          font-size: 14px;
        }
      }
      .activeLine {
        color: #ffffff;
        background-color: #06c3df;
      }
    }
  }

  .column-line {
    width: 0px;
    height: 100%;
    border-right: 1px #ccc solid;
    margin: 0 20px;
  }

  .table-content {
    width: 80%;
    margin: 15px 14px 15px 0px;
    background-color: #fff;
    padding: 15px;
    .table-header {
      display: flex;
      width: 80%;
      margin: 5px auto 30px;
      .table-header-lable {
        min-width: 60px;
        color: #141736;
        font-weight: 700;
      }
    }
  }
}
</style>
