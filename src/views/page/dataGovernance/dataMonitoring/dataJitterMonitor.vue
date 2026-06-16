<template>
  <div class="dataVolumeMonitor">
    <div class="top-bar">
      <div class="card-item sjl-bg">
        <div class="sjl card-icon"></div>
        <div class="card-text single-text">
          <span class="card-title">今日数据种类</span>
          <span class="card-value">{{ todayDataClassSum }}</span>
        </div>
      </div>
      <div class="card-item sjzl-bg">
        <div class="sjzl card-icon"></div>
        <div class="card-text">
          <span class="card-title">今日接入量</span>
          <span class="card-value">{{ todayAccessSum }}</span>
        </div>
        <div class="card-text">
          <span class="card-title">今日接入抖动率</span>
          <span class="card-value">{{ todayAccessJitterRate }}</span>
        </div>
      </div>
      <div class="card-item sjhb-bg">
        <div class="sjhb card-icon"></div>
        <div class="card-text">
          <span class="card-title">今日处理量</span>
          <span class="card-value">{{ todayHandleSum }}</span>
        </div>
        <div class="card-text">
          <span class="card-title">今日处理抖动率</span>
          <span class="card-value">{{ todayHandleJitterRate }}</span>
        </div>
      </div>
      <div class="card-item sjdd-bg">
        <div class="sjdd card-icon"></div>
        <div class="card-text">
          <span class="card-title">今日入库量</span>
          <span class="card-value">{{ todayInsertSum }}</span>
        </div>
        <div class="card-text">
          <span class="card-title">今日入库抖动率</span>
          <span class="card-value">{{ todayInsertJitterRate }}</span>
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
            <div class="header-title">数据抖动</div>
            <el-radio-group
              v-model="timeState"
              size="small"
              @change="getChartData"
            >
              <el-radio-button label="today">今日</el-radio-button>
              <el-radio-button label="24hours">最近24小时</el-radio-button>
            </el-radio-group>
          </div>
          <df-common-chart
            v-if="Object.keys(this.lineOptionData).length"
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
            v-if="tableData.length > 0"
            class="table-lined"
            border
            ref="dataTable"
            style="width: 100%"
            tooltip-effect="light"
            :data="tableData"
            height="380px"
          >
            <el-table-column min-width="250" show-overflow-tooltip fixed>
              <template #default="scope">{{
                tableTitle[scope.$index]
              }}</template>
            </el-table-column>
            <el-table-column
              min-width="120"
              show-overflow-tooltip
              v-for="(item, index) of tableHead"
              :label="`${item}:00`"
              :key="index"
            >
              <template #default="scope">{{ scope.row[index] }}</template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import { Search as ElIconSearch } from '@element-plus/icons'
import commonChart from '@/components/df-common-chart/index.vue'
import SimpleSearch from '@/components/df-commons/df-search'
import SimpleButton from '@/components/df-commons/df-button'
import {
  getDataJitterMonitor,
  getChartDataDJM,
} from '@/api/dataUpdate/dataUpdate'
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
      todayAccessJitterRate: '',
      todayHandleSum: '',
      todayHandleJitterRate: '',
      todayInsertSum: '',
      todayInsertJitterRate: '',
      timeState: 'today',
      dataJitterTables: [],
      tableData: [],
      tableHead: [],
      tableTitle: [],
      page: {
        currentpage: 1,
        pagesize: 10,
        sizes: [10, 20],
        total: 0,
      },
      lineOptionData: {},
      barOptionData: {},
      dataCountTrends: [],
      ElIconSearch,
    }
  },
  name: 'dataJitterMonitor',
  components: {
    commonChart,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getDataJitterMonitor()
  },
  methods: {
    getImageUrl,
    // 获取左侧树、页面顶部卡片数据值
    getDataJitterMonitor(val) {
      this.loadingTree = true
      let params = {
        searchName: val || '',
      }
      return new Promise((resolve, reject) => {
        getDataJitterMonitor(params)
          .then((response) => {
            this.treeData = (response.data && response.data.leftTree) || []
            // 默认选中tree中第一条数据
            if (
              this.treeData.length > 0 &&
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
              todayAccessJitterRate,
              todayHandleSum,
              todayHandleJitterRate,
              todayInsertSum,
              todayInsertJitterRate,
            } = (response.data && response.data) || {}
            this.todayDataClassSum = todayDataClassSum || 0
            this.todayAccessSum = todayAccessSum || 0
            this.todayAccessJitterRate = todayAccessJitterRate || 0
            this.todayHandleSum = todayHandleSum || 0
            this.todayHandleJitterRate = todayHandleJitterRate || 0
            this.todayInsertSum = todayInsertSum || 0
            this.todayInsertJitterRate = todayInsertJitterRate || 0

            this.loadingTree = false
          })
          .catch(() => {
            this.loadingTree = false
          })
      })
    },

    // 获取图表数据
    getChartData() {
      if (!this.currentNode) return
      this.loading = true
      let params = {
        tableId: this.currentNode,
        dataJitterTime: this.timeState,
      }
      return new Promise((resolve, reject) => {
        getChartDataDJM(params)
          .then((response) => {
            let { dataJitterCharts, dataJitterTables = [] } =
              response.data || {}
            this.tableData =
              dataJitterTables.map((item) => {
                return item.dataSums || []
              }) || []
            this.tableTitle =
              dataJitterTables.map((item) => {
                return item.dataType || ''
              }) || []
            this.tableHead =
              dataJitterTables.length > 0 ? dataJitterTables[0].pushHours : []
            this.getLineData(dataJitterCharts)
            this.$nextTick(() => {
              this.$refs.dataTable.doLayout()
            })

            this.loading = false
          })
          .catch(() => {
            this.loading = false
          })
      })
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
      this.getDataJitterMonitor(this.filterText)
    },
    handleNodeClick(data) {
      this.currentNode = data.tableId
      this.getChartData()
    },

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
          data: item.jitterRate,
          itemStyle: { color: colorList[index % 6] },
        })
      })

      this.lineOptionData = {
        tooltip: {
          trigger: 'axis',
          formatter: function (params) {
            var html = params[0].name + ':00时---数据抖动率<br/>'
            for (var i = 0; i < params.length; i++) {
              html +=
                params[i].marker +
                params[i].seriesName +
                '：' +
                params[i].value +
                '%' +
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
          axisLabel: {
            formatter: '{value} %',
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
          padding-bottom: 5px;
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
      min-height: calc(100% - 15px);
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
