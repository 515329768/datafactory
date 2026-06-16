<template>
  <el-card class="h-full">
    <df-sub-title class="sub-title mb-20" title="数据对账通知消息"></df-sub-title>
    <div class="table-wrap">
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
          prop="dateTime"
          align="center"
          min-width="100"
          show-overflow-tooltip
          label="时间"
        />
        <el-table-column
          prop="dataOrg"
          align="center"
          min-width="100"
          show-overflow-tooltip
          label="来源"
        />
        <el-table-column
          prop="dataResourceName"
          align="center"
          min-width="100"
          show-overflow-tooltip
          label="数据"
        />
        <el-table-column
          prop="msg"
          align="center"
          min-width="100"
          show-overflow-tooltip
          label="信息"
        />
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
  </el-card>
</template>

<script>
import { DfSubTitle } from '@/components/df-sub-title'
import { getAnalyseMessage } from '@/api/dataJob/dataReconciliation'
import { pageSizes } from '@/utils'

export default {
  name: 'ConfimSetting',
  props: {
    num: {
      type: Number,
      default: 0,
    },
    dataProps: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    DfSubTitle,
  },
  computed: {},
  data() {
    return {
      page: 1, //第几页
      size: 10, //一页多少条
      total: 0, //总条目数
      pageSizes: pageSizes, //可选择的一页多少条
      loading: false,
      allData: [],
      tableData: [],
      maxHeight: 280,
    }
  },
  created() {
    this.getAnalyseMessageFn()
  },
  methods: {
    getAnalyseMessageFn() {
      this.loading = true
      getAnalyseMessage({})
        .then((res) => {
          this.allData = (res && res.data) || []
          this.$nextTick(() => {
            this.getTabelData2()
          })
        })
        .catch(() => {
          this.allData = []
        })
        .finally(() => {
          this.loading = false
        })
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

    //获取表格数据，自行分页（splice）
    getTabelData2() {
      let data = JSON.parse(JSON.stringify(this.allData))
      this.tableData = data.splice((this.page - 1) * this.size, this.size)
      this.total = this.allData.length
    },
    //page改变时的回调函数，参数为当前页码
    currentChange(val) {
      console.log('翻页，当前为第几页', val)
      this.page = val
      this.getTabelData2()
    },
    //size改变时回调的函数，参数为当前的size
    sizeChange(val) {
      console.log('改变每页多少条，当前一页多少条数据', val)
      this.size = val
      this.page = 1
      this.getTabelData2()
    },
  },
}
</script>

<style lang="scss" scoped>
.mb-20 {
  margin-bottom: 20px;
}
.table-wrap {
  height: calc(100% - 42px);
  margin-bottom: 20px;
}
.pagin-wrap {
  text-align: right;
}
</style>
