<template>
  <div class="dataVolumeMonitor">
    <div class="top-bar">
      <div class="card-item sjl-bg">
        <div class="sjl card-icon"></div>
        <div class="card-text single-text">
          <span class="card-title">今日数据种类</span>
          <span class="card-value" :title="todayDataClassSum">{{
            todayDataClassSum
          }}</span>
        </div>
      </div>
      <div class="card-item sjzl-bg">
        <div class="sjzl card-icon"></div>
        <div class="card-text">
          <span class="card-title">今日接入量</span>
          <span class="card-value" :title="todayAccessSum">{{
            todayAccessSum
          }}</span>
        </div>
        <div class="card-text">
          <span class="card-title">今日异常量</span>
          <span class="card-value" :title="todayAccessAbnormalSum">{{
            todayAccessAbnormalSum
          }}</span>
        </div>
      </div>
      <div class="card-item sjhb-bg">
        <div class="sjhb card-icon"></div>
        <div class="card-text">
          <span class="card-title">今日处理量</span>
          <span class="card-value" :title="todayHandleSum">{{
            todayHandleSum
          }}</span>
        </div>
        <div class="card-text">
          <span class="card-title">今日异常量</span>
          <span class="card-value" :title="todayHandleAbnormalSum">{{
            todayHandleAbnormalSum
          }}</span>
        </div>
      </div>
      <div class="card-item sjdd-bg">
        <div class="sjdd card-icon"></div>
        <div class="card-text">
          <span class="card-title">今日入库量</span>
          <span class="card-value" :title="todayInsertSum">{{
            todayInsertSum
          }}</span>
        </div>
        <div class="card-text">
          <span class="card-title">今日异常量</span>
          <span class="card-value" :title="todayInsertAbnormalSum">{{
            todayInsertAbnormalSum
          }}</span>
        </div>
      </div>
    </div>
    <div class="volumnContainer">
      <div class="tree-bar">
        <div class="top-search">
          <el-input
            placeholder="请输入关键字搜索"
            size="small"
            clearable
            v-model.trim="filterText"
            @keyup.enter.native="searchVal"
            :prefix-icon="ElIconSearch"
            style="width: 210px"
          ></el-input>
        </div>
        <el-tree
          v-loading="loadingTree"
          ref="nodeTree"
          class="custom-tree"
          :data="treeData"
          :highlight-current="true"
          :props="defaultProps"
          node-key="value"
          @node-click="handleNodeClick"
          default-expand-all
          :check-strictly="true"
          :check-on-click-node="true"
          :expand-on-click-node="false"
          :filter-node-method="filterNode"
        >
          <template #default="{ node }">
            <div class="tree-content">
            <img
              v-if="node.level == 1"
              src="@/assets/image/icon-datacenter.png"
              alt
              class="img-icon"
            />
            <span
              :class="['tree-text', node.level == 2 ? 'second-text' : '']"
              >{{ node.label }}</span
            >
            </div>
          </template>
        </el-tree>
      </div>
      <div class="content-right" v-loading="loading">
        <div class="card-box mb-m">
          <div class="flex-div">
            <div class="header-title">数据量</div>
            <el-radio-group
              v-model="dataTime"
              size="small"
              @change="handleTimeChange(1)"
            >
              <el-radio-button label="today">今日</el-radio-button>
              <el-radio-button label="24hours">最近24小时</el-radio-button>
            </el-radio-group>
          </div>
          <df-common-chart
            v-if="hasChart"
            id="line-chart"
            height="350"
            :option="lineOptionData"
          ></df-common-chart>
          <el-empty
            v-else
            :image-size="350"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
          <el-table
            v-if="hasDataSumTable"
            class="table-lined"
            border
            ref="dataTable"
            max-height="220px"
            style="width: 100%"
            tooltip-effect="light"
            :data="dataSumTable"
            :span-method="objectSpanMethod"
          >
            <el-table-column
              prop="tableNameCh"
              show-overflow-tooltip
              label="数据中文名"
            ></el-table-column>
            <el-table-column
              prop="tableNameCh"
              show-overflow-tooltip
              label="数据英文名"
            ></el-table-column>
            <el-table-column
              prop="tableId"
              show-overflow-tooltip
              label="数据协议名"
            ></el-table-column>
            <el-table-column
              prop="accessSum"
              show-overflow-tooltip
              label="接入量(条)"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="handlerSum"
              show-overflow-tooltip
              label="处理量(条)"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="insertSum"
              show-overflow-tooltip
              label="入库量(条)"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="storageLocation"
              show-overflow-tooltip
              label="数据位置"
            ></el-table-column>
          </el-table>
        </div>
        <div class="card-box mb-m">
          <div class="flex-div">
            <div class="header-title">数据异常量</div>
            <el-radio-group
              v-model="dataTimeAbnormal"
              size="small"
              @change="handleTimeChange(2)"
            >
              <el-radio-button label="today">今日</el-radio-button>
              <el-radio-button label="24hours">最近24小时</el-radio-button>
            </el-radio-group>
          </div>
          <df-common-chart
            v-if="hasAbnormal"
            id="abnormal-line-chart"
            height="350"
            :option="lineOptionDataAbnormalSum"
          ></df-common-chart>
          <el-empty
            v-else
            :image-size="350"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
          <el-table
            v-if="hasTableAbnormal"
            class="table-lined"
            border
            ref="dataTable"
            max-height="220px"
            style="width: 100%"
            tooltip-effect="light"
            :data="dataSumTableAbnormal"
            :span-method="objectSpanMethod"
          >
            <el-table-column
              prop="tableNameCh"
              show-overflow-tooltip
              label="数据中文名"
            ></el-table-column>
            <el-table-column
              prop="tableNameEn"
              show-overflow-tooltip
              label="数据英文名"
            ></el-table-column>
            <el-table-column
              prop="tableId"
              show-overflow-tooltip
              label="数据协议名"
            ></el-table-column>
            <el-table-column
              prop="accessSum"
              show-overflow-tooltip
              label="接入量(条)"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="handlerSum"
              show-overflow-tooltip
              label="处理量(条)"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="insertSum"
              show-overflow-tooltip
              label="入库量(条)"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="storageLocation"
              show-overflow-tooltip
              label="数据位置"
            ></el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import echarts from 'echarts'
import commonChart from '@/components/df-common-chart/index.vue'
import SimpleSearch from '@/components/df-commons/df-search'
import SimpleButton from '@/components/df-commons/df-button'
import { timeStampToTime, formatDate } from '@/utils/index'
import { getDataSumMonitor, getChartData } from '@/api/dataUpdate/dataUpdate'
export default {
  data() {
    return {
      loadingTree: false,
      filterText: '',
      treeData: [],
      currentNode: '',
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      loading: false,
      todayDataClassSum: '',
      todayAccessSum: '',
      todayAccessAbnormalSum: '',
      todayHandleSum: '',
      todayHandleAbnormalSum: '',
      todayInsertSum: '',
      todayInsertAbnormalSum: '',
      dataTime: 'today',
      dataTimeAbnormal: 'today',
      dataSumTable: [],
      dataSumTableAbnormal: [],
      tableData: [],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20],
        total: 0,
      },
      searchForm: {
        areaName: '全部',
        operatorName: '全部',
        networkTypeName: '全部',
        dt: '1',
      },
      areaMenu: [],
      operatorMenu: [],
      networkTypeMenu: [],
      lineOptionData: {},
      lineOptionDataAbnormalSum: {},
      ElIconSearch,
    }
  },
  name: 'dataVolumeMonitor',
  components: {
    commonChart,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getDataSumMonitor()
  },
  computed: {
    hasChart() {
      return (
        this.lineOptionData &&
        Object.keys(this.lineOptionData) &&
        Object.keys(this.lineOptionData).length
      )
    },
    hasDataSumTable() {
      return this.dataSumTable && this.dataSumTable.length
    },
    hasAbnormal() {
      return (
        this.lineOptionDataAbnormalSum &&
        Object.keys(this.lineOptionDataAbnormalSum) &&
        Object.keys(this.lineOptionDataAbnormalSum).length
      )
    },
    hasTableAbnormal() {
      return this.dataSumTableAbnormal && this.dataSumTableAbnormal.length
    },
  },
  methods: {
    getImageUrl,
    // 获取左侧树、页面顶部卡片数据值
    getDataSumMonitor(val) {
      this.loadingTree = true
      let params = {
        searchName: val || '',
      }
      return new Promise((resolve, reject) => {
        getDataSumMonitor(params)
          .then((response) => {
            this.treeData = (response.data && response.data.leftTree) || []
            // 默认选中tree中第一条数据
            if (
              this.treeData.length > 0 &&
              this.treeData[0].children &&
              this.treeData[0].children.length > 0
            ) {
              this.handleNodeClick(this.treeData[0].children[0])
              this.$nextTick(() => {
                this.$refs.nodeTree.setCurrentKey(
                  this.treeData[0].children[0].value
                )
              })
            }
            let {
              todayDataClassSum,
              todayAccessSum,
              todayAccessAbnormalSum,
              todayHandleSum,
              todayHandleAbnormalSum,
              todayInsertSum,
              todayInsertAbnormalSum,
            } = (response.data && response.data) || {}
            this.todayDataClassSum = todayDataClassSum || 0
            this.todayAccessSum = todayAccessSum || 0
            this.todayAccessAbnormalSum = todayAccessAbnormalSum || 0
            this.todayHandleSum = todayHandleSum || 0
            this.todayHandleAbnormalSum = todayHandleAbnormalSum || 0
            this.todayInsertSum = todayInsertSum || 0
            this.todayInsertAbnormalSum = todayInsertAbnormalSum || 0

            this.loadingTree = false
          })
          .catch(() => {
            this.loadingTree = false
          })
      })
    },
    // 获取图表数据
    getChartData(val) {
      if (!this.currentNode) return
      this.loading = true
      let params = {
        tableId: this.currentNode,
        dataSumTime: this.dataTime,
        dataSumTimeAbnormal: this.dataTimeAbnormal,
      }
      getChartData(params)
        .then((response) => {
          let {
            dataSumTable,
            dataSumTableAbnormal,
            dataSumCharts,
            dataSumChartsAbnormal,
          } = response.data || {}
          if (!val || val == 1) {
            let arr1 = []
            dataSumTable &&
              dataSumTable.insertSumList &&
              dataSumTable.insertSumList.forEach((item) => {
                arr1.push(Object.assign({}, dataSumTable, item))
              })
            this.dataSumTable = arr1
            this.getLineData(dataSumCharts)
          }

          if (!val || val == 2) {
            let arr2 = []
            dataSumTableAbnormal &&
              dataSumTableAbnormal.insertSumList &&
              dataSumTableAbnormal.insertSumList.forEach((item) => {
                arr2.push(Object.assign({}, dataSumTableAbnormal, item))
              })
            this.dataSumTableAbnormal = arr2
            this.getLineDataAbnormal(dataSumChartsAbnormal)
          }

          this.loading = false
        })
        .catch(() => {
          this.loading = false
        })
    },
    handleTimeChange(val) {
      this.getChartData(val)
    },
    // 左侧树搜索
    filterNode(val, data) {
      if (!val) return true
      return (
        data.label.indexOf(val.toUpperCase()) !== -1 ||
        data.label.indexOf(val.toLowerCase()) !== -1
      )
    },
    searchVal() {
      this.getDataSumMonitor(this.filterText)
    },
    handleNodeClick(data) {
      this.currentNode = data.tableId
      this.getChartData()
    },

    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex != 5 && columnIndex != 6) {
        let _row = (row.insertSumList && row.insertSumList.length) || 0
        let _col = _row > 0 ? 1 : 0
        return {
          rowspan: rowIndex == 0 ? _row : 0,
          colspan: _col,
        }
      }
    },

    // 折线图
    getLineData(params) {
      let seriesData = [],
        pushHours = []
      let legend = params.map((item) => item.dataType)
      pushHours = params.length > 0 ? params[0].pushHours : []
      let colorList = [
        '#ff7070',
        '#00c2de',
        '#3478fb',
        '#e0c3a7',
        '#52dc39',
        '#ffe430',
      ]
      params.forEach((item, index) => {
        seriesData.push({
          name: item.dataType,
          type: 'line',
          data: item.dataSums,
          itemStyle: { color: colorList[index % 6] },
        })
      })

      this.lineOptionData = {
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            var html = params[0].name + ':00时---数据量<br/>'
            for (var i = 0; i < params.length; i++) {
              html +=
                params[i].marker +
                params[i].seriesName +
                '：' +
                params[i].value +
                '<br/>'
            }
            return html
          },
        },
        legend: {
          data: legend,
          top: '0',
          right: '0',
          itemWidth: 24,
          itemHeight: 4,
        },
        grid: {
          left: '3%',
          right: '5%',
          bottom: '10%',
          top: '20%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: pushHours,
          boundaryGap: false,
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
          axisLabel: {
            formatter: '{value}:00',
          },
        },
        yAxis: {
          type: 'value',
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
        },
        series: seriesData,
      }
    },
    getLineDataAbnormal(params) {
      let seriesData = [],
        pushHours = []
      let legend = params.map((item) => item.dataType)
      pushHours = params.length > 0 ? params[0].pushHours : []
      let colorList = [
        '#ff7070',
        '#00c2de',
        '#3478fb',
        '#e0c3a7',
        '#52dc39',
        '#ffe430',
      ]
      params.forEach((item, index) => {
        seriesData.push({
          name: item.dataType,
          type: 'line',
          data: item.dataSums,
          itemStyle: { color: colorList[index % 6] },
        })
      })

      this.lineOptionDataAbnormalSum = {
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            var html = params[0].name + ':00时---数据异常量<br/>'
            for (var i = 0; i < params.length; i++) {
              html +=
                params[i].marker +
                params[i].seriesName +
                '：' +
                params[i].value +
                '<br/>'
            }
            return html
          },
        },
        legend: {
          data: legend,
          top: '0',
          right: '0',
          itemWidth: 24,
          itemHeight: 4,
        },
        grid: {
          left: '3%',
          right: '5%',
          bottom: '10%',
          top: '20%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: pushHours,
          boundaryGap: false,
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
          axisLabel: {
            formatter: '{value}:00',
          },
        },
        yAxis: {
          type: 'value',
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
        },
        series: seriesData,
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.dataVolumeMonitor {
  width: 100%;
  height: 100%;
  .top-bar {
    height: 130px;
    padding: 10px;
    background-color: #ebeef7;
    border-radius: 4px;
    display: flex;
    .card-item {
      &:nth-of-type(1) {
        border-radius: 4px 0 0 4px;
      }
      &:nth-last-of-type(1) {
        border-radius: 0 4px 4px 0;
      }
      position: relative;
      background: #fff;
      padding: 15px 5px 40px 68px;
      vertical-align: middle;
      width: 25%;
      overflow: hidden;
      .single-text {
        height: 100%;
      }
      .card-text {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 0 5px;
        .card-title {
          font-size: 14px;
          color: #818590;
          padding: 0 5px 5px 0;
          flex-shrink: 0;
        }
        .card-value {
          font-size: 24px;
          color: #141739;
          font-weight: 700;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }
      .card-image {
        flex-shrink: 0;
        height: 60px;
        width: 113px;
      }
      .card-icon {
        width: 48px;
        height: 48px;
        position: absolute;
        top: 15px;
        left: 15px;
      }
    }
    .sjl {
      background: url(@/assets/image/historicalDataMonitor/sjl.png) no-repeat;
      background-size: 100% 100%;
    }
    .sjl-bg {
      background: url(@/assets/image/historicalDataMonitor/1.png) no-repeat
        bottom #fff;
      background-size: 100% 40px;
    }
    .sjzl {
      background: url(@/assets/image/historicalDataMonitor/sjzl.png) no-repeat;
      background-size: 100% 100%;
    }
    .sjzl-bg {
      background: url(@/assets/image/historicalDataMonitor/2.png) no-repeat
        bottom #fff;
      background-size: 100% 40px;
    }
    .sjhb {
      background: url(@/assets/image/historicalDataMonitor/sjhb.png) no-repeat;
      background-size: 100% 100%;
    }
    .sjhb-bg {
      background: url(@/assets/image/historicalDataMonitor/3.png) no-repeat
        bottom #fff;
      background-size: 100% 40px;
    }
    .sjdd {
      background: url(@/assets/image/historicalDataMonitor/sjdd.png) no-repeat;
      background-size: 100% 100%;
    }
    .sjdd-bg {
      background: url(@/assets/image/historicalDataMonitor/4.png) no-repeat
        bottom #fff;
      background-size: 100% 40px;
    }
  }
  .volumnContainer {
    width: 100%;
    height: calc(100% - 130px);
    display: flex;
    .tree-bar {
      width: 230px;
      padding-top: 26px;
      background-color: #fafafa;
      font-size: 14px;
      .top-search {
        margin: 0 10px 10px 10px;
      }
      .custom-tree {
        height: calc(100% - 42px);
      }
    }

    .card-box {
      padding: 15px;
      background-color: #fff;
      border-radius: 4px;
    }
    .flex-div {
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
