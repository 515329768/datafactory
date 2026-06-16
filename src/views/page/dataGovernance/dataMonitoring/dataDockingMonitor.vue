<template>
  <div class="dataVolumeMonitor">
    <div class="top-bar">
      <div class="card-item sjl-bg" @click="handleCardChange()">
        <div class="sjl card-icon"></div>
        <div class="card-text single-text">
          <span class="card-title">数据种类</span>
          <span class="card-value">{{ dataClassSum }}</span>
        </div>
      </div>
      <div class="card-item sjzl-bg" @click="handleCardChange(1)">
        <div class="sjzl card-icon"></div>
        <div class="card-text single-text">
          <span class="card-title">正常数据种类</span>
          <span class="card-value">{{ normalDataClassSum }}</span>
        </div>
      </div>
      <div class="card-item sjhb-bg" @click="handleCardChange(2)">
        <div class="sjhb card-icon"></div>
        <div class="card-text single-text">
          <span class="card-title">堆积数据种类</span>
          <span class="card-value">{{ piledDataClassSum }}</span>
        </div>
      </div>
      <div class="card-item sjdd-bg" @click="handleCardChange(3)">
        <div class="sjdd card-icon"></div>
        <div class="card-text single-text">
          <span class="card-title">异常数据种类</span>
          <span class="card-value">{{ abnormalDataClassSum }}</span>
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
            <div class="header-title">数据堆积</div>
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
            v-if="hasLineData"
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
            v-if="dataPiledSetting.length > 0"
            class="table-lined"
            border
            ref="dataTable"
            max-height="220px"
            style="width: 100%"
            tooltip-effect="light"
            :data="dataPiledSetting"
          >
            <el-table-column
              prop="dataName"
              show-overflow-tooltip
              label="数据名称"
              min-width="100px"
            ></el-table-column>
            <el-table-column
              prop="dataWarehouseName"
              show-overflow-tooltip
              label="数据仓库"
              min-width="100px"
            ></el-table-column>
            <el-table-column
              prop="consumTopic"
              show-overflow-tooltip
              label="消费主题"
              min-width="100px"
            ></el-table-column>
            <el-table-column
              prop="consumGroup"
              show-overflow-tooltip
              label="消费组名"
              min-width="100px"
            ></el-table-column>
            <el-table-column
              prop="logSize"
              show-overflow-tooltip
              label="最新总偏移量"
              min-width="120px"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="offset"
              show-overflow-tooltip
              label="最新已消费偏移量"
              min-width="140px"
              align="right"
            ></el-table-column>
            <el-table-column
              prop="lag"
              show-overflow-tooltip
              label="最新剩余偏移量"
              min-width="120px"
              align="right"
            ></el-table-column>
            <el-table-column
              show-overflow-tooltip
              min-width="140px"
              align="right"
            >
              <template #header="{}">
                <span>偏移量阈值</span>
                <el-popover placement="right" trigger="hover">
                  （一般/告警/严重）
                  <el-icon><el-icon-question /></el-icon>
                </el-popover>
              </template>
              <template #default="scope"
                >{{ scope.row.yiban }}/{{ scope.row.jinggao }}/{{
                  scope.row.yanzhong
                }}</template
              >
            </el-table-column>
            <el-table-column
              prop="piledRate"
              show-overflow-tooltip
              label="最新堆积率（%）"
              min-width="135px"
              align="right"
            ></el-table-column>
          </el-table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getImageUrl } from '@/utils/images'
import {
  QuestionFilled as ElIconQuestion,
  Search as ElIconSearch,
} from '@element-plus/icons'
import commonChart from '@/components/df-common-chart/index.vue'
import {
  getDataPiledMonitor,
  getChartDataDPM,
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
      dataType: '',
      dataClassSum: '',
      normalDataClassSum: '',
      piledDataClassSum: '',
      abnormalDataClassSum: '',
      timeState: 'today',
      dataPiledSetting: [],
      lineOptionData: {},
      ElIconSearch,
    }
  },
  components: {
    commonChart,
    ElIconQuestion,
  },
  name: 'dataDockingMonitor',
  created() {
    this.getDataPiledMonitor()
  },
  computed: {
    // lineOptionData
    hasLineData() {
      return (
        this.lineOptionData &&
        Object.keys(this.lineOptionData) &&
        Object.keys(this.lineOptionData).length
      )
    },
  },
  methods: {
    getImageUrl,
    // 获取左侧树、页面顶部卡片数据值
    getDataPiledMonitor() {
      this.loadingTree = true
      let params = {
        searchName: '',
        dataType: this.dataType,
      }
      getDataPiledMonitor(params)
        .then((response) => {
          this.treeData = (response.data && response.data.leftTree) || []
          // 默认选中tree中第一条数据
          if (
            this.treeData.length > 0 &&
            this.treeData[0].children.length > 0
          ) {
            this.handleNodeClick(this.treeData[0].children[0], { level: 2 })
            this.$nextTick(() => {
              this.$refs.nodeTree.setCurrentKey(
                this.treeData[0].children[0].value
              )
            })
          }
          let {
            dataClassSum,
            normalDataClassSum,
            piledDataClassSum,
            abnormalDataClassSum,
          } = (response.data && response.data) || {}
          this.dataClassSum = dataClassSum || 0
          this.normalDataClassSum = normalDataClassSum || 0
          this.piledDataClassSum = piledDataClassSum || 0
          this.abnormalDataClassSum = abnormalDataClassSum || 0
        })
        .catch(() => {})
        .finally(() => {
          this.loadingTree = false
        })
    },
    handleCardChange(val) {
      this.dataType = val || ''
      this.getDataPiledMonitor()
    },
    // 获取图表数据
    getChartData() {
      if (!this.currentNode) return
      this.loading = true
      let params = {
        dataName: this.currentNode,
        dataPiledTime: this.timeState,
      }
      getChartDataDPM(params)
        .then((response) => {
          let { dataPiledChart, dataPiledSetting } = response.data || {}
          this.dataPiledSetting = []
          this.dataPiledSetting.push(dataPiledSetting)
          this.getLineData(dataPiledChart)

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
    handleNodeClick(data, node) {
      let { level } = node
      this.currentNode = ''
      if (level != 1) {
        this.currentNode = data.label
        this.getChartData()
      }
    },

    getLineData(params) {
      let color = '#00c2de'
      if (this.dataType == 1) {
        color = '#e0c3a7'
      } else if (this.dataType == 2) {
        color = '#3478fb'
      } else if (this.dataType == 3) {
        color = '#ff7070'
      }
      this.lineOptionData = {
        tooltip: {
          trigger: 'axis',
          // formatter: '{b}:00时<br />数据堆积率：{c}%'
          formatter: function (params) {
            var html = params[0].name + ':00时<br/>'
            for (var i = 0; i < params.length; i++) {
              html +=
                params[i].marker +
                '数据堆积率：' +
                params[i].value +
                '%' +
                '<br/>'
            }
            return html
          },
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
          data: params.pushHours,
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
        series: [
          {
            type: 'line',
            data: params.piledRate,
            itemStyle: { color: color },
          },
        ],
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
      cursor: pointer;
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
