<template>
  <div class="RealTimePassRatio">
    <div class="sub-title cur-pointer" @click="receiverDialogFn">
      接入及时性
    </div>
    <df-common-chart
      v-if="Object.keys(optionData).length > 0"
      id="unique-passRatio"
      @handleClick="handleClick"
      :height="`350`"
      :option="optionData"
      v-loading="isLoading"
      element-loading-spinner="false"
      :element-loading-text="tipText"
    ></df-common-chart>
    <div class="table-content" v-if="tableData.length > 0">
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="tableData"
        tooltip-effect="light"
        :header-cell-style="{ background: '#ebeef7' }"
        :cell-style="{ background: '#ebeef7' }"
        style="width: 100%"
      >
        <el-table-column
          prop="businessFieldNameZh"
          label="业务时间字段中文名"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="businessFieldNameEn"
          label="业务时间字段英文名"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="delayTime"
          label="延迟时长"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="num"
          label="数据量（条）"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="proportion"
          sortable
          label="分布占比(%)"
          align="center"
          min-width="140px"
        ></el-table-column>
      </el-table>
    </div>
    <el-empty
      v-if="Object.keys(optionData).length == 0"
      :image-size="300"
      :image="getImageUrl('@/assets/image/nodata.png')"
    ></el-empty>

    <div class="sub-title cur-pointer" @click="showRecordDialog">
      记录完整性
    </div>
    <div class="table-content">
      <el-table
        class="table-lined"
        ref="multipleTable"
        border
        :data="dataRecordComplete"
        tooltip-effect="light"
        :header-cell-style="{ background: '#ebeef7' }"
        :cell-style="{ background: '#ebeef7' }"
        style="width: 100%"
      >
        <el-table-column
          prop="quotaName"
          label="指标名称"
          align="center"
          min-width="130px"
        ></el-table-column>
        <el-table-column
          prop="weight"
          label="权重(系数)"
          align="center"
          min-width="100px"
        ></el-table-column>
        <el-table-column
          prop="fieldNameZh"
          label="中文字段名"
          align="center"
          min-width="130px"
        ></el-table-column>
        <el-table-column
          prop="fieldNameEn"
          label="英文字段名"
          align="center"
          min-width="130px"
        ></el-table-column>
        <el-table-column
          prop="detectNum"
          label="采样数据记录总数"
          align="center"
          min-width="140px"
        ></el-table-column>
        <el-table-column
          prop="errorNum"
          label="错误数据记录数"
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
          </template>
        </el-table-column>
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

    <el-dialog
      title="记录完整性指标信息"
      v-model="recordVisible"
      :append-to-body="true"
      width="58%"
      class="my-rule"
    >
      <div class="my-rule-title">记录完整性指标信息</div>
      <div class="my-rule-table">
        <el-table
          class="table-lined"
          border
          :data="recordData"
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

    <el-dialog
      title="接入及时性指标信息"
      v-model="receiverVisible"
      :append-to-body="true"
      width="58%"
      class="my-rule"
    >
      <div class="my-rule-title">接入及时性指标信息</div>
      <div class="my-rule-table">
        <el-table
          class="table-lined"
          border
          :data="receiverData"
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
import { getRealTimeHistoryPassRatio } from '@/api/dataQuality/qualityManage'
import commonChart from '@/components/df-common-chart/index.vue'
import { RECEIVE_ARR, RECORD_ARR } from './config'

export default {
  name: 'RealTimePassRatio',
  components: { commonChart },
  props: {
    reportId: {
      type: String,
    },
    isExport: {
      type: Boolean,
      default: false,
    },
    dataRecordComplete: {
      type: Array,
      default: [],
    },
  },
  data() {
    return {
      isLoading: true,
      optionData: {},
      tipText: '正在加载',
      passRatioData: {},
      tableData: [],
      recordVisible: false,
      recordData: RECORD_ARR,
      receiverData: RECEIVE_ARR,
      receiverVisible: false,
    }
  },
  watch: {
    reportId(val) {
      if (!!val) {
        this.getRealTimeHistoryPassRatio(val)
      } else {
        this.optionData = {}
        this.tableData = []
      }
    },
  },
  mounted() {},
  methods: {
    getImageUrl,
    showRecordDialog() {
      this.recordVisible = true
    },
    receiverDialogFn() {
      this.receiverVisible = true
    },
    handleClick(param) {
      this.tableData =
        (this.passRatioData[param.name] &&
          this.passRatioData[param.name].table) ||
        []
    },
    /**
     * 调用后台方法获取数据
     */
    getRealTimeHistoryPassRatio(val) {
      this.passRatioData = {}
      this.tableData = []
      let params = {
        reportId: val,
      }
      return new Promise((resolve, reject) => {
        getRealTimeHistoryPassRatio(params)
          .then((response) => {
            let obj = response.data || {}
            this.passRatioData = Object.assign({}, obj)

            let xAxisData = Object.keys(obj)
            let valueArr = Object.values(obj)

            let superHigDelay = valueArr.map((item) => item.superHigDelay)
            let higDelay = valueArr.map((item) => item.higDelay)
            let midDelay = valueArr.map((item) => item.midDelay)
            let lowerDelay = valueArr.map((item) => item.lowerDelay)
            let option = {
              xAxisData,
              superHigDelay,
              higDelay,
              midDelay,
              lowerDelay,
            }
            this.getOption(option)

            this.isLoading = false
            resolve(response)
          })
          .catch((error) => {
            this.isLoading = false
            reject(error)
          })
      })
    },

    /**
     * 获取图表配置项
     */
    getOption(params) {
      this.optionData = {
        tooltip: {
          trigger: 'axis',
        },
        legend: {
          right: '5%',
        },
        grid: {
          left: '5%',
          right: '5%',
          bottom: '10%',
          top: '12%',
          containLabel: true,
        },
        xAxis: {
          type: 'category',
          data: params.xAxisData,
          axisLabel: {
            textStyle: {
              color: '#666666',
            },
            interval: 0,
          },
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisPointer: {
            type: 'shadow',
          },
        },
        yAxis: {
          type: 'value',
          axisTick: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisLabel: {
            color: '#666666',
            formatter: '{value} %',
          },
        },
        series: [
          {
            name: '>=120分钟',
            type: 'bar',
            stack: 'total',
            data: params.higDelay,
            barWidth: '30%',
            label: {
              show: true,
              color: '#ffffff',
              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: '#00c2de',
              },
            },
          },
          {
            name: '>=60分钟，<120分钟',
            type: 'bar',
            stack: 'total',
            data: params.midDelay,
            barWidth: '30%',
            label: {
              show: true,
              color: '#ffffff',
              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: '#3597fb',
              },
            },
          },
          {
            name: '>=30分钟，<60分钟',
            type: 'bar',
            stack: 'total',
            data: params.lowerDelay,
            barWidth: '30%',
            label: {
              show: true,
              color: '#ffffff',
              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: '#3578fb',
              },
            },
          },
          {
            name: '<30分钟',
            type: 'bar',
            stack: 'total',
            data: params.superHigDelay,
            barWidth: '30%',
            label: {
              show: true,
              color: '#ffffff',
              formatter: '{c} %',
            },
            itemStyle: {
              normal: {
                color: '#0059de',
              },
            },
          },
        ],
      }
    },
  },
}
</script>

<style lang="scss" rel="stylesheet/scss" scoped>
@import 'src/styles/index.scss';
.RealTimePassRatio {
  .sub-title {
    padding: 15px 0 10px 10px;
    color: #141736;
    font-size: 16px;
    font-weight: bold;
  }
  .table-content {
    padding: 0 50px 0 60px;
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
  :deep(.el-table__empty-text){
    width: 100%;
  }
}
</style>
