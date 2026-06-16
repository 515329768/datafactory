<template>
  <div class="historicalDataMonitor">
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
        v-if="treeData.length > 0"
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
          <span :class="['tree-text', node.level == 2 ? 'second-text' : '']">{{
            node.label
          }}</span>
          </div>
        </template>
      </el-tree>
      <div v-else class="no-tree">
        <el-empty
          :image-size="200"
          :image="getImageUrl('@/assets/image/notree.png')"
        ></el-empty>
      </div>
    </div>
    <div class="content-right" v-loading="loading">
      <div class="top-div">
        <div class="card-item">
          <div class="sjl card-icon"></div>
          <div class="card-text">
            <span class="card-title">昨日数据量</span>
            <span class="card-value">{{ yesterdaySum || '--' }}</span>
          </div>
          <div class="sjl-bg card-image"></div>
        </div>
        <div class="card-item">
          <div class="sjzl card-icon"></div>
          <div class="card-text">
            <span class="card-title">昨日数据种类</span>
            <span class="card-value">{{ yesterdayDataCategory || '--' }}</span>
          </div>
          <div class="sjzl-bg card-image"></div>
        </div>
        <div class="card-item">
          <div class="sjhb card-icon"></div>
          <div class="card-text">
            <span class="card-title">昨日数据环比</span>
            <span class="card-value">{{
              yesterdayLinkRelativeRatio || '--'
            }}</span>
          </div>
          <div class="sjhb-bg card-image"></div>
        </div>
        <div class="card-item">
          <div class="sjdd card-icon"></div>
          <div class="card-text">
            <span class="card-title">昨日数据抖动</span>
            <span class="card-value">{{ yesterdayFluctuateRate || '--' }}</span>
          </div>
          <div class="sjdd-bg card-image"></div>
        </div>
      </div>
      <div class="mid-div">
        <div class="mid-title">
          <span>当前数据：</span>
          <div class="title-value">{{ currentNode }}</div>
        </div>
        <div class="mid-search-group">
          <el-form ref="form" :model="searchForm" :inline="true" size="small">
            <el-form-item label="区域：">
              <el-select
                style="width: 140px"
                v-model="searchForm.areaName"
                size="small"
                @change="getHDMData"
              >
                <el-option
                  v-for="item in areaMenu"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="运营商：">
              <el-select
                style="width: 140px"
                v-model="searchForm.operatorName"
                size="small"
                @change="getHDMData"
              >
                <el-option
                  v-for="item in operatorMenu"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="网络类型：">
              <el-select
                style="width: 140px"
                v-model="searchForm.networkTypeName"
                size="small"
                @change="getHDMData"
              >
                <el-option
                  v-for="item in networkTypeMenu"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-form>
          <div>
            <el-radio-group
              v-model="searchForm.dt"
              size="small"
              @change="getHDMData"
            >
              <el-radio-button label="1">昨日</el-radio-button>
              <el-radio-button label="7">最近7天</el-radio-button>
              <el-radio-button label="15">最近15天</el-radio-button>
              <el-radio-button label="30">最近30天</el-radio-button>
            </el-radio-group>
          </div>
        </div>
        <div class="mid-echars">
          <div class="dataNums">
            <div style="margin-bottom: 0px" class="header-title mb-m">
              数据量趋势
            </div>
            <df-common-chart
              v-if="dataCountTrends.length > 0"
              id="line-chart"
              height="300"
              :option="lineOptionData"
            ></df-common-chart>
            <el-empty
              v-else
              :image-size="200"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </div>
          <div class="dataAreas">
            <div style="margin-bottom: 0px" class="header-title mb-m">
              数据区域分布
            </div>
            <df-common-chart
              v-if="dataAreaCity.length > 0"
              id="line-chart2"
              height="300"
              :option="barOptionData"
            ></df-common-chart>
            <el-empty
              v-else
              :image-size="200"
              :image="getImageUrl('@/assets/image/nodata.png')"
            ></el-empty>
          </div>
        </div>
      </div>
      <div class="bottom-div">
        <div class="data-table">
          <el-button class="checkMore" @click="checkMore('data')" type="text"
            >查看更多</el-button
          >
          <div class="header-title mb-m">数据种类({{ dataClass.length }})</div>
          <el-table
            class="table-lined"
            border
            ref="dataTable"
            max-height="220px"
            style="width: 100%"
            tooltip-effect="light"
            :data="dataClass.slice(0, 5)"
          >
            <el-table-column
              type="index"
              align="center"
              label="序号"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="dataClass"
              show-overflow-tooltip
              label="数据种类"
            ></el-table-column>
            <el-table-column
              prop="dataCount"
              show-overflow-tooltip
              label="数据量(条)"
              align="right"
              min-width="110px"
            ></el-table-column>
            <el-table-column
              prop="ratio"
              show-overflow-tooltip
              label="占比(%)"
              align="right"
            ></el-table-column>
            <template #empty>
              <el-empty
                :image-size="160"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </div>
        <div class="app-table">
          <el-button class="checkMore" @click="checkMore('app')" type="text"
            >查看更多</el-button
          >
          <div class="header-title mb-m">应用种类({{ appClass.length }})</div>
          <el-table
            class="table-lined"
            border
            ref="appTable"
            max-height="220px"
            style="width: 100%"
            tooltip-effect="light"
            :data="appClass.slice(0, 5)"
          >
            <el-table-column
              type="index"
              align="center"
              label="序号"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="appClass"
              show-overflow-tooltip
              label="应用种类"
            ></el-table-column>
            <el-table-column
              prop="dataCount"
              show-overflow-tooltip
              label="数据量(条)"
              align="right"
              min-width="110px"
            ></el-table-column>
            <el-table-column
              prop="ratio"
              show-overflow-tooltip
              label="占比(%)"
              align="right"
            ></el-table-column>
            <template #empty>
              <el-empty
                :image-size="160"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </div>
        <div class="event-table">
          <el-button class="checkMore" @click="checkMore('event')" type="text"
            >查看更多</el-button
          >
          <div class="header-title mb-m">事件种类({{ eventClass.length }})</div>
          <el-table
            class="table-lined"
            border
            ref="eventTable"
            max-height="220px"
            style="width: 100%"
            tooltip-effect="light"
            :data="eventClass.slice(0, 5)"
          >
            <el-table-column
              type="index"
              align="center"
              label="序号"
              width="50"
            ></el-table-column>
            <el-table-column
              prop="eventClass"
              show-overflow-tooltip
              label="事件种类"
            ></el-table-column>
            <el-table-column
              prop="dataCount"
              show-overflow-tooltip
              label="数据量(条)"
              align="right"
              min-width="110px"
            ></el-table-column>
            <el-table-column
              prop="ratio"
              show-overflow-tooltip
              label="占比(%)"
              align="right"
            ></el-table-column>
            <template #empty>
              <el-empty
                :image-size="160"
                :image="getImageUrl('@/assets/image/nodata.png')"
              ></el-empty>
            </template>
          </el-table>
        </div>
      </div>
    </div>
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="650px">
      <df-search
        ref="simpleSearch"
        placehodlerContent="请输入关键词"
        @search="searchHandle"
      ></df-search>
      <el-table
        class="table-lined"
        ref="multipleTable"
        :data="tableData"
        border
        tooltip-effect="light"
        :height="dialogHeight"
        style="width: 100%; margin-top: 10px"
      >
        <el-table-column
          type="index"
          align="center"
          label="序号"
          width="50"
        ></el-table-column>
        <el-table-column
          :prop="
            dialogTitle.indexOf('数据') > -1
              ? 'dataClass'
              : dialogTitle.indexOf('应用') > -1
              ? 'appClass'
              : 'eventClass'
          "
          show-overflow-tooltip
          label="事件种类"
        ></el-table-column>
        <el-table-column
          prop="dataCount"
          show-overflow-tooltip
          label="数据量(条)"
          min-width="110px"
          align="right"
        ></el-table-column>
        <el-table-column
          prop="ratio"
          show-overflow-tooltip
          label="占比(%)"
          align="right"
        ></el-table-column>
        <template #empty>
          <el-empty
            :image-size="200"
            :image="getImageUrl('@/assets/image/nodata.png')"
          ></el-empty>
        </template>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        style="text-align: right; margin-top: 10px"
        :current-page="page.currentpage"
        :page-size="page.pagesize"
        :page-sizes="page.sizes"
        :total="page.total"
        layout="total, sizes, prev, pager, next, jumper"
      >
      </el-pagination>
    </el-dialog>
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
import { getHDMCommon, getHDMData } from '@/api/dataUpdate/dataUpdate'
export default {
  data() {
    return {
      filterText: '',
      treeData: [],
      currentNode: '',
      defaultProps: {
        children: 'children',
        label: 'label',
      },
      loading: false,
      yesterdaySum: '',
      yesterdayDataCategory: '',
      yesterdayLinkRelativeRatio: '',
      yesterdayFluctuateRate: '',
      dataClass: [],
      appClass: [],
      eventClass: [],
      dialogTitle: '应用种类',
      dialogVisible: false,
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
      barOptionData: {},
      dataCountTrends: [],
      // testLineData: {
      //   yidong: [5169, 7628, 2984, 9153, 2846],
      //   dianxin: [5615, 9648, 7683, 5364, 5974],
      //   liantong: [4123, 4006, 10511, 6228, 7963],
      //   quanbu: [4385, 5861, 5894, 7982, 5167],
      //   dateDate: ["4/1", "4/2", "4/3", "4/4", "4/5"]
      // },
      // dataAreaCount: {
      //   yiDongCount: [5169, 7628, 2984, 9153, 2846, 6126, 3625, 4134],
      //   dianXinCount: [5615, 9648, 7683, 5364, 5974, 5361, 1274, 3512],
      //   lianTongCount: [4123, 4006, 10511, 6228, 7963, 1542, 3684, 5324],
      //   city: ["杭州", "温州", "宁波", "金华", "衢州", "台州", "绍兴", "嘉兴"]
      // }
      dataAreaCity: [],
      ElIconSearch,
    }
  },
  name: 'historicalDataMonitor',
  components: {
    commonChart,
    'simple-search': SimpleSearch,
    'simple-button': SimpleButton,
  },
  created() {
    this.getHDMCommon()
  },
  computed: {
    dialogHeight: function () {
      return window.innerHeight - 372 + 'px'
    },
  },
  methods: {
    getImageUrl,
    // 获取左侧树、页面顶部卡片数据值
    getHDMCommon() {
      return new Promise((resolve, reject) => {
        getHDMCommon().then((response) => {
          this.treeData = (response.data && response.data.leftTree) || []
          // 默认选中tree中第一条数据
          if (this.treeData.length > 0) {
            this.handleNodeClick(this.treeData[0])
            this.$nextTick(() => {
              this.$refs.nodeTree.setCurrentKey(this.treeData[0].value)
            })
          }
          this.yesterdaySum =
            (response.data && response.data.yesterdaySum) || ''
          this.yesterdayDataCategory =
            (response.data && response.data.yesterdayDataCategory) || ''
          this.yesterdayLinkRelativeRatio =
            (response.data && response.data.yesterdayLinkRelativeRatio) || ''
          this.yesterdayFluctuateRate =
            (response.data && response.data.yesterdayFluctuateRate) || ''
        })
      })
    },
    // 获取图表数据
    getHDMData() {
      this.loading = true
      let timeVal = ''
      let curTime = new Date().getTime()
      switch (this.searchForm.dt) {
        case '1':
          timeVal = formatDate(new Date(curTime - 24 * 3600 * 1000), 'yyyyMMdd')
          break
        case '7':
          timeVal = formatDate(
            new Date(curTime - 24 * 3600 * 7 * 1000),
            'yyyyMMdd'
          )
          break
        case '15':
          timeVal = formatDate(
            new Date(curTime - 24 * 3600 * 15 * 1000),
            'yyyyMMdd'
          )
          break
        case '30':
          timeVal = formatDate(
            new Date(curTime - 24 * 3600 * 30 * 1000),
            'yyyyMMdd'
          )
          break
        default:
          break
      }
      let params = {
        searchName: this.currentNode,
        areaName: this.searchForm.areaName,
        operatorName: this.searchForm.operatorName,
        networkTypeName: this.searchForm.networkTypeName,
        dt: timeVal,
      }
      getHDMData(params)
        .then((response) => {
          this.areaMenu = (response.data && response.data.areaMenu) || []
          this.operatorMenu =
            (response.data && response.data.operatorMenu) || []
          this.networkTypeMenu =
            (response.data && response.data.networkTypeMenu) || []
          this.dataClass = (response.data && response.data.dataClass) || []
          this.appClass = (response.data && response.data.appClass) || []
          this.eventClass = (response.data && response.data.eventClass) || []
          this.dataCountTrends =
            (response.data && response.data.dataCountTrends) || []
          let dataAreaCount =
            (response.data && response.data.dataAreaCount) || []
          this.dataAreaCity =
            (response.data &&
              response.data.dataAreaCount &&
              response.data.dataAreaCount.city) ||
            []
          this.getLineData(this.dataCountTrends)
          this.getBarData(dataAreaCount)

          this.loading = false
        })
        .catch(() => {
          this.loading = false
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
      this.$refs.nodeTree.filter(this.filterText)
    },
    handleNodeClick(data) {
      this.currentNode = data.label
      this.getHDMData()
    },
    // 查看更多
    checkMore(type) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.simpleSearch.clearInputVal()
      })
      switch (type) {
        case 'data':
          this.dialogTitle = `数据种类(${this.dataClass.length})`
          this.tableDataAll = this.dataClass
          break
        case 'app':
          this.dialogTitle = `应用种类(${this.appClass.length})`
          this.tableDataAll = this.appClass
          break
        case 'event':
          this.dialogTitle = `事件种类(${this.eventClass.length})`
          this.tableDataAll = this.eventClass
          break
      }
      this.tableDataFilter = this.tableDataAll
      this.resetTable(this.tableDataFilter)
    },
    searchHandle(val) {
      if (!val) {
        this.tableDataFilter = this.tableDataAll
        this.resetTable(this.tableDataFilter)
      } else {
        this.tableDataFilter = this.tableDataAll.filter((item) => {
          if (
            (item.dataClass && item.dataClass.indexOf(val) > -1) ||
            (item.appClass && item.appClass.indexOf(val) > -1) ||
            (item.eventClass && item.eventClass.indexOf(val) > -1)
          ) {
            return item
          }
        })
        this.resetTable(this.tableDataFilter)
      }
    },
    // 搜索后重置表格数据
    resetTable(array) {
      this.page.currentpage = 1
      this.page.total = array.length
      this.tableData = array.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleCurrentChange(val) {
      this.page.currentpage = val
      this.tableData = this.tableDataFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },
    handleSizeChange(val) {
      this.page.pagesize = val
      this.tableData = this.tableDataFilter.slice(
        (this.page.currentpage - 1) * this.page.pagesize,
        this.page.currentpage * this.page.pagesize
      )
    },

    // 数据量趋势(折线图)
    getLineData(params) {
      let dt = [],
        yiDongCount = [],
        dianXinCount = [],
        lianTongCount = [],
        allCount = []
      params.forEach((item) => {
        dt.push(item.dt)
        yiDongCount.push(item.yiDongCount)
        dianXinCount.push(item.dianXinCount)
        lianTongCount.push(item.lianTongCount)
        allCount.push(item.allCount)
      })
      this.lineOptionData = {
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          data: ['移动', '电信', '联通', '全部'],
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
          data: dt,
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
        series: [
          {
            name: '移动',
            type: 'line',
            data: yiDongCount,
            itemStyle: { color: '#00c2de' },
          },
          {
            name: '电信',
            type: 'line',
            data: dianXinCount,
            itemStyle: { color: '#3478fb' },
          },
          {
            name: '联通',
            type: 'line',
            data: lianTongCount,
            itemStyle: { color: '#ff7070' },
          },
          {
            name: '全部',
            type: 'line',
            data: allCount,
            itemStyle: { color: '#e0c3a7' },
          },
        ],
      }
    },
    // 数据区域分布
    getBarData(params) {
      this.barOptionData = {
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow',
            shadowStyle: {
              color: '#ffffff',
              opacity: 0.3,
            },
          },
        },
        legend: {
          data: ['移动', '电信', '联通'],
          top: '0',
          right: '0',
          itemWidth: 8,
          itemHeight: 8,
        },
        grid: {
          left: '3%',
          right: '5%',
          bottom: '10%',
          top: '20%',
          containLabel: true,
        },
        xAxis: {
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
          splitLine: {
            show: true,
            lineStyle: {
              color: '#ccc',
            },
          },
        },
        yAxis: {
          type: 'category',
          data: params.city,
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
            lineStyle: {
              color: '#aaa',
            },
          },
          splitLine: {
            show: false,
            lineStyle: {
              color: '#ccc',
            },
          },
        },
        series: [
          {
            name: '电信',
            type: 'bar',
            stack: 'total',
            barWidth: 5,
            data: params.dianXinCount,
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
                  {
                    offset: 1,
                    color: '#dce8ff',
                  },
                  {
                    offset: 0,
                    color: '#377afb',
                  },
                ]),
              },
            },
          },
          {
            name: '联通',
            type: 'bar',
            stack: 'total',
            barWidth: 5,
            data: params.lianTongCount,
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
                  {
                    offset: 1,
                    color: '#ffcaca',
                  },
                  {
                    offset: 0,
                    color: '#ff7171',
                  },
                ]),
              },
            },
          },
          {
            name: '移动',
            type: 'bar',
            stack: 'total',
            data: params.yiDongCount,
            barWidth: 5,
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
                  {
                    offset: 1,
                    color: '#b8f5fe',
                  },
                  {
                    offset: 0,
                    color: '#03c3df',
                  },
                ]),
              },
            },
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" scoped>
@import 'src/styles/index.scss';
.historicalDataMonitor {
  display: flex;
  height: 100%;
  .tree-bar {
    width: 230px;
    height: 100%;
    flex-shrink: 0;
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
  .no-tree {
    height: calc(100% - 42px);
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
.historicalDataMonitor .content-right {
  padding: 10px;
  .top-div {
    height: 110px;
    padding: 0 15px 0 8px;
    background-color: #fff;
    border-radius: 4px;
    display: flex;
    .card-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-left: 12px;
      width: 25%;
      overflow: hidden;
      .card-text {
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        padding: 0 5px;
        .card-title {
          font-size: 14px;
          color: #818590;
          padding-bottom: 5px;
        }
        .card-value {
          font-size: 24px;
          color: #141739;
          font-weight: 700;
        }
      }
      .card-image {
        flex-shrink: 0;
        height: 60px;
        width: 113px;
      }
      .card-icon {
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        line-height: 110px;
      }
      .sjl {
        background: url(@/assets/image/historicalDataMonitor/sjl.png) no-repeat;
        background-size: 100% 100%;
      }
      .sjl-bg {
        background: url(@/assets/image/historicalDataMonitor/1.png) no-repeat;
        background-size: 100% 100%;
      }
      .sjzl {
        background: url(@/assets/image/historicalDataMonitor/sjzl.png)
          no-repeat;
        background-size: 100% 100%;
      }
      .sjzl-bg {
        background: url(@/assets/image/historicalDataMonitor/2.png) no-repeat;
        background-size: 100% 100%;
      }
      .sjhb {
        background: url(@/assets/image/historicalDataMonitor/sjhb.png)
          no-repeat;
        background-size: 100% 100%;
      }
      .sjhb-bg {
        background: url(@/assets/image/historicalDataMonitor/3.png) no-repeat;
        background-size: 100% 100%;
      }
      .sjdd {
        background: url(@/assets/image/historicalDataMonitor/sjdd.png)
          no-repeat;
        background-size: 100% 100%;
      }
      .sjdd-bg {
        background: url(@/assets/image/historicalDataMonitor/4.png) no-repeat;
        background-size: 100% 100%;
      }
    }
  }
  .mid-div {
    height: 420px;
    margin-top: 10px;
    background-color: #fff;
    border-radius: 4px;
    .mid-title {
      height: 40px;
      line-height: 40px;
      font-size: 14px;
      color: rgb(129, 133, 144);
      padding-left: 20px;
      .title-value {
        color: rgb(20, 23, 54);
        display: inline-block;
      }
    }
    .mid-search-group {
      height: 54px;
      display: flex;
      justify-content: space-between;
      align-content: center;
      border-bottom: 1px solid #ccc;
      border-top: 1px solid #ccc;
      padding: 10px 20px;
    }
    .mid-echars {
      height: calc(100% - 94px);
      display: flex;
      align-content: space-between;
      padding: 15px 20px;
      .dataNums {
        width: calc(55% - 54px);
        height: 100%;
      }
      .dataAreas {
        width: 45%;
        height: 100%;
        margin-left: 40px;
      }
    }
  }
  .bottom-div {
    width: 100%;
    display: flex;
    margin-top: 10px;
    height: 280px;
    .data-table {
      width: 33%;
      padding: 10px;
      background-color: #fff;
      position: relative;
      border-radius: 4px;
    }
    .app-table {
      margin-left: 10px;
      width: 33%;
      padding: 10px;
      background-color: #fff;
      position: relative;
      border-radius: 4px;
    }
    .event-table {
      margin-left: 10px;
      width: 33%;
      padding: 10px;
      background-color: #fff;
      position: relative;
      border-radius: 4px;
    }
  }
}
.header-title {
  height: 32px;
  line-height: 32px;
  color: #141736;
  font-size: 16px;
  font-weight: bold;
  vertical-align: middle;
  ::before {
    content: '';
    width: 3px;
    height: 16px;
    background-color: #00c2de;
    display: inline-block;
    vertical-align: middle;
    margin-right: 8px;
  }
}
.checkMore {
  position: absolute;
  right: 10px;
  top: 6px;
}
</style>
