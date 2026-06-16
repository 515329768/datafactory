<template>
  <el-card class="h-full">
    <div class="title-sec mb-20">
      <df-sub-title class="sub-title" title="数据对账指标排行"></df-sub-title>
      <div class="title-sec-title">
        <el-radio-group v-model="rankType" size="small">
          <el-radio-button label="accSuccessRatio" size="small"
            >对账成功率</el-radio-button
          >
          <el-radio-button label="acpRatio" size="small"
            >数据接入率</el-radio-button
          >
          <el-radio-button label="rereportRatio" size="small"
            >补报成功率</el-radio-button
          >
          <el-radio-button label="cancelRatio" size="small"
            >综合核销率</el-radio-button
          >
        </el-radio-group>
      </div>
    </div>
    <div class="rank-sec">
      <div class="rank-sec-con">
        <el-table
          :loading="loading"
          :data="tableData"
          max-height="320"
          border
          stripe
          tooltip-effect="light"
          size="small"
        >
          <el-table-column
            prop="seq"
            align="center"
            width="80"
            show-overflow-tooltip
            label="排行"
          >
            <template #default="scope">
              <span v-if="scope.row.req > 3">{{ scope.row.seq }}</span>
              <div
                v-else
                class="seq-sec"
                :style="{ background: computedSeqStyle(scope.row.seq) }"
              >
                {{ scope.row.seq }}
              </div>
            </template>
          </el-table-column>
          <el-table-column
            prop="dataResourceName"
            align="center"
            min-width="100"
            show-overflow-tooltip
            label="数据名称"
          />
          <el-table-column
            prop="dataOrg"
            align="center"
            min-width="100"
            show-overflow-tooltip
            label="数据来源"
          />
          <el-table-column
            prop="first"
            align="center"
            min-width="100"
            show-overflow-tooltip
            label="数值"
          >
            <template #default="scope">
              <span>{{ scope.row.first }}/{{ scope.row.second }}</span>
            </template>
          </el-table-column>
          <el-table-column
            prop="ratio"
            align="center"
            min-width="100"
            show-overflow-tooltip
            label="占比"
          >
            <template #default="scope">
              <div class="ratio-sec">
                <div class="ratio-sec-wrap">
                  <div
                    class="ratio-sec-con"
                    :style="{ width: scope.row.ratio + '%' }"
                  ></div>
                </div>
                <div>{{ scope.row.ratio }}%</div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="pagin-wrap">
        <el-pagination
          @size-change="sizeChange"
          @current-change="currentChange"
          :current-page="page"
          :page-size="size"
          :page-sizes="pageSizes"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
        >
        </el-pagination>
      </div>
    </div>
  </el-card>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import { getAnalyseRank } from '@/api/dataJob/dataReconciliation'
import { pageSizes } from '@/utils'

export default {
  name: 'ConfimSetting',
  props: {
    dataProps: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
  },
  computed: {},
  watch: {
    dataProps: {
      handler() {
        this.getAnalyseRankFn()
      },
      deep: true,
      immediate: true,
    },
    rankType: {
      handler() {
        this.getAnalyseRankFn()
      },
    },
  },
  data() {
    return {
      maxHeight: 280,
      tableData: [],
      loading: false,
      rankType: 'accSuccessRatio',

      page: 1, //第几页
      size: 10, //一页多少条
      total: 0, //总条目数
      pageSizes: pageSizes, //可选择的一页多少条

      allData: [],
    }
  },
  methods: {
    getAnalyseRankFn() {
      getAnalyseRank({ ...this.dataProps, rankType: this.rankType })
        .then((res) => {
          this.allData = (res && res.data) || []
          this.$nextTick(() => {
            this.getTabelData()
          })
        })
        .catch()
    },
    computedSeqStyle(val) {
      let str = ''
      switch (val) {
        case 1:
          str = '#ff5151'
          break
        case 2:
          str = '#ff900e'
          break
        case 3:
          str = '#07c5e1'
          break
        default:
          break
      }
      return str
    },

    //获取表格数据，自行分页(slice)
    getTabelData() {
      //allData为全部数据
      this.tableData = this.allData.slice(
        (this.page - 1) * this.size,
        this.page * this.size
      )
      this.total = this.allData.length
    },

    //page改变时的回调函数，参数为当前页码
    currentChange(val) {
      console.log('翻页，当前为第几页', val)
      this.page = val
      this.getTabelData()
    },
    //size改变时回调的函数，参数为当前的size
    sizeChange(val) {
      console.log('改变每页多少条，当前一页多少条数据', val)
      this.size = val
      this.page = 1
      this.getTabelData()
    },
  },
}
</script>

<style lang="scss" scoped>
.title-sec {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 18px;
}
.mb-20 {
  margin-bottom: 20px;
}
.rank-sec-con {
  height: calc(100% - 42px);
  margin-bottom: 20px;
}

.ratio-sec {
  display: flex;
  align-items: center;

  &-wrap {
    width: calc(100% - 30px);
    height: 12px;
    background-color: rgba(75, 101, 105, 0.2);
    border-radius: 6px;
    position: relative;
    margin-right: 10px;
  }

  &-con {
    position: absolute;
    left: 0px;
    height: 12px;
    background-color: #00c2de;
    border-radius: 6px;
  }
}
.seq-sec {
  width: 24px;
  height: 24px;
  line-height: 24px;
  text-align: center;
  color: #fff;
  margin: 0px auto;
}
.pagin-wrap {
  text-align: right;
}
</style>
